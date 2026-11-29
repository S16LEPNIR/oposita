// Extracción de preguntas oficiales (PDF con texto) + cruce con la plantilla.
// Uso: node scripts/extraer.mjs 2026-L 2024-L   (claves o años; sin argumentos: todos los configurados)
// Salida: scripts/datos/oficiales/<clave>.json, scripts/datos/tablas/<clave>.json y un resumen por consola.
// Los escaneados (2017, 2019) se transcriben aparte (ver scripts/datos/oficiales/2017-L.json y 2019-L.json).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EX = path.join(RAIZ, 'recursos/examenes');
const SAL = path.join(RAIZ, 'scripts/datos/oficiales');
const SAL_TABLAS = path.join(RAIZ, 'scripts/datos/tablas');

const NUEVO = { 1: 60, 2: 50 };       // estructura actual: 60 + 50 (+5 + 5 de reserva)
const ESTAB = { 1: 40, 2: 30 };       // estabilización 2022: 40 + 30 (+5 + 5)

/**
 * Exámenes con texto extraíble (solo modelo A cuando hay varios modelos).
 * La carpeta indica el año en que se celebró el examen (la OEP puede ser anterior).
 * `continuo`: cuestionario numerado 1..N sin separar partes; `corte` = última pregunta de la primera parte.
 */
export const EXAMENES = {
  '2026-L': { anio: 2026, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2025 (cabecera)',
    cuestionario: '2026/2026_libre_modeloA_cuestionario.pdf', respuestas: '2026/2026_libre_modeloA_plantilla-definitiva.pdf', esperado: NUEVO },
  '2025-LX': { anio: 2025, proceso: 'libre', llamamiento: 'extraordinario', modelo: 'A', plantilla: 'definitiva', oep: '2024 (cabecera)',
    cuestionario: '2025/2025_libre_extraordinario_cuestionario.pdf', respuestas: '2025/2025_libre_extraordinario_plantilla-definitiva.pdf', esperado: NUEVO },
  '2024-L': { anio: 2024, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2024 (cabecera)',
    cuestionario: '2024/2024_libre_modeloA_cuestionario.pdf', respuestas: '2024/2024_libre_modeloA_plantilla-definitiva.pdf', esperado: NUEVO },
  '2023-L': { anio: 2023, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2022 (cabecera)',
    cuestionario: '2023/2023_libre_cuestionario.pdf', respuestas: '2023/2023_libre_plantilla-definitiva.pdf', esperado: NUEVO },
  '2023-E': { anio: 2023, proceso: 'estabilizacion', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2022 estabilización (cabecera)',
    cuestionario: '2023/2023_estabilizacion_cuestionario.pdf', respuestas: '2023/2023_estabilizacion_plantilla-definitiva.pdf',
    continuo: true, corte: 40, esperado: { 1: 40, 2: 30 }, reservaParte: 2 },
  '2022-L': { anio: 2022, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2020',
    cuestionario: '2022/2022_libre_ordinario_cuestionario.pdf', respuestas: '2022/2022_libre_ordinario_plantilla-definitiva.pdf', esperado: NUEVO },
  '2022-LX': { anio: 2022, proceso: 'libre', llamamiento: 'extraordinario', modelo: 'A', plantilla: 'definitiva', oep: '2020',
    cuestionario: '2022/2022_libre_extraordinario_cuestionario.pdf', respuestas: '2022/2022_libre_extraordinario_plantilla-definitiva.pdf', esperado: NUEVO },
  '2022-E': { anio: 2022, proceso: 'estabilizacion', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: 'estabilización',
    cuestionario: '2022/2022_estabilizacion_ordinario_cuestionario.pdf', respuestas: '2022/2022_estabilizacion_ordinario_plantilla-definitiva.pdf', esperado: ESTAB },
  '2022-EX': { anio: 2022, proceso: 'estabilizacion', llamamiento: 'extraordinario', modelo: 'A', plantilla: 'definitiva', oep: 'estabilización',
    cuestionario: '2022/2022_estabilizacion_extraordinario_cuestionario.pdf', respuestas: '2022/2022_estabilizacion_extraordinario_plantilla-definitiva.pdf', esperado: ESTAB },
  // Escaneados (sin capa de texto): el cuestionario se transcribió a mano página a página desde la imagen del PDF,
  // con el mismo formato que la salida de pdftotext. La plantilla sí tiene texto.
  // Las preguntas agrupadas («31 a 32. ¿Cuál…? 31. EXTREMO») llevan la instrucción común dentro de cada enunciado.
  '2019-L': { anio: 2019, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'definitiva', oep: '2018', escaneado: true,
    cuestionario: '2019/2019_libre_ejercicio1_modeloA_cuestionario.pdf', transcripcion: 'scripts/datos/transcripciones/2019-L.txt',
    respuestas: '2019/2019_libre_ejercicio1_modeloA_plantilla-definitiva.pdf', esperado: { 1: 60, 2: 30 } },
  '2017-L': { anio: 2017, proceso: 'libre', llamamiento: 'ordinario', modelo: 'A', plantilla: 'provisional', oep: '2017', escaneado: true,
    cuestionario: '2017/2017_libre_oep2017_modeloA_cuestionario.pdf', transcripcion: 'scripts/datos/transcripciones/2017-L.txt',
    respuestas: '2017/2017_libre_oep2017_modeloA_plantilla-provisional.pdf', esperado: { 1: 60, 2: 30 } },
};

