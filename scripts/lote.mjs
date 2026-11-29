// Muestra el siguiente lote de preguntas pendientes de explicación (una por grupo de duplicados).
// Uso: node scripts/lote.mjs <clave-examen> [desde=0] [cuántas=50] [--boe]
//   --boe  añade el texto del artículo citado en el enunciado si está en el BOE-435 (para verificar la respuesta).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cargar, buscar } from './boe_indice.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONT = path.join(RAIZ, 'scripts/contenido');
const [, , clave, desde = '0', cuantas = '50', ...op] = process.argv;
const conBoe = op.includes('--boe');

const ex = {};
for (const f of fs.readdirSync(CONT).filter((f) => /^explicaciones_.*\.mjs$/.test(f))) Object.assign(ex, (await import(pathToFileURL(path.join(CONT, f)))).default);
const datos = JSON.parse(fs.readFileSync(path.join(RAIZ, 'public/datos/preguntas.json'), 'utf8'));
const hechas = new Set(datos.map((q) => q.id));
const grupoHecho = new Set(datos.filter((q) => q.grupo_duplicado).map((q) => q.grupo_duplicado));
const qs = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/datos/oficiales', clave + '.json'), 'utf8'));
// Los duplicados se detectan en construir_datos; aquí se replican por texto exacto normalizado para no repetir trabajo.
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const firma = (q) => norm(q.enunciado) + '|' + Object.values(q.opciones).map(norm).sort().join('|');
const yaPorTexto = new Set(datos.map(firma));
const pend = qs.filter((q) => !hechas.has(q.id) && !ex[q.id] && !(q.estado === 'vigente' && yaPorTexto.has(firma(q)) && !q.tabla));
const boe = conBoe ? cargar() : null;
const NORMAS = [
  [/Constituci[oó]n|\bCE\b/, 'CE'], [/Ley 39\/2015/, 'Ley 39/2015'], [/Ley 40\/2015/, 'Ley 40/2015'], [/Ley 19\/2013/, 'Ley 19/2013'],
  [/Ley 50\/1997|Ley del Gobierno/, 'Ley 50/1997'], [/5\/2015|Estatuto Básico|TREBEP/, 'Real Decreto Legislativo 5/2015'], [/Ley 47\/2003|LGP|General Presupuestaria/, 'Ley 47/2003'],
  [/Orgánica 3\/2007/, 'Ley Orgánica 3/2007'], [/Orgánica 1\/2004/, 'Ley Orgánica 1/2004'], [/Orgánica 3\/2018/, 'Ley Orgánica 3/2018'], [/Orgánica 2\/1979/, 'Ley Orgánica 2/1979'],
  [/Orgánica 3\/1981/, 'Ley Orgánica 3/1981'], [/Orgánica 6\/1985/, 'Ley Orgánica 6/1985'], [/Ley 29\/1998/, 'Ley 29/1998'], [/Ley 7\/1985/, 'Ley 7/1985'], [/Ley 39\/2006/, 'Ley 39/2006'],
  [/Ley 15\/2022/, 'Ley 15/2022'], [/Ley 4\/2023/, 'Ley 4/2023'], [/364\/1995/, 'Real Decreto 364/1995'], [/365\/1995/, 'Real Decreto 365/1995'], [/462\/2002/, 'Real Decreto 462/2002'],
  [/Ley 2\/2014/, 'Ley 2/2014'], [/33\/1986/, 'Real Decreto 33/1986'], [/2073\/1999/, 'Real Decreto 2073/1999'], [/Ley 37\/2007/, 'Ley 37/2007'],
];
const fin = Math.min(pend.length, Number(desde) + Number(cuantas));
console.log(`${clave}: ${pend.length} pendientes · mostrando ${desde}–${fin - 1}\n`);
for (const q of pend.slice(Number(desde), fin)) {
  const marca = (l) => (l === q.correcta ? '✔' : ' ');
  console.log(`## ${q.id}${q.estado === 'anulada' ? ' (ANULADA)' : ''}${q.tabla ? ` [tabla ${q.tabla}]` : ''}`);
  if (q.contexto) console.log(`   (contexto) ${q.contexto}`);
  console.log(`   ${q.enunciado}`);
  for (const l of ['a', 'b', 'c', 'd']) console.log(`  ${marca(l)}${l}) ${q.opciones[l]}`);
  if (boe) {
    const m = q.enunciado.match(/art[ií]culos?\s+(\d+(?: bis| ter)?)/i);
    const n = NORMAS.find(([re]) => re.test(q.enunciado));
    if (m && n) {
      const r = buscar(boe, n[1], m[1]);
      console.log(r.length ? `   [BOE §${r[0].seccion} ${n[1]} art. ${m[1]}] ${r[0].texto.replace(/\s+/g, ' ').slice(0, 550)}` : `   [${n[1]} art. ${m[1]}: no está en el BOE-435]`);
    }
  }
  console.log('');
}
