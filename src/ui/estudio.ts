import gsap from 'gsap';
import './estudio.css';
import { app, alCambiarAjustes, mostrarEscena } from '../app';
import { Sesion } from '../motor/sesion';
import { LETRAS } from '../motor/barajar';
import { fmt, fmtNum } from '../motor/puntuacion';
import type { AreaId, Letra, ModoEstudio, Pregunta, Resultado } from '../motor/tipos';
import { aplicarCristal } from '../diseno/cristal';
import { dur, movimientoReducido } from '../diseno/movimiento';
import { icono, iconoHTML, ICONO_AREA } from '../diseno/iconos';
import { esMovil } from '../diseno/tema';
import { Orbe } from '../asistente/orbe';
import { nombreCompleto, fraseTresFallos } from '../asistente/frases';
import { Avatar, EVENTO_PERFIL } from './avatar';
import { callar, hablar, precargar } from '../asistente/voz';
import { sonar } from '../asistente/sonido';
import { h, esc } from './dom';
import { segmentos } from './interruptores';
import { abrirVentana } from './modal';
import { abrirAjustes } from './ajustes';
import { seguro } from './errores';
import { abrirCalendario } from './calendario';
import { ventanaEstadisticasSesion } from './estadisticas_sesion';
import { Dominio, htmlSemaforo, TEXTO_LUZ } from '../motor/dominio';
import { htmlPrevision, ventanaAnalisis, ventanaArea } from './forense';
import { abrirTemario } from './temario';
import { ventanaFinSesion, ventanaObjetivo, ventanaObjetivoCumplido, ventanaPausa, ventanaProximamente, elegirAreas } from './ventanas';

const MODOS: { valor: ModoEstudio; texto: string }[] = [
  { valor: 'libre', texto: 'Libre' }, { valor: 'areas', texto: 'Por área' }, { valor: 'fallos', texto: 'Fallos' }, { valor: 'clave', texto: 'Clave' }, { valor: 'simulacro', texto: 'Simulacro' },
];

/** Color de tinta legible sobre el color de área (blanco u oscuro). */
function tinta(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.trim().slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return L > 0.36 ? '#1E1B2E' : '#FFFFFF';
}

const visual = (orden: Letra[], original: Letra) => LETRAS[orden.indexOf(original)];

