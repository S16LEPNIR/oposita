// «Mi Temario»: convierte el Código electrónico BOE-435 (edición vigente) en public/datos/manual.json.
//  - Criba: fuera portada, sumario, índice sistemático, introducción de relleno, preámbulos/exposiciones de motivos,
//    fórmulas de promulgación y firma, «Redacción anterior» y anexos.
//  - Prioridad de cada página con el criterio forense (forense.json): artículos que han caído + peso del tema.
//  - Subrayado previo («IA»): frases curadas en los apuntes y la frase del artículo que contiene la respuesta de cada
//    pregunta oficial que lo cita.
//  - Iconos: artículo fetiche, novedad respecto a la edición anterior y avisos de «manual insuficiente» con enlace a la ley.
// Uso: node scripts/manual.mjs   (tras construir_datos.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extraerTexto, paginas as trocear } from './manual_parse.mjs';
import { nn, enlaceNorma } from './forense.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PDF = path.join(RAIZ, 'recursos/normativa/BOE-435_Normativa_ingreso_Cuerpo_General_Auxiliar_AGE_2026-11-30.pdf');
const PDF_ANTERIOR = path.join(RAIZ, 'recursos/normativa/BOE-435_Normativa_ingreso_Cuerpo_General_Auxiliar_AGE_2026-05-20.pdf');
const DATOS = path.join(RAIZ, 'public/datos');
const leer = (f) => JSON.parse(fs.readFileSync(path.join(DATOS, f), 'utf8'));

const NIVEL = ['posible', 'probable', 'muy_probable', 'casi_seguro'];
const maxN = (...l) => NIVEL[Math.max(...l.map((x) => NIVEL.indexOf(x)))];
const bajar = (p, n = 1) => NIVEL[Math.max(0, NIVEL.indexOf(p) - n)];
const sinEsp = (s) => s.replace(/[\s\u00a0]+/g, '').replace(/[«»"“”]/g, '').toLowerCase();
const ROMANO = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12, XIII: 13, XIV: 14, XV: 15, XVI: 16 };
const ROMANO_INV = Object.fromEntries(Object.entries(ROMANO).map(([k, v]) => [v, k]));

/** Sumario: § → { tema, grupo, titulo, pagina }. */
function sumario(texto) {
  const ini = texto.indexOf('SUMARIO');
  const fin = texto.indexOf('ÍNDICE SISTEMÁTICO');
  const lineas = texto.slice(ini, fin).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const out = {};
  let tema = null, grupo = null, buf = null;
  const cerrar = () => {
    if (!buf) return;
    const m = buf.match(/^§\s*(\d+)\.\s+(.+?)[\s.]*?(\d+)$/);
    if (m) out[m[1]] = { tema, grupo, titulo: m[2].replace(/[ .]+$/, '').replace(/\s+/g, ' '), pagina: Number(m[3]) };
    buf = null;
  };
  for (const l of lineas) {
    if (/^–\s*[IVXL]+\s*–$/.test(l) || /^NORMATIVA PARA INGRESO/.test(l) || l === 'SUMARIO' || l === 'ADMINISTRACIÓN DEL ESTADO') continue;
    const r = l.match(/^([IVX]+)\.\s+(.+)$/);
    if (r && ROMANO[r[1]]) { cerrar(); tema = ROMANO[r[1]]; grupo = null; continue; }
    const g = l.match(/^([A-Z])\)\s+(.+)$/);
    if (g) { cerrar(); grupo = `${g[1]}) ${g[2]}`; continue; }
    if (/^§\s*\d+\./.test(l)) { cerrar(); buf = l; if (/\d+$/.test(l)) cerrar(); continue; }
    if (buf) { buf += ' ' + l; if (/\.\s*\d+$|\s\d+$/.test(l)) cerrar(); continue; }
    // continuación del título de un grupo en mayúsculas (p. ej. «DE LOS DERECHOS DIGITALES»)
    if (grupo && l === l.toUpperCase()) grupo += ' ' + l;
  }
  cerrar();
  return out;
}

