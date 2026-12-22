#!/usr/bin/env node
/**
 * 📝 Genera `ediciones/YYYY-MM-DD/resumen.md` desde `propuesta.json`.
 *
 * El resumen es la vista legible del contenido v2 (el mismo que se renderiza al
 * correo del martes): hero, lo más comentado, proyectos, secciones por tema,
 * ítems compactos, pegas y cierre. Se genera desde el JSON para que el .md y el
 * correo no puedan divergir.
 *
 * Uso:
 *   node scripts/generar_resumen.mjs YYYY-MM-DD
 *
 * Editar el JSON y volver a correr el script. El .md NO se edita a mano.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fechas } from './lib/render-propuesta.mjs';

const fecha = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha ?? '')) {
  throw new Error('Uso: node scripts/generar_resumen.mjs YYYY-MM-DD');
}
const raiz = path.resolve(process.env.SEMANARIO_ROOT ?? path.resolve(import.meta.dirname, '..'));
const dir = path.join(raiz, 'ediciones', fecha);
const datos = JSON.parse(await readFile(path.join(dir, 'propuesta.json'), 'utf8'));

const atribucion = (usuario) => (usuario ? ` · compartido por \`${usuario}\`` : '');

/** Markdown de una viñeta de item (título linkeado al primer link + chips). */
function itemMarkdown(item) {
  const links = item.links ?? [];
  const principal = links[0]?.url;
  const titulo = principal ? `**[${item.titulo}](${principal})**` : `**${item.titulo}**`;
  const lineas = [`- ${titulo} — ${item.descripcion}${atribucion(item.por)}`];
  const extras = links.slice(1);
  if (extras.length) {
    lineas.push(`  - ${extras.map((l) => `[${l.texto}](${l.url})`).join(' · ')}`);
  }
  return lineas.join('\n');
}

const { rango, anio } = fechas(fecha);

const totalLinks = (datos.destacados?.length ?? 0)
  + (datos.proyectos?.items?.length ?? 0)
  + (datos.comunidad ? 1 : 0)
  + (datos.secciones ?? []).reduce((n, s) => n + s.items.reduce((m, it) => m + (it.links?.length ?? 0), 0), 0)
  + (datos.compactos?.items?.length ?? 0);

const salida = [
  `# Semanario devsChile — semana del ${rango} de ${anio}`,
  '',
  '<!-- Generado por scripts/generar_resumen.mjs desde propuesta.json. -->',
  '<!-- Para ajustar el contenido, edita el JSON y vuelve a correr el script. -->',
  '',
  '## La semana',
  '',
  `**${datos.hero.titulo}**`,
  '',
  ...(datos.hero.bajada ?? []).flatMap((p) => [p, '']),
  `**${totalLinks} links · ${(datos.secciones ?? []).length} temas · ${datos.pegas?.total ?? 0} pegas nuevas**`,
  '',
  '## Lo más comentado',
  '',
  ...(datos.destacados ?? []).map((d) =>
    `- **[${d.titulo}](${d.url})** — ${d.descripcion}${atribucion(d.por)}`),
  '',
];

if (datos.proyectos?.items?.length) {
  salida.push('## Proyectos de la comunidad', '');
  if (datos.proyectos.intro) {
    const inv = datos.proyectos.invite ? ` [${datos.proyectos.invite.texto}](${datos.proyectos.invite.url})` : '';
    salida.push(`${datos.proyectos.intro}${inv}`, '');
  }
  for (const p of datos.proyectos.items) {
    salida.push(`- **[${p.titulo}](${p.url})** — ${p.descripcion}${atribucion(p.por)}`);
  }
  salida.push('');
}

if (datos.comunidad) {
  const c = datos.comunidad;
  salida.push('## Comunidad', '');
  salida.push(`**${c.etiqueta}**`, '');
  salida.push(`- **[${c.titulo}](${c.url})** — ${c.descripcion}${atribucion(c.por)}`, '');
}

for (const seccion of datos.secciones ?? []) {
  salida.push(`## ${seccion.tema}`, '');
  for (const item of seccion.items) salida.push(itemMarkdown(item));
  salida.push('');
}

if (datos.compactos?.items?.length) {
  salida.push(`## ${datos.compactos.titulo}`, '');
  for (const item of datos.compactos.items) salida.push(`- [${item.titulo}](${item.url})`);
  salida.push('');
}

if (datos.pegas) {
  salida.push('## Pegas de la semana', '');
  salida.push(datos.pegas.intro, '');
  for (const pega of datos.pegas.destacadas ?? []) {
    salida.push(`- **[${pega.titulo}](${pega.url})** · ${pega.empresa} · ${pega.detalle} · ${pega.sueldo}`);
  }
  salida.push('', `[${datos.pegas.cta}](${datos.pegas.url})`, '');
}

salida.push('## Cierre', '');
salida.push(`> ${datos.cierre?.texto ?? 'Nos leemos la próxima semana.'}`, '');
if (datos.cierre?.proyecto) {
  const p = datos.cierre.proyecto;
  salida.push(`**${p.etiqueta} — ${p.titulo}:** ${p.descripcion} · [${p.cta}](${p.url})`, '');
}

const md = `${salida.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
await writeFile(path.join(dir, 'resumen.md'), md);
console.log(`✔ ediciones/${fecha}/resumen.md — ${totalLinks} links, ${(datos.secciones ?? []).length} temas`);
