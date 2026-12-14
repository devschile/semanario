import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, readFile, rm, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import os from 'node:os';
import path from 'node:path';

const correr = promisify(execFile);
const raizRepo = path.resolve(import.meta.dirname, '..');
const FECHA = '2026-11-15';

async function generar(script) {
  const raiz = await mkdtemp(path.join(os.tmpdir(), 'correo-'));
  const destino = path.join(raiz, 'ediciones', FECHA);
  await mkdir(destino, { recursive: true });
  await cp(path.join(raizRepo, 'template-propuesta.html'), path.join(raiz, 'template-propuesta.html'));
  for (const archivo of ['resumen.md', 'propuesta.json']) {
    await cp(path.join(raizRepo, 'ediciones', FECHA, archivo), path.join(destino, archivo));
  }
  await cp(path.join(raizRepo, 'ediciones', FECHA, 'assets-propuesta'), path.join(destino, 'assets-propuesta'), { recursive: true });
  await correr(process.execPath, [path.join(raizRepo, 'scripts', script), FECHA], {
    env: { ...process.env, SEMANARIO_ROOT: raiz, ASSETS_BASE: '' },
  });
  return { raiz, destino };
}

/** Mismo reemplazo que hace scripts/enviar.mjs, para mirar el correo final. */
function inyectar(html) {
  return html
    .replace(/<!--\s*VER_HTML\s*-->/g, '<a href="https://semanario.devschile.cl/newsletter/2026-11-15/">Ver la versión web →</a>')
    .replace(/<!--\s*BAJA_LINK[\s\S]*?-->/g, '· <a href="https://semanario.devschile.cl/api/baja?token=x">Darse de baja en un clic</a>');
}

