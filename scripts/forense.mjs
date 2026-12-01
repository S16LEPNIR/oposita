// Análisis forense del banco (mismo criterio que docs/Informe_forense_examenes_Auxiliar_2027.pdf).
// - previsionPregunta(): etiqueta de previsión de cada pregunta («casi_seguro» … «posible»).
// - construirForense(): datos de la sección «Análisis», del 🤓 de cada área y de la leyenda (public/datos/forense.json).

export const TODOS = ['2017-L', '2019-L', '2022-L', '2022-LX', '2022-E', '2022-EX', '2023-L', '2023-E', '2024-L', '2025-LX', '2026-L'];
export const RECIENTES = ['2024-L', '2025-LX', '2026-L'];
export const NOMBRE = { '2017-L': '2017', '2019-L': '2019', '2022-L': '2022 libre', '2022-LX': '2022 libre extr.', '2022-E': '2022 estab.', '2022-EX': '2022 estab. extr.', '2023-L': '2023 libre', '2023-E': '2023 estab.', '2024-L': '2024', '2025-LX': '2025 extr.', '2026-L': '2026' };
const NIVEL = ['posible', 'probable', 'muy_probable', 'casi_seguro'];
const max = (...l) => NIVEL[Math.max(...l.map((x) => NIVEL.indexOf(x)))];
const ex = (p) => (p.examen ? p.id.split('-').slice(0, 2).join('-') : null);

