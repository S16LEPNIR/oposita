import gsap from 'gsap';

/** Respeta prefers-reduced-motion y el ajuste «Reducir efectos». */
export function movimientoReducido(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.efectos === 'reducidos';
}

/** Factor de duración: animaciones más cortas en móvil y casi instantáneas si se reduce el movimiento. */
export function dur(segundos: number): number {
  if (movimientoReducido()) return Math.min(segundos, 0.18);
  return document.documentElement.dataset.movil === 'si' ? segundos * 0.8 : segundos;
}

export const esperar = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));
export const sig = (t: gsap.core.Timeline) => new Promise<void>((ok) => t.eventCallback('onComplete', () => ok()));

gsap.defaults({ ease: 'power3.out' });
