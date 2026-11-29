import gsap from 'gsap';
import { h } from './dom';
import { aplicarCristal } from '../diseno/cristal';
import { dur } from '../diseno/movimiento';
import { sonar } from '../asistente/sonido';

const pila: HTMLElement[] = [];

export interface Accion<T> { texto: string; valor: T; tipo?: 'principal' | 'secundario' | 'fantasma'; icono?: Node }

/**
 * Ventana emergente de cristal. Devuelve la acción elegida (o `cerrar` si se pulsa Esc o fuera).
 * El contenido puede ser un nodo cualquiera.
 */
export function abrirVentana<T>(opts: { titulo?: string; contenido?: Node; acciones?: Accion<T>[]; cerrar?: T; clase?: string; ancho?: number; etiqueta?: string; alMontar?: (cerrar: (v: T) => void) => void }): Promise<T> {
  return new Promise((resolver) => {
    const capa = document.getElementById('capa-modal')!;
    const previo = document.activeElement as HTMLElement | null;
    const ventana = h('div', { class: `ventana ${opts.clase ?? ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.etiqueta ?? opts.titulo ?? 'Ventana' });
    if (opts.ancho) ventana.style.width = `min(${opts.ancho}px, 100%)`;
    if (opts.titulo) ventana.append(h('h2', {}, opts.titulo));
    if (opts.contenido) ventana.append(opts.contenido);
    const velo = h('div', { class: 'velo' }, ventana);
    let cerrada = false;
    const cerrar = (v: T) => {
      if (cerrada) return; cerrada = true;
      pila.splice(pila.indexOf(ventana), 1);
      document.removeEventListener('keydown', teclas, true);
      gsap.to(ventana, { y: 12, scale: 0.97, opacity: 0, duration: dur(0.22), ease: 'power2.in' });
      gsap.to(velo, { opacity: 0, duration: dur(0.25), onComplete: () => { velo.remove(); previo?.focus?.(); resolver(v); } });
    };
    if (opts.acciones?.length) {
      const fila = h('div', { class: 'acciones' });
      for (const a of opts.acciones) {
        const b = h('button', { class: `btn btn-${a.tipo ?? 'secundario'}`, type: 'button' }, a.icono ?? '', a.texto);
        b.addEventListener('click', () => { sonar('clic', { volumen: 0.6 }); cerrar(a.valor); });
        fila.append(b);
      }
      ventana.append(fila);
    }
    const teclas = (e: KeyboardEvent) => {
      if (pila[pila.length - 1] !== ventana) return;
      if (e.key === 'Enter' && (e.target as HTMLElement)?.tagName === 'INPUT' && (e.target as HTMLInputElement).type === 'text') { e.preventDefault(); ventana.querySelector<HTMLElement>('.acciones .btn-principal')?.click(); return; }
      if (e.key === 'Escape' && opts.cerrar !== undefined) { e.stopPropagation(); cerrar(opts.cerrar); }
      if (e.key === 'Tab') { // foco atrapado dentro de la ventana
        const f = [...ventana.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.hasAttribute('disabled'));
        if (!f.length) return;
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
      e.stopPropagation();
    };
    document.addEventListener('keydown', teclas, true);
    velo.addEventListener('pointerdown', (e) => { if (e.target === velo && opts.cerrar !== undefined) cerrar(opts.cerrar); });
    capa.append(velo);
    pila.push(ventana);
    aplicarCristal(ventana, { refraccion: false });
    gsap.fromTo(velo, { opacity: 0 }, { opacity: 1, duration: dur(0.3) });
    gsap.fromTo(ventana, { y: 18, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: dur(0.45), ease: 'back.out(1.4)' });
    opts.alMontar?.(cerrar);
    requestAnimationFrame(() => { (ventana.querySelector<HTMLElement>('.acciones .btn-principal') ?? ventana.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true }); ventana.scrollTop = 0; });
  });
}