/** Nombre normalizado de la norma citada en una explicación. */
export const nn = (s) => {
  s = s || '';
  if (/^Constituci/.test(s)) return 'Constitución Española';
  if (/Tratado de la Uni/.test(s)) return 'Tratado de la Unión Europea';
  if (/Tratado de Funcionamiento/.test(s)) return 'Tratado de Funcionamiento de la UE';
  if (/RGPD|2016\/679/.test(s)) return 'RGPD (UE) 2016/679';
  if (/2024\/1689/.test(s)) return 'Reglamento (UE) 2024/1689';
  const k = s.match(/(Ley Orgánica|Real Decreto Legislativo|Real Decreto-ley|Real Decreto|Ley|Orden [A-Z]+)\s*(\d+\/\d{4})/);
  return k ? `${k[1]} ${k[2]}` : s.split(',')[0];
};
export const APODO = {
  'Constitución Española': 'CE', 'Ley 39/2015': 'Procedimiento Administrativo Común', 'Ley 40/2015': 'Régimen Jurídico del Sector Público',
  'Real Decreto Legislativo 5/2015': 'TREBEP', 'Ley 47/2003': 'General Presupuestaria', 'Ley 19/2013': 'Transparencia', 'Ley 50/1997': 'del Gobierno',
  'Ley Orgánica 3/2007': 'Igualdad efectiva de mujeres y hombres', 'Real Decreto 208/1996': 'Información administrativa y atención al ciudadano',
  'Real Decreto 1708/2011': 'Sistema Español de Archivos', 'Real Decreto 951/2005': 'Calidad en la AGE', 'Ley Orgánica 6/1985': 'del Poder Judicial',
  'Real Decreto 203/2021': 'Actuación por medios electrónicos', 'Real Decreto 366/2007': 'Accesibilidad de personas con discapacidad',
  'Ley 29/1998': 'Jurisdicción contencioso-administrativa', 'Ley 30/1984': 'Reforma de la Función Pública', 'Real Decreto 364/1995': 'Ingreso y provisión de puestos',
  'Real Decreto 365/1995': 'Situaciones administrativas', 'Ley Orgánica 3/2018': 'Protección de datos (LOPDGDD)', 'Ley Orgánica 2/1979': 'del Tribunal Constitucional',
  'Ley Orgánica 3/1981': 'del Defensor del Pueblo', 'Ley 4/2023': 'Igualdad de las personas trans y LGTBI', 'Ley 15/2022': 'Igualdad de trato y no discriminación',
  'Ley Orgánica 1/2004': 'Violencia de género', 'Real Decreto Legislativo 1/2013': 'Derechos de las personas con discapacidad', 'Real Decreto Legislativo 8/2015': 'LGSS',
};
const BOE = {
  'Constitución Española': 'BOE-A-1978-31229', 'Ley 39/2015': 'BOE-A-2015-10565', 'Ley 40/2015': 'BOE-A-2015-10566', 'Real Decreto Legislativo 5/2015': 'BOE-A-2015-11719',
  'Ley 47/2003': 'BOE-A-2003-21614', 'Ley 19/2013': 'BOE-A-2013-12887', 'Ley 50/1997': 'BOE-A-1997-25336', 'Ley Orgánica 3/2007': 'BOE-A-2007-6115',
  'Ley Orgánica 3/2018': 'BOE-A-2018-16673', 'Ley 29/1998': 'BOE-A-1998-16718', 'Ley Orgánica 6/1985': 'BOE-A-1985-12666', 'Ley Orgánica 2/1979': 'BOE-A-1979-23709',
  'Ley Orgánica 3/1981': 'BOE-A-1981-10325', 'Ley 30/1984': 'BOE-A-1984-17387', 'Real Decreto 366/2007': 'BOE-A-2007-6239', 'Real Decreto 208/1996': 'BOE-A-1996-4997',
  'Real Decreto 1708/2011': 'BOE-A-2011-18541', 'Real Decreto 951/2005': 'BOE-A-2005-14836', 'Real Decreto 364/1995': 'BOE-A-1995-8729', 'Real Decreto 365/1995': 'BOE-A-1995-8730',
  'Real Decreto 203/2021': 'BOE-A-2021-5032', 'Ley 4/2023': 'BOE-A-2023-5366', 'Ley 15/2022': 'BOE-A-2022-11589', 'Ley Orgánica 1/2004': 'BOE-A-2004-21760',
  'Real Decreto Legislativo 1/2013': 'BOE-A-2013-12632', 'Ley 7/1985': 'BOE-A-1985-5392', 'Real Decreto Legislativo 8/2015': 'BOE-A-2015-11724', 'Real Decreto 462/2002': 'BOE-A-2002-10337',
};
const EURLEX = { 'Tratado de la Unión Europea': '12016M/TXT', 'Tratado de Funcionamiento de la UE': '12016E/TXT', 'RGPD (UE) 2016/679': '32016R0679', 'Reglamento (UE) 2024/1689': '32024R1689' };
/** Enlace a la norma (y al artículo, si se conoce) en el BOE consolidado o en EUR-Lex. */
export function enlaceNorma(norma, art) {
  if (BOE[norma]) return `https://www.boe.es/buscar/act.php?id=${BOE[norma]}${art ? `#a${art}` : ''}`;
  if (EURLEX[norma]) return `https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:${EURLEX[norma]}`;
  return null;
}

const etiquetaTema = (tm) => (tm.presencia >= 10 && tm.mediaRec >= 2 ? 'casi_seguro' : tm.presencia >= 8 && tm.mediaRec >= 1 ? 'muy_probable' : tm.mediaRec >= 1 ? 'probable' : 'posible');