const pdftexto = (f, ...op) => execFileSync('pdftotext', ['-enc', 'UTF-8', ...op, path.join(EX, f), '-'], { maxBuffer: 64 << 20 }).toString('utf8');
const textoCuestionario = (conf) => conf.transcripcion ? fs.readFileSync(path.join(RAIZ, conf.transcripcion), 'utf8') : pdftexto(conf.cuestionario, '-layout');

/** Limpia espacios raros, conservando el texto literal. */
const limpia = (s) => s.replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/\s+([.,;:])/g, '$1').trim();

const REFERENCIA_CRUZADA = /(todas las anteriores|ninguna de las anteriores|las respuestas? [a-d]\)|las opciones [a-d]\)|son correctas las|a\) y b\)|b\) y c\)|a\) y c\)|anteriores son)/i;

/** Cabeceras y pies de página que no forman parte de ninguna pregunta. */
const RUIDO = /Página \d+ de \d+|^\s*(\d{4}\s*-?\s*AUX|ESTABILIZACIÓN - AUX|CUESTIONARIO \d+ \/ AUX|CUERPO GENERAL AUXILIAR\s*$)/;
/** Apertura de un bloque de tabla: «31 a 36. En la tabla…», «TABLA PONENCIAS:», «Cuadro Biblioteca», «Responda … según la tabla llamada X». */
const INTRO_RANGO = /^\s*(\d{1,2}) a (\d{1,2})\.\s+(.*)$/;
const TITULO_TABLA = /^\s*(TABLAS?|Tabla|Cuadro|CUADRO)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]+)\s*:?\s*$/;
const RESPONDA_TABLA = /^Responda a las siguientes preguntas según la tabla llamada (.+?):?$/;

