import gsap from 'gsap';
import './apuntes.css';
import { app } from '../app';
import { abrirVentana } from './modal';
import { h, esc } from './dom';
import { iconoHTML, ICONO_AREA } from '../diseno/iconos';
import { sonar } from '../asistente/sonido';
import { dur } from '../diseno/movimiento';
import { LETRAS } from '../motor/barajar';
import type { Letra } from '../motor/tipos';

// —— Tipos de bloque (generados por scripts/apuntes.mjs) ——
type Bloque =
  | { t: 'intro' | 'p' | 'h' | 'consejo' | 'ojo' | 'regla'; x: string }
  | { t: 'ejemplo'; x: string; titulo?: string }
  | { t: 'lista'; items: string[]; titulo?: string }
  | { t: 'mapa'; raiz: string; ramas: { ico: string; t: string; x?: string; hijos?: string[] }[] }
  | { t: 'iconos'; titulo?: string; items: { ico: string; t: string; x: string }[] }
  | { t: 'pasos'; titulo?: string; items: { t: string; x: string }[] }
  | { t: 'tabla'; titulo?: string; cab: string[]; filas: string[][]; nota?: string }
  | { t: 'tarjetas'; titulo?: string; items: [string, string][] }
  | { t: 'cifras'; titulo?: string; items: [string, string][] }
  | { t: 'art'; n: string; a: string; norma: string; parrafos: string[]; marcas?: string[]; nota?: string; url: string | null; titulo?: string | false }
  | { t: 'cayo'; ids: string[] };
interface TemaApuntes { lema: string; minutos: number | null; bloques: Bloque[] }
interface Apuntes { temas: Record<string, TemaApuntes>; textos: Record<string, { titulo: string; norma: string; parrafos: string[] | null; url: string | null }> }

let cache: Promise<Apuntes> | null = null;
const cargar = () => (cache ??= fetch(`${import.meta.env.BASE_URL}datos/apuntes.json`).then((r) => { if (!r.ok) throw new Error('No se pudieron cargar los apuntes'); return r.json(); }));

/** Marcado ligero: **negrita**, ==subrayado de rotulador==, ++concepto clave++, [[norma|art|texto]] (abre el artículo). */
function fmt(s: string): string {
  return esc(s)
    .replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, n, a, t) => `<button type="button" class="ap-ref" data-ref="${n}|${a}">${t ?? `art. ${a}${n === 'CE' ? ' CE' : ''}`}</button>`)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\+\+(.+?)\+\+/g, '<span class="ap-clave">$1</span>');
}
/** Texto de un artículo con las frases importantes subrayadas. */
function marcar(texto: string, marcas: string[] = []): string {
  let html = esc(texto);
  for (const m of marcas) { const e = esc(m); const i = html.indexOf(e); if (i >= 0) html = html.slice(0, i) + `<mark>${e}</mark>` + html.slice(i + e.length); }
  return html;
}

