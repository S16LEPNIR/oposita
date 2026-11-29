import gsap from 'gsap';
import { app, mostrarEscena } from '../app';
import { Orbe } from '../asistente/orbe';
import { nombreUsuario, nombreCompleto, fechaES, horaES, reaccion, saludo, textoUltimaSesion } from '../asistente/frases';
import { hablar, callar } from '../asistente/voz';
import { ultimaRespuesta } from '../motor/db';
import { aplicarCristal } from '../diseno/cristal';
import { dur, esperar } from '../diseno/movimiento';
import { iconoHTML } from '../diseno/iconos';
import { h, esc } from './dom';
import { Avatar } from './avatar';
import { escenaBarajas } from './barajas';

/** §8.1 Arranque: orbe → saludo por voz y texto → última sesión → reacción → ficha → pregunta → barajas. */
export function escenaArranque(raiz: HTMLElement) {
  const escena = h('section', { class: 'escena arranque', 'aria-label': 'Bienvenida' });
  const col = h('div', { class: 'arranque-col' });
  const orbe = new Orbe(132);
  col.append(orbe.el);
  escena.append(col);
  raiz.append(escena);

  let saltado = false, terminado = false;
  const irABarajas = () => {
    if (terminado) return; terminado = true;
    callar();
    const t = gsap.timeline({ onComplete: () => mostrarEscena(escenaBarajas) });
    t.to(col, { opacity: 0, scale: 0.98, filter: 'blur(6px)', duration: dur(0.4), ease: 'power2.in' });
    if (!saltado) {
      t.to(pregunta, { opacity: 1, duration: dur(0.6), ease: 'power2.out' })
        .to(pregunta, { opacity: 0, filter: 'blur(14px)', scale: 1.04, duration: dur(0.9), ease: 'power2.in' }, `+=${dur(1.3)}`);
    }
  };
  const pregunta = h('p', { class: 'arranque-pregunta', 'aria-live': 'polite' }, '¿Qué oposición estudiaremos hoy?');
  escena.append(pregunta);
  const saltar = h('button', { class: 'btn btn-fantasma arranque-saltar', type: 'button' }, 'Continuar');
  saltar.addEventListener('click', () => { saltado = true; irABarajas(); });
  escena.append(saltar);
  const teclas = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); saltado = true; irABarajas(); } };
  document.addEventListener('keydown', teclas);

  (async () => {
    // 1. Carga: el orbe aparece y respira
    gsap.fromTo(orbe.el, { scale: 0.4, opacity: 0, filter: 'blur(18px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: dur(1.4), ease: 'elastic.out(1, 0.6)' });
    gsap.fromTo(saltar, { opacity: 0 }, { opacity: 1, delay: dur(1.6), duration: 0.6 });
    const ultima = await ultimaRespuesta();
    await esperar(900);
    if (terminado) return;

    // 2. Saludo por voz y texto
    const textoSaludo = saludo();
    const NOMBRE = nombreUsuario();
    const [parte] = textoSaludo.split(NOMBRE);
    const titulo = h('h1', { class: 'arranque-saludo', html: `${esc(parte)}<span class="nombre">${esc(NOMBRE)}</span>` });
    const lineaUltima = textoUltimaSesion(ultima);
    const ult = lineaUltima ? h('p', { class: 'arranque-ultima' }, lineaUltima) : null;
    const frase = reaccion(ultima);
    const fr = h('p', { class: 'arranque-frase' }, frase);
    const fechaUlt = ultima ? `${fechaES(new Date(ultima))} · ${horaES(new Date(ultima))}` : 'Primera sesión';
    const ficha = h('dl', { class: 'arranque-ficha' }, new Avatar(48, false).el,
      h('div', {}, h('dt', {}, 'Usuario'), h('dd', {}, nombreCompleto())), h('span', { class: 'sep', 'aria-hidden': 'true' }),
      h('div', {}, h('dt', {}, 'Última sesión'), h('dd', {}, fechaUlt)));
    col.append(titulo, ...(ult ? [ult] : []), fr, ficha);
    aplicarCristal(ficha, { escala: 24, bisel: 18 });
    const t = gsap.timeline();
    t.fromTo(titulo, { y: 18, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: dur(0.9), ease: 'power3.out' });
    if (ult) t.fromTo(ult, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.6) }, `-=${dur(0.4)}`);
    t.fromTo(fr, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.7) }, `+=${dur(0.2)}`);
    t.fromTo(ficha, { y: 16, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: dur(0.8), ease: 'back.out(1.6)' }, `+=${dur(0.25)}`);

    const texto = `${textoSaludo}. ${lineaUltima ? lineaUltima + '. ' : ''}${frase}`;
    const inicioVoz = performance.now();
    let empezo = false;
    const lectura = hablar(texto, { onInicio: () => { empezo = true; orbe.hablando(true); }, onPalabra: () => orbe.latir(), onFin: () => orbe.hablando(false) });
    // Si el navegador bloquea la voz sin gesto previo, se ofrece un botón discreto para escucharla.
    setTimeout(() => {
      if (empezo || terminado || saltado || !app.ajustes.voz || !('speechSynthesis' in window)) return;
      const b = h('button', { class: 'boton-voz', type: 'button', html: `${iconoHTML('volume')}<span>Escuchar saludo</span>` });
      aplicarCristal(b, { refraccion: false });
      b.addEventListener('click', () => { b.remove(); hablar(texto, { onInicio: () => orbe.hablando(true), onPalabra: () => orbe.latir(), onFin: () => { orbe.hablando(false); setTimeout(irABarajas, 900); } }); });
      col.append(b);
      gsap.fromTo(b, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4 });
    }, 1400);
    await Promise.all([lectura, esperar(5200)]);
    if (!empezo) await esperar(Math.max(0, 9000 - (performance.now() - inicioVoz))); // sin voz: tiempo de lectura
    await esperar(600);
    if (!document.querySelector('.boton-voz') || empezo) irABarajas();
  })();

  return () => { document.removeEventListener('keydown', teclas); orbe.destruir(); gsap.killTweensOf([col, pregunta, saltar, ...col.children]); };
}
