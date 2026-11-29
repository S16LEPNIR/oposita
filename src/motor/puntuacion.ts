/** Puntuación oficial (§4). Los parámetros vienen de datos/oposiciones.json, nunca fijados aquí. */
export interface ReglaPuntuacion { penalizacion_error: number; blanco_penaliza: boolean }

export interface Marcador { aciertos: number; fallos: number; blancos: number }

export function netas(m: Marcador, r: ReglaPuntuacion): number {
  return m.aciertos - m.fallos * r.penalizacion_error - (r.blanco_penaliza ? m.blancos * r.penalizacion_error : 0);
}

/** nota_sobre_10 = max(0, netas) / preguntas_presentadas × 10, con presentadas = respondidas + en blanco. */
export function notaSobre10(m: Marcador, r: ReglaPuntuacion): number {
  const presentadas = m.aciertos + m.fallos + m.blancos;
  if (!presentadas) return 0;
  return (Math.max(0, netas(m, r)) / presentadas) * 10;
}

/**
 * Escala oficial aproximada de una parte (0–50, aprobado 25): transformación lineal por tramos
 * [0, mínimo directo] → [0, 25] y [mínimo directo, máximo] → [25, 50]. El mínimo lo fija la CPS
 * (no menos del 30 % del máximo); por defecto se usa ese 30 %.
 */
export function escalaParte(netasParte: number, maximo: number, minimoFraccion = 0.3, escala = { max: 50, aprobado: 25 }): number {
  const n = Math.max(0, netasParte), min = maximo * minimoFraccion;
  if (n <= min) return (n / min) * escala.aprobado;
  return escala.aprobado + ((n - min) / (maximo - min)) * (escala.max - escala.aprobado);
}

/** Formato español: coma decimal. */
export const fmt = (x: number, dec = 2) => x.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace('-', '−');
export const fmtNum = (x: number) => (Number.isInteger(x) ? String(x).replace('-', '−') : fmt(x, 2));