// Subtipos de psicotécnicos (mismo orden de prioridad que el informe)
const PS = [['Tablas de datos', (p) => !!p.requiere_imagen], ['Sinónimos', (p) => /sin[oó]nim/i.test(p.enunciado) && !/INCORRECTA|NO tiene/.test(p.enunciado)], ['Antónimos', (p) => /ant[oó]nim/i.test(p.enunciado)], ['Definiciones', (p) => /definici|se corresponde con la palabra/i.test(p.enunciado)], ['Relaciones / intrusa', (p) => /relaci[oó]n|NO pertenece|pareja|par de palabras|SINÓNIMOS es INCORRECTA|NO tiene un significado/i.test(p.enunciado)], ['Ortografía y tildes', (p) => /ortogr|tilde|escrita correctamente/i.test(p.enunciado)], ['Orden alfabético y archivo', (p) => /alfab|caj[oó]n|pasillo|carpeta|armario/i.test(p.enunciado)], ['Codificación binaria', (p) => /equivalencias/i.test(p.enunciado) && /\d{4}/.test(p.enunciado)], ['Valor de letras', (p) => /consonantes may/i.test(p.enunciado)], ['Ecuaciones', (p) => /valor de x|ecuaci/i.test(p.enunciado)], ['Series', (p) => /serie|secuencia|contin[uú]a/i.test(p.enunciado)], ['Operadores', (p) => /operador|combinaci[oó]n de n[uú]meros|operaciones correspondientes/i.test(p.enunciado)], ['Problemas (%, repartos, proporciones)', () => true]];
export const subtipoPs = (p) => PS.find(([, f]) => f(p))[0];
const PROGS = ['Word', 'Excel', 'Access', 'Outlook', 'Windows y Explorador', 'Internet y redes', 'Informática básica'];
export const programa = (p) => /Word/.test(p.enunciado) ? 'Word' : /Excel/.test(p.enunciado) ? 'Excel' : /Access/.test(p.enunciado) ? 'Access' : /Outlook|Teams|OneDrive/.test(p.enunciado) ? 'Outlook' : /Windows|Explorador de archivos|escritorio/i.test(p.enunciado) ? 'Windows y Explorador' : p.tema === 28 ? 'Internet y redes' : 'Informática básica';
const artBase = (p) => String(p.explicacion?.fuente?.articulo ?? '').match(/^(\d+(?: bis| ter)?)/)?.[1] ?? null;
const claveArt = (p) => { const a = artBase(p); return a && p.tipo !== 'psicotecnica' && p.tipo !== 'ofimatica' ? `${nn(p.explicacion.fuente.norma)}|${a}` : null; };

/** Estadísticas base reutilizadas por la previsión y por forense.json. */
function base(preguntas, temario) {
  const ofi = preguntas.filter((p) => p.origen === 'oficial');
  const main = ofi.filter((p) => !p.examen.reserva);
  const temas = temario.temas.map((tm) => {
    const porEx = Object.fromEntries(TODOS.map((e) => [e, main.filter((p) => ex(p) === e && p.tema === tm.numero).length]));
    const rec = RECIENTES.map((e) => porEx[e]), lib = ['2022-L', '2022-LX', '2023-L', ...RECIENTES].map((e) => porEx[e]);
    const r = { ...tm, porEx, total: Object.values(porEx).reduce((a, b) => a + b, 0), presencia: TODOS.filter((e) => porEx[e] > 0).length,
      mediaRec: rec.reduce((a, b) => a + b, 0) / rec.length, min: Math.min(...lib), max: Math.max(...lib) };
    r.puntos = Math.round(r.mediaRec * (tm.bloque === 'I' ? 50 / 60 : 1) * 10) / 10;
    r.etiqueta = etiquetaTema(r);
    return r;
  });
  const arts = new Map(); // clave → preguntas oficiales (incluidas reservas)
  for (const p of ofi) { const k = claveArt(p); if (k) (arts.get(k) ?? arts.set(k, []).get(k)).push(p); }
  const grupos = new Map();
  for (const p of ofi) if (p.grupo_duplicado) (grupos.get(p.grupo_duplicado) ?? grupos.set(p.grupo_duplicado, []).get(p.grupo_duplicado)).push(p);
  const ps = main.filter((p) => p.area === 'P');
  const psRec = Object.fromEntries(PS.map(([n]) => [n, RECIENTES.filter((e) => ps.some((p) => ex(p) === e && subtipoPs(p) === n)).length]));
  return { ofi, main, temas, arts, grupos, ps, psRec };
}

