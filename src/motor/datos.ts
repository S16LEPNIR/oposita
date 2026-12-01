import type { Forense, Oposicion, Pregunta, Temario } from './tipos';

export interface Datos { preguntas: Pregunta[]; temario: Temario; oposiciones: Oposicion[]; porId: Map<string, Pregunta>; forense: Forense }

let cache: Promise<Datos> | null = null;

export function cargarDatos(): Promise<Datos> {
  if (!cache) {
    const base = import.meta.env.BASE_URL;
    const j = (f: string) => fetch(`${base}datos/${f}`).then((r) => { if (!r.ok) throw new Error(`No se pudo cargar ${f}`); return r.json(); });
    cache = Promise.all([j('preguntas.json'), j('temario.json'), j('oposiciones.json'), j('forense.json')]).then(([preguntas, temario, o, forense]) => ({
      preguntas, temario, oposiciones: o.oposiciones, forense, porId: new Map((preguntas as Pregunta[]).map((p) => [p.id, p])),
    }));
  }
  return cache;
}