export function parsearCuestionario(txt, conf = {}) {
  const lineas = txt.split(/\r?\n/);
  const preguntas = [];
  let parte = conf.continuo ? 1 : 0, reserva = false, actual = null, campo = null, previaBlanca = false, ultimoNum = 0;
  // Bloques de texto que no son preguntas (tablas, textos introductorios). Cada pregunta guarda el último anterior.
  const bloques = [];
  let rango = null, fijo = null;   // tabla «N a M» activa · tabla «Responda… según la tabla llamada X» activa
  let pagina = 1, nLinea = -1;
  const cerrar = () => { if (actual) { preguntas.push(actual); actual = null; campo = null; } };
  const ultimo = () => bloques[bloques.length - 1];
  const abrirBloque = (b) => { cerrar(); const nb = { nombre: null, intro: null, desde: null, hasta: null, ...b, lineas: [], pagina, linea: nLinea, abierto: true }; bloques.push(nb); return nb; };
  const reiniciar = () => { cerrar(); ultimoNum = 0; rango = fijo = null; if (ultimo()) ultimo().abierto = false; };
  for (const bruta of lineas) {
    nLinea++;
    if (bruta.includes('\f')) pagina += (bruta.match(/\f/g) || []).length;
    const l = bruta.replace(/\f/g, '').replace(/\u00a0/g, ' ');
    const t = l.trim();
    if (RUIDO.test(t)) continue;
    if (/^PRIMERA PARTE$/.test(t)) { reiniciar(); parte = 1; reserva = false; continue; }
    if (/^SEGUNDA PARTE$/.test(t)) { reiniciar(); parte = 2; reserva = false; continue; }
    if (/^Preguntas de reserva$/i.test(t)) { reiniciar(); reserva = true; if (conf.reservaParte) parte = conf.reservaParte; continue; }
    if (!parte) continue;
    if (!t) { previaBlanca = true; continue; }
    const blanca = previaBlanca; previaBlanca = false;
    // —— Bloques de tabla ——
    const mR = t.match(RESPONDA_TABLA);
    if (mR) { rango = null; fijo = abrirBloque({ nombre: mR[1].replace(/[.:]$/, ''), intro: t.replace(/:?$/, ':') }); continue; }
    const mI = l.match(INTRO_RANGO);
    if (mI) { fijo = null; rango = abrirBloque({ intro: mI[3], desde: +mI[1], hasta: +mI[2] }); continue; }
    const mT = t.match(TITULO_TABLA);
    if (mT) {
      const nombre = mT[2][0] + mT[2].slice(1).toLowerCase();
      const u = ultimo();
      if (u && u.abierto && !u.nombre) { cerrar(); u.nombre = nombre; } else abrirBloque({ nombre });
      continue;
    }
    // —— Segmentos de la línea: separa opciones puestas a dos columnas ——
    const sangria = l.length - l.trimStart().length;
    const segs = l.trimStart().split(/\s{2,}(?=[a-d]\)\s)/);
    let q = sangria <= 6 && segs[0].match(/^(\d{1,2})\.\s*(?![\d\s])(.+)$/);
    // Número sin punto («5 En Excel…»): solo si es justo el siguiente de la serie.
    if (!q && sangria <= 3) { const m = segs[0].match(/^(\d{1,2})\s+([¿A-ZÁÉÍÓÚ].*)$/); if (m && +m[1] === ultimoNum + 1) q = m; }
    if (q) {
      cerrar();
      const num = Number(q[1]);
      ultimoNum = num;
      if (ultimo()) ultimo().abierto = false;
      if (rango && (num < rango.desde || num > rango.hasta)) rango = null;
      const b = rango ?? fijo;
      actual = { parte, numero: num, reserva, enunciado: q[2], opciones: {}, contexto: b?.intro ?? null, _bloque: b, _previo: ultimo() ?? null, pagina };
      campo = 'enunciado';
      for (const s of segs.slice(1)) añadirOpcion(s);
      continue;
    }
    if (actual && /^[a-d]\)\s/.test(segs[0])) { for (const s of segs) añadirOpcion(s); continue; }
    // —— Continuaciones ——
    const completa = actual && ['a', 'b', 'c', 'd'].every((k) => k in actual.opciones);
    const sinOpciones = actual && !Object.keys(actual.opciones).length;
    // Tras una línea en blanco solo se continúa la última opción si su texto quedó a medias (sin punto final).
    const aMedias = actual && campo !== 'enunciado' && !/[.?!:)»"”]$/.test(actual.opciones[campo] ?? '');
    if (actual && ((/^\s{5,}\S/.test(l) && (!(completa && blanca) || aMedias)) || sinOpciones)) {
      if (campo === 'enunciado') actual.enunciado += ' ' + t; else actual.opciones[campo] += ' ' + t;
      continue;
    }
    // Cualquier otra línea (cabeceras y filas de tabla, textos introductorios) cierra la pregunta en curso.
    cerrar();
    const u = ultimo();
    // El texto introductorio «N a M. …» puede seguir en la línea siguiente hasta terminar en «:» o «.».
    if (u && u.abierto && u.desde && !u.lineas.length && !/[:.]\s*$/.test(u.intro)) { u.intro += ' ' + t; continue; }
    (u && u.abierto ? u : abrirBloque({})).lineas.push(l);
  }
  cerrar();
  function añadirOpcion(s) {
    const o = s.match(/^\s*([a-d])\)\s+(.*)$/);
    if (!o) { if (campo === 'enunciado') actual.enunciado += ' ' + s.trim(); else actual.opciones[campo] += ' ' + s.trim(); return; }
    actual.opciones[o[1]] = o[2]; campo = o[1];
  }
  for (const p of preguntas) {
    p.enunciado = limpia(p.enunciado);
    for (const k of Object.keys(p.opciones)) p.opciones[k] = limpia(p.opciones[k]);
    if (p.contexto) p.contexto = limpia(p.contexto);
  }
  // —— Enlace de cada pregunta con su tabla ——
  for (const p of preguntas) {
    let b = p._bloque;
    const m = p.enunciado.match(/\b(?:tabla|cuadro)s?\s+(?:llamada\s+)?([A-ZÁÉÍÓÚ][a-záéíóúñ]+)/i);
    // Solo psicotécnicos (primera parte); «una tabla Access» en ofimática no es una tabla del cuestionario.
    if (!b && m && /^[A-ZÁÉÍÓÚ]/.test(m[1]) && p.parte === 1 && !/^(Access|Excel|Word|Outlook)$/.test(m[1])) {
      const nombre = m[1][0] + m[1].slice(1).toLowerCase();
      b = bloques.find((x) => x.nombre?.toLowerCase() === nombre.toLowerCase());
      if (!b) {
        // Tabla sin título: el bloque de texto justo anterior a la pregunta, si tiene varias filas.
        const v = p._previo;
        if (v && !v.nombre && !v.desde && v.lineas.length >= 3) { b = v; b.nombre = nombre; }
        // Tabla que en el PDF es una imagen (sin texto): se registra en la página de la pregunta para recortarla.
        else { b = { nombre, intro: null, desde: null, hasta: null, lineas: [], pagina: p.pagina, linea: null, imagen: true }; bloques.push(b); }
      }
    }
    // Un bloque «N a M» sin filas (p. ej. el enunciado común de dos preguntas) solo aporta contexto, no tabla.
    if (b && b.desde && !b.lineas.length) b = null;
    if (b && !b.nombre) b.nombre = nombreTabla(b);
    p.tabla = b?.nombre ?? null;
    p._t = b ?? null;
    delete p._bloque; delete p._previo;
  }
  const tablas = bloques.filter((b) => preguntas.some((p) => p._t === b));
  for (const p of preguntas) delete p._t;
  return { preguntas, tablas };
}

