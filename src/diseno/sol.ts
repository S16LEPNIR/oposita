/**
 * Orto y ocaso del sol para Madrid (40,4168 N; −3,7038 E) con el algoritmo de la NOAA
 * (precisión de ±1–2 min, más que suficiente para cambiar de tema). Devuelve horas locales.
 */
const LAT = 40.4168, LON = -3.7038;
const rad = (g: number) => (g * Math.PI) / 180, grad = (r: number) => (r * 180) / Math.PI;

export function ortoOcaso(fecha = new Date()): { orto: Date; ocaso: Date } {
  const inicioAnio = Date.UTC(fecha.getFullYear(), 0, 0);
  const n = Math.floor((Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) - inicioAnio) / 864e5);
  const g = ((2 * Math.PI) / 365) * (n - 1);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = grad(Math.acos(Math.cos(rad(90.833)) / (Math.cos(rad(LAT)) * Math.cos(decl)) - Math.tan(rad(LAT)) * Math.tan(decl)));
  const minUTC = (h: number) => 720 - 4 * (LON + h) - eqt;
  const aFecha = (min: number) => new Date(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) + min * 60000);
  return { orto: aFecha(minUTC(ha)), ocaso: aFecha(minUTC(-ha)) };
}

export function esDeNoche(ahora = new Date()): boolean {
  const { orto, ocaso } = ortoOcaso(ahora);
  return ahora < orto || ahora >= ocaso;
}

/** Milisegundos hasta el próximo cambio (orto u ocaso), para programar el cambio automático. */
export function msHastaCambio(ahora = new Date()): number {
  const { orto, ocaso } = ortoOcaso(ahora);
  const manana = ortoOcaso(new Date(ahora.getTime() + 864e5)).orto;
  const prox = [orto, ocaso, manana].filter((d) => d > ahora).sort((a, b) => +a - +b)[0];
  return Math.max(60000, +prox - +ahora + 1000);
}
