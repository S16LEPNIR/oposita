// Construye public/datos/apuntes.json a partir de scripts/contenido/apuntes_*.mjs.
// - Los bloques {t:'art'} toman el texto LITERAL del Código BOE-435 y comprueban que cada frase subrayada existe en él.
// - Las referencias [[norma|art]] del texto se resuelven a su texto literal (ventana nativa) o, si no está en el BOE-435, al enlace del BOE.
// - Los bloques {t:'cayo'} se rellenan con preguntas oficiales del tema («Así cayó»).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { enlaceNorma } from './forense.mjs';

const NOMBRE_LARGO = { CE: 'Constitución Española', TUE: 'Tratado de la Unión Europea', TFUE: 'Tratado de Funcionamiento de la UE', RGPD: 'RGPD (UE) 2016/679' };
const largo = (n) => NOMBRE_LARGO[n] ?? n;
const TIPOS = new Set(['intro', 'h', 'p', 'mapa', 'iconos', 'pasos', 'tabla', 'tarjetas', 'cifras', 'art', 'consejo', 'ojo', 'ejemplo', 'regla', 'cayo', 'lista']);

/** Texto del BOE-435 limpio: une las líneas partidas por la maquetación del PDF y separa apartados. */
export function limpiarArticulo(t) {
  return t.split(/\n+(?=\d+\.\s|\d+\.º|[a-zñ]\)\s)/).map((s) => s.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
}

export async function construirApuntes({ dir, boe, preguntas, temario, errores }) {
  const defs = {};
  for (const f of fs.readdirSync(dir).filter((f) => /^apuntes_.*\.mjs$/.test(f)).sort()) {
    const mod = (await import(pathToFileURL(path.join(dir, f)))).default;
    for (const [n, a] of Object.entries(mod)) { if (defs[n]) errores.push(`apuntes T${n} duplicado (${f})`); defs[n] = a; }
  }
  const buscar = (n, a) => {
    for (const s of boe) if (s.norma === n && s.articulos[a]) return s.articulos[a];
    return null;
  };
  const textos = {};
  const resolverRef = (n, a, donde) => {
    const k = `${n}|${a}`;
    if (textos[k]) return;
    const t = buscar(n, a);
    const url = enlaceNorma(largo(n), String(a).match(/^\d+/)?.[0]);
    if (!t && !url) errores.push(`${donde}: [[${k}]] sin texto ni enlace`);
    textos[k] = { titulo: `Art. ${a} ${n === 'CE' ? 'CE' : n}`, norma: largo(n), parrafos: t ? limpiarArticulo(t) : null, url };
  };
  const refs = (s, donde) => { for (const m of String(s).matchAll(/\[\[([^|\]]+)\|([^|\]]+)(?:\|[^\]]+)?\]\]/g)) resolverRef(m[1], m[2], donde); };
  const salida = {};
  for (const [num, a] of Object.entries(defs)) {
    const tema = temario.temas.find((t) => t.numero === Number(num));
    const donde = `apuntes T${num}`;
    if (!tema) { errores.push(`${donde}: el tema no existe`); continue; }
    const bloques = [];
    for (const b of a.bloques) {
      if (!TIPOS.has(b.t)) { errores.push(`${donde}: bloque «${b.t}» desconocido`); continue; }
      refs(JSON.stringify(b), donde);
      if (b.t === 'art') {
        const t = buscar(b.n, b.a);
        if (!t) { errores.push(`${donde}: art. ${b.a} ${b.n} no está en el BOE-435`); continue; }
        let parrafos = limpiarArticulo(t);
        if (b.solo) {
          // Cada párrafo pertenece al último apartado «N.» abierto (los «1.º», «a)» cuelgan del apartado en curso).
          let actual = 0;
          parrafos = parrafos.filter((p, i) => {
            const m = p.match(/^(\d+)\.\s/);
            if (m) actual = Number(m[1]);
            return (i === 0 && actual === 0 && b.titulo !== false) || b.solo.includes(actual);
          });
        }
        const plano = parrafos.join(' ').replace(/\s+/g, ' ');
        for (const m of b.marcas ?? []) if (!plano.includes(m)) errores.push(`${donde}: «${m}» no aparece en el art. ${b.a} ${b.n}`);
        bloques.push({ ...b, parrafos, url: enlaceNorma(largo(b.n), String(b.a).match(/^\d+/)?.[0]), norma: largo(b.n) });
        continue;
      }
      if (b.t === 'cayo') {
        // Preguntas oficiales vigentes del tema: primero las más repetidas y recientes; sin repetir grupo de duplicados.
        const vistos = new Set();
        const elegidas = preguntas.filter((p) => p.origen === 'oficial' && p.estado === 'vigente' && p.tema === Number(num) && p.correcta)
          .sort((x, y) => (['casi_seguro', 'muy_probable', 'probable', 'posible'].indexOf(x.prevision) - ['casi_seguro', 'muy_probable', 'probable', 'posible'].indexOf(y.prevision)) || y.examen.anio - x.examen.anio)
          .filter((p) => { const g = p.grupo_duplicado ?? p.id; if (vistos.has(g)) return false; vistos.add(g); return true; });
        const ids = (b.ids ?? []).concat(elegidas.map((p) => p.id).filter((id) => !(b.ids ?? []).includes(id))).slice(0, b.n ?? 3);
        for (const id of b.ids ?? []) if (!preguntas.some((p) => p.id === id)) errores.push(`${donde}: pregunta ${id} no existe`);
        bloques.push({ t: 'cayo', ids });
        continue;
      }
      bloques.push(b);
    }
    salida[num] = { lema: a.lema, minutos: a.minutos ?? null, bloques };
  }
  return { temas: salida, textos };
}
