import type { Ajustes } from './motor/tipos';
import { guardarAjustes } from './motor/db';
import { aplicarTema } from './diseno/tema';
import { configurarSonido } from './asistente/sonido';
import { configurarVoz } from './asistente/voz';
import type { Datos } from './motor/datos';

/** Estado global mínimo de la app. */
export const app = {
  ajustes: null as unknown as Ajustes,
  datos: null as unknown as Datos,
  oposicion: 'aux-c2',
};

const oyentesAjustes = new Set<(a: Ajustes) => void>();
export const alCambiarAjustes = (f: (a: Ajustes) => void) => { oyentesAjustes.add(f); return () => oyentesAjustes.delete(f); };

export function aplicarAjustes(a: Ajustes) {
  aplicarTema(a);
  configurarSonido(a.sonido, a.volumen);
  configurarVoz(a.voz, a.voz_nombre, a.voz_velocidad);
}

export async function cambiarAjustes(cambio: Partial<Ajustes>) {
  app.ajustes = { ...app.ajustes, ...cambio };
  aplicarAjustes(app.ajustes);
  oyentesAjustes.forEach((f) => f(app.ajustes));
  await guardarAjustes(app.ajustes);
}

// —— Escenas ——
export type Escena = (raiz: HTMLElement) => (() => void) | void;
let limpiarEscena: (() => void) | void;
export function mostrarEscena(escena: Escena) {
  const raiz = document.getElementById('app')!;
  if (typeof limpiarEscena === 'function') limpiarEscena();
  raiz.replaceChildren();
  limpiarEscena = escena(raiz);
}
