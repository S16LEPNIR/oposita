import type { Ajustes, AreaId } from '../motor/tipos';
import { esDeNoche, msHastaCambio } from './sol';

export const COLOR_AREA: Record<AreaId, string> = {
  A: '#F2785C', B: '#F5B841', C: '#6CC4A1', D: '#8B7CF6', E: '#5FA8E8', F: '#EC7FB0', G: '#9BC53D', H: '#56657A', P: '#C9A27A',
};

/** Mismo tono con un 15 % menos de luminosidad (modo oscuro, §3.3). */
export function oscurecer(hex: string, f = 0.15): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  const l2 = l * (1 - f);
  const q = l2 < 0.5 ? l2 * (1 + s) : l2 + s - l2 * s, p = 2 * l2 - q;
  const c = (t: number) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return '#' + [c(h + 1 / 3), c(h), c(h - 1 / 3)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
}

let temporizadorAuto: number | undefined;
const oyentes = new Set<(m: 'claro' | 'oscuro') => void>();
export const alCambiarModo = (f: (m: 'claro' | 'oscuro') => void) => { oyentes.add(f); return () => oyentes.delete(f); };

export function modoEfectivo(a: Ajustes): 'claro' | 'oscuro' {
  return a.modo === 'auto' ? (esDeNoche() ? 'oscuro' : 'claro') : a.modo;
}

export function esMovil(a: Ajustes) { return a.modo_movil || window.matchMedia('(max-width: 899px)').matches; }

export function aplicarTema(a: Ajustes) {
  const r = document.documentElement;
  const modo = modoEfectivo(a);
  const cambia = r.dataset.modo !== modo;
  r.dataset.paleta = a.paleta;
  r.dataset.modo = modo;
  r.dataset.tamano = a.tamano;
  r.dataset.efectos = a.reducir_efectos ? 'reducidos' : 'completos';
  r.dataset.movil = esMovil(a) ? 'si' : 'no';
  for (const [k, v] of Object.entries(COLOR_AREA)) r.style.setProperty(`--area-${k}`, modo === 'oscuro' ? oscurecer(v) : v);
  const fondo = getComputedStyle(r).getPropertyValue('--fondo').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', fondo || '#F3F1FA');
  window.clearTimeout(temporizadorAuto);
  if (a.modo === 'auto') temporizadorAuto = window.setTimeout(() => aplicarTema(a), msHastaCambio());
  if (cambia) oyentes.forEach((f) => f(modo));
}
