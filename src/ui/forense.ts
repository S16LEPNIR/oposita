import './forense.css';
import { app } from '../app';
import { abrirVentana } from './modal';
import { h, esc } from './dom';
import { iconoHTML, ICONO_AREA } from '../diseno/iconos';
import { segmentos } from './interruptores';
import { sonar } from '../asistente/sonido';
import { abrirApuntes } from './apuntes';
import { htmlSemaforo, TEXTO_LUZ, type Dominio, type Luz } from '../motor/dominio';
import { TEXTO_PREVISION, type AreaId, type ArticuloForense, type Prevision, type TemaForense } from '../motor/tipos';

const F = () => app.datos.forense;
const fmt1 = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });
const pct = (n: number) => `${Math.round(n * 100)} %`;

/** Etiqueta de previsión («Casi seguro»…). */
export const htmlPrevision = (p: Prevision, corta = false) =>
  `<span class="prevision pv-${p}" title="Previsión para 2027: ${TEXTO_PREVISION[p]}">${corta ? '' : '<i></i>'}${TEXTO_PREVISION[p]}</span>`;

const nombreArt = (a: ArticuloForense) => `Art. ${a.art} ${a.norma === 'Constitución Española' ? 'CE' : a.norma}`;
const enlace = (url: string | null, texto: string) => url ? `<a class="fz-enlace" href="${esc(url)}" target="_blank" rel="noopener">${esc(texto)} ${iconoHTML('arrow-right')}</a>` : '';
/** Chip clicable de un artículo: abre el texto en una ventana propia (o el BOE, si no lo tenemos). */
const chipArt = (k: string) => {
  const a = F().articulos[k];
  if (!a) return '';
  return `<button type="button" class="fz-art" data-art="${esc(k)}" title="${a.texto ? 'Leer el artículo' : 'Abrir en el BOE'}"><b>${esc(nombreArt(a))}</b><span>${a.n}× · ${a.anios.join(', ')}</span></button>`;
};

/** Texto de un artículo en una ventana con la estética de la app; si no hay texto, abre el BOE. */
export async function abrirArticulo(k: string) {
  const a = F().articulos[k];
  if (!a) return;
  if (!a.texto) { if (a.url) window.open(a.url, '_blank', 'noopener'); return; }
  sonar('clic', { volumen: 0.5 });
  const cont = h('div', { class: 'fz-articulo' });
  // El texto viene del PDF con saltos de maquetación: solo se respetan los que abren apartado (1., 2.º, a)).
  const parrafos = a.texto.split(/\n+(?=\d+\.|\d+\.º|[a-zñ]\)\s)/).map((t) => `<p>${esc(t.replace(/\s*\n\s*/g, ' '))}</p>`).join('');
  const preguntas = a.ids.map((id) => app.datos.porId.get(id)).filter(Boolean)
    .map((p) => `<li><span class="fz-meta">${p!.examen!.anio} · ${p!.examen!.parte}.ª parte · ${p!.examen!.reserva ? 'reserva ' : 'n.º '}${p!.examen!.numero}</span>${esc(p!.enunciado)}</li>`).join('');
  cont.innerHTML = `<p class="fz-sub">${esc(a.apodo ? `${a.norma} (${a.apodo})` : a.norma)} · ha caído <b>${a.n} ${a.n === 1 ? 'vez' : 'veces'}</b> (${a.anios.join(', ')})</p>
    <div class="fz-texto">${parrafos}</div>
    <details class="fz-plegable"><summary>Las preguntas que ha generado ${iconoHTML('chevron-down')}</summary><ul class="fz-preguntas">${preguntas}</ul></details>
    <p class="fz-fuente">Texto: Código BOE-435 (consolidado a 20/05/2026). ${enlace(a.url, 'Ver en el BOE')}</p>`;
  await abrirVentana({ titulo: nombreArt(a), contenido: cont, cerrar: true, ancho: 640, clase: 'ventana-forense', acciones: [{ texto: 'Cerrar', valor: true, tipo: 'principal' }] });
}

