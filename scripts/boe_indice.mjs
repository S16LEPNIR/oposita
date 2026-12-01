// Indexa el Código BOE-435 (texto extraído con pdftotext -layout) por § y por artículo.
// Uso:  node scripts/boe_indice.mjs                    -> genera scripts/datos/boe435.json
//       node scripts/boe_indice.mjs buscar "Ley 39/2015" 24   -> imprime el artículo
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PDF = path.join(RAIZ, 'recursos/normativa/BOE-435_Normativa_ingreso_Cuerpo_General_Auxiliar_AGE_2026-11-30.pdf');
const SALIDA = path.join(RAIZ, 'scripts/datos/boe435.json');

const ORD = { primero: 1, primera: 1, segundo: 2, segunda: 2, tercero: 3, tercera: 3, cuarto: 4, cuarta: 4, quinto: 5, quinta: 5, sexto: 6, sexta: 6, 'séptimo': 7, 'séptima': 7, octavo: 8, octava: 8, noveno: 9, novena: 9, 'décimo': 10, 'décima': 10, 'undécimo': 11, 'undécima': 11, 'duodécimo': 12, 'duodécima': 12 };
const UNI = { uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, 'dieciséis': 16, diecisiete: 17, dieciocho: 18, diecinueve: 19, veinte: 20, veintiuno: 21, 'veintiún': 21, 'veintidós': 22, 'veintitrés': 23, veinticuatro: 24, veinticinco: 25, 'veintiséis': 26, veintisiete: 27, veintiocho: 28, veintinueve: 29 };
const DEC = { treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80, noventa: 90, cien: 100, ciento: 100 };
/** "cuarenta y uno" -> 41, "primero" -> 1; null si no es un número escrito. */
export function palabrasANumero(s) {
  const t = s.toLowerCase().trim();
  if (ORD[t]) return ORD[t];
  let total = 0, ok = false;
  for (const p of t.split(/\s+/)) {
    if (p === 'y') continue;
    if (UNI[p] !== undefined) { total += UNI[p]; ok = true; }
    else if (DEC[p] !== undefined) { total += DEC[p]; ok = true; }
    else return null;
  }
  return ok ? total : null;
}

/** Clave corta y estable de una norma a partir de su título. */
export function claveNorma(titulo) {
  const t = titulo.replace(/\s+/g, ' ');
  if (/^Constitución Española/i.test(t)) return 'CE';
  const m = t.match(/^(Ley Orgánica|Ley|Real Decreto Legislativo|Real Decreto-ley|Real Decreto|Orden [A-Z]+|Resolución)\s*(\/?[\w/.-]*\d{4})?/i);
  if (m && m[2]) return `${m[1]} ${m[2].replace(/^\//, '')}`.replace(/\s+/g, ' ');
  if (/^Resolución de 7 de mayo de 2014/i.test(t)) return 'Resolución 7/5/2014';
  return t.slice(0, 40);
}

function construir() {
  const txt = execFileSync('pdftotext', ['-enc', 'UTF-8', '-layout', PDF, '-'], { maxBuffer: 1 << 28 }).toString('utf8');
  const lineas = txt.split(/\r?\n/);
  const secciones = [];
  let sec = null, art = null, enCuerpo = false;
  const esCabecera = (l) =>
    /^NORMATIVA PARA INGRESO EN EL CUERPO GENERAL AUXILIAR/.test(l.trim()) ||
    /^ADMINISTRACIÓN DEL ESTADO$/.test(l.trim()) ||
    /^–\s*\d+\s*–$/.test(l.trim()) ||
    /^§ \d+\s+\S.*\[parcial\]\s*$/.test(l.trim()) ||
    /^§ \d+\s+[A-ZÁÉÍÓÚ][^.]*$/.test(l.trim()) && l.trim().length < 140 && !/^§ \d+\s*$/.test(l.trim());
  for (let i = 0; i < lineas.length; i++) {
    const l = lineas[i];
    const marca = l.match(/^\s*§ ?(\d+)\s*$/);
    if (marca) {
      enCuerpo = true;
      // título: siguientes líneas no vacías hasta una línea en blanco
      let j = i + 1; while (j < lineas.length && !lineas[j].trim()) j++;
      const tit = [];
      while (j < lineas.length && lineas[j].trim()) { tit.push(lineas[j].trim()); j++; }
      sec = { seccion: Number(marca[1]), titulo: tit.join(' '), norma: claveNorma(tit.join(' ')), articulos: {} };
      secciones.push(sec); art = null; i = j; continue;
    }
    if (!enCuerpo || !sec) continue;
    if (esCabecera(l)) continue;
    const a = l.match(/^\s{4,}Artículo (\d+(?: (?:bis|ter|quáter|quinquies|sexies|septies|octies|nonies|decies))?)\.\s*(.*)$/);
    if (a) { art = a[1]; sec.articulos[art] = (a[2] ? a[2].trim() + '\n' : ''); continue; }
    // Artículos numerados con palabras (LOTC, LO Defensor del Pueblo) y apartados de Órdenes ("Primero. Objeto.")
    const w = l.match(/^\s{4,}(?:Artículo ([a-záéíóúñ ]+?)|([A-ZÁÉÍÓÚ][a-záéíóú]+))\.\s*(.*)$/);
    if (w) {
      const n = palabrasANumero(w[1] || w[2]);
      if (n && (w[1] || ORD[(w[2] || '').toLowerCase()])) { art = String(n); sec.articulos[art] = (w[3] ? w[3].trim() + '\n' : ''); continue; }
    }
    if (/^\s*(TÍTULO|CAPÍTULO|Sección|LIBRO|Disposición)\b/.test(l)) { art = /^\s*Disposición/.test(l) ? null : art; if (/^\s*(TÍTULO|CAPÍTULO|LIBRO|Sección)/.test(l)) art = null; continue; }
    if (art && l.trim() && l.trim() !== '[...]') sec.articulos[art] += l.trim() + '\n';
  }
  for (const s of secciones) for (const k of Object.keys(s.articulos)) s.articulos[k] = s.articulos[k].replace(/\n(?=[a-zñáéíóú,;])/g, ' ').trim();
  fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
  fs.writeFileSync(SALIDA, JSON.stringify(secciones, null, 1));
  return secciones;
}

/** Devuelve [{seccion, norma, texto}] para la norma y artículo dados. */
export function buscar(secciones, norma, articulo) {
  const n = norma.toLowerCase();
  return secciones.filter(s => s.norma.toLowerCase() === n && s.articulos[articulo] !== undefined)
    .map(s => ({ seccion: s.seccion, norma: s.norma, texto: s.articulos[articulo] }));
}

export function cargar() {
  return fs.existsSync(SALIDA) ? JSON.parse(fs.readFileSync(SALIDA, 'utf8')) : construir();
}

if (process.argv[1] && process.argv[1].endsWith('boe_indice.mjs')) {
  if (process.argv[2] === 'buscar') {
    const r = buscar(cargar(), process.argv[3], process.argv[4]);
    if (!r.length) console.log('NO ENCONTRADO'); else for (const x of r) console.log(`--- §${x.seccion} ${x.norma} art. ${process.argv[4]}\n${x.texto}\n`);
  } else if (process.argv[2] === 'normas') {
    for (const s of cargar()) console.log(`§${s.seccion}\t${s.norma}\t${Object.keys(s.articulos).length} arts\t${s.titulo.slice(0, 90)}`);
  } else {
    const s = construir();
    console.log(`${s.length} secciones, ${s.reduce((t, x) => t + Object.keys(x.articulos).length, 0)} artículos -> ${SALIDA}`);
  }
}
