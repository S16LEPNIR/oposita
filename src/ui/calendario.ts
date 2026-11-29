import './calendario.css';
import { abrirVentana } from './modal';
import { h } from './dom';
import { db } from '../motor/db';
import { fmt } from '../motor/puntuacion';
import { duracionTexto, horaES, fechaES } from '../asistente/frases';
import { iconoHTML } from '../diseno/iconos';
import type { RegistroRespuesta, RegistroSesion } from '../motor/tipos';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const claveDia = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

interface SesionDia { inicio: number; fin: number; preguntas: number; aciertos: number; fallos: number; blancos: number; nota: number }

/** Reconstruye las sesiones a partir de las respuestas (la "última hora" es la de la última respuesta, §5.2). */
function sesionesPorDia(sesiones: RegistroSesion[], respuestas: RegistroRespuesta[]): Map<string, SesionDia[]> {
  const porSesion = new Map<string, RegistroRespuesta[]>();
  for (const r of respuestas) { const a = porSesion.get(r.id_sesion) ?? []; a.push(r); porSesion.set(r.id_sesion, a); }
  const mapa = new Map<string, SesionDia[]>();
  for (const s of sesiones) {
    const rs = porSesion.get(s.id) ?? [];
    if (!rs.length) continue;
    const tiempos = rs.map((r) => r.fecha_hora);
    const primera = Math.min(...tiempos), ultima = Math.max(...tiempos);
    const inicio = Math.min(s.inicio, primera);
    // Duración: del inicio hasta la última respuesta (más el tiempo de esa última pregunta)
    const fin = Math.max(ultima, s.fin && s.fin - ultima < 10 * 60000 ? s.fin : ultima);
    const dia: SesionDia = { inicio, fin, preguntas: rs.length, aciertos: rs.filter((r) => r.correcta === 'si').length, fallos: rs.filter((r) => r.correcta === 'no').length, blancos: rs.filter((r) => r.correcta === 'blanco').length, nota: s.nota };
    const k = claveDia(new Date(inicio));
    const a = mapa.get(k) ?? []; a.push(dia); mapa.set(k, a);
  }
  for (const a of mapa.values()) a.sort((x, y) => x.inicio - y.inicio);
  return mapa;
}

/** §8.6 Calendario: mapa de calor mensual del tiempo de estudio y detalle de sesiones por día. */
export async function abrirCalendario() {
  const [sesiones, respuestas] = await Promise.all([db.sesiones.toArray(), db.respuestas.toArray()]);
  const datos = sesionesPorDia(sesiones, respuestas);
  const hoy = new Date();
  let mes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  let diaSel: Date | null = datos.has(claveDia(hoy)) ? hoy : null;

  const cont = h('div', { class: 'cal' });
  const minutosDia = (d: Date) => (datos.get(claveDia(d)) ?? []).reduce((t, s) => t + (s.fin - s.inicio), 0) / 60000;
  const nivel = (min: number) => (min <= 0 ? 0 : min < 15 ? 1 : min < 30 ? 2 : min < 60 ? 3 : 4);

  const pintar = () => {
    const anio = mes.getFullYear(), m = mes.getMonth();
    const diasMes = new Date(anio, m + 1, 0).getDate();
    const desfase = (new Date(anio, m, 1).getDay() + 6) % 7; // lunes primero
    let totalMin = 0, diasEstudio = 0, preguntas = 0;
    for (let d = 1; d <= diasMes; d++) {
      const lista = datos.get(claveDia(new Date(anio, m, d))) ?? [];
      if (lista.length) diasEstudio++;
      for (const s of lista) { totalMin += (s.fin - s.inicio) / 60000; preguntas += s.preguntas; }
    }
    const celdas: string[] = [];
    for (let i = 0; i < desfase; i++) celdas.push('<span class="cal-vacia"></span>');
    for (let d = 1; d <= diasMes; d++) {
      const f = new Date(anio, m, d), min = minutosDia(f), n = nivel(min);
      const esHoy = claveDia(f) === claveDia(hoy), sel = diaSel && claveDia(f) === claveDia(diaSel);
      celdas.push(`<button type="button" class="cal-dia n${n}${esHoy ? ' hoy' : ''}${sel ? ' sel' : ''}" data-d="${d}" aria-label="${d} de ${MESES[m]}: ${min > 0 ? duracionTexto(min * 60000) + ' de estudio' : 'sin estudio'}"${f > hoy ? ' disabled' : ''}>${d}</button>`);
    }
    const lista = diaSel ? datos.get(claveDia(diaSel)) ?? [] : [];
    const detalle = !diaSel ? '<p class="cal-ayuda">Pulsa un día para ver sus sesiones.</p>'
      : !lista.length ? `<p class="cal-ayuda">El ${fechaES(diaSel)} no hay sesiones registradas.</p>`
      : `<h3 class="cal-dia-titulo">${fechaES(diaSel)} · ${duracionTexto(lista.reduce((t, s) => t + s.fin - s.inicio, 0))}</h3><ul class="cal-sesiones">${lista.map((s) => {
        const n = s.aciertos + s.fallos + s.blancos;
        return `<li><span class="cal-hora">${horaES(new Date(s.inicio))}–${horaES(new Date(s.fin))}</span><span>${duracionTexto(s.fin - s.inicio)}</span><span>${n} preguntas</span><span class="cal-ok">${s.aciertos} aciertos</span><span class="cal-nota">Nota <b>${fmt(s.nota, 2)}</b></span></li>`;
      }).join('')}</ul>`;
    const esMesActual = anio === hoy.getFullYear() && m === hoy.getMonth();
    cont.innerHTML = `
      <div class="cal-cabecera">
        <button type="button" class="btn-icono" data-nav="-1" aria-label="Mes anterior">${iconoHTML('chevron-left')}</button>
        <b>${MESES[m].charAt(0).toUpperCase() + MESES[m].slice(1)} ${anio}</b>
        <button type="button" class="btn-icono" data-nav="1" aria-label="Mes siguiente"${esMesActual ? ' disabled' : ''}>${iconoHTML('chevron-right')}</button>
      </div>
      <div class="cal-resumen"><div><span>Días con estudio</span><b>${diasEstudio}</b></div><div><span>Tiempo total</span><b>${totalMin ? duracionTexto(totalMin * 60000) : '0 min'}</b></div><div><span>Preguntas</span><b>${preguntas}</b></div></div>
      <div class="cal-semana">${DIAS.map((d) => `<span>${d}</span>`).join('')}</div>
      <div class="cal-rejilla">${celdas.join('')}</div>
      <div class="cal-leyenda"><span>Menos</span>${[0, 1, 2, 3, 4].map((n) => `<i class="n${n}"></i>`).join('')}<span>Más</span></div>
      <div class="cal-detalle">${detalle}</div>`;
  };
  cont.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.nav) { mes = new Date(mes.getFullYear(), mes.getMonth() + Number(b.dataset.nav), 1); pintar(); return; }
    if (b.dataset.d) { diaSel = new Date(mes.getFullYear(), mes.getMonth(), Number(b.dataset.d)); pintar(); }
  });
  pintar();
  return abrirVentana({ titulo: 'Calendario de estudio', contenido: cont, cerrar: true, ancho: 560, acciones: [{ texto: 'Cerrar', valor: true, tipo: 'principal' }] });
}