/** Delegación de clics en artículos dentro de un contenedor. */
function activarArticulos(el: HTMLElement) {
  el.addEventListener('click', (e) => {
    const ap = (e.target as HTMLElement).closest<HTMLElement>('[data-apuntes]');
    if (ap) { e.preventDefault(); abrirApuntes(Number(ap.dataset.apuntes)); return; }
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-art]');
    if (b) { e.preventDefault(); abrirArticulo(b.dataset.art!); }
  });
}

/** Mini gráfica de columnas: preguntas por examen (los recientes resaltados). */
function columnas(porEx: Record<string, number>, color: string): string {
  const ex = F().examenes, m = Math.max(1, ...ex.map((e) => porEx[e.clave] ?? 0));
  return `<div class="fz-columnas" role="img" aria-label="Preguntas por examen">${ex.map((e) => {
    const v = porEx[e.clave] ?? 0, rec = F().recientes.includes(e.clave);
    return `<div class="col${rec ? ' rec' : ''}" title="${esc(e.nombre)}: ${v}"><b>${v}</b><i style="height:${Math.max(3, (v / m) * 64)}px;background:${color}"></i><span>${esc(e.nombre.replace(/ (libre|estab\.|extr\.)/g, (x) => x === ' extr.' ? '·x' : x === ' estab.' ? '·e' : ''))}</span></div>`;
  }).join('')}</div>`;
}

