import gsap from 'gsap';
import './barajas.css';
import { app, mostrarEscena } from '../app';
import { aplicarCristal } from '../diseno/cristal';
import { dur, movimientoReducido } from '../diseno/movimiento';
import { icono, iconoHTML, type NombreIcono } from '../diseno/iconos';
import { sonar } from '../asistente/sonido';
import { h, esc } from './dom';
import { patronOndulado } from './patron';
import { abrirAjustes } from './ajustes';
import { seguro } from './errores';
import type { Oposicion } from '../motor/tipos';

const COLOR_BARAJA = { lavanda: '#8B7CF6', salvia: '#6CC4A1', arena: '#C9A27A' } as const;
const ICONO_BARAJA: Record<string, NombreIcono> = { 'aux-c2': 'landmark', 'adm-c1': 'building-2' };

function crearBaraja(o: Oposicion, lado: 'izquierda' | 'derecha', semilla: number): HTMLElement {
  const color = COLOR_BARAJA[o.color];
  const atras = () => h('div', { class: 'cara-atras', html: `${patronOndulado(semilla)}<span class="icono-baraja">${iconoHTML(ICONO_BARAJA[o.id] ?? 'layers')}</span><span class="titulo-baraja">${esc(o.nombre)}</span><span class="sub-baraja">Subgrupo ${o.subgrupo}</span>` });
  const baraja = h('div', {
    class: `baraja ${lado}${o.disponible ? '' : ' bloqueada'}`, role: 'button', tabindex: '0',
    'aria-label': o.disponible ? `Estudiar ${o.nombre}` : `${o.nombre}: próximamente`, 'aria-disabled': String(!o.disponible),
  });
  baraja.style.setProperty('--color-baraja', color);
  const mano = h('div', { class: 'baraja-mano' });
  mano.append(h('div', { class: 'carta-atras' }, atras()), h('div', { class: 'carta-atras' }, atras()));
  const sup = h('div', { class: 'carta-atras carta-superior' });
  const giro = h('div', { class: 'carta-giro' }, atras());
  if (o.disponible) giro.append(crearFrente(o));
  sup.append(giro);
  mano.append(sup);
  baraja.append(mano);
  if (!o.disponible && o.etiqueta) baraja.append(h('span', { class: 'etiqueta-pronto' }, o.etiqueta));
  return baraja;
}

function crearFrente(o: Oposicion): HTMLElement {
  const oficiales = app.datos.preguntas.filter((p) => p.estado === 'vigente' && p.origen === 'oficial').length;
  const examenes = new Set(app.datos.preguntas.filter((p) => p.examen).map((p) => `${p.examen!.anio}-${p.examen!.llamamiento}-${p.examen!.proceso}`)).size;
  const f = h('div', { class: 'cara-frente' });
  f.innerHTML = `
    <div class="frente-banda"><span>Oposición</span><span>${esc(o.subgrupo)} · Libre</span></div>
    <div class="frente-cuerpo">
      <div class="frente-icono">${iconoHTML(ICONO_BARAJA[o.id] ?? 'layers')}</div>
      <h2 class="frente-titulo">${esc(o.nombre)}</h2>
      <p class="frente-sub">Cuerpo General Auxiliar de la Administración del Estado</p>
      <div class="frente-datos">
        <div><b>${oficiales}</b><span>preguntas oficiales</span></div>
        <div><b>${examenes}</b><span>${examenes === 1 ? 'examen' : 'exámenes'} del INAP</span></div>
        <div><b>${o.ejercicio?.minutos ?? 90}′</b><span>ejercicio único</span></div>
      </div>
      <div class="frente-pie"><span>Convocatoria ${o.anio_convocatoria ?? 2027}</span><span>BOE ${esc(o.fecha_boe ?? '26/11/2026')}</span></div>
    </div>`;
  return f;
}

