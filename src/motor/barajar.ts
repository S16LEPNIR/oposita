import type { Letra, Pregunta } from './tipos';

/** Fisher–Yates sobre una copia. */
export function barajar<T>(arr: readonly T[], rnd: () => number = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * Orden aleatorio ponderado (Efraimidis–Spirakis): cada elemento recibe la clave u^(1/peso)
 * y se ordena de mayor a menor. Las falladas y vencidas salen antes con más probabilidad,
 * pero el resultado sigue siendo aleatorio y sin un patrón visible.
 */
export function ordenPonderado<T>(items: readonly T[], peso: (x: T) => number, rnd: () => number = Math.random): T[] {
  return items
    .map((x) => ({ x, k: Math.pow(Math.max(rnd(), 1e-12), 1 / Math.max(peso(x), 0.01)) }))
    .sort((p, q) => q.k - p.k)
    .map((p) => p.x);
}

/** Orden de opciones para mostrar: lista de letras originales en el orden visual a, b, c, d. */
export function ordenOpciones(p: Pregunta, rnd: () => number = Math.random): Letra[] {
  const letras: Letra[] = ['a', 'b', 'c', 'd'];
  return p.no_barajar_opciones ? letras : barajar(letras, rnd);
}

export const LETRAS: Letra[] = ['a', 'b', 'c', 'd'];
