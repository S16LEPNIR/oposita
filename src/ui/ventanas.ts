import gsap from 'gsap';
import './ventanas.css';
import { abrirVentana } from './modal';
import { h } from './dom';
import { Orbe } from '../asistente/orbe';
import { hablar, callar } from '../asistente/voz';
import { sonar } from '../asistente/sonido';
import { duracionTexto } from '../asistente/frases';
import { fmt, fmtNum } from '../motor/puntuacion';
import { icono } from '../diseno/iconos';
import type { AreaId, RegistroSesion, Temario } from '../motor/tipos';

const OPCIONES_MIN = [15, 30, 45, 60, 90, 120, 180, 240];
const textoMin = (m: number) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`);

/** §7.4 ¿Cuánto tiempo le dedicarás hoy al estudio? (15 min a 4 h). undefined = cancelar, null = quitar objetivo. */
export async function ventanaObjetivo(actual: number | null): Promise<number | null | undefined> {
  let elegido = actual ?? 60;
  const cont = h('div', { class: 'objetivo' });
  const grande = h('div', { class: 'objetivo-valor', 'aria-live': 'polite' }, textoMin(elegido));
  const rejilla = h('div', { class: 'objetivo-rejilla', role: 'radiogroup', 'aria-label': 'Duración' });
  for (const m of OPCIONES_MIN) {
    const b = h('button', { type: 'button', role: 'radio', 'aria-checked': String(m === elegido) }, textoMin(m));
    b.addEventListener('click', () => {
      elegido = m; grande.textContent = textoMin(m); sonar('clic', { volumen: 0.5, tono: 1.1 });
      rejilla.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      gsap.fromTo(grande, { scale: 0.94 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
    });
    rejilla.append(b);
  }
  cont.append(h('p', { class: 'texto' }, 'Elige tu objetivo de hoy. Te avisaré cuando lo cumplas.'), grande, rejilla);
  const acciones: { texto: string; valor: 'quitar' | 'cancelar' | 'ok'; tipo: 'fantasma' | 'secundario' | 'principal' }[] = [
    ...(actual ? [{ texto: 'Quitar objetivo', valor: 'quitar' as const, tipo: 'fantasma' as const }] : []),
    { texto: 'Cancelar', valor: 'cancelar', tipo: 'secundario' }, { texto: 'Empezar', valor: 'ok', tipo: 'principal' },
  ];
  const r = await abrirVentana({ titulo: '¿Cuánto tiempo le dedicarás hoy al estudio?', contenido: cont, cerrar: 'cancelar' as const, acciones });
  return r === 'ok' ? elegido : r === 'quitar' ? null : undefined;
}

export function ventanaObjetivoCumplido(min: number): Promise<'descansar' | 'seguir'> {
  const o = new Orbe(64);
  const t = `Has completado tu objetivo de estudiar durante ${duracionTexto(min * 60000)}. Puedes dejarlo y descansar, te lo mereces, o podemos seguir dándole duro. Tú decides.`;
  hablar(t, { onInicio: () => o.hablando(true), onPalabra: () => o.latir(), onFin: () => o.hablando(false) });
  return abrirVentana({
    contenido: h('div', { class: 'ventana-asistente' }, o.el, h('div', {}, h('h2', {}, '¡Objetivo cumplido!'), h('p', { class: 'texto' }, t))),
    cerrar: 'seguir' as const, etiqueta: 'Objetivo cumplido',
    acciones: [{ texto: 'Seguir', valor: 'seguir' as const, tipo: 'secundario' }, { texto: 'Descansar', valor: 'descansar' as const, tipo: 'principal' }],
  }).finally(callar);
}

/** Pausa guiada de respiración con cuenta atrás. */
export function ventanaPausa(segundos: number): Promise<void> {
  const o = new Orbe(120);
  const num = h('div', { class: 'pausa-num' }, String(segundos));
  const fase = h('p', { class: 'pausa-fase' }, 'Inspira…');
  const cont = h('div', { class: 'pausa' }, o.el, fase, num);
  let restante = segundos, id = 0;
  const resp = gsap.timeline({ repeat: -1 })
    .to(o.el, { scale: 1.18, duration: 4, ease: 'sine.inOut', onStart: () => { fase.textContent = 'Inspira…'; } })
    .to(o.el, { scale: 0.92, duration: 4, ease: 'sine.inOut', onStart: () => { fase.textContent = 'Suelta el aire…'; } });
  return abrirVentana({
    contenido: cont, cerrar: undefined as unknown as void, etiqueta: 'Pausa',
    acciones: [{ texto: 'Volver ya', valor: undefined as unknown as void, tipo: 'secundario' }],
    alMontar: (cerrar) => {
      id = window.setInterval(() => { restante--; num.textContent = String(restante); if (restante <= 0) { clearInterval(id); sonar('objetivo', { volumen: 0.6 }); cerrar(undefined as unknown as void); } }, 1000);
    },
  }).finally(() => { clearInterval(id); resp.kill(); o.destruir(); });
}

export function ventanaProximamente(titulo: string, texto: string): Promise<boolean> {
  return abrirVentana({
    contenido: h('div', { class: 'proximamente' }, h('span', { class: 'pildora-fase' }, icono('sparkles'), 'Fase 3'), h('h2', {}, titulo), h('p', { class: 'texto' }, texto)),
    cerrar: true, etiqueta: titulo, acciones: [{ texto: 'Entendido', valor: true, tipo: 'principal' }],
  });
}

export async function elegirAreas(temario: Temario, preseleccion: AreaId[]): Promise<AreaId[] | null> {
  let sel = [...preseleccion];
  const lista = h('div', { class: 'lista-areas' });
  for (const id of Object.keys(temario.areas) as AreaId[]) {
    const a = temario.areas[id];
    const b = h('button', { type: 'button', class: 'fila-area', 'aria-pressed': String(sel.includes(id)) }, h('span', { class: 'punto' }), h('span', {}, a.nombre), h('span', { class: 'tic' }, icono('check')));
    b.style.setProperty('--c', `var(--area-${id})`);
    b.addEventListener('click', () => { sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]; b.setAttribute('aria-pressed', String(sel.includes(id))); });
    lista.append(b);
  }
  const r = await abrirVentana({ titulo: 'Elige las áreas', contenido: lista, cerrar: false, acciones: [{ texto: 'Cancelar', valor: false, tipo: 'secundario' }, { texto: 'Estudiar', valor: true, tipo: 'principal' }] });
  return r ? sel : null;
}

/** §8.4 Resumen de fin de sesión con comparación con la anterior. */
export function ventanaFinSesion(s: RegistroSesion, anterior: RegistroSesion | null): Promise<'estadisticas' | 'cerrar'> {
  const total = s.aciertos + s.fallos + s.blancos;
  const duracion = (s.fin ?? Date.now()) - s.inicio;
  let comp = h('div', { class: 'comparacion neutra' }, 'Es tu primera sesión registrada: la próxima vez podrás compararla.');
  if (anterior) {
    const d = s.nota - anterior.nota;
    const tipo = Math.abs(d) < 0.05 ? 'igual' : d > 0 ? 'mejor' : 'peor';
    const flecha = tipo === 'igual' ? '=' : tipo === 'mejor' ? '↑' : '↓';
    const txt = tipo === 'igual' ? 'Igual que la sesión anterior' : tipo === 'mejor' ? `Mejor que la sesión anterior (+${fmt(d, 2)})` : `Peor que la sesión anterior (${fmt(d, 2)})`;
    comp = h('div', { class: `comparacion ${tipo}` }, h('span', { class: 'flecha' }, flecha), h('span', {}, `${txt} · antes ${fmt(anterior.nota, 2)}`));
  }
  const dato = (etq: string, val: string, clase = '') => h('div', { class: `dato ${clase}` }, h('span', {}, etq), h('b', {}, val));
  const cont = h('div', { class: 'fin-sesion' },
    h('div', { class: 'fin-nota' }, h('span', { class: 'etiqueta' }, 'Nota /10'), h('b', {}, total ? fmt(s.nota, 2) : '–'), h('span', { class: 'netas' }, `${fmtNum(Math.round(s.netas * 100) / 100)} netas`)),
    h('div', { class: 'fin-datos' },
      dato('Tiempo de estudio', duracionTexto(duracion)), dato('Preguntas', String(total)),
      dato('Aciertos', String(s.aciertos), 'ok'), dato('Fallos', String(s.fallos), 'ko'), dato('Sin responder', String(s.blancos))),
    comp);
  return abrirVentana({ titulo: 'Fin de la sesión', contenido: cont, cerrar: 'cerrar' as const, ancho: 560,
    acciones: [{ texto: 'Estadísticas', valor: 'estadisticas' as const, tipo: 'secundario' }, { texto: 'Cerrar', valor: 'cerrar' as const, tipo: 'principal' }] });
}
