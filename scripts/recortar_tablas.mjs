// Recorta de cada cuestionario la tabla en la que se basan varias preguntas psicotécnicas y la guarda como PNG.
// Uso: node scripts/recortar_tablas.mjs [clave…]      (requiere haber ejecutado antes scripts/extraer.mjs)
// Lee scripts/datos/tablas/<clave>.json y escribe public/datos/imagenes/<clave>-tabla-<nombre>.png
// La zona va desde la primera fila de la tabla (o su título) hasta justo antes de la primera pregunta que la usa.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { EXAMENES } from './extraer.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POPPLER = path.join(RAIZ, 'herramientas/poppler/poppler-26.09.0/Library/bin');
const TABLAS = path.join(RAIZ, 'scripts/datos/tablas');
const IMG = path.join(RAIZ, 'public/datos/imagenes');
const PPP = 200;
/** Ajustes manuales: tablas que son imagen (sin texto) o cuyo inicio no se detecta solo. Valores en puntos PDF. */
const MANUAL = {
  '2024-L|Laboratorios': { arriba: 40 },
  // Escaneados: página física del PDF y zona medida sobre la página renderizada
  '2017-L|Librería': { pagina: 7, arriba: 95, abajo: 283 },
  '2017-L|Tasaciones': { pagina: 8, arriba: 221, abajo: 479 },
  '2019-L|Comunidades': { pagina: 5, arriba: 71, abajo: 232 },
  '2019-L|Transportes': { pagina: 6, arriba: 343, abajo: 626 },
};

export const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const rutaImagen = (clave, nombre) => `datos/imagenes/${clave}-tabla-${slug(nombre)}.png`;

function palabras(pdf, pagina) {
  const html = execFileSync(path.join(POPPLER, 'pdftotext.exe'), ['-bbox', '-f', String(pagina), '-l', String(pagina), pdf, '-'], { maxBuffer: 64 << 20 }).toString('utf8');
  const ancho = Number(html.match(/<page width="([\d.]+)"/)[1]);
  const ws = [...html.matchAll(/<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g)]
    .map((m) => ({ x0: +m[1], y0: +m[2], x1: +m[3], y1: +m[4], t: m[5].replace(/&amp;/g, '&') }));
  return { ancho, ws };
}

if (process.argv[1] && process.argv[1].endsWith('recortar_tablas.mjs')) {
  fs.mkdirSync(IMG, { recursive: true });
  const args = process.argv.slice(2);
  for (const f of fs.readdirSync(TABLAS)) {
    const clave = f.replace(/\.json$/, '');
    if (clave === '2026-L') continue; // recortadas a mano en la fase 1
    if (args.length && !args.includes(clave)) continue;
    const pdf = path.join(RAIZ, 'recursos/examenes', EXAMENES[clave].cuestionario);
    for (const t of JSON.parse(fs.readFileSync(path.join(TABLAS, f), 'utf8'))) {
      const n0 = Number(t.preguntas[0].split('-').pop());
      // La primera pregunta puede estar en la página de la tabla o en la siguiente
      const man = MANUAL[`${clave}|${t.nombre}`] ?? {};
      let pag = t.pagina, ws, ancho, abajo;
      if (man.pagina) { pag = man.pagina; abajo = man.abajo; ({ ancho } = palabras(pdf, pag)); }
      else
      for (const p of [t.pagina, t.pagina + 1]) {
        ({ ws, ancho } = palabras(pdf, p));
        const w = ws.find((w) => w.t === `${n0}.` && w.x0 < 90);
        if (w) { pag = p; abajo = w.y0 - 6; break; }
      }
      if (abajo === undefined) { console.log(`✗ ${clave} ${t.nombre}: no encuentro la pregunta ${n0}`); continue; }
      let arriba = man.arriba;
      if (arriba === undefined) {
        // Título («Tabla X», «Cuadro X», «TABLA X:») o, en las de rango «N a M», la primera fila tras el texto introductorio
        const nombre = t.nombre.toLowerCase();
        const tit = ws.filter((w) => w.y0 < abajo && /^[A-ZÁÉÍÓÚ]/.test(w.t) && w.t.replace(/[:.]$/, '').toLowerCase() === nombre).pop();
        if (tit) arriba = tit.y0 - 16;
        else if (t.desde) {
          const intro = ws.findIndex((w, i) => w.t === String(t.desde) && ws[i + 1]?.t === 'a' && ws[i + 2]?.t === `${t.hasta}.`);
          if (intro >= 0) {
            // Fin del párrafo introductorio: la palabra que termina en «:»
            const fin = ws.slice(intro).find((w) => /:$/.test(w.t));
            arriba = (fin ?? ws[intro]).y1 + 4;
          }
        }
      }
      if (arriba === undefined) { console.log(`✗ ${clave} ${t.nombre}: no encuentro el inicio (página ${pag})`); continue; }
      const k = PPP / 72, margen = 14;
      const destino = path.join(RAIZ, 'public', rutaImagen(clave, t.nombre));
      const base = destino.replace(/\.png$/, '');
      execFileSync(path.join(POPPLER, 'pdftoppm.exe'), ['-r', String(PPP), '-f', String(pag), '-l', String(pag), '-singlefile', '-png',
        '-x', String(Math.round(margen * k)), '-y', String(Math.round(arriba * k)), '-W', String(Math.round((ancho - 2 * margen) * k)), '-H', String(Math.round((abajo - arriba) * k)), pdf, base]);
      console.log(`✓ ${clave} ${t.nombre}: página ${pag}, ${Math.round(abajo - arriba)} pt de alto → ${rutaImagen(clave, t.nombre)}`);
    }
  }
}