test('generar_correo: arma el correo v2 con asunto, assets y links medibles', async () => {
  const { raiz, destino } = await generar('generar_correo.mjs');
  const html = await readFile(path.join(destino, 'newsletter.html'), 'utf8');
  const texto = await readFile(path.join(destino, 'correo.txt'), 'utf8');

  // Asunto: enviar.mjs y build.mjs sacan el rango de «edición del …».
  const titulo = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim() ?? '';
  assert.match(titulo, /edición del 9 al 15 de noviembre de 2026$/);

  // Maqueta aprobada, sin marcadores pendientes
  assert.doesNotMatch(html, /{{[A-Z_]+}}/, 'no deben quedar marcadores de plantilla');
  for (const bloque of ['Lo más comentado', 'Destacado de la comunidad', 'Proyectos de la comunidad', 'También sonaron', 'Pegas de la semana']) {
    assert.ok(html.includes(bloque), `falta el bloque «${bloque}»`);
  }
  assert.ok(html.includes('Dr. M. Barros Borgoño 71'), 'dirección legal intacta');

  // Pie: los dos marcadores que rellena enviar.mjs
  assert.ok(html.includes('<!--VER_HTML-->'), 'falta el marcador de versión web');
  assert.ok(html.includes('<!-- BAJA_LINK -->'), 'falta el marcador de baja');
  const final = inyectar(html);
  assert.ok(final.includes('Ver la versión web'), 'el link a la versión web no se inyecta');
  assert.ok(final.includes('Darse de baja en un clic'), 'el link de baja no se inyecta');
  assert.ok(!/semanario\.devschile\.cl[^<]*·\s*·/.test(final), 'el pie no debe dejar «· ·»');
  assert.doesNotMatch(final, /<!--(VER_HTML| BAJA_LINK)/, 'no deben quedar marcadores en el correo final');

  // Atribución pedida por gmq: «compartido por …», no «por …» a secas.
  assert.ok(html.includes('compartido por electricmonk'), 'falta la atribución «compartido por»');
  assert.doesNotMatch(html, /<span[^>]*>(?<!compartido )por /, 'quedó una atribución «por» suelta');

  // Assets absolutos de producción y links con utm_source
  const srcs = [...html.matchAll(/src="([^"]+)"/g)].map(m => m[1]);
  assert.ok(srcs.length >= 9, `esperaba imágenes, hay ${srcs.length}`);
  for (const src of srcs) {
    assert.match(src, /^https:\/\/semanario\.devschile\.cl\/newsletter\/2026-11-15\/assets-propuesta\//, `asset relativo o de otro origen: ${src}`);
  }
  const externos = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m => m[1]);
  assert.ok(externos.length >= 30, `esperaba al menos 30 links, hay ${externos.length}`);
  for (const href of externos) assert.match(href, /[?&](amp;)?utm_source=semanario_devschile($|&)/, `link sin utm_source: ${href}`);

  // Alternativa texto: mismo contenido, sin markdown ni handles sueltos
  assert.match(texto, /SEMANARIO devsChile — #\d+ · 9 al 15 de noviembre de 2026/);
  assert.ok(!texto.includes('**'), 'la versión texto no debe llevar markdown');
  assert.match(texto, /LO MÁS COMENTADO/);
  assert.match(texto, /Nos leemos la próxima semana\./);

  await rm(raiz, { recursive: true, force: true });
});

test('generar_correo: la tarjeta de cierre dibuja su imagen solo si el JSON la declara', async () => {
  const { raiz, destino } = await generar('generar_correo.mjs');
  const jsonPath = path.join(destino, 'propuesta.json');
  const datos = JSON.parse(await readFile(jsonPath, 'utf8'));

  // Sin «imagen»: la tarjeta de cierre no lleva <img> (comportamiento histórico).
  const htmlSin = await readFile(path.join(destino, 'newsletter.html'), 'utf8');
  const cierreSin = htmlSin.split('Dr. M. Barros Borgoño 71')[0].split('<h3 style="margin:7px 0 0 0;').pop();
  assert.ok(cierreSin.length > 0, 'no se encontró la tarjeta de cierre');
  assert.ok(!cierreSin.includes('<img'), 'la tarjeta de cierre sin «imagen» no debe llevar imagen');

  // Con «imagen»: aparece el asset de producción, linkeado a la URL del proyecto y con su alt.
  const imagen = 'assets-propuesta/logo.png';
  datos.cierre.proyecto.imagen = imagen;
  datos.cierre.proyecto.imagen_alt = 'Alt de prueba del cierre';
  await writeFile(jsonPath, JSON.stringify(datos));
  await correr(process.execPath, [path.join(raizRepo, 'scripts', 'generar_correo.mjs'), FECHA], {
    env: { ...process.env, SEMANARIO_ROOT: raiz, ASSETS_BASE: '' },
  });
  const htmlCon = await readFile(path.join(destino, 'newsletter.html'), 'utf8');
  const src = `https://semanario.devschile.cl/newsletter/${FECHA}/${imagen}`;
  const escapado = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  const img = htmlCon.match(new RegExp(`<a href="https://showcase\\.devschile\\.cl/\\?utm_source=semanario_devschile"[^>]*><img src="${escapado(src)}"[^>]*alt="Alt de prueba del cierre"`));
  assert.ok(img, 'la tarjeta de cierre no dibujó la imagen declarada');
  // El correo ya regenerado sigue completo: marcadores de pie y sin {{...}}.
  assert.ok(htmlCon.includes('<!--VER_HTML-->'));
  assert.doesNotMatch(htmlCon, /{{[A-Z_]+}}/);

  await rm(raiz, { recursive: true, force: true });
});

test('generar_propuesta: la página web no expone links de baja ni de versión web', async () => {
  const { raiz, destino } = await generar('generar_propuesta.mjs');
  const html = await readFile(path.join(destino, 'propuesta.html'), 'utf8');
  assert.ok(!html.includes('<!--VER_HTML-->'), 'la web no lleva marcador de versión web');
  assert.ok(!html.includes('/api/baja'), 'la web no lleva link de baja');
  assert.doesNotMatch(html, /utm_source=semanario_devschile/, 'la web no debe llevar UTM');
  await rm(raiz, { recursive: true, force: true });
});
