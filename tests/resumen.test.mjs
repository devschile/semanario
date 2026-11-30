import assert from 'node:assert/strict';
import test from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraerLinks } from '../scripts/lib/indice-links.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PROPUESTA = {
  hero: {
    titulo: 'Un titular sin personas',
    bajada: ['Una bajada con **negritas** y un [link de contexto](https://contexto.example/).'],
    auspicio: { texto: 'Espacio de auspicio disponible', detalle: 'Presenta tu producto', url: 'https://empresas.devschile.cl' },
  },
  destacados: [
    {
      titulo: 'Hollowtide', url: 'https://hollowtide.world/',
      descripcion: 'Un **MMORPG** personal.', tema: 'Juegos',
      imagen: 'assets-propuesta/hollowtide-thumb.jpg', por: 'mgodoyr',
    },
  ],
  secciones: [
    {
      tema: 'IA y agentes',
      items: [
        {
          titulo: 'Fly.io volvió al plan gratuito',
          descripcion: 'Free tier de vuelta.',
          por: 'rherera',
          links: [
            { texto: 'el changelog', url: 'https://fly.io/changelog/' },
            { texto: 'el aviso de 1Password', url: 'https://1password.com/blog/incidente' },
          ],
        },
      ],
    },
  ],
  compactos: {
    titulo: 'También sonaron',
    items: [{ titulo: 'CSS Zen Garden', url: 'https://csszengarden.com/' }],
  },
  pegas: {
    titulo: 'Pegas de la semana',
    total: 177,
    intro: 'La semana cerró con **177 pegas nuevas**.',
    destacadas: [{ titulo: 'Checkr', empresa: 'Checkr', detalle: 'Chile', sueldo: 'USD 1/mes', url: 'https://example.com/pega' }],
    cta: 'Ver todas las pegas →',
    url: 'https://pegas.devschile.cl',
  },
  cierre: {
    texto: 'Nos leemos la próxima semana.',
    proyecto: {
      etiqueta: 'Proyecto devsChile', titulo: 'ShowCase',
      descripcion: 'Portafolio de proyectos.', url: 'https://showcase.devschile.cl/', cta: 'Ver proyectos →',
    },
  },
};

test('generar_resumen escribe el resumen en formato v2 desde propuesta.json', async () => {
  const tmp = await mkdtemp(path.join('/tmp', 'semanario-resumen-'));
  const fecha = '2099-01-02';
  const edicion = path.join(tmp, 'ediciones', fecha);

  try {
    await mkdir(edicion, { recursive: true });
    await writeFile(path.join(edicion, 'propuesta.json'), JSON.stringify(PROPUESTA));

    execFileSync('node', ['scripts/generar_resumen.mjs', fecha], {
      cwd: raiz,
      env: { ...process.env, SEMANARIO_ROOT: tmp },
      stdio: 'pipe',
    });

    const md = await readFile(path.join(edicion, 'resumen.md'), 'utf8');

    assert.match(md, /^# Semanario devsChile — semana del 29 de diciembre al 2 de enero de 2099/);
    assert.match(md, /## La semana/);
    assert.match(md, /\*\*4 links · 1 temas · 177 pegas nuevas\*\*/);
    assert.match(md, /## Lo más comentado/);
    assert.match(md, /- \*\*\[Hollowtide\]\(https:\/\/hollowtide\.world\/\)\*\* — Un \*\*MMORPG\*\* personal\. · compartido por `mgodoyr`/);
    assert.match(md, /## IA y agentes/);
    assert.match(md, /  - \[el aviso de 1Password\]\(https:\/\/1password\.com\/blog\/incidente\)/);
    assert.match(md, /## También sonaron/);
    assert.match(md, /## Pegas de la semana/);
    assert.match(md, /## Cierre/);
    assert.match(md, /> Nos leemos la próxima semana\./);
    assert.doesNotMatch(md, /\{\{/);

    // El resumen generado se puede indexar con el parser v2.
    const links = extraerLinks(md);
    assert.deepEqual(links.map((l) => l.url), [
      'https://hollowtide.world/',
      'https://fly.io/changelog/',
      'https://1password.com/blog/incidente',
      'https://csszengarden.com/',
      'https://example.com/pega',
    ]);
    assert.equal(links.find((l) => l.url.includes('fly.io')).canal, 'IA y agentes');
    assert.equal(links.find((l) => l.url.includes('pega')).canal, '#trabajos');
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});
