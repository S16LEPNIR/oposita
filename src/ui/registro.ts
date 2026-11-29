import gsap from 'gsap';
import { mostrarEscena } from '../app';
import { Orbe } from '../asistente/orbe';
import { sonar } from '../asistente/sonido';
import { guardarPerfil, leerPerfil } from '../motor/db';
import { aplicarCristal } from '../diseno/cristal';
import { dur } from '../diseno/movimiento';
import { iconoHTML } from '../diseno/iconos';
import { Avatar, avisarPerfil, elegirFoto } from './avatar';
import { h } from './dom';

/**
 * Primera vez en este navegador (o tras borrar los datos del usuario): registro con nombre y foto.
 * Todo lo demás (saludo, asistente, panel, ficha) se personaliza a partir de aquí.
 */
export function escenaRegistro(raiz: HTMLElement) {
  const escena = h('section', { class: 'escena registro', 'aria-label': 'Bienvenida: crea tu perfil' });
  const tarjeta = h('form', { class: 'registro-tarjeta', novalidate: true });
  const orbe = new Orbe(72);
  const avatar = new Avatar(116);
  const nombre = h('input', { type: 'text', placeholder: 'Tu nombre', autocomplete: 'given-name', maxlength: '40', 'aria-label': 'Nombre', required: true }) as HTMLInputElement;
  const apellidos = h('input', { type: 'text', placeholder: 'Tus apellidos (opcional)', autocomplete: 'family-name', maxlength: '60', 'aria-label': 'Apellidos' }) as HTMLInputElement;
  const p = leerPerfil();
  nombre.value = p.nombre; apellidos.value = p.apellidos;
  const bFoto = h('button', { class: 'btn btn-secundario', type: 'button', html: `${iconoHTML('camera')}<span>Elegir foto</span>` });
  bFoto.addEventListener('click', () => elegirFoto());
  const empezar = h('button', { class: 'btn btn-principal registro-empezar', type: 'submit', disabled: !nombre.value.trim(), html: `Empezar ${iconoHTML('arrow-right')}` }) as HTMLButtonElement;

  tarjeta.append(
    h('div', { class: 'registro-cabecera' }, orbe.el, h('div', {},
      h('h1', {}, 'Te doy la bienvenida'),
      h('p', { class: 'registro-texto' }, 'Antes de empezar, dime cómo te llamas y, si quieres, elige una foto de perfil. Así todo quedará personalizado para ti.'))),
    h('div', { class: 'registro-foto' }, avatar.el, h('div', { class: 'registro-foto-txt' },
      h('b', {}, 'Foto de perfil'), h('span', {}, 'Opcional. Puedes cambiarla cuando quieras desde Ajustes.'), bFoto)),
    h('label', { class: 'registro-campo' }, h('span', {}, 'Nombre'), nombre),
    h('label', { class: 'registro-campo' }, h('span', {}, 'Apellidos'), apellidos),
    empezar,
    h('p', { class: 'registro-nota' }, 'Tus datos y tu progreso solo se guardan en este navegador.'));
  escena.append(tarjeta);
  raiz.append(escena);
  aplicarCristal(tarjeta, { escala: 34, bisel: 26 });

  // Las iniciales del avatar se actualizan mientras se escribe
  const vistaPrevia = () => {
    empezar.disabled = !nombre.value.trim();
    avatar.pintar({ ...leerPerfil(), nombre: nombre.value, apellidos: apellidos.value });
  };
  nombre.addEventListener('input', vistaPrevia);
  apellidos.addEventListener('input', vistaPrevia);

  tarjeta.addEventListener('submit', async (e) => {
    e.preventDefault();
    const n = nombre.value.trim();
    if (!n) { gsap.fromTo(nombre, { x: 0 }, { keyframes: { x: [0, -6, 5, -3, 0] }, duration: 0.3 }); nombre.focus(); return; }
    guardarPerfil({ ...leerPerfil(), nombre: n, apellidos: apellidos.value.trim() });
    avisarPerfil();
    sonar('objetivo', { volumen: 0.7 });
    await gsap.to(tarjeta, { opacity: 0, y: -14, scale: 0.98, filter: 'blur(6px)', duration: dur(0.45), ease: 'power2.in' });
    mostrarEscena((await import('./arranque')).escenaArranque);
  });

  gsap.fromTo(tarjeta, { opacity: 0, y: 24, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: dur(0.8), ease: 'back.out(1.4)' });
  gsap.fromTo(orbe.el, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: dur(1.1), ease: 'elastic.out(1, 0.6)', delay: dur(0.15) });
  setTimeout(() => nombre.focus(), 450);

  return () => { orbe.destruir(); avatar.destruir(); };
}
