import { h } from './dom';

/** Interruptor día/noche ilustrado: sol y nubes ↔ luna, cráteres y estrellas (≈600 ms). */
export function interruptorDiaNoche(oscuro: boolean, alCambiar: (oscuro: boolean) => void, etiqueta = 'Modo oscuro'): HTMLButtonElement {
  const b = h('button', { class: 'interruptor-dn', role: 'switch', 'aria-checked': String(oscuro), 'aria-label': etiqueta });
  b.innerHTML = `
    <span class="anillos"><i style="--s:3.1;--o:.10"></i><i style="--s:2.3;--o:.12"></i><i style="--s:1.6;--o:.16"></i></span>
    <span class="nube" style="width:30px;height:30px;right:-6px;bottom:-12px"></span>
    <span class="nube" style="width:22px;height:22px;right:14px;bottom:-10px"></span>
    <span class="nube" style="width:18px;height:18px;right:30px;bottom:-9px;opacity:.85"></span>
    <span class="nube" style="width:16px;height:16px;right:4px;bottom:8px;opacity:.9"></span>
    <span class="estrella" style="left:14px;top:9px"></span><span class="estrella" style="left:26px;top:24px;width:2px;height:2px"></span>
    <span class="estrella" style="left:40px;top:11px;width:2px;height:2px"></span><span class="estrella" style="left:20px;top:17px;width:2px;height:2px"></span>
    <span class="estrella" style="left:48px;top:27px"></span>
    <span class="astro"><span class="crater" style="left:8px;top:7px;width:8px;height:8px"></span><span class="crater" style="left:18px;top:17px;width:6px;height:6px"></span><span class="crater" style="left:19px;top:6px;width:4px;height:4px"></span></span>`;
  b.addEventListener('click', () => {
    const v = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', String(v));
    alCambiar(v);
  });
  return b;
}

/** Interruptor liso con el mismo canal hundido, sin ilustración. */
export function interruptor(activo: boolean, alCambiar: (v: boolean) => void, etiqueta: string): HTMLButtonElement {
  const b = h('button', { class: 'interruptor', role: 'switch', 'aria-checked': String(activo), 'aria-label': etiqueta });
  b.addEventListener('click', () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); alCambiar(v); });
  return b;
}

export function segmentos<T extends string>(opciones: { valor: T; texto: string }[], actual: T, alCambiar: (v: T) => void, etiqueta: string): HTMLElement {
  const cont = h('div', { class: 'segmentos', role: 'group', 'aria-label': etiqueta });
  for (const o of opciones) {
    const b = h('button', { 'aria-pressed': String(o.valor === actual), type: 'button' }, o.texto);
    b.addEventListener('click', () => { cont.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); alCambiar(o.valor); });
    cont.append(b);
  }
  return cont;
}