const RE_META = /«BOE»|Referencia:\s*BOE-A|Última modificación/;
const RE_FIRMA = /^(Por tanto,? [Mm]ando|Madrid, \d|Dado en|FELIPE R\.|JUAN CARLOS R\.|El Presidente del Gobierno,|La Presidenta del Gobierno,|La Ministra |El Ministro |La Vicepresidenta |El Vicepresidente |Palacio de )/;
const RE_PROMUL = /^(DON JUAN CARLOS I|JUAN CARLOS I|FELIPE VI|A todos los que la presente|Sabed:|Que las Cortes|SABED:)/;
const RE_ESTRUCT = /^(TÍTULO|TITULO|CAPÍTULO|CAPITULO|LIBRO|Artículo|Disposici[oó]n|DISPOSICI|REGLAMENTO|Sección|SECCIÓN)/;
const RE_PREAMB = /^(PREÁMBULO|Preámbulo|EXPOSICIÓN DE MOTIVOS|Exposición de motivos)/;

export function construirManual({ forense, preguntas, apuntes, temario, verbose = false }) {
  const texto = extraerTexto(PDF);
  const sum = sumario(texto);
  const brutas = trocear(texto).filter((p) => typeof p.num === 'number');
  // Edición anterior: texto plano por sección para marcar novedades
  const anterior = {};
  if (fs.existsSync(PDF_ANTERIOR)) {
    for (const p of trocear(extraerTexto(PDF_ANTERIOR)).filter((p) => typeof p.num === 'number')) {
      anterior[p.seccion] = (anterior[p.seccion] ?? '') + sinEsp(p.parrafos.map((q) => q.t).join(''));
    }
  }

  // —— Secciones ——
  const secciones = {};
  for (const p of brutas) {
    if (!p.seccion || secciones[p.seccion]) continue;
    const s = sum[p.seccion] ?? {};
    const textoIni = p.parrafos.map((q) => q.t).join(' ');
    const ref = textoIni.match(/Referencia:\s*(BOE-A-\d{4}-\d+)/)?.[1] ?? null;
    const modif = textoIni.match(/Última modificación:\s*([^R]+?)\s*Referencia/)?.[1]?.trim() ?? null;
    const titulo = s.titulo ?? p.cabecera ?? `§ ${p.seccion}`;
    secciones[p.seccion] = {
      s: p.seccion, tema: s.tema ?? null, grupo: s.grupo ?? null, titulo: titulo.replace(/\.?\s*\[Inclusión parcial\]/, ''),
      parcial: /Inclusión parcial/.test(titulo), norma: p.seccion === 1 ? null : nn(titulo), ref, modif,
      url: ref ? `https://www.boe.es/buscar/act.php?id=${ref}` : null,
    };
  }
  // CE: la referencia está en cada portadilla; normas sin referencia se completan con la de otra sección de la misma norma
  for (const s of Object.values(secciones)) if (!s.url && s.norma) {
    const o = Object.values(secciones).find((x) => x.norma === s.norma && x.url);
    if (o) { s.ref = o.ref; s.url = o.url; }
  }

  // —— Criba ——
  const temaDe = (sec) => secciones[sec]?.tema ?? null;
  const fuera = { portada: 0, preambulo: 0, firma: 0, redaccion: 0, anexo: 0, intro: 0, meta: 0 };
  const paginas = [];
  let estadoSec = null, enPreambulo = false, enRedaccion = false, enAnexo = false, artActual = null, pendienteTit = null;
  for (const p of brutas) {
    if (p.seccion !== estadoSec) { estadoSec = p.seccion; enPreambulo = p.seccion !== 1; enAnexo = false; artActual = null; }
    if (p.seccion === 1 && p.num !== 2) { fuera.intro++; continue; }
    const sec = secciones[p.seccion];
    const out = [];
    for (let i = 0; i < p.parrafos.length; i++) {
      const q = p.parrafos[i];
      let t = q.t;
      // portadilla
      if (q.k === 'tit' && /^§\s*\d+$/.test(t)) { fuera.meta++; continue; }
      if (RE_META.test(t)) { fuera.meta++; continue; }
      if (out.length === 0 && i < 4 && p.parrafos.some((x) => /^§\s*\d+$/.test(x.t)) && q.k === 'p' && !RE_ESTRUCT.test(t) && !RE_PREAMB.test(t) && i <= 2) { fuera.meta++; continue; } // título de la norma en la portadilla
      if (enRedaccion) { fuera.redaccion++; if (/["”»]\.?$/.test(t)) enRedaccion = false; continue; }
      if (/^Redacción anterior:?/.test(t)) { fuera.redaccion++; enRedaccion = !/["”»]\.?$/.test(t.replace(/^Redacción anterior:?\s*/, '')) || t.length < 25; continue; }
      if (RE_FIRMA.test(t) || RE_PROMUL.test(t)) { fuera.firma++; continue; }
      if (q.k === 'h' && /^(ANEXO|Anexo\s)/.test(t) && p.seccion !== 54) { enAnexo = true; }
      if (enAnexo) { if (q.k === 'h' && !/^(ANEXO|Anexo)/.test(t) && RE_ESTRUCT.test(t)) enAnexo = false; else { fuera.anexo++; continue; } }
      if (enPreambulo) {
        const esPreambCE = p.seccion === 2 && (RE_PREAMB.test(t) || (out.length && out[out.length - 1].pre));
        if (q.k === 'h' && RE_ESTRUCT.test(t)) enPreambulo = false;
        else if (q.k === 'elip') { enPreambulo = false; }
        else if (/^DISPONGO:?$/.test(t)) { fuera.preambulo++; continue; }
        else if (esPreambCE && t === 'CONSTITUCIÓN') continue;
        else if (esPreambCE) { out.push({ k: q.k === 'h' ? 'h' : 'p', n: q.n ?? 0, t, pre: true }); continue; }
        else { fuera.preambulo++; continue; }
      } else if (q.k === 'h' && RE_PREAMB.test(t) && p.seccion !== 2) { enPreambulo = true; fuera.preambulo++; continue; }
      if (q.k === 'p' && t === 'CONSTITUCIÓN') continue;
      // subtítulo centrado tras TÍTULO/CAPÍTULO → se une al encabezado
      if (q.k === 'tit') {
        const prev = out[out.length - 1];
        if (prev && prev.k === 'h' && prev.n <= 2) { prev.t += (/\b(de|del|la|las|los|el|y|e|en|a|al|para|por|con)$/i.test(prev.t) || /^[a-zñáéíóú]/.test(t) ? ' ' : ' · ') + t; continue; }
        if (/^(CONSTITUCIÓN|REGLAMENTO)/.test(t) || t.length > 3) { out.push({ k: 'h', n: 2, t }); continue; }
        continue;
      }
      const o = { k: q.k, t };
      if (q.k === 'h') {
        o.n = q.n;
        const m = t.match(/^Artículo\s+(\d+(?:\s*(?:bis|ter|quater|quáter))?)\b/);
        if (m) artActual = m[1].replace(/\s+/, ' ');
        else if (/^Artículo único/.test(t)) artActual = 'único';
        else if (q.n <= 2 || /^Disposici/.test(t)) artActual = null;
        if (artActual) o.a = artActual;
        if (/^Disposici[oó]n/.test(t)) o.n = 3;
      } else if (artActual && q.k === 'p') o.a = artActual;
      if (q.k === 'p' && /^(Téngase en cuenta|Se declara|Véase|Redacción según)/.test(t)) o.k = 'nota';
      out.push(o);
    }
    // limpia elisiones duplicadas y elisiones al principio de sección
    if (p.seccion === 1) out.forEach((x, i) => { if (x.k === 'h') { x.k = i === 0 ? 'h' : 'p'; x.n = 1; } });
    const limpio = out.filter((x, i) => !(x.k === 'elip' && out[i - 1]?.k === 'elip'));
    if (!limpio.some((x) => x.k !== 'elip')) { fuera.portada++; continue; }
    paginas.push({ n: p.num, s: p.seccion, tema: temaDe(p.seccion), par: limpio.map(({ pre, ...x }) => x) });
  }

  // —— Forense: artículos que han caído ——
  const oficiales = preguntas.filter((q) => q.origen === 'oficial' && q.estado === 'vigente' && q.correcta && q.explicacion?.fuente?.norma);
  const artBase = (a) => String(a ?? '').match(/^(\d+(?: bis| ter)?)/)?.[1] ?? null;
  const nivelArt = (k) => {
    const a = forense.articulos[k];
    if (!a) return null;
    return a.n >= 3 || a.anios.length >= 3 ? 'casi_seguro' : a.n === 2 || a.anios.length === 2 ? 'muy_probable' : 'probable';
  };
  const temaEt = Object.fromEntries(forense.temas.map((t) => [t.numero, t.etiqueta]));
  const secConPreg = new Set();
  for (const p of paginas) for (const q of p.par) if (q.a && forense.articulos[`${secciones[p.s].norma}|${q.a}`]) secConPreg.add(p.s);

  // índice de párrafos por norma|artículo
  const porArt = new Map();
  paginas.forEach((p, pi) => p.par.forEach((q, qi) => {
    if (!q.a || !secciones[p.s].norma) return;
    const k = `${secciones[p.s].norma}|${q.a}`;
    (porArt.get(k) ?? porArt.set(k, []).get(k)).push([pi, qi]);
  }));

  // —— Subrayado previo ——
  const marcar = (pi, qi, ini, fin, motivo, ids = []) => {
    const q = paginas[pi].par[qi];
    if (fin - ini < 8) return;
    q.ia ??= [];
    const ya = q.ia.find((r) => !(fin <= r[0] || ini >= r[1]));
    if (ya) { ya[0] = Math.min(ya[0], ini); ya[1] = Math.max(ya[1], fin); if (!ya[2].includes(motivo)) ya[2] += ` · ${motivo}`; for (const id of ids) if (!ya[3].includes(id)) ya[3].push(id); return; }
    q.ia.push([ini, fin, motivo, [...ids]]);
  };
  let nMarcas = 0, nRespuestas = 0;
  // (a) frases curadas en los apuntes (bloques «art» con marcas literales)
  const largo = { CE: 'Constitución Española' };
  for (const tm of Object.values(apuntes.temas)) for (const b of tm.bloques) {
    if (b.t !== 'art' || !b.marcas) continue;
    const norma = nn(b.norma ?? largo[b.n] ?? b.n);
    const lista = porArt.get(`${norma}|${b.a}`);
    if (!lista) continue;
    for (const m of b.marcas) {
      for (const [pi, qi] of lista) {
        const t = paginas[pi].par[qi].t;
        const i = t.indexOf(m);
        if (i >= 0) { marcar(pi, qi, i, i + m.length, 'Clave de los apuntes'); nMarcas++; break; }
      }
    }
  }
  // (b) la frase del artículo que contiene la respuesta correcta de cada pregunta oficial
  const palabras = (s) => (s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-zñ0-9]{3,}/g) ?? []).filter((w) => !VACIAS.has(w));
  for (const q of oficiales) {
    const norma = nn(q.explicacion.fuente.norma);
    const a = artBase(q.explicacion.fuente.articulo);
    if (!a) continue;
    const lista = porArt.get(`${norma}|${a}`);
    if (!lista) continue;
    const apartado = String(q.explicacion.fuente.articulo).match(/^\d+(?: bis| ter)?\.(\d+)/)?.[1];
    const objetivo = new Set(palabras(q.opciones[q.correcta]));
    const extra = new Set(palabras(q.enunciado));
    if (!objetivo.size) continue;
    let mejor = null;
    for (const [pi, qi] of lista) {
      const par = paginas[pi].par[qi];
      if (par.k !== 'p') continue;
      for (const [ini, fin] of frases(par.t)) {
        const w = new Set(palabras(par.t.slice(ini, fin)));
        let hit = 0; for (const x of objetivo) if (w.has(x)) hit++;
        let ctx = 0; for (const x of extra) if (w.has(x)) ctx++;
        const bonus = apartado && par.t.startsWith(apartado + '.') ? 0.15 : 0;
        const sc = hit / objetivo.size + Math.min(0.3, ctx / 40) + bonus;
        if (hit && (!mejor || sc > mejor.sc)) mejor = { sc, pi, qi, ini, fin, hit };
      }
    }
    if (mejor && (mejor.hit / objetivo.size >= 0.6 || (objetivo.size <= 2 && mejor.hit === objetivo.size))) {
      marcar(mejor.pi, mejor.qi, mejor.ini, mejor.fin, `Respuesta de examen ${q.examen.anio}`, [q.id]);
      nRespuestas++;
    }
  }

  // —— Novedades respecto a la edición anterior ——
  let nNov = 0;
  for (const p of paginas) for (const q of p.par) {
    if (q.k === 'elip' || !anterior[p.s]) continue;
    if (q.t.length < 25) continue;
    if (!q.t.split(' · ').every((parte) => anterior[p.s].includes(sinEsp(parte)))) { q.nov = 1; nNov++; }
  }

  // —— Fetiche y prioridad de página ——
  for (const p of paginas) {
    const sec = secciones[p.s];
    const base = p.tema ? bajar(temaEt[p.tema] ?? 'probable', secConPreg.has(p.s) ? 1 : 2) : 'posible';
    let pv = base;
    for (const q of p.par) {
      if (q.k !== 'h' || !q.a || !sec.norma) continue;
      const k = `${sec.norma}|${q.a}`;
      const nv = nivelArt(k);
      if (!nv) continue;
      const fa = forense.articulos[k];
      q.f = { n: fa.n, anios: fa.anios, pv: nv };
      pv = maxN(pv, nv);
    }
    // un artículo que empezó en la página anterior también cuenta
    const primero = p.par.find((q) => q.a);
    if (primero && primero.k !== 'h' && sec.norma) { const nv = nivelArt(`${sec.norma}|${primero.a}`); if (nv) pv = maxN(pv, nv); }
    p.pv = pv;
    if (p.par.some((q) => q.nov)) p.nov = 1;
  }

  // —— Avisos «manual insuficiente» ——
  const presentes = new Set(porArt.keys());
  const faltan = new Map(); // norma → Map(art → {anios, n, url})
  for (const q of oficiales) {
    if (!q.tema || q.tema > 16) continue;
    const norma = nn(q.explicacion.fuente.norma);
    const a = artBase(q.explicacion.fuente.articulo);
    const k = a ? `${norma}|${a}` : null;
    if (k && presentes.has(k)) continue;
    const m = faltan.get(norma) ?? faltan.set(norma, { tema: q.tema, arts: new Map() }).get(norma);
    const clave = a ?? '—';
    const e = m.arts.get(clave) ?? m.arts.set(clave, { anios: new Set(), n: 0 }).get(clave);
    e.anios.add(q.examen.anio); e.n++;
  }
  const avisos = [];
  const normasManual = new Set(Object.values(secciones).map((s) => s.norma).filter(Boolean));
  const URL_EXTRA = {
    'Ley 30/1984': enlaceNorma('Ley 30/1984'),
    'Tratado de la Unión Europea': enlaceNorma('Tratado de la Unión Europea'),
    'Tratado de Funcionamiento de la UE': enlaceNorma('Tratado de Funcionamiento de la UE'),
    'RGPD (UE) 2016/679': enlaceNorma('RGPD (UE) 2016/679'),
  };
  for (const [norma, { tema, arts }] of faltan) {
    const lista = [...arts.entries()].filter(([a]) => a !== '—').sort((x, y) => parseInt(x[0]) - parseInt(y[0]));
    const sinArt = arts.get('—');
    const urlNorma = Object.values(secciones).find((s) => s.norma === norma)?.url ?? enlaceNorma(norma) ?? URL_EXTRA[norma] ?? null;
    const items = lista.map(([a, e]) => ({ a, anios: [...e.anios].sort(), url: urlNorma && urlNorma.includes('boe.es') ? `${urlNorma}#a${a.replace(' ', '')}` : urlNorma }));
    if (normasManual.has(norma)) {
      // se coloca en la elisión «[...]» donde iría el artículo
      for (const it of items) {
        const num = parseInt(it.a);
        let destino = null;
        let ultimo = null;
        paginas.forEach((p, pi) => {
          if (secciones[p.s].norma !== norma) return;
          p.par.forEach((q, qi) => {
            if (q.k === 'h' && q.a && parseInt(q.a) < num) ultimo = [pi, qi];
            if (q.k === 'elip' && ultimo && !destino) {
              const [lp, lq] = ultimo;
              if (pi > lp || (pi === lp && qi > lq)) destino = [pi, qi];
            }
          });
          if (destino) return;
        });
        if (!destino) { // primera elisión de la norma
          paginas.some((p, pi) => secciones[p.s].norma === norma && p.par.some((q, qi) => q.k === 'elip' && (destino = [pi, qi])));
        }
        if (!destino) { const pi = paginas.findIndex((p) => secciones[p.s].norma === norma); if (pi < 0) continue; destino = [pi, 0]; }
        const q = paginas[destino[0]].par[destino[1]];
        q.av ??= { norma, url: urlNorma, items: [] };
        q.av.items.push(it);
      }
    } else {
      avisos.push({ tema, norma, url: urlNorma, items, sinArticulo: sinArt ? { n: sinArt.n, anios: [...sinArt.anios].sort() } : null });
    }
  }
  // avisos de normas ausentes → primera página del tema
  for (const av of avisos) {
    const p = paginas.find((x) => x.tema === av.tema);
    if (!p) continue;
    (p.avisos ??= []).push(av);
  }

  // —— Temas ——
  const temas = temario.temas.filter((t) => t.bloque === 'I').map((t) => ({
    n: t.numero, area: t.area, titulo: t.titulo, pv: temaEt[t.numero] ?? 'probable', romano: ROMANO_INV[t.numero],
    secciones: Object.values(secciones).filter((s) => s.tema === t.numero).map((s) => s.s),
  }));
  // Tema 10 (UE) no está en el Código: página propia con enlaces
  const t10 = temas.find((t) => t.n === 10);
  const avUE = avisos.filter((a) => a.tema === 10);
  if (t10) {
    const idx = paginas.findIndex((p) => (p.tema ?? 0) > 10);
    paginas.splice(idx, 0, { n: 'UE', s: 0, tema: 10, pv: t10.pv, virtual: true, par: [
      { k: 'h', n: 1, t: 'X. LA UNIÓN EUROPEA' },
      { k: 'p', t: 'El Código BOE-435 no incluye las normas de este tema: remite al «Repertorio de Derecho de la Unión Europea» del BOE y a la web del Ministerio de Hacienda. Estudia las instituciones (Consejo Europeo, Consejo, Parlamento Europeo, Comisión Europea y Tribunal de Justicia de la UE) directamente en los Tratados.' },
    ], avisos: avUE.length ? avUE : [{ tema: 10, norma: 'Tratado de la Unión Europea', url: URL_EXTRA['Tratado de la Unión Europea'], items: [] }] });
  }
  const indice = [];
  paginas.forEach((p, pi) => p.par.forEach((q, qi) => { if (q.k === 'h') indice.push([pi, qi]); }));

  const res = {
    edicion: texto.match(/Edición actualizada a ([^\n]+)/)?.[1]?.trim() ?? '',
    convocatoria: texto.match(/Resolución de \d+ de \w+ de \d{4}, de la Secretaría de Estado de Función\s+Pública/)?.[0]?.replace(/\s+/g, ' ') ?? null,
    generado: new Date().toISOString().slice(0, 10),
    criterio: forense.criterio,
    temas,
    secciones: Object.values(secciones).filter((s) => s.s !== 1),
    paginas,
  };
  const stats = { originales: brutas.length, finales: paginas.filter((p) => !p.virtual).length, fuera, nMarcas, nRespuestas, nNov, avisosNormas: avisos.length,
    avisosElision: paginas.reduce((t, p) => t + p.par.filter((q) => q.av).length, 0), indice: indice.length };
  if (verbose) console.log(stats);
  return { manual: res, stats };
}

/** Rangos [ini, fin) de frases de un párrafo (sin el número de apartado inicial). */
function frases(t) {
  const out = [];
  const pre = t.match(/^(\d+\.(?:º)?|[a-zñ]\)|\d+\.ª)\s+/)?.[0].length ?? 0;
  let ini = pre;
  const re = /(?<=[.;:])\s+(?=[A-ZÁÉÍÓÚÑ¿«(]|[a-zñ]\)\s|\d+\.ª?\s)/g;
  let m;
  while ((m = re.exec(t))) { if (m.index - ini > 10) out.push([ini, m.index]); ini = m.index + m[0].length; }
  if (t.length - ini > 0) out.push([ini, t.length]);
  // frases muy largas: no se parten más (se subraya la frase entera)
  return out;
}
const VACIAS = new Set(['los', 'las', 'del', 'que', 'por', 'con', 'una', 'uno', 'para', 'sus', 'sin', 'como', 'mas', 'este', 'esta', 'esto', 'ese', 'esa', 'son', 'ser', 'sera', 'seran', 'cual', 'todo', 'toda', 'todos', 'todas', 'entre', 'sobre', 'cuando', 'desde', 'hasta', 'otra', 'otro', 'otras', 'otros', 'dicha', 'dicho', 'segun', 'caso', 'ley', 'articulo', 'han', 'hay', 'nos', 'ante']);

if (process.argv[1] && process.argv[1].endsWith('manual.mjs')) {
  const { manual, stats } = construirManual({ forense: leer('forense.json'), preguntas: leer('preguntas.json'), apuntes: leer('apuntes.json'), temario: leer('temario.json'), verbose: true });
  fs.writeFileSync(path.join(DATOS, 'manual.json'), JSON.stringify(manual));
  fs.writeFileSync(path.join(RAIZ, 'scripts/datos/manual_stats.json'), JSON.stringify(stats, null, 1));
  console.log(`manual.json: ${manual.paginas.length} páginas, ${(fs.statSync(path.join(DATOS, 'manual.json')).size / 1e6).toFixed(2)} MB`);
}