/** Nombre corto para una tabla introducida con «N a M»: la palabra tras «Tabla» en sus filas o el tema del texto. */
function nombreTabla(b) {
  const enFilas = b.lineas.join(' ').match(/\bTabla\s+([A-ZÁÉÍÓÚ][a-záéíóúñ]+)/);
  if (enFilas) return enFilas[1];
  return `${b.desde}-${b.hasta}`;
}

/**
 * Plantilla: se lee columna a columna (de izquierda a derecha y de arriba abajo) como una secuencia de
 * marcas «Primera parte», «Segunda parte», «Reserva» y respuestas «N. x». Sirve para las distintas
 * maquetaciones de cada año (2 o 3 columnas, reservas en otra columna…).
 */
export function parsearPlantilla(txt, conf = {}) {
  const r = { 1: {}, 2: {}, '1R': {}, '2R': {} };
  const fichas = [];
  txt.split(/\r?\n/).forEach((linea, y) => {
    const l = linea.replace(/\f/g, '');
    for (const m of l.matchAll(/(\d{1,2})\.\s*([a-dA-D]|Anulada|ANULADA)\b/g)) fichas.push({ x: m.index, y, tipo: 'resp', n: +m[1], v: /anulada/i.test(m[2]) ? 'ANULADA' : m[2].toLowerCase() });
    for (const m of l.matchAll(/Primera parte|Segunda parte|(?:Preguntas de )?[Rr]eserva/g)) fichas.push({ x: m.index, y, tipo: m[0] });
  });
  // Columnas: inicios de respuesta agrupados (huecos de más de 6 caracteres separan columnas)
  const xs = [...new Set(fichas.filter((f) => f.tipo === 'resp').map((f) => f.x))].sort((a, b) => a - b);
  const cols = [];
  for (const x of xs) if (!cols.length || x - cols[cols.length - 1].fin > 6) cols.push({ ini: x, fin: x }); else cols[cols.length - 1].fin = x;
  const col = (x) => { let i = 0; for (let k = 0; k < cols.length; k++) if (x >= cols[k].ini - 4) i = k; return i; };
  fichas.sort((a, b) => col(a.x) - col(b.x) || a.y - b.y || a.x - b.x);
  let parte = 1, reserva = false;
  for (const f of fichas) {
    if (f.tipo === 'Primera parte') { parte = 1; reserva = false; }
    else if (f.tipo === 'Segunda parte') { parte = 2; reserva = false; }
    else if (f.tipo !== 'resp') { reserva = true; if (conf.reservaParte) parte = conf.reservaParte; }
    else {
      let p = parte;
      if (conf.continuo && !reserva) p = f.n > conf.corte ? 2 : 1;
      const k = reserva ? p + 'R' : p;
      if (r[k][f.n] && r[k][f.n] !== f.v) throw new Error(`Plantilla: respuesta duplicada ${k}.${f.n}`);
      r[k][f.n] = f.v;
    }
  }
  return r;
}