function render(b: Bloque, n: { h: number }): HTMLElement {
  switch (b.t) {
    case 'intro': return h('p', { class: 'ap-intro', html: fmt(b.x) });
    case 'p': return h('p', { class: 'ap-p', html: fmt(b.x) });
    case 'h': return h('h3', { class: 'ap-h', html: `<span class="num">${++n.h}</span>${fmt(b.x)}` });
    case 'consejo': return h('aside', { class: 'ap-nota ap-consejo', html: `<span class="em">💡</span><div><b>Consejo</b>${fmt(b.x)}</div>` });
    case 'ojo': return h('aside', { class: 'ap-nota ap-ojo', html: `<span class="em">⚠️</span><div><b>Ojo, trampa de examen</b>${fmt(b.x)}</div>` });
    case 'regla': return h('aside', { class: 'ap-nota ap-regla', html: `<span class="em">🧠</span><div><b>Truco para recordarlo</b>${fmt(b.x)}</div>` });
    case 'ejemplo': return h('aside', { class: 'ap-nota ap-ejemplo', html: `<span class="em">🧩</span><div><b>${esc(b.titulo ?? 'Ejemplo')}</b>${fmt(b.x)}</div>` });
    case 'lista': return h('div', { class: 'ap-bloque', html: `${b.titulo ? `<h4>${fmt(b.titulo)}</h4>` : ''}<ul class="ap-lista">${b.items.map((i) => `<li>${fmt(i)}</li>`).join('')}</ul>` });
    case 'tabla': return h('div', { class: 'ap-bloque', html: `${b.titulo ? `<h4>${fmt(b.titulo)}</h4>` : ''}<div class="ap-tabla-cont"><table class="ap-tabla"><thead><tr>${b.cab.map((c) => `<th>${fmt(c)}</th>`).join('')}</tr></thead><tbody>${b.filas.map((f) => `<tr>${f.map((c) => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.nota ? `<p class="ap-pie">${fmt(b.nota)}</p>` : ''}` });
    case 'cifras': {
      const el = h('div', { class: 'ap-bloque', html: `${b.titulo ? `<h4>${fmt(b.titulo)}</h4>` : ''}<div class="ap-cifras">${b.items.map(([v, d]) => `<div><b>${fmt(v)}</b><span>${fmt(d)}</span></div>`).join('')}</div>` });
      return el;
    }
    case 'tarjetas': {
      const el = h('div', { class: 'ap-bloque', html: `<h4>${fmt(b.titulo ?? 'Tarjetas de repaso')} <small>toca para girar</small></h4>` });
      const g = h('div', { class: 'ap-tarjetas' });
      for (const [f, d] of b.items) {
        const c = h('button', { type: 'button', class: 'ap-tarjeta', 'aria-pressed': 'false', html: `<span class="cara frente">${fmt(f)}</span><span class="cara dorso">${fmt(d)}</span>` });
        c.addEventListener('click', () => { sonar('voltear', { volumen: 0.35 }); c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); });
        g.append(c);
      }
      el.append(g);
      return el;
    }
    case 'iconos': {
      const el = h('div', { class: 'ap-bloque', html: `<h4>${fmt(b.titulo ?? 'Toca cada icono')} <small>toca para desplegar</small></h4>` });
      const g = h('div', { class: 'ap-iconos' });
      const det = h('div', { class: 'ap-detalle', hidden: true });
      b.items.forEach((it, i) => {
        const btn = h('button', { type: 'button', class: 'ap-icono', 'aria-expanded': 'false', html: `<span class="ic">${esc(it.ico)}</span><span>${fmt(it.t)}</span>` });
        btn.addEventListener('click', () => {
          const abierto = btn.getAttribute('aria-expanded') === 'true';
          g.querySelectorAll('.ap-icono').forEach((x) => x.setAttribute('aria-expanded', 'false'));
          if (abierto) { det.hidden = true; return; }
          sonar('clic', { volumen: 0.35, tono: 1 + i * 0.04 });
          btn.setAttribute('aria-expanded', 'true');
          det.innerHTML = `<b>${esc(it.ico)} ${fmt(it.t)}</b><p>${fmt(it.x)}</p>`;
          det.hidden = false;
          gsap.fromTo(det, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: dur(0.25) });
        });
        g.append(btn);
      });
      el.append(g, det);
      return el;
    }
    case 'pasos': {
      const el = h('div', { class: 'ap-bloque', html: `<h4>${fmt(b.titulo ?? 'Paso a paso')} <small>toca cada paso</small></h4>` });
      const fila = h('ol', { class: 'ap-pasos' });
      const det = h('div', { class: 'ap-detalle', hidden: true });
      b.items.forEach((it, i) => {
        const btn = h('button', { type: 'button', 'aria-expanded': 'false', html: `<span class="n">${i + 1}</span><span>${fmt(it.t)}</span>` });
        btn.addEventListener('click', () => {
          const abierto = btn.getAttribute('aria-expanded') === 'true';
          fila.querySelectorAll('button').forEach((x) => x.setAttribute('aria-expanded', 'false'));
          if (abierto) { det.hidden = true; return; }
          sonar('clic', { volumen: 0.35, tono: 1 + i * 0.05 });
          btn.setAttribute('aria-expanded', 'true');
          det.innerHTML = `<b>${i + 1}. ${fmt(it.t)}</b><p>${fmt(it.x)}</p>`;
          det.hidden = false;
          gsap.fromTo(det, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: dur(0.25) });
        });
        fila.append(h('li', {}, btn));
      });
      el.append(fila, det);
      return el;
    }
    case 'mapa': {
      const el = h('div', { class: 'ap-bloque ap-mapa' });
      const raiz = h('button', { type: 'button', class: 'ap-raiz', 'aria-expanded': 'false', html: `${fmt(b.raiz)}<small>toca para desplegar el mapa</small>` });
      const ramas = h('div', { class: 'ap-ramas', hidden: true });
      const det = h('div', { class: 'ap-detalle', hidden: true });
      b.ramas.forEach((r, i) => {
        const btn = h('button', { type: 'button', class: 'ap-rama', 'aria-expanded': 'false', html: `<span class="ic">${esc(r.ico)}</span><span>${fmt(r.t)}</span>` });
        btn.addEventListener('click', () => {
          const abierto = btn.getAttribute('aria-expanded') === 'true';
          ramas.querySelectorAll('.ap-rama').forEach((x) => x.setAttribute('aria-expanded', 'false'));
          if (abierto) { det.hidden = true; return; }
          sonar('clic', { volumen: 0.35, tono: 1 + i * 0.05 });
          btn.setAttribute('aria-expanded', 'true');
          det.innerHTML = `<b>${esc(r.ico)} ${fmt(r.t)}</b>${r.x ? `<p>${fmt(r.x)}</p>` : ''}${r.hijos?.length ? `<ul class="ap-hijos">${r.hijos.map((x) => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}`;
          det.hidden = false;
          gsap.fromTo(det, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: dur(0.25) });
          gsap.fromTo(det.querySelectorAll('.ap-hijos li'), { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: 0.04, duration: dur(0.22) });
        });
        ramas.append(btn);
      });
      raiz.addEventListener('click', () => {
        const abrir = raiz.getAttribute('aria-expanded') !== 'true';
        raiz.setAttribute('aria-expanded', String(abrir));
        sonar(abrir ? 'deslizar' : 'clic', { volumen: 0.4 });
        ramas.hidden = !abrir;
        if (!abrir) { det.hidden = true; ramas.querySelectorAll('.ap-rama').forEach((x) => x.setAttribute('aria-expanded', 'false')); return; }
        gsap.fromTo(ramas.children, { opacity: 0, y: -14, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, stagger: 0.05, duration: dur(0.32), ease: 'back.out(1.6)' });
      });
      el.append(raiz, ramas, det);
      return el;
    }
    case 'art': {
      const largo = b.parrafos.length > 4;
      const el = h('div', { class: `ap-art${largo ? ' plegado' : ''}` });
      el.innerHTML = `<header><span class="sello">§</span><b>Art. ${esc(b.a)} ${esc(b.n === 'CE' ? 'CE' : b.n)}</b><span class="norma">${esc(b.norma)}</span>${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener" title="Abrir en el BOE">BOE ${iconoHTML('arrow-right')}</a>` : ''}</header>
        <div class="txt">${b.parrafos.map((p) => `<p>${marcar(p, b.marcas)}</p>`).join('')}</div>
        ${b.nota ? `<p class="ap-art-nota">✍️ ${fmt(b.nota)}</p>` : ''}`;
      if (largo) {
        const mas = h('button', { type: 'button', class: 'ap-mas' }, 'Leer el artículo completo');
        mas.addEventListener('click', () => { el.classList.remove('plegado'); mas.remove(); });
        el.querySelector('.txt')!.after(mas);
      }
      return el;
    }
    case 'cayo': {
      const el = h('div', { class: 'ap-bloque ap-cayo', html: `<h4>🎯 Así cayó en el examen <small>responde y comprueba</small></h4>` });
      for (const id of b.ids) {
        const p = app.datos.porId.get(id);
        if (!p || !p.correcta) continue;
        const q = h('div', { class: 'ap-preg' });
        const ex = p.examen!;
        q.innerHTML = `<span class="meta">Examen ${ex.anio}${ex.proceso === 'estabilizacion' ? ' · estabilización' : ''}${ex.llamamiento === 'extraordinario' ? ' · extraordinario' : ''} · ${ex.reserva ? 'reserva ' : 'n.º '}${ex.numero}</span><p>${esc(p.enunciado)}</p>`;
        const ops = h('div', { class: 'ops' });
        (Object.keys(p.opciones) as Letra[]).forEach((l, i) => {
          const o = h('button', { type: 'button', html: `<span class="l">${LETRAS[i]}</span>${esc(p.opciones[l])}` });
          o.addEventListener('click', () => {
            if (q.classList.contains('hecha')) return;
            q.classList.add('hecha');
            const ok = l === p.correcta;
            sonar(ok ? 'acierto' : 'fallo', { volumen: 0.7 });
            ops.querySelectorAll('button').forEach((x, j) => { const lj = (Object.keys(p.opciones) as Letra[])[j]; x.classList.add(lj === p.correcta ? 'ok' : lj === l ? 'ko' : 'off'); });
            if (p.explicacion) q.append(h('p', { class: 'expl', html: `${ok ? '✅ ¡Bien!' : '❌ Casi.'} ${esc(p.explicacion.resumen)}` }));
          });
          ops.append(o);
        });
        q.append(ops);
        el.append(q);
      }
      return el;
    }
  }
}

/** 📒 Apuntes de un tema: resumen didáctico e interactivo. */
export async function abrirApuntes(numero: number) {
  sonar('clic', { volumen: 0.5 });
  let a: Apuntes;
  try { a = await cargar(); } catch { cache = null; return; }
  const ap = a.temas[String(numero)];
  const tema = app.datos.temario.temas.find((t) => t.numero === numero);
  if (!ap || !tema) return;
  const area = app.datos.temario.areas[tema.area];
  const color = getComputedStyle(document.documentElement).getPropertyValue(`--area-${tema.area}`).trim() || area.color;
  const palabras = JSON.stringify(ap.bloques).split(/\s+/).length;
  const minutos = ap.minutos ?? Math.max(3, Math.round(palabras / 170));
  const cont = h('div', { class: 'ap' });
  cont.style.setProperty('--c', color);
  cont.append(h('header', { class: 'ap-cab', html: `<span class="ap-ico">${iconoHTML(ICONO_AREA[tema.area])}</span>
    <div><span class="ap-etq">Apuntes · Tema ${numero} · ${esc(area.corto)}</span><h2>${esc(tema.titulo.split(/\.\s/)[0])}</h2><p class="ap-lema">${fmt(ap.lema)}</p></div>
    <span class="ap-min" title="Tiempo de lectura aproximado">⏱ ${minutos} min</span>` }));
  const hoja = h('div', { class: 'ap-hoja' });
  const n = { h: 0 };
  for (const b of ap.bloques) hoja.append(render(b, n));
  hoja.append(h('p', { class: 'ap-leyenda', html: `<mark>Subrayado</mark> = lo que cae · <span class="ap-clave">concepto clave</span> · <span class="ap-ref falso">art. 1</span> = toca para leer el artículo` }));
  cont.append(hoja);
  // Artículos citados: ventana nativa con su texto literal (o el BOE si no está en el Código BOE-435).
  cont.addEventListener('click', (e) => {
    const r = (e.target as HTMLElement).closest<HTMLElement>('.ap-ref[data-ref]');
    if (!r) return;
    const t = a.textos[r.dataset.ref!];
    if (!t) return;
    if (!t.parrafos) { if (t.url) window.open(t.url, '_blank', 'noopener'); return; }
    sonar('clic', { volumen: 0.5 });
    const c = h('div', { class: 'fz-articulo', html: `<p class="fz-sub">${esc(t.norma)}</p><div class="fz-texto">${t.parrafos.map((p) => `<p>${esc(p)}</p>`).join('')}</div><p class="fz-fuente">Texto: Código BOE-435 (consolidado a 20/05/2026). ${t.url ? `<a class="fz-enlace" href="${esc(t.url)}" target="_blank" rel="noopener">Ver en el BOE ${iconoHTML('arrow-right')}</a>` : ''}</p>` });
    abrirVentana({ titulo: t.titulo, contenido: c, cerrar: true, ancho: 620, clase: 'ventana-forense', acciones: [{ texto: 'Volver a los apuntes', valor: true, tipo: 'principal' }] });
  });
  await abrirVentana({ contenido: cont, cerrar: true, ancho: 880, clase: 'ventana-apuntes', etiqueta: `Apuntes del tema ${numero}`, acciones: [{ texto: 'Cerrar apuntes', valor: true, tipo: 'principal' }] });
}