const filaTema = (t: TemaForense, dom: Dominio, abierto = false) => {
  const b = dom.tema(t.numero);
  return `<details class="fz-tema"${abierto ? ' open' : ''}><summary>
      ${htmlSemaforo(b.luz, `${TEXTO_LUZ[b.luz]}${b.n ? ` (${b.aciertos}/${b.n})` : ''}`)}
      <span class="fz-tema-n">T${t.numero}</span><span class="fz-tema-t">${esc(t.titulo.split(/[.:]/)[0])}</span>${htmlPrevision(t.etiqueta)}${iconoHTML('chevron-down')}
    </summary>
    <div class="fz-tema-cuerpo">
      <p class="fz-datos"><b>${fmt1(t.mediaRec)}</b> preguntas de media en 2024–2026 (entre ${t.min} y ${t.max} en los exámenes libres) · ha salido en <b>${t.presencia} de 11</b> exámenes · ≈ <b>${fmt1(t.puntos)}</b> puntos</p>
      <h4>Revisa el temario de este tema</h4>
      <ul class="fz-epigrafes">${t.epigrafes.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      ${t.articulos.length ? `<h4>Artículos que más caen</h4><div class="fz-arts">${t.articulos.map(chipArt).join('')}</div>` : ''}
      ${t.normas.length ? `<h4>Normas de referencia</h4><ul class="fz-normas">${t.normas.map((n) => `<li>${n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.norma)}</a>` : esc(n.norma)}${n.apodo ? ` <span>· ${esc(n.apodo)}</span>` : ''} <em>${n.n} preg.</em></li>`).join('')}</ul>` : ''}
      <button type="button" class="fz-apuntes" data-apuntes="${t.numero}" style="--c:var(--area-${t.area})" title="Resumen para repasar el tema">📒 APUNTES</button>
    </div></details>`;
};

/** Contenido forense de un área (lo que abre el 🤓). */
function contenidoArea(id: AreaId, dom: Dominio): HTMLElement {
  const f = F(), a = f.areas[id], ar = app.datos.temario.areas[id];
  const color = getComputedStyle(document.documentElement).getPropertyValue(`--area-${id}`).trim() || ar.color;
  const b = dom.area(id);
  const temas = a.temas.map((n) => f.temas.find((t) => t.numero === n)!).filter(Boolean);
  const tablaRec = (filas: { nombre: string; porEx: Record<string, number> }[]) => `<table class="fz-tabla"><thead><tr><th></th>${f.recientes.map((e) => `<th>${esc(f.examenes.find((x) => x.clave === e)!.nombre)}</th>`).join('')}</tr></thead><tbody>${filas.filter((r) => Object.values(r.porEx).some(Boolean)).map((r) => `<tr><td>${esc(r.nombre)}</td>${f.recientes.map((e) => `<td>${r.porEx[e] || '–'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const el = h('div', { class: 'fz' });
  el.style.setProperty('--c', color);
  el.innerHTML = `
    <div class="fz-cabecera"><span class="fz-ico">${iconoHTML(ICONO_AREA[id])}</span><div><h3>${esc(ar.nombre)}</h3><p>${esc(a.descripcion)}</p></div></div>
    <div class="fz-kpis">
      <div><span>Previsión 2027</span>${htmlPrevision(a.etiqueta)}</div>
      <div><span>Preguntas por examen</span><b>${fmt1(a.mediaRec)}</b><small>media 2024–2026 · ${a.parte}.ª parte</small></div>
      <div><span>Peso en la nota</span><b>≈ ${fmt1(a.puntos)}</b><small>de 50 puntos de la ${a.parte}.ª parte</small></div>
      <div><span>Tu dominio</span>${htmlSemaforo(b.luz)}<small>${b.n ? `${pct(b.tasa)} en tus últimas ${b.n}` : 'Aún sin respuestas'}</small></div>
    </div>
    <section class="fz-bloque"><h4>Su peso a lo largo del tiempo</h4>${columnas(a.porEx, color)}<p class="fz-nota">Preguntas ordinarias por examen (sin reservas). ·e = estabilización, ·x = extraordinario.</p></section>
    ${a.consejos.length ? `<section class="fz-bloque fz-claves"><h4>${iconoHTML('sparkles')} Lo que tienes que saber</h4><ul>${a.consejos.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></section>` : ''}
    ${a.articulos.length ? `<section class="fz-bloque"><h4>Los artículos que más caen</h4><div class="fz-arts">${a.articulos.map(chipArt).join('')}</div><p class="fz-nota">Pulsa un artículo para leerlo aquí mismo.</p></section>` : ''}
    ${a.programas ? `<section class="fz-bloque"><h4>Preguntas por programa</h4>${tablaRec(a.programas)}</section>` : ''}
    ${a.subtipos ? `<section class="fz-bloque"><h4>Tipos de psicotécnico</h4>${tablaRec(a.subtipos)}</section>` : ''}
    ${a.repetidas.length ? `<section class="fz-bloque"><h4>Preguntas que se repiten tal cual</h4><ul class="fz-repes">${a.repetidas.map((r) => `<li><span class="fz-meta">${esc(r.examenes.join(' → '))}</span>${esc(r.enunciado)}${r.respuesta ? `<b>✔ ${esc(r.respuesta)}</b>` : ''}</li>`).join('')}</ul></section>` : ''}
    ${temas.length ? `<section class="fz-bloque"><h4>Revisa el temario de esta área</h4><div class="fz-temas">${temas.map((t, i) => filaTema(t, dom, i === 0 && temas.length === 1)).join('')}</div></section>` : ''}
    <p class="fz-nota">${esc(f.criterio)}</p>`;
  activarArticulos(el);
  return el;
}

/** 🤓 Ventana forense de un área (con selector para cambiar de área). */
export function ventanaArea(inicial: AreaId, dom: Dominio) {
  const ids = Object.keys(app.datos.temario.areas) as AreaId[];
  const cont = h('div');
  const cuerpo = h('div');
  const pintar = (id: AreaId) => { cuerpo.replaceChildren(contenidoArea(id, dom)); cuerpo.closest('.ventana')?.scrollTo({ top: 0 }); };
  const sel = segmentos(ids.map((id) => ({ valor: id, texto: app.datos.temario.areas[id].corto })), inicial, (id) => { sonar('clic', { volumen: 0.4 }); pintar(id); }, 'Área');
  sel.classList.add('fz-selector');
  cont.append(sel, cuerpo);
  pintar(inicial);
  return abrirVentana({ titulo: '🤓 Nota forense del área', contenido: cont, cerrar: true, ancho: 760, clase: 'ventana-forense', alMontar: () => requestAnimationFrame(() => { const b = sel.querySelector<HTMLElement>('[aria-pressed="true"]'); if (b) sel.scrollLeft = b.offsetLeft - sel.clientWidth / 2 + b.offsetWidth / 2; }), acciones: [{ texto: 'A estudiar', valor: true, tipo: 'principal' }] });
}

/** Prioridad de estudio: peso del tema en el examen × lo que te falta por dominarlo. */
export function prioridades(dom: Dominio) {
  return F().temas.map((t) => {
    const b = dom.tema(t.numero);
    const falta = b.n < 5 ? 1 : 1 - b.tasa;
    return { t, b, prioridad: t.puntos * (0.25 + falta) };
  }).sort((x, y) => y.prioridad - x.prioridad);
}

/** Análisis general y leyenda de áreas, temas y datos prácticos. */
export function ventanaAnalisis(dom: Dominio) {
  const f = F(), temario = app.datos.temario;
  const ids = Object.keys(temario.areas) as AreaId[];
  const maxPts = Math.max(...ids.map((id) => f.areas[id].puntos));
  const vistas: Record<string, () => string> = {
    resumen: () => {
      const top = [...f.temas].sort((a, b) => b.puntos - a.puntos).slice(0, 8);
      const prio = prioridades(dom).slice(0, 5);
      return `
      <section class="fz-bloque"><h4>Dónde están los puntos (media 2024–2026)</h4>
        <div class="fz-barras">${[...ids].sort((a, b) => f.areas[b].puntos - f.areas[a].puntos).map((id) => `<div class="fz-barra" style="--c:var(--area-${id})">
          <span class="n">${esc(temario.areas[id].corto)}</span><span class="b"><i style="width:${(f.areas[id].puntos / maxPts) * 100}%"></i></span><span class="v"><b>${fmt1(f.areas[id].puntos)}</b> pts · ${fmt1(f.areas[id].mediaRec)} preg.</span>${htmlPrevision(f.areas[id].etiqueta)}</div>`).join('')}</div>
        <p class="fz-nota">Puntos ≈ preguntas × valor de cada acierto (0,83 en la 1.ª parte, 1 en la 2.ª). Cada parte vale 50.</p></section>
      <section class="fz-bloque"><h4>${iconoHTML('target')} Qué estudiar ahora</h4><ol class="fz-prio">${prio.map(({ t, b }) => `<li>${htmlSemaforo(b.luz)}<span><b>T${t.numero}</b> ${esc(t.titulo.split(/[.:]/)[0])}</span><em>≈ ${fmt1(t.puntos)} pts${b.n ? ` · ${pct(b.tasa)}` : ''}</em></li>`).join('')}</ol>
        <p class="fz-nota">Ordenado por peso del tema en el examen y por lo que te falta para dominarlo según tus respuestas.</p></section>
      <section class="fz-bloque"><h4>Los temas que más pesan</h4><div class="fz-temas">${top.map((t) => filaTema(t, dom)).join('')}</div></section>`;
    },
    areas: () => `<div class="fz-leyenda">${ids.map((id) => {
      const a = f.areas[id], b = dom.area(id);
      return `<article class="fz-tarjeta" style="--c:var(--area-${id})"><header><span class="fz-ico">${iconoHTML(ICONO_AREA[id])}</span><b>${esc(temario.areas[id].nombre)}</b>${htmlSemaforo(b.luz)}</header>
        <p>${esc(a.descripcion)}</p>
        <p class="fz-datos">${htmlPrevision(a.etiqueta)} <span><b>${fmt1(a.mediaRec)}</b> preg./examen · ≈ <b>${fmt1(a.puntos)}</b> pts · ${a.parte}.ª parte</span></p>
        ${a.articulos.length ? `<div class="fz-arts">${a.articulos.slice(0, 4).map(chipArt).join('')}</div>` : ''}
        <div class="fz-temas">${a.temas.map((n) => f.temas.find((t) => t.numero === n)!).map((t) => filaTema(t, dom)).join('')}</div></article>`;
    }).join('')}</div>`,
    caen: () => `
      <section class="fz-bloque"><h4>Los artículos fetiche del tribunal</h4><div class="fz-arts">${Object.entries(f.articulos).sort((a, b) => b[1].n - a[1].n || b[1].anios.length - a[1].anios.length).slice(0, 24).map(([k]) => chipArt(k)).join('')}</div><p class="fz-nota">Pulsa para leer el artículo dentro de la app.</p></section>
      <section class="fz-bloque"><h4>Preguntas que han caído tal cual en varios exámenes</h4><ul class="fz-repes">${f.repetidas.slice(0, 18).map((r) => `<li style="--c:var(--area-${r.area})"><span class="fz-meta">${esc(r.examenes.join(' → '))}</span>${esc(r.enunciado)}${r.respuesta ? `<b>✔ ${esc(r.respuesta)}</b>` : ''}</li>`).join('')}</ul></section>`,
    practico: () => `<section class="fz-bloque"><ul class="fz-practicos">${f.practicos.map((p) => `<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span></li>`).join('')}</ul></section>
      <section class="fz-bloque"><h4>Cómo leer las etiquetas</h4><ul class="fz-leyenda-et">
        ${(['casi_seguro', 'muy_probable', 'probable', 'posible'] as Prevision[]).map((p) => `<li>${htmlPrevision(p)}</li>`).join('')}</ul><p class="fz-nota">${esc(f.criterio)}</p>
        <ul class="fz-leyenda-et">${(['rojo', 'amarillo', 'verde'] as Luz[]).map((l) => `<li>${htmlSemaforo(l)} ${TEXTO_LUZ[l]}</li>`).join('')}</ul><p class="fz-nota">El semáforo empieza en rojo y cambia con tus respuestas (últimas 40 del área o tema; mínimo 8 por área y 5 por tema).</p></section>`,
  };
  const cont = h('div', { class: 'fz' });
  const cuerpo = h('div');
  const pintar = (v: string) => { cuerpo.innerHTML = vistas[v](); };
  const sel = segmentos([{ valor: 'resumen', texto: 'Resumen' }, { valor: 'areas', texto: 'Leyenda' }, { valor: 'caen', texto: 'Lo que más cae' }, { valor: 'practico', texto: 'Datos útiles' }], 'resumen', (v) => { sonar('clic', { volumen: 0.4 }); pintar(v); }, 'Sección');
  sel.classList.add('fz-selector');
  cont.append(sel, cuerpo);
  activarArticulos(cuerpo);
  pintar('resumen');
  return abrirVentana({ titulo: 'Análisis forense · convocatoria 2027', contenido: cont, cerrar: true, ancho: 780, clase: 'ventana-forense', acciones: [{ texto: 'Cerrar', valor: true, tipo: 'principal' }] });
}

/** «Tu perfil» para las estadísticas: temas de mejor a peor con todas tus respuestas. */
export function htmlPerfil(dom: Dominio): string {
  const f = F(), temario = app.datos.temario;
  if (!dom.respuestas) return '<p class="es-nada">Cuando respondas preguntas, aquí verás tus temas de mejor a peor.</p>';
  const filas = f.temas.map((t) => ({ t, b: dom.tema(t.numero) })).filter((x) => x.b.n > 0)
    .sort((x, y) => y.b.tasa - x.b.tasa || y.b.n - x.b.n);
  const areas = (Object.keys(temario.areas) as AreaId[]).map((id) => ({ id, b: dom.area(id) })).filter((x) => x.b.n > 0).sort((x, y) => y.b.tasa - x.b.tasa);
  const sin = f.temas.filter((t) => !dom.tema(t.numero).n);
  const fila = (nombre: string, b: ReturnType<Dominio['tema']>, c: string) => `<div class="pf-fila" style="--c:${c}">${htmlSemaforo(b.luz)}<span class="pf-n">${nombre}</span><span class="es-area-barra"><i style="width:${Math.round(b.tasa * 100)}%"></i></span><span class="es-area-dato"><b>${pct(b.tasa)}</b> · ${b.aciertos}/${b.n}</span></div>`;
  const prio = prioridades(dom).slice(0, 3);
  return `
    <div class="pf-grupo"><h5>Áreas</h5>${areas.map(({ id, b }) => fila(esc(temario.areas[id].corto), b, `var(--area-${id})`)).join('')}</div>
    <div class="pf-grupo"><h5>Temas, de mejor a peor</h5>${filas.map(({ t, b }) => fila(`<b>T${t.numero}</b> ${esc(t.titulo.split(/[.:]/)[0])}`, b, `var(--area-${t.area})`)).join('')}</div>
    ${sin.length ? `<p class="es-nada">Sin practicar todavía: ${sin.map((t) => `T${t.numero}`).join(', ')}.</p>` : ''}
    <p class="pf-consejo">${iconoHTML('target')}<span>Prioridad ahora: ${prio.map(({ t }) => `<b>T${t.numero}</b>`).join(', ')} (más peso en el examen y menos dominio).</span></p>`;
}