export function extraer(clave, conf) {
  const { preguntas, tablas } = parsearCuestionario(textoCuestionario(conf), conf);
  const plantilla = parsearPlantilla(pdftexto(conf.respuestas, '-layout'), conf);
  if (conf.continuo) for (const p of preguntas) if (!p.reserva && p.numero > conf.corte) p.parte = 2;
  const incid = [];
  const salida = preguntas.map((p) => {
    const tabla = plantilla[p.reserva ? p.parte + 'R' : p.parte];
    const sol = tabla[p.numero];
    const num = String(p.numero).padStart(3, '0');
    const id = `${clave}-P${p.parte}-${p.reserva ? 'R' + String(p.numero).padStart(2, '0') : num}`;
    if (!sol) incid.push(`${id}: sin respuesta en plantilla`);
    const letras = Object.keys(p.opciones);
    if (letras.sort().join('') !== 'abcd') incid.push(`${id}: opciones ${letras.join('')}`);
    for (const k of letras) if (!p.opciones[k]) incid.push(`${id}: opción ${k} vacía`);
    if (p.enunciado.length < 8) incid.push(`${id}: enunciado muy corto «${p.enunciado}»`);
    return {
      id, origen: 'oficial',
      examen: { anio: conf.anio, proceso: conf.proceso, llamamiento: conf.llamamiento, modelo: conf.modelo, parte: p.parte, numero: p.numero, reserva: p.reserva },
      plantilla: conf.plantilla,
      estado: sol === 'ANULADA' ? 'anulada' : 'vigente',
      enunciado: p.enunciado, opciones: { a: p.opciones.a, b: p.opciones.b, c: p.opciones.c, d: p.opciones.d },
      correcta: sol === 'ANULADA' ? null : sol ?? null,
      contexto: p.contexto || null, tabla: p.tabla || null,
      // No se barajan si una opción remite a otras («a) y b)», «todas las anteriores») o si las opciones son
      // categorías con letra fija («Marque a) para la categoría A…»).
      no_barajar_opciones: Object.values(p.opciones).some((o) => REFERENCIA_CRUZADA.test(o)) || Object.values(p.opciones).every((o) => /^Categoría [A-D]\.?$/.test(o)),
    };
  });
  const ids = new Set();
  for (const q of salida) { if (ids.has(q.id)) incid.push(`${q.id}: id repetido`); ids.add(q.id); }
  // Recuentos por parte (sin reserva) frente a lo esperado
  for (const parte of [1, 2]) {
    const n = salida.filter((q) => q.examen.parte === parte && !q.examen.reserva).length;
    const nr = salida.filter((q) => q.examen.parte === parte && q.examen.reserva).length;
    const np = Object.keys(plantilla[parte]).length, npr = Object.keys(plantilla[parte + 'R']).length;
    if (n !== conf.esperado[parte] || np !== n) incid.push(`Parte ${parte}: ${n} preguntas, ${np} respuestas (esperadas ${conf.esperado[parte]})`);
    if (nr !== npr) incid.push(`Parte ${parte} reserva: ${nr} preguntas, ${npr} respuestas`);
  }
  const usadas = tablas.map((b) => ({ nombre: b.nombre, pagina: b.pagina, linea: b.linea, filas: b.lineas.length, intro: b.intro ? limpia(b.intro) : null, desde: b.desde ?? null, hasta: b.hasta ?? null,
    preguntas: salida.filter((q) => q.tabla === b.nombre).map((q) => q.id) }));
  return { salida, incid, tablas: usadas };
}

if (process.argv[1] && process.argv[1].endsWith('extraer.mjs')) {
  const args = process.argv.slice(2);
  const claves = Object.keys(EXAMENES).filter((c) => !args.length || args.some((a) => c === a || c.startsWith(a + '-')));
  fs.mkdirSync(SAL, { recursive: true }); fs.mkdirSync(SAL_TABLAS, { recursive: true });
  for (const clave of claves) {
    const conf = EXAMENES[clave];
    const { salida, incid, tablas } = extraer(clave, conf);
    fs.writeFileSync(path.join(SAL, clave + '.json'), JSON.stringify(salida, null, 1));
    fs.writeFileSync(path.join(SAL_TABLAS, clave + '.json'), JSON.stringify(tablas, null, 1));
    const p = (n, r) => salida.filter((q) => q.examen.parte === n && q.examen.reserva === r).length;
    console.log(`${clave}: P1 ${p(1, false)}+${p(1, true)}R · P2 ${p(2, false)}+${p(2, true)}R · anuladas ${salida.filter((q) => q.estado === 'anulada').length} · tablas ${tablas.map((t) => `${t.nombre}(${t.preguntas.length})`).join(', ') || '—'} · no barajar ${salida.filter((q) => q.no_barajar_opciones).length}`);
    console.log(incid.length ? '  INCIDENCIAS:\n  - ' + incid.join('\n  - ') : '  Sin incidencias.');
  }
}
