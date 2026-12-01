// Convierte el Código electrónico BOE-435 (PDF) en páginas estructuradas (párrafos y encabezados).
// Usa `pdftotext -layout` (Git for Windows lo trae en /mingw64/bin) y reconstruye los párrafos por sangría.
import { execFileSync } from 'node:child_process';

const RE_ENC = /^(Artículo\s+\d+(\s*(bis|ter|quater))?\.?|Artículo único|Artículo\s+\d+\.?\s*$|TÍTULO\s|TITULO\s|CAPÍTULO\s|CAPITULO\s|Sección\s+\d|SECCIÓN\s|Subsección\s|LIBRO\s|Disposici[oó]n (adicional|transitoria|derogatoria|final)|DISPOSICIONES|Disposiciones (adicionales|transitorias|derogatorias|finales)|ANEXO|Anexo\s+[IVX\d]|PREÁMBULO|Preámbulo|EXPOSICIÓN DE MOTIVOS|Exposición de motivos|REGLAMENTO\s|PARTE\s)/;

/** Nivel de encabezado: 1 = Título/Libro, 2 = Capítulo/Sección, 3 = artículo/disposición. */
export function nivelEncabezado(t) {
  if (/^(LIBRO|TÍTULO|TITULO|PREÁMBULO|Preámbulo|EXPOSICIÓN|Exposición|ANEXO|Anexo|REGLAMENTO|PARTE|DISPOSICIONES|Disposiciones (adicionales|transitorias|derogatorias|finales))/.test(t)) return 1;
  if (/^(CAPÍTULO|CAPITULO|Sección|SECCIÓN|Subsección)/.test(t)) return 2;
  if (RE_ENC.test(t)) return 3;
  return 0;
}

export function extraerTexto(pdf) {
  return execFileSync('pdftotext', ['-enc', 'UTF-8', '-layout', pdf, '-'], { maxBuffer: 1 << 28 }).toString('utf8');
}

const indent = (l) => l.match(/^ */)[0].length;

/**
 * Devuelve [{ idx, num (página impresa, número o romano), seccion (§), cabecera, parrafos: [{t, k:'p'|'h'|'elip'|'tit', n?}] }]
 */
export function paginas(texto) {
  const crudas = texto.split('\f');
  const out = [];
  let seccion = null;
  crudas.forEach((raw, idx) => {
    let lineas = raw.split(/\r?\n/);
    // Pie: "– 9 –" / "– XLVII –"
    let num = null;
    for (let i = lineas.length - 1; i >= 0; i--) {
      const t = lineas[i].trim();
      if (!t) continue;
      const m = t.match(/^–\s*([0-9IVXLC]+)\s*–$/);
      if (m) { num = /^\d+$/.test(m[1]) ? Number(m[1]) : m[1]; lineas = lineas.slice(0, i); }
      break;
    }
    // Cabecera: título del código y "§ N Título"
    const cuerpo = [];
    let cabecera = null;
    let i = 0;
    for (; i < Math.min(lineas.length, 6); i++) {
      const t = lineas[i].trim();
      if (!t || /^NORMATIVA PARA INGRESO/.test(t) || /^ADMINISTRACIÓN DEL ESTADO$/.test(t)) continue;
      const m = t.match(/^§\s*(\d+)\s+(.+)$/);
      if (m) { seccion = Number(m[1]); cabecera = m[2]; i++; }
      break;
    }
    for (; i < lineas.length; i++) cuerpo.push(lineas[i]);
    // Portadilla de sección: "§ 10" sola
    const solo = cuerpo.find((l) => l.trim());
    const mPort = solo?.trim().match(/^§\s*(\d+)$/);
    if (mPort) seccion = Number(mPort[1]);
    const noVacias = cuerpo.filter((l) => l.trim());
    const ind = noVacias.map(indent);
    // sangría base = la más frecuente entre las pequeñas
    const frec = {};
    ind.forEach((x) => { frec[x] = (frec[x] ?? 0) + 1; });
    const base = Number(Object.entries(frec).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0);
    const pars = [];
    let actual = null;
    const cerrar = () => { if (actual) { actual.t = actual.t.replace(/\s+/g, ' ').trim(); if (actual.t) pars.push(actual); } actual = null; };
    for (const l of cuerpo) {
      const t = l.trim();
      if (!t) continue;
      if (t === '[...]') { cerrar(); pars.push({ k: 'elip', t: '[...]' }); continue; }
      const sg = indent(l);
      const centrado = sg > base + 20;
      const enc = nivelEncabezado(t) > 0 && !(actual && actual.k === 'p' && /[a-záéíóúñ,]$/.test(actual.t) && /^Artículo/.test(t) && !/^Artículo\s+\d+[\w ]*\.(\s|$)/.test(t));
      if (enc) { cerrar(); actual = { k: 'h', n: nivelEncabezado(t), t }; continue; }
      if (centrado) {
        if (actual && actual.k === 'tit') { actual.t += ' ' + t; continue; }
        cerrar(); actual = { k: 'tit', t }; continue;
      }
      if (sg >= base + 3 || !actual || actual.k === 'tit' || actual.k === 'elip') {
        // nueva línea sangrada = nuevo párrafo; salvo que el encabezado de artículo continúe (título largo)
        if (actual && actual.k === 'h' && actual.n === 3 && !/\.$/.test(actual.t) && sg < base + 3) { actual.t += ' ' + t; continue; }
        cerrar(); actual = { k: 'p', t }; continue;
      }
      // continuación
      if (actual.k === 'h') {
        // título de artículo que sigue en la línea siguiente (si el encabezado no acabó en punto)
        if (actual.n === 3 && !/\.$/.test(actual.t) && actual.t.length < 160) { actual.t += ' ' + t; continue; }
        cerrar(); actual = { k: 'p', t }; continue;
      }
      actual.t += (actual.t.endsWith('-') && !actual.t.endsWith(' -') ? '' : ' ') + t;
    }
    cerrar();
    out.push({ idx: idx + 1, num, seccion, cabecera, parrafos: pars });
  });
  return out.filter((p) => p.parrafos.length || p.num !== null);
}