/** Asigna `prevision` a cada pregunta (las generadas traen la suya). */
export function asignarPrevision(preguntas, temario) {
  const b = base(preguntas, temario);
  const temaEt = new Map(b.temas.map((t) => [t.numero, t.etiqueta]));
  for (const p of preguntas) {
    if (p.origen === 'generada') { p.prevision ??= 'probable'; continue; }
    let lvl = 'posible';
    if (p.area === 'P') {
      // Las tablas salen siempre (12 de 30); del resto de subtipos se sabe que caen, no qué pregunta concreta.
      const st = subtipoPs(p), n = b.psRec[st];
      lvl = st === 'Tablas de datos' ? 'casi_seguro' : NIVEL[Math.min(2, n)];
    } else {
      const t = temaEt.get(p.tema) ?? 'posible';
      lvl = t === 'casi_seguro' ? 'muy_probable' : t === 'muy_probable' ? 'probable' : t === 'probable' ? 'probable' : 'posible';
      const k = claveArt(p);
      if (k) {
        const anios = new Set(b.arts.get(k).map((q) => q.examen.anio)).size;
        if (anios >= 3) lvl = 'casi_seguro'; else if (anios === 2) lvl = max(lvl, 'muy_probable');
      }
      if (p.grupo_duplicado) {
        const g = b.grupos.get(p.grupo_duplicado) ?? [];
        const exs = new Set(g.map(ex)), anios = new Set(g.map((q) => q.examen.anio));
        if (anios.size >= 2 && g.some((q) => q.examen.anio >= 2023)) lvl = 'casi_seguro';
        else if (exs.size >= 2) lvl = max(lvl, 'muy_probable');
      }
      if (p.area === 'H' && /Windows 11/.test(p.enunciado)) lvl = max(lvl, 'muy_probable');
    }
    p.prevision = lvl;
  }
}