/** §8.2 Selección de baraja. */
export function escenaBarajas(raiz: HTMLElement) {
  const ops = app.datos.oposiciones;
  const escena = h('section', { class: 'escena barajas', 'aria-label': 'Elige oposición' });
  const titulo = h('h1', { class: 'barajas-titulo' }, '¿Qué oposición estudiaremos hoy?', h('span', { class: 'barajas-sub' }, 'Elige una baraja para empezar'));
  const mesa = h('div', { class: 'mesa' });
  const barajas = ops.map((o, i) => crearBaraja(o, i === 0 ? 'izquierda' : 'derecha', 7 + i * 31));
  mesa.append(...barajas);
  const comenzamos = h('div', { class: 'comenzamos' },
    h('p', {}, '¿Comenzamos?'),
    h('div', { class: 'fila' }, h('button', { class: 'btn btn-secundario', type: 'button', 'data-r': 'no' }, 'No'), h('button', { class: 'btn btn-principal', type: 'button', 'data-r': 'si' }, 'Sí')));
  const barra = h('div', { class: 'barra-superior' });
  const bAjustes = h('button', { class: 'boton-flotante', type: 'button', 'aria-label': 'Ajustes' }, icono('settings'));
  bAjustes.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); await abrirAjustes(); }));
  barra.append(bAjustes);
  escena.append(titulo, mesa, comenzamos, barra);
  raiz.append(escena);
  aplicarCristal(bAjustes, { refraccion: false });

  // Abanico de las dos barajas (rotación vía GSAP para no chocar con las animaciones).
  const vertical = window.matchMedia('(max-width: 520px)').matches;
  barajas.forEach((b, i) => gsap.set(b, { rotation: i === 0 ? -5 : 5, x: vertical ? (i === 0 ? -0.08 : 0.08) * innerWidth : 0 }));
  // Entrada
  gsap.fromTo(titulo, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: dur(0.7) });
  gsap.fromTo(barajas, { opacity: 0, y: 60, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: dur(1.1), ease: 'back.out(1.3)', stagger: 0.12, delay: dur(0.1) });
  gsap.fromTo(barra, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.4 });

  let tl: gsap.core.Timeline | null = null;
  let ocupado = false;

  const elegir = (idx: number) => {
    const o = ops[idx], b = barajas[idx];
    if (ocupado) return;
    if (!o.disponible) {
      sonar('clic', { volumen: 0.5, tono: 0.8 });
      gsap.fromTo(b, { x: '-=0' }, { keyframes: { x: [0, -8, 7, -4, 0] }, duration: 0.42, ease: 'none' });
      return;
    }
    ocupado = true;
    const otra = barajas[1 - idx];
    const sup = b.querySelector<HTMLElement>('.carta-superior')!;
    const giro = b.querySelector<HTMLElement>('.carta-giro')!;
    const traseras = b.querySelectorAll<HTMLElement>('.carta-atras:not(.carta-superior)');
    const rb = b.getBoundingClientRect();
    const xActual = Number(gsap.getProperty(b, 'x'));
    // Centro objetivo de la carta grande y escala para "ocupar la pantalla"
    const altoObjetivo = Math.min(innerHeight * (innerWidth < 900 ? 0.66 : 0.7), 720);
    const escala = Math.min(altoObjetivo / rb.height, (innerWidth * 0.9) / rb.width);
    const cx = innerWidth / 2, cy = innerHeight * (innerWidth < 900 ? 0.42 : 0.44);
    const dx = cx - (rb.left + rb.width / 2) + xActual, dy = cy - (rb.top + rb.height / 2);
    const lado = idx === 0 ? 1 : -1;
    const r = movimientoReducido();
    gsap.set(sup, { transformOrigin: '50% 50%' });
    tl = gsap.timeline({ paused: true });
    tl.call(() => sonar('deslizar'), [], 0)
      .to(titulo, { opacity: 0, y: -12, duration: dur(0.4) }, 0)
      .to(otra, { x: lado * innerWidth * 0.75, rotation: lado * 24, opacity: 0, duration: dur(0.75), ease: 'power3.in' }, 0)
      .to(b, { x: dx, y: dy, rotation: 0, duration: dur(0.85), ease: 'power3.inOut' }, dur(0.2))
      .to(traseras, { rotation: 0, opacity: 0, duration: dur(0.45), ease: 'power2.in' }, dur(0.35))
      .to(sup, { y: -28, scale: 1.08, duration: dur(0.45), ease: 'power2.out' }, dur(0.95))
      .call(() => sonar('voltear'), [], dur(1.3))
      .to(giro, { rotationY: 180, duration: dur(r ? 0.2 : 1.05), ease: 'power3.inOut' }, dur(1.3))
      .to(sup, { y: 0, scale: escala, duration: dur(1.15), ease: 'elastic.out(1, 0.78)' }, dur(1.38))
      .fromTo(comenzamos, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: dur(0.5), onStart: () => comenzamos.classList.add('activo'), onReverseComplete: () => comenzamos.classList.remove('activo') }, dur(2.2));
    tl.eventCallback('onReverseComplete', () => { ocupado = false; tl = null; (b as HTMLElement).focus(); });
    tl.eventCallback('onComplete', () => comenzamos.querySelector<HTMLElement>('[data-r="si"]')?.focus());
    tl.play();
  };

  barajas.forEach((b, i) => {
    b.addEventListener('click', () => elegir(i));
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(i); } });
    b.addEventListener('pointerenter', () => { if (!ocupado && ops[i].disponible) sonar('clic', { volumen: 0.25, tono: 1.25 }); });
  });

  comenzamos.addEventListener('click', (e) => {
    const r = (e.target as HTMLElement).closest('button')?.dataset.r;
    if (!r || !tl) return;
    if (r === 'no') {
      // Rebobinado: la misma secuencia en reversa hasta las dos barajas
      sonar('rebobinar');
      comenzamos.classList.remove('activo');
      tl.timeScale(1.5).reverse();
    } else {
      sonar('clic', { volumen: 0.6 });
      comenzamos.classList.remove('activo');
      const sup = escena.querySelector<HTMLElement>('.baraja:not(.bloqueada) .carta-superior')!;
      gsap.timeline({ onComplete: async () => mostrarEscena((await import('./estudio')).escenaEstudio) })
        .to(comenzamos, { opacity: 0, y: 10, duration: dur(0.25) }, 0)
        .to(sup, { scale: '+=0.06', opacity: 0, filter: 'blur(10px)', duration: dur(0.55), ease: 'power2.in' }, 0.05)
        .call(() => sonar('carta', { volumen: 0.8 }), [], 0.2);
    }
  });

  const teclas = (e: KeyboardEvent) => {
    if (!tl || !comenzamos.classList.contains('activo')) return;
    if (e.key === 'Escape' || e.key.toLowerCase() === 'n') { e.preventDefault(); comenzamos.querySelector<HTMLElement>('[data-r="no"]')!.click(); }
    if (e.key.toLowerCase() === 's') { e.preventDefault(); comenzamos.querySelector<HTMLElement>('[data-r="si"]')!.click(); }
  };
  document.addEventListener('keydown', teclas);
  return () => { document.removeEventListener('keydown', teclas); tl?.kill(); };
}
