/**
 * Liquid glass (iOS 26) en la web.
 * - Base para todos los navegadores: backdrop blur + saturación, borde especular y brillo interior (CSS).
 * - Refracción real solo en Chromium: filtro SVG con feDisplacementMap aplicado como backdrop-filter.
 *   El mapa de desplazamiento se genera por elemento (según su tamaño y radio) para que el fondo se
 *   curve solo en el bisel, como una lente de bordes redondeados. Si no hay soporte → cristal normal.
 * - El brillo sigue al puntero (variables --px/--py y ángulo del borde), muy sutil.
 */
const NS = 'http://www.w3.org/2000/svg';
let svgRaiz: SVGSVGElement | null = null;
let contador = 0;

const soportaRefraccion = (() => {
  const ua = navigator.userAgent;
  const chromium = /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
  return chromium && CSS.supports('backdrop-filter', 'url(#x)');
})();

function raiz(): SVGSVGElement {
  if (!svgRaiz) {
    svgRaiz = document.createElementNS(NS, 'svg');
    svgRaiz.setAttribute('aria-hidden', 'true');
    svgRaiz.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    document.body.appendChild(svgRaiz);
  }
  return svgRaiz;
}

/** Mapa de desplazamiento: R = desplazamiento X, G = desplazamiento Y (128 = neutro). */
function mapa(w: number, h: number, radio: number, bisel: number): string {
  const esc = 0.5; // resolución reducida: el mapa se interpola
  const cw = Math.max(8, Math.round(w * esc)), ch = Math.max(8, Math.round(h * esc));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const g = c.getContext('2d')!;
  const img = g.createImageData(cw, ch);
  const r = radio * esc, b = bisel * esc;
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
    // distancia con signo al borde de un rectángulo redondeado
    const qx = Math.abs(x + 0.5 - cw / 2) - (cw / 2 - r), qy = Math.abs(y + 0.5 - ch / 2) - (ch / 2 - r);
    const fuera = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    const d = -fuera; // distancia hacia dentro
    let dx = 0, dy = 0;
    if (d < b && d > 0) {
      const t = 1 - d / b; const fuerza = t * t * t; // curva tipo lente en el bisel
      // normal aproximada hacia el centro
      const nx = (cw / 2 - (x + 0.5)), ny = (ch / 2 - (y + 0.5));
      const l = Math.hypot(nx, ny) || 1;
      dx = (nx / l) * fuerza; dy = (ny / l) * fuerza;
    }
    const i = (y * cw + x) * 4;
    img.data[i] = 128 + dx * 127; img.data[i + 1] = 128 + dy * 127; img.data[i + 2] = 128; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

export function aplicarCristal(el: HTMLElement, { refraccion = true, escala = 38, bisel = 26 } = {}) {
  el.classList.add('cristal');
  // Brillo que sigue al puntero (solo con ratón).
  if (window.matchMedia('(pointer: fine)').matches) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100, py = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty('--px', `${px.toFixed(1)}%`);
      el.style.setProperty('--py', `${py.toFixed(1)}%`);
      el.style.setProperty('--brillo-angulo', `${(120 + (px - 50) * 0.5).toFixed(0)}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--px'); el.style.removeProperty('--py'); el.style.removeProperty('--brillo-angulo'); });
  }
  if (!refraccion || !soportaRefraccion) return;
  const id = `lg-${++contador}`;
  const filtro = document.createElementNS(NS, 'filter');
  filtro.setAttribute('id', id);
  filtro.setAttribute('x', '0'); filtro.setAttribute('y', '0'); filtro.setAttribute('width', '100%'); filtro.setAttribute('height', '100%');
  filtro.setAttribute('color-interpolation-filters', 'sRGB');
  const fe = document.createElementNS(NS, 'feImage');
  fe.setAttribute('result', 'mapa'); fe.setAttribute('preserveAspectRatio', 'none');
  const desp = document.createElementNS(NS, 'feDisplacementMap');
  desp.setAttribute('in', 'SourceGraphic'); desp.setAttribute('in2', 'mapa');
  desp.setAttribute('scale', String(escala)); desp.setAttribute('xChannelSelector', 'R'); desp.setAttribute('yChannelSelector', 'G');
  filtro.append(fe, desp);
  raiz().appendChild(filtro);
  const actualizar = () => {
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    const radio = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 24;
    fe.setAttribute('href', mapa(r.width, r.height, Math.min(radio, r.height / 2, r.width / 2), bisel));
    fe.setAttribute('width', String(r.width)); fe.setAttribute('height', String(r.height));
    el.style.setProperty('--refraccion', `url(#${id})`);
    el.classList.add('refraccion');
  };
  const ro = new ResizeObserver(() => requestAnimationFrame(actualizar));
  ro.observe(el);
  // Limpieza automática cuando el elemento sale del DOM.
  const mo = new MutationObserver(() => { if (!el.isConnected) { ro.disconnect(); mo.disconnect(); filtro.remove(); } });
  mo.observe(document.body, { childList: true, subtree: true });
}