const DESC = {
  A: 'Constitución de 1978 (estructura, derechos, reforma), Tribunal Constitucional y reforma, Cortes Generales, Poder Judicial y Gobierno (Presidente, Consejo de Ministros). Bloque I, temas 1–5.',
  B: 'Gobierno abierto, Ley de transparencia (publicidad activa y derecho de acceso) y protección de datos. Bloque I, temas 6, 7 y 12.',
  C: 'La Administración General del Estado (Ley 40/2015: órganos centrales y territoriales), Comunidades Autónomas y entidades locales, y la Unión Europea. Bloque I, temas 8–10.',
  D: 'Las leyes de procedimiento común y de régimen jurídico (Leyes 39 y 40/2015): plazos, notificaciones, actos, recursos. Bloque I, tema 11.',
  E: 'Personal funcionario, derechos, deberes, carrera, incompatibilidades y régimen disciplinario (TREBEP y Ley 30/1984), y el presupuesto del Estado (Ley General Presupuestaria). Bloque I, temas 13–15.',
  F: 'Igualdad de mujeres y hombres (LO 3/2007), violencia de género, igualdad LGTBI y discapacidad. Bloque I, tema 16.',
  G: 'Atención al ciudadano, quejas y sugerencias, registro, archivo y administración electrónica. Bloque II, temas 17–20. Es el área que más crece.',
  H: 'Informática básica, Windows 11 y Explorador, Word, Excel, Access y Outlook 365 (con Teams y OneDrive), Internet y asistentes de IA. Bloque II, temas 21–28.',
  P: '30 preguntas de la 1.ª parte. Siempre 2 tablas de datos (12 preguntas) más series, verbales, ortografía, archivo y problemas.',
};
const CONSEJO = {
  A: ['La reforma constitucional (arts. 166–169) cae cada dos años: tres quintos, dos tercios, referéndum y décima parte.', 'Repasa composición y mandato del TC (art. 159) y del CGPJ (art. 122), y el Presidente del TS (art. 123).'],
  B: ['El art. 20 de la Ley 19/2013 (un mes ampliable otro mes, silencio desestimatorio) es fijo.', 'Protección de datos no sale desde 2023: es una apuesta de riesgo, no la descuides del todo.'],
  C: ['El art. 55 de la Ley 40/2015 es la pregunta más repetida de toda la historia del examen (10 veces).', 'Órganos superiores: Ministros y Secretarios de Estado. Subdirectores generales: directivos, pero NO altos cargos.'],
  D: ['Plazos (art. 30 Ley 39/2015), notificaciones (arts. 40–44) y recursos (alzada 1 mes, reposición 1 mes, extraordinario de revisión).'],
  E: ['TREBEP: clases de personal (arts. 8–12), situaciones (art. 85 y ss.) y régimen disciplinario (arts. 95–97).', 'LGP: arts. 28, 40 y 41 se repiten casi literales; las reservas de un año son preguntas del siguiente.', 'Novedad (BOE-435 de 30/11/2026): MUFACE (RDL 4/2000) añade la excedencia temporal de la Ley 14/2011 entre las situaciones que conservan la condición de mutualista (art. 7) y amplía la incapacidad temporal especial de las funcionarias (art. 19, desde el 1-12-2026).'],
  F: ['Art. 6 LO 3/2007 (discriminación directa e indirecta): seis apariciones en cinco convocatorias.', 'Plan de Igualdad de la AGE (art. 64): el Gobierno lo aprueba al inicio de cada legislatura.', 'Novedad (Ley 4/2026): la Ley 39/2006 de dependencia se ha reescrito. Resolución en 3 meses (art. 28), menores de 6 años (DA 13.ª), nuevos servicios (cuidados en viviendas, productos de apoyo) y teleasistencia como derecho. Las reformas recientes suelen caer.'],
  G: ['Pasó de 5–8 preguntas a 10–11 en las últimas convocatorias: es la mejor inversión de la 2.ª parte.', 'RD 208/1996, RD 951/2005 (quejas en 20 días hábiles) y RD 203/2021 (registro electrónico, sede).'],
  H: ['Unas 40 de las 50 preguntas de la 2.ª parte. Cada acierto vale 1 punto directo (frente a 0,83 en la 1.ª).', 'Novedades 2027: Windows 11, Teams, OneDrive y asistentes de IA. Copilot ya salió en 2024.'],
  P: ['Las tablas (12 preguntas) son puntos seguros con método: lee primero las preguntas y luego busca en la tabla.', 'Si dudas entre dos, contesta: con una opción descartada, responder tiene esperanza positiva.'],
};