export function escenaEstudio(raiz: HTMLElement) {
  const opo = app.datos.oposiciones.find((o) => o.id === app.oposicion)!;
  const regla = { penalizacion_error: opo.puntuacion?.penalizacion_error ?? 1 / 3, blanco_penaliza: opo.puntuacion?.blanco_penaliza ?? false };
  let sesion = new Sesion(app.datos.preguntas, opo.id, 'libre', regla, app.ajustes);
  const temario = app.datos.temario;
  /** Semáforo de dominio (por defecto todo en rojo; evoluciona con las respuestas). */
  const dominio = new Dominio(app.datos.porId);

  // ——— Estructura ———
  const escena = h('section', { class: 'escena estudio', 'aria-label': 'Estudio' });
  const panel = h('aside', { class: 'panel', 'aria-label': 'Panel de estudio' });
  const ladoCarta = h('div', { class: 'lado-carta' });
  escena.append(panel, ladoCarta);
  raiz.append(escena);
  aplicarCristal(panel, { escala: 44, bisel: 30 });

  // Cabecera con la foto de perfil (pulsar para cambiarla). Late con la voz, como hacía el orbe.
  const orbe = new Avatar(84);
  const nombreEl = h('b', { class: 'nombre-usuario' }, nombreCompleto());
  // «Mi Temario»: siempre a mano, arriba a la derecha y alineado con el perfil (en cualquier modo de estudio).
  const bTemario = h('button', { class: 'boton-temario', type: 'button', title: 'Mi Temario: el Código BOE-435 interactivo (T)', 'aria-label': 'Abrir Mi Temario' },
    h('span', { class: 'ic' }, icono('libro')), 'Mi Temario');
  bTemario.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); callar(); await abrirTemario(); }));
  panel.append(h('header', { class: 'panel-cabecera' }, orbe.el,
    h('div', { class: 'datos' },
      h('span', { class: 'etiqueta' }, 'Usuario'),
      nombreEl,
      h('span', { class: 'linea', html: `Oposición: <b>${esc(opo.nombre)}</b>` })), bTemario));
  const alPerfil = () => { nombreEl.textContent = nombreCompleto(); };
  window.addEventListener(EVENTO_PERFIL, alPerfil);

  // Selector de modo
  const contModos = h('div', { class: 'modos' });
  const chips = h('div', { class: 'chips-area', hidden: true });
  let areasSel: AreaId[] = [];
  const bNerd = h('button', { class: 'chip-nerd', type: 'button', title: 'Nota forense del área: qué cae, su peso y el temario', 'aria-label': 'Nota forense del área' }, '🤓');
  bNerd.addEventListener('click', seguro(async () => {
    sonar('clic', { volumen: 0.6 }); callar();
    await ventanaArea(areasSel.at(-1) ?? sesion.carta?.pregunta.area ?? 'A', dominio);
  }));
  const pintarChips = () => {
    chips.replaceChildren(...(Object.keys(temario.areas) as AreaId[]).map((id) => {
      const luz = dominio.area(id).luz;
      const b = h('button', { class: 'chip-area', type: 'button', 'aria-pressed': String(areasSel.includes(id)), title: `${temario.areas[id].nombre} · ${TEXTO_LUZ[luz]}` },
        h('span', { class: 'punto' }), temario.areas[id].corto, h('span', { class: 'chip-luz', html: htmlSemaforo(luz) }));
      b.style.setProperty('--c', `var(--area-${id})`);
      b.addEventListener('click', async () => {
        areasSel = areasSel.includes(id) ? areasSel.filter((x) => x !== id) : [...areasSel, id];
        b.setAttribute('aria-pressed', String(areasSel.includes(id)));
        await reiniciarCola('areas');
      });
      return b;
    }), bNerd);
  };
  const selModo = segmentos(MODOS, 'libre', async (m) => {
    if (m === 'simulacro') { await ventanaProximamente('Simulacro oficial', 'El simulacro de 60 + 50 preguntas con cuenta atrás de 110 minutos (convocatoria 2027) llega en la siguiente fase.'); marcarModo(sesion.modo); return; }
    chips.hidden = m !== 'areas';
    if (m === 'areas' && !areasSel.length) pintarChips();
    await reiniciarCola(m);
  }, 'Modo de estudio');
  const marcarModo = (m: ModoEstudio) => selModo.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(MODOS[i].valor === m)));
  contModos.append(selModo, chips);
  pintarChips();
  panel.append(contModos);

  // Marcadores
  const anillo = `<svg class="anillo-nota" viewBox="0 0 52 52" aria-hidden="true"><circle class="fondo" cx="26" cy="26" r="22"/><circle class="valor" cx="26" cy="26" r="22" stroke-dasharray="138.2" stroke-dashoffset="138.2"/></svg>`;
  const marcador = h('div', { class: 'marcador', role: 'group', 'aria-label': 'Marcador' });
  marcador.innerHTML = `
    <div class="marca acierto"><div class="etq"><span class="punto"></span>Aciertos</div><div class="val" data-m="aciertos">0</div></div>
    <div class="marca fallo"><div class="etq"><span class="punto"></span>Fallos</div><div class="val" data-m="fallos">0</div></div>
    <div class="marca blanco"><div class="etq"><span class="punto"></span>En blanco</div><div class="val" data-m="blancos">0</div></div>
    <div class="marca grande"><div><div class="etq">Netas</div><div class="val" data-m="netas">0</div></div></div>
    <div class="marca grande"><div><div class="etq">Nota /10</div><div class="val" data-m="nota">–</div></div>${anillo}</div>
    <div class="marca racha" data-r="a" style="grid-column: span 3"><div class="etq">${iconoHTML('flame')}Racha de aciertos</div><div class="val" data-m="rachaAciertos">0</div></div>
    <div class="marca racha" data-r="f" style="grid-column: span 3"><div class="etq">${iconoHTML('snowflake')}Racha de fallos</div><div class="val" data-m="rachaFallos">0</div></div>`;
  panel.append(marcador);

  // Herramientas
  const herr = h('div', { class: 'herramientas', role: 'toolbar', 'aria-label': 'Herramientas' });
  const bTiempo = h('button', { class: 'herramienta', type: 'button', 'aria-label': 'Objetivo de tiempo', title: 'Objetivo de tiempo' }, icono('timer'));
  const bStats = h('button', { class: 'herramienta', type: 'button', 'aria-label': 'Estadísticas de la sesión', title: 'Estadísticas de la sesión' }, icono('chart'));
  const bCal = h('button', { class: 'herramienta', type: 'button', 'aria-label': 'Calendario', title: 'Calendario' }, icono('calendar'));
  const bAj = h('button', { class: 'herramienta', type: 'button', 'aria-label': 'Ajustes', title: 'Ajustes' }, icono('settings'));
  const bAnalisis = h('button', { class: 'herramienta', type: 'button', 'aria-label': 'Análisis forense', title: 'Análisis forense: lo que más cae y cuánto pesa' }, icono('microscope'));
  herr.append(bTiempo, bStats, bAnalisis, bCal, bAj);
  panel.append(herr);

  // Feedback
  const feedback = h('section', { class: 'feedback', 'aria-live': 'polite', 'aria-label': 'Explicación' });
  panel.append(feedback);
  const bFin = h('button', { class: 'btn btn-principal fin-estudio', type: 'button' }, 'Fin de estudio');
  panel.append(bFin);

  // Móvil: barra flotante
  const barraMovil = h('div', { class: 'movil-barra' });
  const bDetener = h('button', { class: 'boton-detener', type: 'button', 'aria-label': 'Terminar sesión' }, h('span'));
  const estadoMovil = h('div', { class: 'movil-estado', 'aria-live': 'polite' });
  const bMenu = h('button', { class: 'boton-menu', type: 'button', 'aria-label': 'Menú', 'aria-haspopup': 'true' }, icono('more'));
  barraMovil.append(bDetener, estadoMovil, bMenu);
  escena.append(barraMovil);
  aplicarCristal(estadoMovil, { refraccion: false });
  aplicarCristal(bMenu, { refraccion: false });

  // ——— Marcadores ———
  const anilloValor = () => marcador.querySelector<SVGCircleElement>('.anillo-nota .valor')!;
  let previo = { ...sesion.estado };
  const pintarMarcador = () => {
    const e = sesion.estado;
    for (const el of marcador.querySelectorAll<HTMLElement>('[data-m]')) {
      const k = el.dataset.m as keyof typeof e;
      const v = k === 'nota' ? (e.vistas ? fmt(e.nota, 2) : '–') : k === 'netas' ? fmtNum(Math.round(e.netas * 100) / 100) : String(e[k]);
      if (el.textContent !== v) { el.textContent = v; if (e[k] !== previo[k]) { el.classList.remove('sube'); void el.offsetWidth; el.classList.add('sube'); } }
    }
    marcador.querySelector('[data-r="a"]')!.classList.toggle('on-a', e.rachaAciertos >= 3);
    marcador.querySelector('[data-r="f"]')!.classList.toggle('on-f', e.rachaFallos >= 2);
    const c = anilloValor();
    c.style.strokeDashoffset = String(138.2 * (1 - Math.min(1, e.nota / 10)));
    c.style.stroke = e.nota >= 5 ? 'var(--acierto)' : e.vistas ? 'var(--fallo)' : 'var(--primario)';
    estadoMovil.innerHTML = `<span class="p"><i style="background:var(--acierto)"></i>${e.aciertos}</span><span class="p"><i style="background:var(--fallo)"></i>${e.fallos}</span><span class="p">Nota ${e.vistas ? fmt(e.nota, 1) : '–'}</span>`;
    previo = { ...e };
  };

  // ——— Feedback ———
  const pintarFeedbackVacio = () => {
    feedback.replaceChildren(h('div', { class: 'fb-vacio', html: `${iconoHTML('sparkles')}<span>Responde para ver la explicación.<br>Teclas <span class="kbd">1</span>–<span class="kbd">4</span> o <span class="kbd">A</span>–<span class="kbd">D</span>, <span class="kbd">S</span> para saltar.</span>` }));
  };
  function contenidoFeedback(p: Pregunta, orden: Letra[], dada: Letra | null, res: Resultado): HTMLElement {
    const cont = h('div');
    const titulo = res === 'si' ? 'Correcto' : res === 'no' ? 'Incorrecto' : 'En blanco';
    const clase = res === 'si' ? 'ok' : res === 'no' ? 'ko' : 'blanco';
    const ic = res === 'si' ? `<svg class="check-dibujo" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>` : res === 'no' ? iconoHTML('x') : iconoHTML('skip');
    cont.append(h('div', { class: `fb-titulo ${clase}`, html: `<span class="sello">${ic}</span>${titulo}` }));
    const correctaVisual = visual(orden, p.correcta!);
    if (res !== 'si') cont.append(h('p', { class: 'fb-correcta', html: `Respuesta correcta: <b>${correctaVisual}) ${esc(p.opciones[p.correcta!])}</b>` }));
    if (p.explicacion) {
      cont.append(h('p', { class: 'fb-resumen' }, p.explicacion.resumen));
      const f = p.explicacion.fuente;
      if (f.norma && f.norma !== '—') {
        const art = f.articulo && f.articulo !== '—' ? (/^\d/.test(f.articulo) ? `, art. ${f.articulo}` : `, ${f.articulo}`) : '';
        const icCita = p.tipo === 'juridica' ? 'scale' : p.tipo === 'ofimatica' ? 'monitor' : p.tipo === 'psicotecnica' ? 'brain' : 'folder-open';
        cont.append(h('div', { class: 'cita', html: `${iconoHTML(icCita)}<span>${esc(f.norma)}${esc(art)}</span>${f.referencia_boe ? `<span class="boe">· ${esc(f.referencia_boe)}</span>` : ''}` }));
      }
      const pq = Object.entries(p.explicacion.por_que_no) as [Letra, string][];
      if (pq.length) {
        const det = h('details', { class: 'porque' });
        det.append(h('summary', { html: `¿Por qué no las otras?${iconoHTML('chevron-down')}` }));
        const ul = h('ul');
        pq.map(([l, t]) => [visual(orden, l), t, l] as const).sort((a, b) => a[0].localeCompare(b[0]))
          .forEach(([v, t, l]) => ul.append(h('li', { html: `<span class="l">${v}</span><span>${esc(t)}${l === dada ? ' <i style="color:var(--texto-suave)">(tu respuesta)</i>' : ''}</span>` })));
        det.append(ul);
        if (res === 'no') det.open = true;
        cont.append(det);
      }
    }
    if (p.aviso_vigencia) cont.append(h('div', { class: 'aviso-vigencia', html: `${iconoHTML('alert')}<span>${esc(p.aviso_vigencia)}</span>` }));
    if (p.grupo_duplicado) {
      const anios = [...new Set(app.datos.preguntas.filter((q) => q.grupo_duplicado === p.grupo_duplicado && q.examen).map((q) => q.examen!.anio))].sort();
      if (anios.length > 1) cont.append(h('p', { class: 'ha-caido' }, `Ha caído en: ${anios.join(' · ')}`));
    }
    return cont;
  }

  // ——— Carta ———
  let cartaEl: HTMLElement | null = null;
  let bSiguiente: HTMLButtonElement | null = null;
  let bSaltar: HTMLButtonElement | null = null;
  let hoja: HTMLElement | null = null;
  const textoOrigen = (p: Pregunta) => p.origen === 'generada' ? 'Creada por IA'
    : `Examen ${p.examen!.anio}${p.examen!.proceso === 'estabilizacion' ? ' · estabilización' : ''}${p.examen!.llamamiento === 'extraordinario' ? ' · extraordinario' : ''}${p.plantilla === 'provisional' ? ' · plantilla provisional' : ''}`;

  function crearCarta(): HTMLElement {
    const c = sesion.carta;
    if (!c) {
      const vacia = h('article', { class: 'carta' });
      vacia.style.setProperty('--c', 'var(--primario)');
      vacia.append(h('div', { class: 'carta-vacia' }, h('h2', {}, sesion.modo === 'fallos' ? 'No hay fallos pendientes' : sesion.modo === 'clave' ? 'Has repasado todas las imprescindibles' : 'Has visto todas las preguntas'),
        h('p', {}, sesion.modo === 'fallos' ? 'Buen trabajo: no queda ninguna fallada sin dominar. Cambia a «Libre» para seguir.' : 'No quedan preguntas en esta selección. Cambia de modo o de área, o termina la sesión.')));
      return vacia;
    }
    const p = c.pregunta;
    const area = temario.areas[p.area];
    const carta = h('article', { class: 'carta', 'aria-label': `Pregunta de ${area.nombre}` });
    const color = getComputedStyle(document.documentElement).getPropertyValue(`--area-${p.area}`).trim() || area.color;
    carta.style.setProperty('--c', `var(--area-${p.area})`);
    carta.style.setProperty('--c-tinta', tinta(color));
    const luz = dominio.luzPregunta(p.id);
    const origen = p.origen === 'generada'
      ? `<span class="distintivo-ia" title="Pregunta nueva redactada por IA con el estilo del tribunal">${iconoHTML('sparkles')}Creada por IA</span>`
      : `<span class="origen">${esc(textoOrigen(p))}</span>`;
    carta.append(h('header', { class: 'carta-pestana', html: `${htmlSemaforo(luz)}<span class="ico">${iconoHTML(ICONO_AREA[p.area])}</span><span class="area">${esc(area.nombre)}</span><span class="pestana-dcha">${origen}${htmlPrevision(p.prevision)}</span>` }));
    const cuerpo = h('div', { class: 'carta-cuerpo' });
    if (p.contexto) cuerpo.append(h('p', { class: 'carta-contexto' }, p.contexto));
    if (p.requiere_imagen) {
      const fig = h('figure', { class: 'carta-imagen', title: 'Ampliar' }, h('img', { src: import.meta.env.BASE_URL + p.requiere_imagen, alt: `Tabla ${p.contexto ?? ''}`, loading: 'eager' }));
      fig.addEventListener('click', () => abrirVentana({ contenido: h('img', { src: import.meta.env.BASE_URL + p.requiere_imagen, alt: '', style: { width: '100%', borderRadius: '12px', background: '#fff' } }), ancho: 1100, cerrar: true, acciones: [{ texto: 'Cerrar', valor: true, tipo: 'principal' }], etiqueta: 'Tabla ampliada' }));
      cuerpo.append(fig);
    }
    cuerpo.append(h('h2', { class: 'enunciado', id: 'enunciado' }, p.enunciado));
    const lista = h('ol', { class: 'opciones', 'aria-labelledby': 'enunciado' });
    c.orden.forEach((orig, i) => {
      const b = h('button', { class: 'opcion', type: 'button', 'data-orig': orig, 'data-vis': LETRAS[i] },
        h('span', { class: 'letra' }, `${LETRAS[i]}`), h('span', { class: 'txt' }, p.opciones[orig]), h('span', { class: 'marca-res' }));
      b.addEventListener('click', () => responder(orig));
      lista.append(h('li', {}, b));
    });
    cuerpo.append(lista);
    carta.append(cuerpo);
    const pie = h('footer', { class: 'carta-pie' });
    const ex = p.examen;
    pie.append(h('span', { class: 'info' }, ex ? `${ex.parte}.ª parte · ${ex.reserva ? 'reserva ' : 'n.º '}${ex.numero}${sesion.estado.total ? ` · ${sesion.estado.vistas + 1} de ${sesion.estado.total}` : ''}` : `Pregunta nueva para 2027${sesion.estado.total ? ` · ${sesion.estado.vistas + 1} de ${sesion.estado.total}` : ''}`));
    bSaltar = h('button', { class: 'btn btn-fantasma', type: 'button', html: `Saltar <span class="kbd">S</span>` });
    bSaltar.addEventListener('click', () => responder(null));
    bSiguiente = h('button', { class: 'btn btn-principal btn-siguiente', type: 'button', hidden: true, html: `Siguiente ${iconoHTML('arrow-right')}` });
    bSiguiente.addEventListener('click', () => siguiente());
    pie.append(h('div', { class: 'acciones-carta' }, bSaltar, bSiguiente));
    carta.append(pie);
    return carta;
  }

  async function mostrarCarta(entrada = true) {
    callar();
    const nueva = crearCarta();
    const vieja = cartaEl;
    cartaEl = nueva;
    if (vieja) {
      await gsap.to(vieja, { x: -40, opacity: 0, rotation: -1.5, duration: dur(0.2), ease: 'power2.in' });
      vieja.remove();
    }
    ladoCarta.append(nueva);
    const cuerpo = nueva.querySelector<HTMLElement>('.carta-cuerpo');
    if (cuerpo) {
      const revisar = () => cuerpo.classList.toggle('desborda', cuerpo.scrollHeight - cuerpo.clientHeight - cuerpo.scrollTop > 4);
      cuerpo.addEventListener('scroll', revisar, { passive: true });
      new ResizeObserver(revisar).observe(cuerpo);
      cuerpo.querySelector('img')?.addEventListener('load', revisar);
    }
    if (entrada) gsap.fromTo(nueva, { x: 46, opacity: 0, rotation: 1.5, scale: 0.985 }, { x: 0, opacity: 1, rotation: 0, scale: 1, duration: dur(0.36), ease: 'power3.out' });
    pintarFeedbackVacio();
    cerrarHoja();
    const p = sesion.carta?.pregunta;
    if (p) {
      sonar('carta', { volumen: 0.45 });
      hablar(p.enunciado, { onInicio: () => orbe.hablando(true), onPalabra: () => orbe.latir(), onFin: () => orbe.hablando(false) })
        .then(() => { const sig = sesion.asomar(); if (sig) precargar(sig.enunciado); });
    }
  }

  async function responder(orig: Letra | null) {
    const c = sesion.carta;
    if (!c || c.respondida || !cartaEl) return;
    callar(); orbe.hablando(false);
    const res = await sesion.responder(orig);
    dominio.anotar(c.pregunta.id, res);
    const sem = cartaEl.querySelector<HTMLElement>('.carta-pestana .semaforo');
    const luzNueva = dominio.luzPregunta(c.pregunta.id);
    if (sem && !sem.classList.contains(`luz-${luzNueva}`)) { sem.outerHTML = htmlSemaforo(luzNueva); cartaEl.querySelector('.carta-pestana .semaforo')?.classList.add('cambia'); }
    pintarChips();
    const botones = [...cartaEl.querySelectorAll<HTMLButtonElement>('.opcion')];
    botones.forEach((b) => (b.disabled = true));
    const correcta = botones.find((b) => b.dataset.orig === c.pregunta.correcta)!;
    const elegida = orig ? botones.find((b) => b.dataset.orig === orig)! : null;
    correcta.classList.add('es-correcta');
    correcta.querySelector('.marca-res')!.innerHTML = `<svg class="check-dibujo" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--acierto-tinta)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>`;
    botones.filter((b) => b !== correcta && b !== elegida).forEach((b) => b.classList.add('apagada'));
    if (res === 'si') {
      sonar('acierto', { volumen: 1.3 });
      if (!movimientoReducido()) gsap.fromTo(correcta, { scale: 1 }, { keyframes: { scale: [1, 1.025, 1] }, duration: 0.36, ease: 'power2.out' });
    } else if (res === 'no' && elegida) {
      sonar('fallo', { volumen: 1.2 });
      elegida.classList.add('elegida-mal');
      elegida.querySelector('.marca-res')!.innerHTML = iconoHTML('x');
      (elegida.querySelector('.marca-res svg') as SVGElement).style.cssText = 'font-size:20px;color:var(--fallo-tinta)';
      if (!movimientoReducido()) gsap.fromTo(elegida, { x: 0 }, { keyframes: { x: [0, -7, 6, -4, 3, 0] }, duration: 0.34, ease: 'none' });
    } else {
      sonar('clic', { volumen: 0.5 });
    }
    bSaltar!.hidden = true;
    bSiguiente!.hidden = false;
    gsap.fromTo(bSiguiente!, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: dur(0.25) });
    const fb = contenidoFeedback(c.pregunta, c.orden, orig, res);
    if (esMovil(app.ajustes)) abrirHoja(fb);
    else {
      feedback.replaceChildren(fb);
      gsap.fromTo(fb, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: dur(0.3) });
    }
    if (res === 'no' && sesion.estado.rachaFallos === 3) setTimeout(() => tresFallos(), 700);
  }

  async function siguiente() {
    if (!sesion.carta?.respondida && sesion.carta) return;
    sesion.siguiente();
    await mostrarCarta();
  }

  // ——— Hoja inferior (móvil) ———
  function abrirHoja(contenido: HTMLElement) {
    cerrarHoja();
    hoja = h('div', { class: 'hoja', role: 'dialog', 'aria-label': 'Explicación' }, h('div', { class: 'asa', 'aria-hidden': 'true' }), contenido);
    const sig = h('button', { class: 'btn btn-principal', type: 'button', html: `Siguiente ${iconoHTML('arrow-right')}` });
    sig.addEventListener('click', () => siguiente());
    hoja.append(h('div', { class: 'acciones-hoja' }, sig));
    document.getElementById('capa-modal')!.append(hoja);
    aplicarCristal(hoja, { refraccion: false });
    gsap.fromTo(hoja, { yPercent: 100 }, { yPercent: 0, duration: dur(0.38), ease: 'power3.out' });
    // Gesto hacia abajo para cerrar
    let y0 = 0, dy = 0, arrastrando = false;
    hoja.addEventListener('pointerdown', (e) => { if (hoja!.scrollTop > 0) return; arrastrando = true; y0 = e.clientY; dy = 0; hoja!.setPointerCapture(e.pointerId); });
    hoja.addEventListener('pointermove', (e) => { if (!arrastrando) return; dy = Math.max(0, e.clientY - y0); gsap.set(hoja!, { y: dy }); });
    const soltar = () => { if (!arrastrando) return; arrastrando = false; if (dy > 90) { const hj = hoja; hoja = null; gsap.to(hj, { y: '+=' + innerHeight, duration: 0.3, onComplete: () => hj?.remove() }); } else gsap.to(hoja!, { y: 0, duration: 0.25 }); };
    hoja.addEventListener('pointerup', soltar); hoja.addEventListener('pointercancel', soltar);
  }
  function cerrarHoja() {
    if (!hoja) return;
    const hj = hoja; hoja = null;
    gsap.to(hj, { yPercent: 100, duration: dur(0.25), ease: 'power2.in', onComplete: () => hj.remove() });
  }

  // ——— Modo / cola ———
  async function reiniciarCola(modo: ModoEstudio) {
    const estado = sesion.estado, objetivo = sesion.objetivoMinutos;
    const nueva = new Sesion(app.datos.preguntas, opo.id, modo, regla, app.ajustes, areasSel);
    nueva.estado = { ...estado };
    nueva.objetivoMinutos = objetivo;
    nueva.historial = sesion.historial;
    nueva.areaPrevia = sesion.carta?.pregunta.area ?? null;
    // Conserva identidad e inicio de la sesión real para el registro
    Object.assign(nueva, { id: sesion.id, inicio: sesion.inicio });
    sesion = nueva;
    desuscribir(); desuscribir = sesion.al(pintarMarcador);
    await sesion.preparar();
    sesion.estado.total = sesion.estado.vistas + sesion.quedan;
    sesion.siguiente();
    marcarModo(modo);
    await mostrarCarta();
  }

  // ——— Rachas: 3 fallos seguidos ———
  async function tresFallos() {
    const r = await abrirVentana<'pausa' | 'area' | 'seguir'>({
      clase: 'ventana-asistente-cont', etiqueta: 'Mensaje del asistente', cerrar: 'seguir', ancho: 600,
      contenido: (() => {
        const o = new Orbe(64);
        const frase = fraseTresFallos();
        hablar(frase, { onInicio: () => o.hablando(true), onPalabra: () => o.latir(), onFin: () => o.hablando(false) });
        return h('div', { class: 'ventana-asistente' }, o.el, h('div', {}, h('h2', {}, 'Tres seguidas'), h('p', { class: 'texto' }, frase)));
      })(),
      acciones: [{ texto: 'Seguir', valor: 'seguir', tipo: 'fantasma' }, { texto: 'Cambiar de área', valor: 'area', tipo: 'secundario' }, { texto: 'Pausa 1 min', valor: 'pausa', tipo: 'principal', icono: icono('coffee') }],
    });
    callar();
    if (r === 'pausa') await ventanaPausa(60);
    if (r === 'area') {
      const actual = sesion.carta?.pregunta.area;
      const elegidas = await elegirAreas(temario, areasSel.length ? areasSel : (Object.keys(temario.areas) as AreaId[]).filter((a) => a !== actual));
      if (elegidas?.length) { areasSel = elegidas; pintarChips(); chips.hidden = false; await reiniciarCola('areas'); }
    }
  }

  // ——— Objetivo de tiempo ———
  let objetivo: { fin: number; minutos: number; id: number } | null = null;
  const pintarObjetivo = () => {
    bTiempo.querySelector('.progreso')?.remove(); bTiempo.querySelector('.tiempo')?.remove();
    if (!objetivo) return;
    const restante = Math.max(0, objetivo.fin - Date.now());
    const total = objetivo.minutos * 60000;
    const w = bTiempo.clientWidth - 6, hgt = bTiempo.clientHeight - 6, per = 2 * (w + hgt - 4 * 13) + 2 * Math.PI * 13;
    bTiempo.insertAdjacentHTML('beforeend', `<svg class="progreso" viewBox="0 0 ${w} ${hgt}" aria-hidden="true"><rect x="1.25" y="1.25" width="${w - 2.5}" height="${hgt - 2.5}" rx="13" stroke-dasharray="${per}" stroke-dashoffset="${per * (restante / total)}"/></svg><span class="tiempo">${Math.ceil(restante / 60000)}′</span>`);
  };
  bTiempo.addEventListener('click', async () => {
    sonar('clic', { volumen: 0.6 });
    const min = await ventanaObjetivo(objetivo?.minutos ?? null);
    if (min === undefined) return;
    if (objetivo) clearInterval(objetivo.id);
    if (min === null) { objetivo = null; sesion.objetivoMinutos = null; pintarObjetivo(); return; }
    sesion.objetivoMinutos = min;
    objetivo = { minutos: min, fin: Date.now() + min * 60000, id: 0 };
    objetivo.id = window.setInterval(async () => {
      pintarObjetivo();
      if (objetivo && Date.now() >= objetivo.fin) {
        clearInterval(objetivo.id); const m = objetivo.minutos; objetivo = null; pintarObjetivo();
        sonar('objetivo');
        const r = await ventanaObjetivoCumplido(m);
        if (r === 'descansar') terminar();
      }
    }, 1000);
    pintarObjetivo();
  });

  // ——— Otras herramientas ———
  bStats.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); callar(); await ventanaEstadisticasSesion(sesion, temario, false, dominio); }));
  bAnalisis.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); callar(); await ventanaAnalisis(dominio); }));
  bCal.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); callar(); await abrirCalendario(); }));
  bAj.addEventListener('click', seguro(async () => { sonar('clic', { volumen: 0.6 }); callar(); await abrirAjustes(); }));

  // Menú flotante (móvil)
  let menu: HTMLElement | null = null;
  const cerrarMenu = () => { if (!menu) return; const m = menu; menu = null; gsap.to(m, { opacity: 0, y: -6, scale: 0.97, duration: 0.18, onComplete: () => m.remove() }); };
  bMenu.addEventListener('click', () => {
    if (menu) return cerrarMenu();
    sonar('clic', { volumen: 0.6 });
    menu = h('div', { class: 'menu-flotante', role: 'menu' });
    const item = (ic: Parameters<typeof icono>[0], t: string, f: () => void) => { const b = h('button', { role: 'menuitem', type: 'button' }, icono(ic), t); b.addEventListener('click', () => { cerrarMenu(); f(); }); return b; };
    menu.append(item('libro', 'Mi Temario', () => bTemario.click()), item('layers', 'Modo de estudio', async () => {
      const m = await abrirVentana<ModoEstudio | null>({ titulo: 'Modo de estudio', cerrar: null, acciones: MODOS.map((x) => ({ texto: x.texto, valor: x.valor, tipo: x.valor === sesion.modo ? 'principal' as const : 'secundario' as const })) });
      if (m === 'simulacro') return void ventanaProximamente('Simulacro oficial', 'Llega en la siguiente fase.');
      if (m === 'areas') { const el = await elegirAreas(temario, areasSel); if (el?.length) { areasSel = el; pintarChips(); await reiniciarCola('areas'); } }
      else if (m) await reiniciarCola(m);
    }), item('microscope', 'Análisis forense', () => bAnalisis.click()), item('sparkles', '🤓 Nota del área', () => bNerd.click()), item('timer', 'Objetivo de tiempo', () => bTiempo.click()), item('chart', 'Estadísticas', () => bStats.click()), item('calendar', 'Calendario', () => bCal.click()), item('settings', 'Ajustes', () => bAj.click()));
    document.getElementById('capa-modal')!.append(menu);
    aplicarCristal(menu, { refraccion: false });
    gsap.fromTo(menu, { opacity: 0, y: -8, scale: 0.96, transformOrigin: '100% 0%' }, { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'back.out(1.6)' });
  });
  document.addEventListener('pointerdown', (e) => { if (menu && !menu.contains(e.target as Node) && !bMenu.contains(e.target as Node)) cerrarMenu(); });

  // ——— Fin de sesión ———
  async function terminar() {
    callar(); cerrarHoja(); cerrarMenu();
    if (objetivo) clearInterval(objetivo.id);
    const { actual, anterior } = await sesion.terminar();
    const r = await ventanaFinSesion(actual, anterior);
    if (r === 'estadisticas') await ventanaEstadisticasSesion(sesion, temario, true, dominio);
    mostrarEscena((await import('./barajas')).escenaBarajas);
  }
  bFin.addEventListener('click', () => { sonar('clic', { volumen: 0.6 }); terminar(); });
  bDetener.addEventListener('click', () => { sonar('clic', { volumen: 0.6 }); terminar(); });

  // ——— Teclado: 1–4 / A–D responder, S saltar, Enter/Espacio siguiente, V repetir voz ———
  const teclas = (e: KeyboardEvent) => {
    if (document.querySelector('.velo') || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target as HTMLElement;
    if (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName)) return;
    const c = sesion.carta;
    const k = e.key.toLowerCase();
    if (c && !c.respondida) {
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? ['1', '2', '3', '4'].indexOf(k) : ['a', 'b', 'c', 'd'].indexOf(k);
      if (idx >= 0) { e.preventDefault(); responder(c.orden[idx]); return; }
      if (k === 's') { e.preventDefault(); responder(null); return; }
    } else if (c && (k === 'enter' || k === ' ')) {
      if (t?.tagName === 'BUTTON' && t !== bSiguiente && !t.classList.contains('opcion')) return;
      e.preventDefault(); siguiente(); return;
    }
    if (k === 't') { e.preventDefault(); bTemario.click(); return; }
    if (k === 'v' && c) { e.preventDefault(); hablar(c.pregunta.enunciado, { onInicio: () => orbe.hablando(true), onPalabra: () => orbe.latir(), onFin: () => orbe.hablando(false) }); }
  };
  document.addEventListener('keydown', teclas);

  // ——— Arranque de la sesión ———
  let desuscribir = sesion.al(pintarMarcador);
  const offAjustes = alCambiarAjustes(() => { if (cartaEl && sesion.carta) { const p = sesion.carta.pregunta; const color = getComputedStyle(document.documentElement).getPropertyValue(`--area-${p.area}`).trim(); cartaEl.style.setProperty('--c-tinta', tinta(color)); } });
  pintarMarcador();
  pintarFeedbackVacio();
  (async () => {
    await dominio.cargar();
    pintarChips();
    await sesion.preparar();
    sesion.siguiente();
    const t = gsap.timeline();
    t.fromTo(panel, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.7), ease: 'power3.out' }, 0);
    t.fromTo([...panel.children], { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.5), stagger: 0.05 }, dur(0.15));
    t.fromTo(barraMovil, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.5) }, dur(0.2));
    await mostrarCarta(false);
    gsap.fromTo(cartaEl, { scale: 0.94, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: dur(0.7), ease: 'back.out(1.4)', delay: dur(0.1) });
  })();

  return () => {
    callar(); cerrarHoja(); cerrarMenu(); orbe.destruir(); desuscribir(); offAjustes(); window.removeEventListener(EVENTO_PERFIL, alPerfil);
    if (objetivo) clearInterval(objetivo.id);
    document.removeEventListener('keydown', teclas);
  };
}
