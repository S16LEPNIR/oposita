import type { RegistroRepeticion, Resultado } from './tipos';

const DIA = 24 * 3600 * 1000;

/**
 * SM-2 (algoritmo de Anki/SuperMemo). Calidad: acierto rápido 5, acierto 4, en blanco 2, fallo 1.
 * Una pregunta se considera "dominada" tras 3 repeticiones correctas seguidas con intervalo ≥ 6 días.
 */
export function actualizarSM2(prev: RegistroRepeticion | undefined, id: string, res: Resultado, tiempoMs: number, ahora = Date.now()): RegistroRepeticion {
  const r: RegistroRepeticion = prev ? { ...prev } : { id_pregunta: id, intervalo: 0, facilidad: 2.5, repeticiones: 0, proxima_revision: ahora, dominada: false };
  const q = res === 'si' ? (tiempoMs < 15000 ? 5 : 4) : res === 'blanco' ? 2 : 1;
  if (q < 3) {
    r.repeticiones = 0;
    r.intervalo = 0; // vuelve hoy mismo (siguiente sesión)
  } else {
    r.repeticiones += 1;
    r.intervalo = r.repeticiones === 1 ? 1 : r.repeticiones === 2 ? 6 : Math.round(r.intervalo * r.facilidad);
  }
  r.facilidad = Math.max(1.3, r.facilidad + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  r.proxima_revision = ahora + r.intervalo * DIA;
  r.dominada = r.repeticiones >= 3 && r.intervalo >= 6;
  return r;
}