/** Datos para la sección «Análisis», el 🤓 de cada área y la leyenda. `boe` = secciones del BOE-435 indexadas. */
export function construirForense(preguntas, temario, boe, oposicion) {
  const b = base(preguntas, temario);
  const seccion = new Map(boe.map((s) => [s.seccion, s]));
  const textoArt = (p, a) => {
    const sec = Number(String(p.explicacion?.fuente?.referencia_boe ?? '').match(/§(\d+)/)?.[1]);
    return seccion.get(sec)?.articulos?.[a] ?? null;
  };
  // —— Artículos «fetiche» (≥ 2 apariciones) con texto para la ventana nativa ——
  const articulos = {};
  for (const [k, ps] of b.arts) {
    if (ps.length < 2) continue;
    const [norma, art] = k.split('|');
    const conTexto = ps.find((p) => textoArt(p, art));
    articulos[k] = {
      norma, apodo: APODO[norma] ?? null, art, n: ps.length, anios: [...new Set(ps.map((p) => p.examen.anio))].sort(),
      area: ps[0].area, tema: ps[0].tema, ids: ps.map((p) => p.id), url: enlaceNorma(norma, art.split(' ')[0]),
      texto: conTexto ? textoArt(conTexto, art) : null,
    };
  }
  const rankArt = Object.entries(articulos).sort((a, b) => b[1].n - a[1].n || b[1].anios.length - a[1].anios.length);
  // —— Repetidas (grupos de duplicados) ——
  const repetidas = [...b.grupos.values()].filter((g) => new Set(g.map(ex)).size >= 2)
    .map((g) => ({ area: g[0].area, ids: g.map((p) => p.id).sort(), examenes: [...new Set(g.map((p) => NOMBRE[ex(p)]))], enunciado: g[0].enunciado, respuesta: g[0].opciones[g[0].correcta] ?? null }))
    .sort((a, b) => b.ids.length - a.ids.length);
  // —— Áreas ——
  const areas = {};
  for (const id of Object.keys(temario.areas)) {
    const porEx = Object.fromEntries(TODOS.map((e) => [e, b.main.filter((p) => ex(p) === e && p.area === id).length]));
    const mediaRec = RECIENTES.reduce((s, e) => s + porEx[e], 0) / RECIENTES.length;
    const parte1 = id !== 'G' && id !== 'H';
    const temas = b.temas.filter((t) => t.area === id).sort((x, y) => y.mediaRec - x.mediaRec);
    const normas = {};
    for (const p of b.ofi.filter((p) => p.area === id && p.explicacion?.fuente?.norma && p.tipo !== 'psicotecnica' && p.tipo !== 'ofimatica')) {
      const n = nn(p.explicacion.fuente.norma); (normas[n] ??= { norma: n, apodo: APODO[n] ?? null, n: 0, url: enlaceNorma(n) }).n++;
    }
    areas[id] = {
      descripcion: DESC[id], consejos: CONSEJO[id] ?? [], porEx, mediaRec: Math.round(mediaRec * 10) / 10,
      puntos: Math.round(mediaRec * (parte1 ? 50 / 60 : 1) * 10) / 10, parte: parte1 ? 1 : 2,
      // Del área se sabe que cae: la etiqueta mide cuánto (preguntas por examen en 2024–2026).
      etiqueta: mediaRec >= 6 ? 'casi_seguro' : mediaRec >= 3 ? 'muy_probable' : mediaRec >= 1.5 ? 'probable' : 'posible',
      temas: temas.map((t) => t.numero),
      normas: Object.values(normas).sort((x, y) => y.n - x.n).slice(0, 8),
      articulos: rankArt.filter(([, a]) => a.area === id).slice(0, 10).map(([k]) => k),
      repetidas: repetidas.filter((r) => r.area === id).slice(0, 8),
      programas: id === 'H' ? PROGS.map((g) => ({ nombre: g, porEx: Object.fromEntries(RECIENTES.map((e) => [e, b.main.filter((p) => p.area === 'H' && ex(p) === e && programa(p) === g).length])) })) : null,
      subtipos: id === 'P' ? PS.map(([n]) => ({ nombre: n, porEx: Object.fromEntries(RECIENTES.map((e) => [e, b.ps.filter((p) => ex(p) === e && subtipoPs(p) === n).length])) })) : null,
    };
  }
  // —— Índice del temario: epígrafes, normas y artículos de cada tema ——
  const temas = b.temas.map((t) => {
    const ps = b.ofi.filter((p) => p.tema === t.numero);
    const normas = {};
    for (const p of ps.filter((p) => p.explicacion?.fuente?.norma && p.tipo !== 'ofimatica')) {
      const n = nn(p.explicacion.fuente.norma); (normas[n] ??= { norma: n, apodo: APODO[n] ?? null, n: 0, url: enlaceNorma(n) }).n++;
    }
    return {
      numero: t.numero, bloque: t.bloque, area: t.area, titulo: t.titulo, etiqueta: t.etiqueta, porEx: t.porEx, total: t.total,
      presencia: t.presencia, mediaRec: Math.round(t.mediaRec * 10) / 10, min: t.min, max: t.max, puntos: t.puntos,
      epigrafes: t.titulo.split(/\.\s+(?=[A-ZÁÉÍÓÚ¿])/).map((s) => s.replace(/\.$/, '').trim()).filter(Boolean),
      normas: Object.values(normas).sort((x, y) => y.n - x.n).slice(0, 5),
      articulos: rankArt.filter(([, a]) => a.tema === t.numero).slice(0, 6).map(([k]) => k),
    };
  });
  // —— Curiosidades y datos prácticos ——
  const conResp = b.main.filter((p) => p.correcta);
  const letras = { a: 0, b: 0, c: 0, d: 0 }; for (const p of conResp) letras[p.correcta]++;
  const masLarga = (p) => { const l = Object.entries(p.opciones).map(([k, v]) => [k, v.length]).sort((x, y) => y[1] - x[1]); return l[0][1] > l[1][1] ? l[0][0] : null; };
  const conLarga = conResp.filter(masLarga);
  const largaPct = Math.round((conLarga.filter((p) => masLarga(p) === p.correcta).length / conLarga.length) * 1000) / 10;
  const ej = oposicion.ejercicio;
  return {
    generado: new Date().toISOString().slice(0, 10),
    examenes: TODOS.map((e) => ({ clave: e, nombre: NOMBRE[e] })), recientes: RECIENTES,
    criterio: 'Casi seguro: el artículo o la pregunta ya ha caído en 3 o más años, o se ha repetido tal cual desde 2023. Muy probable: ha caído en 2 años o su tema sale en casi todos los exámenes. Probable: tema con al menos 1 pregunta de media en 2024–2026. Posible: el resto.',
    areas, temas, articulos, repetidas: repetidas.slice(0, 30),
    curiosidades: { letras, total: conResp.length, largaPct },
    practicos: [
      { t: 'Estructura', d: `Un único ejercicio de ${ej.minutos} minutos en dos partes. 1.ª parte: 30 preguntas del bloque I + 30 psicotécnicos (+5 de reserva). 2.ª parte: 50 preguntas del bloque II (+5 de reserva).` },
      { t: 'Cuánto vale cada acierto', d: 'Cada parte se califica de 0 a 50 (mínimo 25 para aprobarla). En la 1.ª parte hay 60 preguntas: cada acierto ≈ 0,83 puntos. En la 2.ª hay 50: cada acierto ≈ 1 punto. Una pregunta de ofimática vale un 20 % más que una de Constitución.' },
      { t: 'Penalización', d: 'Cada fallo resta 1/3 de acierto; en blanco no resta. Tres fallos anulan un acierto.' },
      { t: '¿Arriesgar o dejar en blanco?', d: 'A ciegas entre 4 opciones la esperanza es 0 (ni ganas ni pierdes de media). Si descartas una, responder ya compensa (+0,11 por pregunta); si descartas dos, mucho más (+0,33).' },
      { t: 'Hay que aprobar las dos partes', d: 'Se exige un mínimo de 25 sobre 50 en cada parte por separado. Una 2.ª parte brillante no salva una 1.ª suspendida.' },
      { t: 'Desempate', d: 'En caso de empate manda la nota de la 2.ª parte: otra razón para dominar ofimática y actividad administrativa.' },
      { t: 'Las reservas cuentan', d: 'Sustituyen a las anuladas, y el tribunal reutiliza reservas de años anteriores como preguntas ordinarias (2023 → 2025 y 2023 → 2024).' },
      { t: 'La opción más larga no es una pista', d: `Solo es la correcta en el ${String(largaPct).replace('.', ',')} % de los casos (menos que al azar, 25 %). Las letras correctas están repartidas: a ${letras.a}, b ${letras.b}, c ${letras.c}, d ${letras.d}.` },
      { t: 'Versiones', d: 'Windows 11 y Microsoft 365 de escritorio. Nuevos en 2027: Teams y OneDrive (con Outlook) y «asistentes de IA en el puesto de trabajo, uso responsable y riesgos» (con Internet).' },
    ],
  };
}
