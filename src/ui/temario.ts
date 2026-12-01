// «Mi Temario»: el Código BOE-435 (edición vigente) como manual interactivo a pantalla completa.
// Datos: public/datos/manual.json (scripts/manual.mjs). Todo lo del usuario se guarda en localStorage.
import gsap from 'gsap';
import './temario.css';
import { app } from '../app';
import { h, esc } from './dom';
import { icono, iconoHTML, type NombreIcono } from '../diseno/iconos';
import { aplicarCristal } from '../diseno/cristal';
import { dur } from '../diseno/movimiento';
import { sonar } from '../asistente/sonido';
import { callar } from '../asistente/voz';
import { TEXTO_PREVISION, type Prevision } from '../motor/tipos';

// —— Tipos de manual.json ——
type Rango = [number, number, string, string[]];
interface Aviso { norma: string; url: string | null; items: { a: string; anios: number[]; url: string | null }[]; tema?: number; sinArticulo?: { n: number; anios: number[] } | null }
interface Par { k: 'p' | 'h' | 'elip' | 'nota'; t: string; n?: number; a?: string; ia?: Rango[]; nov?: 1; f?: { n: number; anios: number[]; pv: Prevision }; av?: Aviso }
interface Pagina { n: number | string; s: number; tema: number | null; pv: Prevision; nov?: 1; virtual?: boolean; par: Par[]; avisos?: Aviso[] }
interface Seccion { s: number; tema: number | null; grupo: string | null; titulo: string; parcial: boolean; norma: string | null; ref: string | null; modif: string | null; url: string | null }
interface TemaM { n: number; area: string; titulo: string; pv: Prevision; romano: string; secciones: number[] }
interface Manual { edicion: string; convocatoria: string | null; criterio: string; temas: TemaM[]; secciones: Seccion[]; paginas: Pagina[] }

let cache: Promise<Manual> | null = null;
const cargar = () => (cache ??= fetch(`${import.meta.env.BASE_URL}datos/manual.json`).then((r) => { if (!r.ok) throw new Error('No se pudo cargar el temario'); return r.json(); }));

// —— Persistencia (localStorage, como el resto de la app) ——
const K = 'oposita.temario.';
const leer = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(K + k); return v ? JSON.parse(v) as T : d; } catch { return d; } };
const guardar = (k: string, v: unknown) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch { /* lleno */ } };
type Sub = [number, number, string, string]; // ini, fin, color, comprobación (8 primeros caracteres)
interface Prefs { vista: 'libro' | 'continua'; zoom: number; fs: number; ia: boolean; color: string }
const PREFS: Prefs = { vista: 'continua', zoom: 1, fs: 17, ia: true, color: '#FFE066' };
const COLORES = [['Amarillo', '#FFE066'], ['Verde', '#A8E6A1'], ['Rosa', '#FFB3D1'], ['Azul', '#A8D8FF'], ['Naranja', '#FFC48C'], ['Lila', '#D4C4FF']] as const;
const PV_ORDEN: Prevision[] = ['casi_seguro', 'muy_probable', 'probable', 'posible'];
const pvHTML = (p: Prevision) => `<span class="prevision pv-${p}"><i></i>${TEXTO_PREVISION[p]}</span>`;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

let abierto = false;

/** Abre el manual a pantalla completa. */
export async function abrirTemario() {
  if (abierto) return;
  abierto = true;
  callar();
  sonar('deslizar', { volumen: 0.5 });
  const capa = h('div', { class: 'tm-capa', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mi Temario' });
  const marco = h('div', { class: 'tm-marco' });
  capa.append(marco);
  document.body.append(capa);
  aplicarCristal(marco, { refraccion: false });
  marco.append(h('div', { class: 'tm-cargando', html: `<span class="tm-libro-anim">${iconoHTML('libro')}</span><span>Abriendo tu temario…</span>` }));
  gsap.fromTo(capa, { opacity: 0 }, { opacity: 1, duration: dur(0.25) });
  gsap.fromTo(marco, { scale: 0.97, y: 14 }, { scale: 1, y: 0, duration: dur(0.45), ease: 'back.out(1.3)' });
  let m: Manual;
  try { m = await cargar(); } catch (e) {
    marco.querySelector('.tm-cargando')!.innerHTML = `<span>No se pudo abrir el temario. Vuelve a intentarlo.</span>`;
    setTimeout(() => { capa.remove(); abierto = false; }, 1800);
    throw e;
  }
  marco.replaceChildren();
  new Lector(capa, marco, m);
}

class Lector {
  prefs: Prefs = { ...PREFS, ...leer<Partial<Prefs>>('prefs', {}) };
  subs: Record<string, Sub[]> = leer('subrayados', {});
  marcadores: (number | string)[] = leer('marcadores', []);
  liston: number | string | null = leer('liston', null);
  leidas = new Set<string>(leer<string[]>('leidas', []));
  modo: 'leer' | 'subrayar' | 'borrar' = 'leer';
  actual = 0; // índice de página
  sec: Map<number, Seccion>;
  porNum = new Map<string, number>();
  inicioTema = new Map<number, number>();
  inicioSec = new Map<number, number>();
  // DOM
  lector!: HTMLElement; cuerpo!: HTMLElement; rail!: HTMLElement; numIn!: HTMLInputElement; totalEl!: HTMLElement; infoEl!: HTMLElement; progreso!: HTMLElement;
  pop: HTMLElement | null = null; popBtn: HTMLElement | null = null; cajon: HTMLElement | null = null;
  obs: IntersectionObserver | null = null; obsVista: IntersectionObserver | null = null;
  temporizadorLeida = 0;
  botones: Record<string, HTMLButtonElement> = {};

  constructor(private capa: HTMLElement, private marco: HTMLElement, private m: Manual) {
    this.sec = new Map(m.secciones.map((s) => [s.s, s]));
    m.paginas.forEach((p, i) => {
      this.porNum.set(String(p.n), i);
      if (p.tema && !this.inicioTema.has(p.tema)) this.inicioTema.set(p.tema, i);
      if (p.s && !this.inicioSec.has(p.s)) this.inicioSec.set(p.s, i);
    });
    this.montar();
    const ini = this.liston !== null && this.porNum.has(String(this.liston)) ? this.porNum.get(String(this.liston))! : 0;
    this.pintar(ini);
    if (this.liston !== null && ini) this.aviso(`Seguimos por tu listón: pág. ${this.liston}`);
  }

  // ————————————————— Estructura —————————————————
  montar() {
    const b = (id: string, ic: NombreIcono, titulo: string, f: () => void) => {
      const el = h('button', { class: 'tm-herr', type: 'button', title: titulo, 'aria-label': titulo, 'data-h': id }, icono(ic));
      el.addEventListener('click', () => { sonar('clic', { volumen: 0.5 }); f(); });
      this.botones[id] = el;
      return el;
    };
    // Barra superior
    const cab = h('header', { class: 'tm-cab' });
    const titulo = h('div', { class: 'tm-titulo', html: `<span class="tm-logo">${iconoHTML('libro')}</span><div><b>Mi Temario</b><small>Código BOE-435 · ${esc(this.m.edicion)}</small></div>` });
    const nav = h('div', { class: 'tm-nav' });
    const ant = h('button', { class: 'tm-flecha', type: 'button', 'aria-label': 'Página anterior', title: 'Anterior (←)' }, icono('chevron-left'));
    const sig = h('button', { class: 'tm-flecha', type: 'button', 'aria-label': 'Página siguiente', title: 'Siguiente (→)' }, icono('chevron-right'));
    ant.addEventListener('click', () => this.paso(-1));
    sig.addEventListener('click', () => this.paso(1));
    this.numIn = h('input', { class: 'tm-num', type: 'text', inputmode: 'numeric', 'aria-label': 'Ir a la página', title: 'Escribe una página y pulsa Intro' });
    this.numIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { this.irANumero(this.numIn.value.trim()); this.numIn.blur(); } });
    this.numIn.addEventListener('focus', () => this.numIn.select());
    this.totalEl = h('span', { class: 'tm-total' });
    nav.append(ant, h('span', { class: 'tm-pag-lbl' }, 'pág.'), this.numIn, this.totalEl, sig);
    this.infoEl = h('div', { class: 'tm-info' });
    const cerrar = h('button', { class: 'tm-cerrar', type: 'button', 'aria-label': 'Cerrar Mi Temario', title: 'Cerrar (Esc)' }, icono('x'));
    cerrar.addEventListener('click', () => this.cerrar());
    cab.append(titulo, nav, this.infoEl, cerrar);

    // Raíl de herramientas (en el marco)
    this.rail = h('nav', { class: 'tm-rail', 'aria-label': 'Herramientas del temario' });
    this.rail.append(
      b('indice', 'info', 'Índice', () => this.abrirIndice()),
      b('buscar', 'buscar', 'Buscar en el temario (Ctrl+F)', () => this.abrirBuscar()),
      h('span', { class: 'tm-sep' }),
      b('subrayador', 'subrayador', 'Subrayador', () => this.popSubrayador()),
      b('bandera', 'bandera', 'Marcadores de página', () => this.popMarcadores()),
      b('liston', 'liston', 'Listón: abrir aquí la próxima vez', () => this.ponerListon()),
      h('span', { class: 'tm-sep' }),
      b('ojo', 'ojo', 'Modo de lectura: libro o continuo', () => this.popVista()),
      b('lupa', 'zoom-mas', 'Lupa: acercar o alejar', () => this.popLupa()),
      b('texto', 'texto', 'Tamaño del texto', () => this.popTexto()),
      h('span', { class: 'tm-sep' }),
      b('ayuda', 'ayuda', 'Leyenda y atajos', () => this.popAyuda()),
    );
    this.lector = h('main', { class: 'tm-lector', tabindex: '-1' });
    this.progreso = h('div', { class: 'tm-progreso', html: '<i></i><span></span>' });
    const centro = h('div', { class: 'tm-centro' }, this.lector, this.progreso);
    this.marco.append(cab, h('div', { class: 'tm-cuerpo-marco' }, this.rail, centro));

    // Eventos globales
    this.lector.addEventListener('click', (e) => this.alClic(e));
    this.lector.addEventListener('mouseup', () => this.alSoltar());
    this.lector.addEventListener('touchend', () => setTimeout(() => this.alSoltar(), 30));
    window.addEventListener('keydown', this.teclas, true);
    window.addEventListener('resize', this.alRedimensionar);
    this.capa.addEventListener('pointerdown', (e) => {
      const t = e.target as Node;
      if (this.pop && !this.pop.contains(t) && !(this.popBtn?.contains(t))) this.cerrarPop();
    });
    // deslizar en modo libro (móvil)
    let x0 = 0, y0 = 0;
    this.lector.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    this.lector.addEventListener('touchend', (e) => {
      if (this.prefs.vista !== 'libro' || this.modo !== 'leer') return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) this.paso(dx < 0 ? 1 : -1);
    }, { passive: true });
    this.capa.addEventListener('wheel', this.rueda, { passive: false });
    this.aplicarPrefs();
  }

  /** Lupa con Ctrl + rueda (sin ampliar el resto de la app). */
  rueda = (e: WheelEvent) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    this.prefs.zoom = Math.round(Math.min(2, Math.max(0.6, this.prefs.zoom + (e.deltaY < 0 ? 0.1 : -0.1))) * 10) / 10;
    clearTimeout(this.tmoRueda);
    this.aplicarPrefs();
    this.tmoRueda = window.setTimeout(() => { if (this.prefs.vista === 'continua') this.pintar(this.actual); }, 350);
  };
  tmoRueda = 0;

  aplicarPrefs() {
    this.marco.style.setProperty('--tm-zoom', String(this.prefs.zoom));
    this.marco.style.setProperty('--tm-fs', `${this.prefs.fs}px`);
    this.marco.dataset.vista = this.prefs.vista;
    this.marco.dataset.ia = this.prefs.ia ? 'si' : 'no';
    this.marco.dataset.modo = this.modo;
    this.marco.style.setProperty('--tm-color', this.prefs.color);
    this.botones.subrayador?.classList.toggle('activo', this.modo !== 'leer');
    this.botones.ojo?.replaceChildren(icono(this.prefs.vista === 'libro' ? 'doble-pagina' : 'pergamino'));
    guardar('prefs', this.prefs);
  }

  // ————————————————— Pintado de páginas —————————————————
  dobles() { return this.prefs.vista === 'libro' && this.lector.clientWidth >= 880; }

  pintar(i: number, foco?: { q?: number; marcar?: string }) {
    this.obs?.disconnect(); this.obsVista?.disconnect();
    this.lector.replaceChildren();
    const ps = this.m.paginas;
    if (this.prefs.vista === 'libro') {
      const doble = this.dobles();
      const ini = doble ? i - (i % 2) : i;
      const pliego = h('div', { class: `tm-pliego${doble ? ' doble' : ''}` });
      for (const j of doble ? [ini, ini + 1] : [ini]) {
        if (j < ps.length) pliego.append(this.hoja(j, true));
        else pliego.append(h('div', { class: 'tm-hoja tm-hoja-vacia', html: '<span>Fin del temario</span>' }));
      }
      this.lector.append(pliego);
      this.actual = Math.min(ini, ps.length - 1);
      this.actualizarCab();
      this.marcarLeida(ini); if (doble) this.marcarLeida(ini + 1);
    } else {
      // Lectura continua: todas las páginas como huecos con altura estimada; se rellenan al acercarse.
      const frag = document.createDocumentFragment();
      ps.forEach((p, j) => {
        const chars = p.par.reduce((t, q) => t + q.t.length + 60, 0);
        const ph = h('article', { class: 'tm-hoja tm-hueco', 'data-i': String(j) });
        ph.style.minHeight = `${Math.max(240, chars * 0.44 * (this.prefs.fs / 17) * this.prefs.zoom)}px`;
        frag.append(ph);
      });
      this.lector.append(frag);
      this.obs = new IntersectionObserver((ents) => {
        for (const e of ents) if (e.isIntersecting) {
          const el = e.target as HTMLElement;
          if (el.classList.contains('tm-hueco')) {
            // si el hueco está por encima de la vista, se compensa el cambio de altura para que el texto no salte
            const arriba = el.getBoundingClientRect().bottom <= this.lector.getBoundingClientRect().top + 4;
            const alto = el.offsetHeight;
            const nuevo = this.hoja(Number(el.dataset.i), false);
            el.replaceWith(nuevo);
            if (arriba) this.lector.scrollTop += nuevo.offsetHeight - alto;
            this.obs!.observe(nuevo); this.obsVista!.observe(nuevo);
          }
        }
      }, { root: this.lector, rootMargin: '1600px 0px' });
      this.obsVista = new IntersectionObserver((ents) => {
        // la página «actual» es la que ocupa la parte alta de la vista
        const vis = ents.filter((e) => e.isIntersecting).map((e) => Number((e.target as HTMLElement).dataset.i));
        if (!vis.length) return;
        const top = this.lector.getBoundingClientRect().top;
        let mejor = this.actual, dist = Infinity;
        for (const el of this.lector.querySelectorAll<HTMLElement>('.tm-hoja:not(.tm-hueco)')) {
          const r = el.getBoundingClientRect();
          if (r.bottom < top + 80 || r.top > top + this.lector.clientHeight) continue;
          const d = Math.abs(r.top - top);
          if (r.top <= top + 120 && r.bottom > top + 120) { mejor = Number(el.dataset.i); dist = -1; break; }
          if (d < dist) { dist = d; mejor = Number(el.dataset.i); }
        }
        if (mejor !== this.actual) { this.actual = mejor; this.actualizarCab(); this.marcarLeida(mejor); }
      }, { root: this.lector, threshold: [0, 0.25, 0.5, 0.75, 1] });
      this.lector.querySelectorAll('.tm-hueco').forEach((el) => this.obs!.observe(el));
      this.actual = i;
      this.actualizarCab();
      this.marcarLeida(i);
      // saltar a la página i (rellenándola antes para que la posición sea exacta)
      const destino = this.lector.querySelector<HTMLElement>(`.tm-hoja[data-i="${i}"]`)!;
      const llena = this.hoja(i, false);
      destino.replaceWith(llena); this.obs.observe(llena); this.obsVista.observe(llena);
      requestAnimationFrame(() => { llena.scrollIntoView({ block: 'start' }); if (foco) this.enfocar(i, foco); });
      return;
    }
    if (foco) requestAnimationFrame(() => this.enfocar(i, foco));
  }

  /** Lleva la vista al párrafo q de la página i y, opcionalmente, resalta un texto buscado. */
  enfocar(i: number, foco: { q?: number; marcar?: string }) {
    const hoja = this.lector.querySelector<HTMLElement>(`.tm-hoja[data-i="${i}"]`);
    if (!hoja) return;
    const el = foco.q !== undefined ? hoja.querySelector<HTMLElement>(`[data-pid="${this.pid(i, foco.q)}"]`)?.closest<HTMLElement>('.tm-par') : null;
    if (el) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      el.classList.remove('tm-destello'); void el.offsetWidth; el.classList.add('tm-destello');
    }
  }

  pid = (i: number, q: number) => `${this.m.paginas[i].n}:${q}`;

  hoja(i: number, libro: boolean): HTMLElement {
    const p = this.m.paginas[i];
    const s = this.sec.get(p.s);
    const art = h('article', { class: `tm-hoja pvb-${p.pv}`, 'data-i': String(i), 'data-n': String(p.n) });
    // cabecera de página
    const tema = p.tema ? this.m.temas.find((t) => t.n === p.tema) : null;
    const sTxt = s ? `§ ${s.s} · ${s.titulo}` : p.virtual ? 'Tema no incluido en el Código' : 'Programa oficial';
    art.append(h('header', { class: 'tm-hoja-cab', html: `<span class="tm-hoja-n">pág. ${esc(String(p.n))}</span><span class="tm-hoja-sec" title="${esc(sTxt)}">${esc(sTxt)}</span>${p.nov ? `<button type="button" class="tm-chip-nov" data-info="nov-pag">${iconoHTML('sparkles')}Novedad</button>` : ''}${pvHTML(p.pv)}` }));
    if (String(this.liston) === String(p.n)) art.append(h('span', { class: 'tm-cinta', title: 'Tu listón está en esta página', 'aria-label': 'Listón' }));
    if (this.marcadores.some((x) => String(x) === String(p.n))) art.append(h('span', { class: 'tm-bandera-mini', title: 'Página con marcador', html: iconoHTML('bandera') }));
    // carátula de tema / sección
    if (tema && this.inicioTema.get(tema.n) === i) {
      art.append(h('div', { class: 'tm-tema', html: `<span class="tm-tema-n" style="--c:var(--area-${tema.area})">Tema ${tema.n}</span><b>${esc(tema.titulo)}</b>${pvHTML(tema.pv)}` }));
    }
    if (s && this.inicioSec.get(s.s) === i) {
      art.append(h('div', { class: 'tm-seccion', html: `<div><small>${esc(s.grupo ?? '')}</small><b>§ ${s.s}. ${esc(s.titulo)}</b>${s.parcial ? '<em>Inclusión parcial: el Código solo recoge los artículos del temario</em>' : ''}${s.modif ? `<span>Última modificación: ${esc(s.modif)}</span>` : ''}</div>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener" class="tm-boe" title="Abrir el texto consolidado completo en el BOE">BOE ${iconoHTML('enlace-externo')}</a>` : ''}` }));
    }
    for (const av of p.avisos ?? []) {
      const bt = h('button', { type: 'button', class: 'tm-aviso-pag', html: `${iconoHTML('alert')}<span><b>Manual insuficiente</b> · ${esc(av.norma)}${av.items.length ? ` (art. ${av.items.map((x) => esc(x.a)).join(', ')})` : ''}</span>` });
      bt.addEventListener('click', (e) => { e.stopPropagation(); this.popAviso(bt, av, true); });
      art.append(bt);
    }
    const cuerpo = h('div', { class: 'tm-texto' });
    p.par.forEach((q, qi) => cuerpo.append(this.parrafo(i, qi, q)));
    art.append(cuerpo);
    if (libro) art.classList.add('tm-hoja-libro');
    return art;
  }

  parrafo(i: number, qi: number, q: Par): HTMLElement {
    const id = this.pid(i, qi);
    if (q.k === 'elip') {
      const el = h('div', { class: 'tm-par tm-elip', html: '<span>· · ·</span><small>texto omitido en el Código</small>' });
      if (q.av) {
        const bt = h('button', { type: 'button', class: 'tm-aviso', title: 'Este apartado del manual es insuficiente', 'aria-label': 'Aviso: manual insuficiente', html: iconoHTML('alert') });
        bt.addEventListener('click', (e) => { e.stopPropagation(); this.popAviso(bt, q.av!, false); });
        el.append(bt);
      }
      return el;
    }
    const tag = q.k === 'h' ? 'h3' : 'p';
    const el = h(tag, { class: `tm-par ${q.k === 'h' ? `tm-h tm-h${q.n ?? 3}` : q.k === 'nota' ? 'tm-nota' : 'tm-p'}${q.nov ? ' tm-nov' : ''}` });
    if (q.f) {
      const fet = q.f.n >= 2 || q.f.anios.length >= 2;
      const bt = h('button', { type: 'button', class: `tm-fet ${fet ? 'fuego' : 'diana'}`, title: fet ? `Artículo fetiche: ${q.f.n} preguntas` : `Ha caído en ${q.f.anios.join(', ')}`, html: `${iconoHTML(fet ? 'flame' : 'target')}<span>${q.f.n}</span>` });
      bt.addEventListener('click', (e) => { e.stopPropagation(); this.popFetiche(bt, i, q); });
      el.append(bt);
    }
    if (q.nov) el.append(h('button', { type: 'button', class: 'tm-nov-ic', 'data-info': 'nov', title: 'Texto nuevo o modificado en la edición del 30/11/2026', html: iconoHTML('sparkles') }));
    const t = h('span', { class: 'tm-t', 'data-pid': id });
    t.innerHTML = this.marcado(q, id);
    el.append(t);
    return el;
  }

  /** HTML del texto con subrayados del usuario e IA (los rangos se combinan por segmentos). */
  marcado(q: Par, id: string): string {
    const txt = q.t;
    const us = (this.subs[id] ?? []).map((r, j) => [r, j] as const).filter(([r]) => txt.slice(r[0], r[0] + 8) === r[3]);
    const ia = q.ia ?? [];
    if (!us.length && !ia.length) return esc(txt);
    const cortes = new Set([0, txt.length]);
    for (const r of [...us.map(([x]) => x), ...ia]) { cortes.add(Math.max(0, r[0])); cortes.add(Math.min(txt.length, r[1])); }
    const pts = [...cortes].sort((a, b) => a - b);
    let out = '';
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1];
      if (a >= b) continue;
      const seg = esc(txt.slice(a, b));
      const u = us.filter(([r]) => r[0] <= a && r[1] >= b).at(-1);
      const iaI = ia.findIndex((r) => r[0] <= a && r[1] >= b);
      if (u) out += `<mark class="tm-sub${iaI >= 0 ? ' con-ia' : ''}" data-u="${u[1]}" ${iaI >= 0 ? `data-ia="${iaI}"` : ''} style="--c:${u[0][2]}">${seg}</mark>`;
      else if (iaI >= 0) out += `<mark class="tm-ia" data-ia="${iaI}">${seg}</mark>`;
      else out += seg;
    }
    return out;
  }

  repintarPar(id: string) {
    const [n, q] = id.split(':');
    const i = this.porNum.get(n);
    if (i === undefined) return;
    const par = this.m.paginas[i].par[Number(q)];
    this.lector.querySelectorAll<HTMLElement>(`.tm-t[data-pid="${CSS.escape(id)}"]`).forEach((el) => { el.innerHTML = this.marcado(par, id); });
  }

  // ————————————————— Navegación —————————————————
  actualizarCab() {
    const ps = this.m.paginas;
    const p = ps[this.actual];
    if (document.activeElement !== this.numIn) this.numIn.value = String(p.n);
    this.totalEl.textContent = `de ${ps.filter((x) => !x.virtual).length}`;
    const tema = p.tema ? this.m.temas.find((t) => t.n === p.tema) : null;
    this.infoEl.innerHTML = tema ? `<span class="tm-info-tema" style="--c:var(--area-${tema.area})">T${tema.n}</span>${pvHTML(p.pv)}` : '';
    const pct = Math.round(((this.actual + 1) / ps.length) * 100);
    (this.progreso.firstElementChild as HTMLElement).style.width = `${pct}%`;
    this.progreso.querySelector('span')!.textContent = `${pct} % del temario · ${this.leidas.size} páginas leídas`;
    this.botones.liston?.classList.toggle('activo', String(this.liston) === String(p.n));
  }

  paso(d: number) {
    const ps = this.m.paginas.length;
    if (this.prefs.vista === 'libro') {
      const salto = this.dobles() ? 2 : 1;
      const base = this.dobles() ? this.actual - (this.actual % 2) : this.actual;
      const j = Math.max(0, Math.min(ps - 1, base + d * salto));
      if (j === base) return;
      const pl = this.lector.firstElementChild as HTMLElement;
      sonar('voltear', { volumen: 0.3 });
      gsap.to(pl, { x: -d * 40, opacity: 0, duration: dur(0.16), ease: 'power2.in', onComplete: () => {
        this.pintar(j);
        gsap.fromTo(this.lector.firstElementChild, { x: d * 40, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.28) });
      } });
    } else {
      const j = Math.max(0, Math.min(ps - 1, this.actual + d));
      this.irA(j);
    }
  }

  irA(i: number, foco?: { q?: number; marcar?: string }) {
    if (this.prefs.vista === 'continua') {
      const el = this.lector.querySelector<HTMLElement>(`.tm-hoja[data-i="${i}"]`);
      if (el && !el.classList.contains('tm-hueco')) {
        el.scrollIntoView({ block: 'start', behavior: Math.abs(i - this.actual) < 4 ? 'smooth' : 'auto' });
        this.actual = i; this.actualizarCab();
        if (foco) setTimeout(() => this.enfocar(i, foco), 60);
        return;
      }
    }
    this.pintar(i, foco);
  }

  irANumero(v: string) {
    if (!v) return;
    if (this.porNum.has(v)) return this.irA(this.porNum.get(v)!);
    const n = Number(v);
    if (!Number.isFinite(n)) return this.aviso('Escribe un número de página');
    const ps = this.m.paginas;
    const j = ps.findIndex((p) => typeof p.n === 'number' && p.n >= n);
    if (j < 0) return this.aviso(`El temario acaba en la pág. ${ps.at(-1)!.n}`);
    this.aviso(`La pág. ${n} era relleno y se ha quitado: te llevo a la ${ps[j].n}`);
    this.irA(j);
  }

  marcarLeida(i: number) {
    clearTimeout(this.temporizadorLeida);
    const p = this.m.paginas[i];
    if (!p) return;
    this.temporizadorLeida = window.setTimeout(() => {
      if (this.leidas.has(String(p.n))) return;
      this.leidas.add(String(p.n)); guardar('leidas', [...this.leidas]); this.actualizarCab();
    }, 4000);
  }

  // ————————————————— Subrayado —————————————————
  alSoltar() {
    if (this.modo !== 'subrayar') return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const r = sel.getRangeAt(0);
    const ts = [...this.lector.querySelectorAll<HTMLElement>('.tm-t')].filter((el) => r.intersectsNode(el));
    let n = 0;
    for (const el of ts) {
      const len = (el.textContent ?? '').length;
      const ini = el.contains(r.startContainer) ? this.offset(el, r.startContainer, r.startOffset) : 0;
      const fin = el.contains(r.endContainer) ? this.offset(el, r.endContainer, r.endOffset) : len;
      if (fin - ini > 0) { this.anadirSub(el.dataset.pid!, ini, fin); n++; }
    }
    sel.removeAllRanges();
    if (n) { sonar('clic', { volumen: 0.35 }); this.ultimoArrastre = Date.now(); }
  }

  /** Posición de (nodo, offset) dentro del texto plano de un .tm-t. */
  offset(raiz: HTMLElement, nodo: Node, off: number): number {
    if (nodo.nodeType !== Node.TEXT_NODE) {
      // el contenedor es un elemento: offset cuenta hijos
      let total = 0;
      for (let k = 0; k < off && k < nodo.childNodes.length; k++) total += (nodo.childNodes[k].textContent ?? '').length;
      return nodo === raiz ? total : this.offset(raiz, nodo.firstChild ?? nodo, 0) + total;
    }
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    let total = 0, t: Node | null;
    while ((t = w.nextNode())) { if (t === nodo) return total + off; total += (t.textContent ?? '').length; }
    return total;
  }

  anadirSub(id: string, ini: number, fin: number) {
    const [n, q] = id.split(':');
    const i = this.porNum.get(n);
    if (i === undefined) return;
    const txt = this.m.paginas[i].par[Number(q)].t;
    // recorta espacios y quita lo que ya estaba subrayado con el mismo rango
    while (ini < fin && /\s/.test(txt[ini])) ini++;
    while (fin > ini && /\s/.test(txt[fin - 1])) fin--;
    if (fin - ini < 1) return;
    const lista = (this.subs[id] ?? []).filter((r) => r[1] <= ini || r[0] >= fin || !(r[0] >= ini && r[1] <= fin));
    lista.push([ini, fin, this.prefs.color, txt.slice(ini, ini + 8)]);
    this.subs[id] = lista;
    guardar('subrayados', this.subs);
    this.repintarPar(id);
  }

  /** Clic sin arrastrar en modo subrayador: subraya la frase entera bajo el cursor. */
  subrayarFrase(e: MouseEvent, t: HTMLElement) {
    const d = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null };
    let nodo: Node | null = null, off = 0;
    if (d.caretPositionFromPoint) { const c = d.caretPositionFromPoint(e.clientX, e.clientY); if (c) { nodo = c.offsetNode; off = c.offset; } }
    else if (document.caretRangeFromPoint) { const c = document.caretRangeFromPoint(e.clientX, e.clientY); if (c) { nodo = c.startContainer; off = c.startOffset; } }
    if (!nodo || !t.contains(nodo)) return;
    const pos = this.offset(t, nodo, off);
    const txt = t.textContent ?? '';
    let ini = pos, fin = pos;
    while (ini > 0 && !/[.;:]\s$/.test(txt.slice(Math.max(0, ini - 2), ini))) ini--;
    while (fin < txt.length && !/[.;:]/.test(txt[fin])) fin++;
    this.anadirSub(t.dataset.pid!, ini, Math.min(txt.length, fin + 1));
    sonar('clic', { volumen: 0.35 });
  }

  ultimoArrastre = 0;

  alClic(e: MouseEvent) {
    if (Date.now() - this.ultimoArrastre < 400) return;
    const objetivo = e.target as HTMLElement;
    const info = objetivo.closest<HTMLElement>('[data-info]');
    if (info) { e.stopPropagation(); this.popInfo(info, info.dataset.info!); return; }
    const sub = objetivo.closest<HTMLElement>('mark.tm-sub');
    const t = objetivo.closest<HTMLElement>('.tm-t');
    if (this.modo === 'borrar') {
      if (sub && t) {
        const id = t.dataset.pid!, u = Number(sub.dataset.u);
        this.subs[id] = (this.subs[id] ?? []).filter((_, j) => j !== u);
        if (!this.subs[id].length) delete this.subs[id];
        guardar('subrayados', this.subs); this.repintarPar(id); sonar('clic', { volumen: 0.35 });
      }
      return;
    }
    if (sub && t && window.getSelection()?.isCollapsed) { e.stopPropagation(); this.popSub(sub, t.dataset.pid!, Number(sub.dataset.u)); return; }
    if (this.modo === 'subrayar') {
      if (t && window.getSelection()?.isCollapsed) this.subrayarFrase(e, t);
      return;
    }
    const iaEl = objetivo.closest<HTMLElement>('mark[data-ia]');
    if (iaEl && t && this.prefs.ia) {
      const [n, q] = t.dataset.pid!.split(':');
      const par = this.m.paginas[this.porNum.get(n)!].par[Number(q)];
      const r = par.ia?.[Number(iaEl.dataset.ia)];
      if (r) this.popIA(iaEl, r);
    }
  }

  // ————————————————— Ventanas flotantes —————————————————
  abrirPop(btn: HTMLElement, titulo: string, contenido: Node, clase = ''): HTMLElement {
    const mismo = this.popBtn === btn && this.pop;
    this.cerrarPop();
    if (mismo) return contenido as HTMLElement;
    const pop = h('div', { class: `tm-pop ${clase}`, role: 'dialog', 'aria-label': titulo });
    pop.append(h('div', { class: 'tm-pop-tit' }, titulo), contenido);
    this.capa.append(pop);
    aplicarCristal(pop, { refraccion: false });
    const rb = btn.getBoundingClientRect();
    const movil = window.innerWidth < 700;
    if (movil) { pop.classList.add('tm-pop-movil'); }
    else {
      const enRail = !!btn.closest('.tm-rail');
      let x = enRail ? rb.right + 12 : rb.left;
      let y = enRail ? rb.top - 6 : rb.bottom + 8;
      const w = pop.offsetWidth, hh = pop.offsetHeight;
      x = Math.min(x, window.innerWidth - w - 12); y = Math.min(y, window.innerHeight - hh - 12);
      pop.style.left = `${Math.max(12, x)}px`; pop.style.top = `${Math.max(12, y)}px`;
    }
    gsap.fromTo(pop, { opacity: 0, scale: 0.96, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: dur(0.22), ease: 'back.out(1.6)' });
    this.pop = pop; this.popBtn = btn;
    btn.classList.add('abierto');
    return pop;
  }
  cerrarPop() {
    if (!this.pop) return;
    const p = this.pop; this.pop = null;
    this.popBtn?.classList.remove('abierto'); this.popBtn = null;
    gsap.to(p, { opacity: 0, scale: 0.97, duration: dur(0.14), onComplete: () => p.remove() });
  }

  /** Ventanita sobre un subrayado propio: borrarlo o cambiarle el color. */
  popSub(el: HTMLElement, id: string, u: number) {
    const borrar = h('button', { type: 'button', class: 'tm-sub-borrar' }, icono('trash'), 'Borrar');
    borrar.addEventListener('click', () => {
      this.subs[id] = (this.subs[id] ?? []).filter((_, j) => j !== u);
      if (!this.subs[id].length) delete this.subs[id];
      guardar('subrayados', this.subs); this.cerrarPop(); this.repintarPar(id); sonar('clic', { volumen: 0.35 });
    });
    const colores = h('div', { class: 'tm-colores tm-colores-mini' });
    for (const [nombre, col] of COLORES) {
      const s = h('button', { type: 'button', class: 'tm-color', title: nombre, 'aria-label': `Cambiar a ${nombre.toLowerCase()}`, 'aria-pressed': String(this.subs[id]?.[u]?.[2] === col) });
      s.style.setProperty('--c', col);
      s.addEventListener('click', () => { const r = this.subs[id]?.[u]; if (!r) return; r[2] = col; guardar('subrayados', this.subs); this.cerrarPop(); this.repintarPar(id); });
      colores.append(s);
    }
    this.abrirPop(el, 'Subrayado', h('div', { class: 'tm-sub-mini' }, borrar, colores), 'tm-pop-mini');
  }

  popSubrayador() {
    const btn = this.botones.subrayador;
    // Si el subrayador está activo, el mismo botón lo desactiva (así no se subraya sin querer).
    if (this.modo !== 'leer') { this.cerrarPop(); this.modo = 'leer'; this.aplicarPrefs(); this.aviso('Subrayador desactivado'); return; }
    const c = h('div', { class: 'tm-sub-pop' });
    const fila = h('div', { class: 'tm-colores' });
    const pintarSel = () => fila.querySelectorAll<HTMLElement>('[data-c]').forEach((x) => x.setAttribute('aria-pressed', String(this.modo === 'subrayar' && x.dataset.c === this.prefs.color)));
    for (const [nombre, col] of COLORES) {
      const s = h('button', { type: 'button', class: 'tm-color', 'data-c': col, title: nombre, 'aria-label': `Subrayar en ${nombre.toLowerCase()}` });
      s.style.setProperty('--c', col);
      s.addEventListener('click', () => { this.prefs.color = col; this.modo = 'subrayar'; this.aplicarPrefs(); pintarSel(); pintarModo(); });
      fila.append(s);
    }
    const propio = h('label', { class: 'tm-color tm-color-propio', title: 'Elige tu color', html: iconoHTML('cuentagotas') });
    const inCol = h('input', { type: 'color', value: this.prefs.color, 'aria-label': 'Color personalizado' }) as HTMLInputElement;
    const hex = h('input', { type: 'text', class: 'tm-hex', value: this.prefs.color.toUpperCase(), maxlength: '7', 'aria-label': 'Código de color', spellcheck: 'false' }) as HTMLInputElement;
    const usar = (v: string) => { if (!/^#[0-9a-f]{6}$/i.test(v)) return; this.prefs.color = v; this.modo = 'subrayar'; inCol.value = v; hex.value = v.toUpperCase(); propio.style.setProperty('--c', v); this.aplicarPrefs(); pintarSel(); pintarModo(); };
    inCol.addEventListener('input', () => usar(inCol.value));
    hex.addEventListener('change', () => usar(hex.value.startsWith('#') ? hex.value : `#${hex.value}`));
    propio.append(inCol);
    propio.style.setProperty('--c', this.prefs.color);
    fila.append(propio);
    const modos = h('div', { class: 'tm-modos' });
    const mb = (m: Lector['modo'], ic: NombreIcono, t: string) => { const x = h('button', { type: 'button', 'data-m': m }, icono(ic), t); x.addEventListener('click', () => { this.modo = m; this.aplicarPrefs(); pintarSel(); pintarModo(); }); return x; };
    modos.append(mb('leer', 'ojo', 'Solo leer'), mb('subrayar', 'subrayador', 'Subrayar'), mb('borrar', 'borrador', 'Borrar'));
    const pintarModo = () => modos.querySelectorAll<HTMLElement>('[data-m]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.m === this.modo)));
    const ia = h('label', { class: 'tm-check' });
    const iaIn = h('input', { type: 'checkbox' }) as HTMLInputElement; iaIn.checked = this.prefs.ia;
    iaIn.addEventListener('change', () => { this.prefs.ia = iaIn.checked; this.aplicarPrefs(); });
    ia.append(iaIn, h('span', { html: 'Ver el <mark class="tm-ia demo">subrayado de Oposita</mark> (lo que más cae)' }));
    const n = Object.values(this.subs).reduce((t, l) => t + l.length, 0);
    const borrar = h('button', { type: 'button', class: 'tm-link-peligro' }, `Borrar mis ${n} subrayados`);
    let confirmar = false;
    borrar.addEventListener('click', () => {
      if (!confirmar) { confirmar = true; borrar.textContent = 'Pulsa otra vez para confirmar'; return; }
      const ids = Object.keys(this.subs); this.subs = {}; guardar('subrayados', this.subs); ids.forEach((id) => this.repintarPar(id)); this.cerrarPop(); this.aviso('Subrayados borrados');
    });
    c.append(fila, h('div', { class: 'tm-hex-fila' }, h('span', {}, 'Código'), hex), modos,
      h('p', { class: 'tm-ayuda', html: 'Arrastra sobre el texto para subrayar, o <b>haz clic en una línea</b> para subrayar la frase entera. Pulsa un subrayado para borrarlo. <b>Vuelve a pulsar el botón del subrayador para desactivarlo.</b>' }), ia, n ? borrar : '');
    if (this.modo === 'leer') { this.modo = 'subrayar'; this.aplicarPrefs(); this.aviso('Subrayador activado · vuelve a pulsarlo para desactivarlo'); }
    pintarSel(); pintarModo();
    this.abrirPop(btn, 'Subrayador', c, 'tm-pop-sub');
  }

  popMarcadores() {
    const btn = this.botones.bandera;
    if (this.pop && this.popBtn === btn) { this.cerrarPop(); return; }
    const c = h('div', { class: 'tm-marc' });
    const lista = h('div', { class: 'tm-marc-lista' });
    const pintar = () => {
      lista.replaceChildren();
      if (!this.marcadores.length) lista.append(h('p', { class: 'tm-ayuda' }, 'Aún no tienes páginas marcadas.'));
      for (const n of this.marcadores) {
        const i = this.porNum.get(String(n));
        const p = i !== undefined ? this.m.paginas[i] : null;
        const tema = p?.tema ? `T${p.tema}` : '';
        const ch = h('div', { class: 'tm-marc-chip' });
        const ir = h('button', { type: 'button', class: 'tm-marc-ir', title: `Ir a la pág. ${n}`, html: `${iconoHTML('bandera')}<b>${esc(String(n))}</b><small>${tema}</small>` });
        ir.addEventListener('click', () => { if (i !== undefined) { this.cerrarPop(); this.irA(i); } });
        const x = h('button', { type: 'button', class: 'tm-marc-x', 'aria-label': `Quitar marcador de la pág. ${n}`, html: iconoHTML('x') });
        x.addEventListener('click', () => { this.marcadores = this.marcadores.filter((y) => String(y) !== String(n)); guardar('marcadores', this.marcadores); pintar(); this.refrescarMarcas(); });
        ch.append(ir, x); lista.append(ch);
      }
    };
    const input = h('input', { type: 'text', inputmode: 'numeric', class: 'tm-input', placeholder: `Nº de página (ahora ${this.m.paginas[this.actual].n})`, 'aria-label': 'Número de página' }) as HTMLInputElement;
    const guardarB = h('button', { type: 'button', class: 'btn btn-principal tm-btn' }, 'Guardar marcador');
    const anadir = () => {
      const v = (input.value.trim() || String(this.m.paginas[this.actual].n));
      if (!this.porNum.has(v)) { this.aviso(`La pág. ${v} no está en tu temario`); return; }
      if (!this.marcadores.some((x) => String(x) === v)) {
        this.marcadores.push(/^\d+$/.test(v) ? Number(v) : v);
        this.marcadores.sort((a, b) => (this.porNum.get(String(a)) ?? 0) - (this.porNum.get(String(b)) ?? 0));
        guardar('marcadores', this.marcadores);
      }
      input.value = ''; pintar(); this.refrescarMarcas(); sonar('clic', { volumen: 0.4 });
    };
    guardarB.addEventListener('click', anadir);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); anadir(); } });
    pintar();
    c.append(h('p', { class: 'tm-ayuda' }, `${this.marcadores.length ? 'Pulsa un número para ir a esa página.' : ''}`), lista, h('div', { class: 'tm-marc-nuevo' }, input, guardarB),
      h('p', { class: 'tm-ayuda' }, 'Si lo dejas vacío, se marca la página que estás viendo.'));
    this.abrirPop(btn, 'Páginas marcadas', c, 'tm-pop-marc');
    setTimeout(() => input.focus(), 60);
  }

  refrescarMarcas() {
    this.lector.querySelectorAll<HTMLElement>('.tm-hoja[data-n]').forEach((el) => {
      el.querySelector('.tm-bandera-mini')?.remove(); el.querySelector('.tm-cinta')?.remove();
      const n = el.dataset.n!;
      if (String(this.liston) === n) el.append(h('span', { class: 'tm-cinta', title: 'Tu listón está en esta página' }));
      if (this.marcadores.some((x) => String(x) === n)) el.append(h('span', { class: 'tm-bandera-mini', html: iconoHTML('bandera') }));
    });
  }

  ponerListon() {
    const n = this.m.paginas[this.actual].n;
    if (String(this.liston) === String(n)) { this.liston = null; guardar('liston', null); this.aviso('Listón quitado'); }
    else { this.liston = n; guardar('liston', n); this.aviso(`Listón en la pág. ${n}: abrirás aquí la próxima vez`); sonar('voltear', { volumen: 0.35 }); }
    this.refrescarMarcas(); this.actualizarCab();
  }

  popVista() {
    const btn = this.botones.ojo;
    if (this.pop && this.popBtn === btn) { this.cerrarPop(); return; }
    const c = h('div', { class: 'tm-opciones' });
    const op = (v: Prefs['vista'], ic: NombreIcono, t: string, d: string) => {
      const b = h('button', { type: 'button', class: 'tm-opcion', 'aria-pressed': String(this.prefs.vista === v), html: `${iconoHTML(ic)}<span><b>${t}</b><small>${d}</small></span>` });
      b.addEventListener('click', () => { const i = this.actual; this.prefs.vista = v; this.aplicarPrefs(); this.cerrarPop(); this.pintar(i); });
      return b;
    };
    c.append(op('libro', 'doble-pagina', 'Libro', 'Dos páginas en horizontal; pasa con las flechas'), op('continua', 'pergamino', 'Lectura continua', 'Una columna; avanza con la rueda del ratón'));
    this.abrirPop(btn, 'Modo de lectura', c);
  }

  control(titulo: string, btn: HTMLButtonElement, val: () => string, menos: () => void, mas: () => void, reset: () => void, nota: string) {
    if (this.pop && this.popBtn === btn) { this.cerrarPop(); return; }
    const v = h('b', { class: 'tm-val' }, val());
    const bm = h('button', { type: 'button', class: 'tm-pas', 'aria-label': 'Menos' }, icono('menos'));
    const bp = h('button', { type: 'button', class: 'tm-pas', 'aria-label': 'Más' }, icono('mas'));
    const br = h('button', { type: 'button', class: 'tm-link' }, 'Restablecer');
    bm.addEventListener('click', () => { menos(); v.textContent = val(); });
    bp.addEventListener('click', () => { mas(); v.textContent = val(); });
    br.addEventListener('click', () => { reset(); v.textContent = val(); });
    this.abrirPop(btn, titulo, h('div', { class: 'tm-control' }, h('div', { class: 'tm-pasos' }, bm, v, bp), h('p', { class: 'tm-ayuda' }, nota), br));
  }
  reajustar() { const i = this.actual; this.aplicarPrefs(); if (this.prefs.vista === 'continua') this.pintar(i); }
  popLupa() {
    const z = (d: number) => { this.prefs.zoom = Math.round(Math.min(2, Math.max(0.6, this.prefs.zoom + d)) * 10) / 10; this.reajustar(); };
    this.control('Lupa', this.botones.lupa, () => `${Math.round(this.prefs.zoom * 100)} %`, () => z(-0.1), () => z(0.1), () => { this.prefs.zoom = 1; this.reajustar(); }, 'Acerca o aleja la página entera (también Ctrl + rueda del ratón).');
  }
  popTexto() {
    const f = (d: number) => { this.prefs.fs = Math.min(28, Math.max(12, this.prefs.fs + d)); this.reajustar(); };
    this.control('Tamaño del texto', this.botones.texto, () => `${this.prefs.fs} px`, () => f(-1), () => f(1), () => { this.prefs.fs = PREFS.fs; this.reajustar(); }, 'Solo cambia la letra; la página se adapta.');
  }

  popAyuda() {
    const btn = this.botones.ayuda;
    if (this.pop && this.popBtn === btn) { this.cerrarPop(); return; }
    const c = h('div', { class: 'tm-leyenda', html: `
      <ul>
        <li>${PV_ORDEN.map(pvHTML).join(' ')}<span>Prioridad de la página según el análisis forense de los exámenes. ${esc(this.m.criterio)}</span></li>
        <li><span class="tm-fet fuego demo">${iconoHTML('flame')}<span>5</span></span><span><b>Artículo fetiche</b>: ha caído 2 o más veces (el número son las preguntas). Púlsalo para ver los años.</span></li>
        <li><span class="tm-fet diana demo">${iconoHTML('target')}<span>1</span></span><span>Artículo que ya ha caído una vez.</span></li>
        <li><mark class="tm-ia demo">Subrayado de Oposita</mark><span>Lo que contesta preguntas de examen o es clave en los apuntes. Púlsalo para ver por qué.</span></li>
        <li><span class="tm-aviso demo">${iconoHTML('alert')}</span><span><b>Manual insuficiente</b>: el Código omite algo que ha caído. Te da el enlace a la ley completa.</span></li>
        <li><span class="tm-nov-ic demo">${iconoHTML('sparkles')}</span><span><b>Novedad</b> de la edición del 30/11/2026 respecto a la anterior.</span></li>
        <li><span class="tm-cinta demo"></span><span><b>Listón</b>: la próxima vez abrirás en esa página.</span></li>
      </ul>
      <p class="tm-ayuda"><b>Atajos:</b> ← → páginas · Ctrl+F buscar · I índice · S subrayador · B marcadores · L listón · Esc cerrar.</p>
      <p class="tm-ayuda">Se han quitado la portada, los índices, los preámbulos y exposiciones de motivos, las fórmulas de promulgación y firma, las «redacciones anteriores» y los anexos: solo queda lo que sirve para contestar el test. La numeración es la del Código del BOE.</p>` });
    this.abrirPop(btn, 'Leyenda', c, 'tm-pop-ancho');
  }

  popInfo(el: HTMLElement, tipo: string) {
    const txt = tipo === 'nov-pag' ? 'Esta página tiene texto nuevo o modificado en la edición del Código actualizada a 30 de noviembre de 2026. Los párrafos cambiados llevan el icono ✨.'
      : 'Párrafo nuevo o modificado en la edición del 30/11/2026. Si estudiaste la versión anterior, repásalo.';
    this.abrirPop(el, 'Novedad', h('p', { class: 'tm-ayuda' }, txt));
  }

  popFetiche(el: HTMLElement, i: number, q: Par) {
    const s = this.sec.get(this.m.paginas[i].s);
    const ids = app.datos.preguntas.filter((x) => x.origen === 'oficial' && x.explicacion?.fuente && s?.norma && String(x.explicacion.fuente.articulo ?? '').match(/^(\d+(?: bis| ter)?)/)?.[1] === q.a
      && x.explicacion.fuente.norma.startsWith(s.norma === 'Constitución Española' ? 'Constituci' : s.norma)).slice(0, 4);
    const c = h('div', { class: 'tm-fet-pop', html: `
      <p>${pvHTML(q.f!.pv)} <b>${q.f!.n} ${q.f!.n === 1 ? 'pregunta' : 'preguntas'}</b> en ${q.f!.anios.join(', ')}</p>
      ${ids.length ? `<ul>${ids.map((x) => `<li><small>${x.examen?.anio ?? ''}</small>${esc(x.enunciado.length > 160 ? x.enunciado.slice(0, 160) + '…' : x.enunciado)}<b>✔ ${esc(x.opciones[x.correcta!])}</b></li>`).join('')}</ul>` : ''}
      ${s?.url ? `<a class="tm-enlace" href="${esc(s.url)}#a${esc((q.a ?? '').replace(' ', ''))}" target="_blank" rel="noopener">Ver el art. ${esc(q.a ?? '')} en el BOE ${iconoHTML('enlace-externo')}</a>` : ''}` });
    this.abrirPop(el, q.f!.n >= 2 ? 'Artículo fetiche' : 'Ya ha caído', c, 'tm-pop-ancho');
  }

  popIA(el: HTMLElement, r: Rango) {
    const qs = r[3].map((id) => app.datos.porId.get(id)).filter(Boolean);
    const c = h('div', { class: 'tm-fet-pop', html: `<p class="tm-ayuda">Subrayado por Oposita: <b>${esc(r[2])}</b>.</p>
      ${qs.length ? `<ul>${qs.map((x) => `<li><small>${x!.examen?.anio ?? ''}</small>${esc(x!.enunciado.length > 180 ? x!.enunciado.slice(0, 180) + '…' : x!.enunciado)}<b>✔ ${esc(x!.opciones[x!.correcta!])}</b></li>`).join('')}</ul>` : ''}` });
    this.abrirPop(el, 'Por qué está subrayado', c, 'tm-pop-ancho');
  }

  popAviso(el: HTMLElement, av: Aviso, norma: boolean) {
    const items = av.items.map((x) => `<li><span>Art. ${esc(x.a)} <small>(cayó en ${x.anios.join(', ')})</small></span>${x.url ? `<a class="tm-enlace" href="${esc(x.url)}" target="_blank" rel="noopener">Leer ${iconoHTML('enlace-externo')}</a>` : ''}</li>`).join('');
    const c = h('div', { class: 'tm-aviso-pop', html: `
      <p><b>Este apartado del manual es insuficiente.</b> ${norma ? `El Código no incluye <b>${esc(av.norma)}</b>, y ha caído en el examen.` : `El Código omite aquí artículos de <b>${esc(av.norma)}</b> que han caído en el examen.`} Te aconsejo mirarlo en la ley.</p>
      ${items ? `<ul>${items}</ul>` : ''}
      ${av.sinArticulo ? `<p class="tm-ayuda">Además, ${av.sinArticulo.n} ${av.sinArticulo.n === 1 ? 'pregunta' : 'preguntas'} sobre esta norma sin artículo concreto (${av.sinArticulo.anios.join(', ')}).</p>` : ''}
      ${av.url ? `<a class="btn btn-principal tm-btn" href="${esc(av.url)}" target="_blank" rel="noopener">Abrir la norma completa ${iconoHTML('enlace-externo')}</a>` : ''}` });
    this.abrirPop(el, '⚠ Revisa la ley', c, 'tm-pop-ancho tm-pop-aviso');
  }

  // ————————————————— Índice y búsqueda (cajón lateral) —————————————————
  abrirCajon(id: 'indice' | 'buscar', construir: (c: HTMLElement) => void) {
    this.cerrarPop();
    if (this.cajon && this.cajon.dataset.id === id) { this.cerrarCajon(); return; }
    this.cerrarCajon(true);
    const c = h('aside', { class: 'tm-cajon', 'data-id': id });
    construir(c);
    const x = h('button', { type: 'button', class: 'tm-cajon-x', 'aria-label': 'Cerrar' }, icono('x'));
    x.addEventListener('click', () => this.cerrarCajon());
    c.append(x);
    this.marco.querySelector('.tm-cuerpo-marco')!.append(c);
    aplicarCristal(c, { refraccion: false });
    gsap.fromTo(c, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: dur(0.28) });
    this.cajon = c;
    this.marco.classList.add('con-cajon');
    this.botones[id].classList.add('abierto');
  }
  cerrarCajon(rapido = false) {
    if (!this.cajon) return;
    const c = this.cajon; this.cajon = null;
    this.marco.classList.remove('con-cajon');
    Object.values(this.botones).forEach((b) => { if (b.dataset.h === 'indice' || b.dataset.h === 'buscar') b.classList.remove('abierto'); });
    if (rapido) c.remove(); else gsap.to(c, { x: -20, opacity: 0, duration: dur(0.16), onComplete: () => c.remove() });
  }

  abrirIndice() {
    this.abrirCajon('indice', (c) => {
      const filtro = h('input', { type: 'search', class: 'tm-input', placeholder: 'Filtrar: «art. 55», «recursos»…', 'aria-label': 'Filtrar el índice' }) as HTMLInputElement;
      const soloCae = h('label', { class: 'tm-check' }); const scIn = h('input', { type: 'checkbox' }) as HTMLInputElement;
      soloCae.append(scIn, h('span', {}, 'Solo artículos que han caído'));
      const arbol = h('div', { class: 'tm-arbol' });
      c.append(h('div', { class: 'tm-cajon-cab', html: `<b>Índice</b><small>${this.m.temas.length} temas jurídicos · pulsa para ir</small>` }), filtro, soloCae, arbol);
      const ps = this.m.paginas;
      const pintar = () => {
        const f = norm(filtro.value.trim().replace(/^art(ículo|\.)?\s*/i, 'artículo '));
        const solo = scIn.checked;
        arbol.replaceChildren();
        for (const t of this.m.temas) {
          const det = h('details', { class: 'tm-ind-tema' });
          const ini = this.inicioTema.get(t.n);
          det.append(h('summary', { html: `<span class="tm-ind-n" style="--c:var(--area-${t.area})">${t.romano}</span><span class="tm-ind-t">${esc(t.titulo.split(/[.:]/)[0])}</span>${pvHTML(t.pv)}` }));
          const cont = h('div', { class: 'tm-ind-cont' });
          if (ini !== undefined) cont.append(this.entrada('Ir al inicio del tema', ini, undefined, 'tm-ind-ir'));
          let algo = false;
          const secs = t.secciones.length ? t.secciones : [];
          for (const sNum of secs) {
            const s = this.sec.get(sNum)!;
            const si = this.inicioSec.get(sNum);
            if (si === undefined) continue;
            const caja = h('div', { class: 'tm-ind-sec' });
            const cab = this.entrada(`§ ${s.s} ${s.titulo}${s.grupo ? ` · ${s.grupo.replace(/^[A-Z]\)\s*/, '')}` : ''}`, si, undefined, 'tm-ind-sec-cab');
            caja.append(cab);
            let n = 0;
            for (let pi = si; pi < ps.length && ps[pi].s === sNum; pi++) {
              ps[pi].par.forEach((q, qi) => {
                if (q.k !== 'h') return;
                if (solo && !q.f) return;
                if (f && !norm(q.t).includes(f)) return;
                caja.append(this.entrada(q.t, pi, qi, `tm-ind-h n${q.n ?? 3}`, q));
                n++;
              });
            }
            if (n || (!f && !solo)) { cont.append(caja); algo = true; }
          }
          if (!t.secciones.length && ini !== undefined) algo = true;
          if (!algo && (f || solo)) continue;
          det.append(cont);
          if (f || solo || (ps[this.actual].tema === t.n)) det.open = true;
          arbol.append(det);
        }
        if (!arbol.childElementCount) arbol.append(h('p', { class: 'tm-ayuda' }, 'Nada coincide con el filtro.'));
      };
      let tmo = 0;
      filtro.addEventListener('input', () => { clearTimeout(tmo); tmo = window.setTimeout(pintar, 180); });
      scIn.addEventListener('change', pintar);
      pintar();
      setTimeout(() => arbol.querySelector('details[open]')?.scrollIntoView({ block: 'start' }), 50);
    });
  }

  entrada(txt: string, pi: number, qi: number | undefined, clase: string, q?: Par): HTMLElement {
    const p = this.m.paginas[pi];
    const b = h('button', { type: 'button', class: `tm-ind ${clase}`, html: `${q?.f ? `<span class="tm-ind-fet ${q.f.n >= 2 ? 'fuego' : ''}">${iconoHTML(q.f.n >= 2 ? 'flame' : 'target')}</span>` : ''}${q?.nov ? `<span class="tm-ind-nov">${iconoHTML('sparkles')}</span>` : ''}<span class="tm-ind-txt">${esc(txt)}</span><small>${esc(String(p.n))}${this.leidas.has(String(p.n)) ? ' ✓' : ''}</small>` });
    b.addEventListener('click', () => { sonar('clic', { volumen: 0.4 }); if (window.innerWidth < 1100) this.cerrarCajon(); this.irA(pi, qi !== undefined ? { q: qi } : undefined); });
    return b;
  }

  indiceTexto: { pi: number; qi: number; t: string }[] | null = null;
  abrirBuscar() {
    this.abrirCajon('buscar', (c) => {
      const input = h('input', { type: 'search', class: 'tm-input', placeholder: 'Busca una palabra o frase…', 'aria-label': 'Buscar en el temario' }) as HTMLInputElement;
      const res = h('div', { class: 'tm-resultados' });
      c.append(h('div', { class: 'tm-cajon-cab', html: '<b>Buscar</b><small>En todo el temario, sin tildes ni mayúsculas</small>' }), input, res);
      this.indiceTexto ??= this.m.paginas.flatMap((p, pi) => p.par.map((q, qi) => ({ pi, qi, t: norm(q.t) })));
      let tmo = 0;
      const buscar = () => {
        const v = norm(input.value.trim());
        res.replaceChildren();
        if (v.length < 3) { res.append(h('p', { class: 'tm-ayuda' }, 'Escribe al menos 3 letras.')); return; }
        const hits = this.indiceTexto!.filter((x) => x.t.includes(v));
        res.append(h('p', { class: 'tm-ayuda' }, `${hits.length} ${hits.length === 1 ? 'resultado' : 'resultados'}${hits.length > 150 ? ' (se muestran 150)' : ''}`));
        for (const x of hits.slice(0, 150)) {
          const p = this.m.paginas[x.pi]; const q = p.par[x.qi];
          const k = x.t.indexOf(v);
          const a = Math.max(0, k - 50);
          const frag = `${a ? '…' : ''}${esc(q.t.slice(a, k))}<mark>${esc(q.t.slice(k, k + v.length))}</mark>${esc(q.t.slice(k + v.length, k + v.length + 70))}…`;
          const b = h('button', { type: 'button', class: 'tm-res', html: `<small>pág. ${esc(String(p.n))} · § ${p.s}</small><span>${frag}</span>` });
          b.addEventListener('click', () => { if (window.innerWidth < 1100) this.cerrarCajon(); this.irA(x.pi, { q: x.qi }); });
          res.append(b);
        }
      };
      input.addEventListener('input', () => { clearTimeout(tmo); tmo = window.setTimeout(buscar, 220); });
      setTimeout(() => input.focus(), 50);
    });
  }

  // ————————————————— Varios —————————————————
  aviso(t: string) {
    this.marco.querySelector('.tm-toast')?.remove();
    const el = h('div', { class: 'tm-toast', role: 'status' }, t);
    this.marco.append(el);
    gsap.fromTo(el, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: dur(0.25) });
    gsap.to(el, { opacity: 0, y: 8, delay: 2.4, duration: dur(0.3), onComplete: () => el.remove() });
  }

  alRedimensionar = () => {
    if (this.prefs.vista !== 'libro') return;
    const doble = this.lector.querySelector('.tm-pliego')?.classList.contains('doble');
    if (doble !== this.dobles()) this.pintar(this.actual);
  };

  teclas = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    const escribiendo = /INPUT|TEXTAREA|SELECT/.test(t?.tagName ?? '');
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      if (this.pop) return this.cerrarPop();
      if (this.cajon) return this.cerrarCajon();
      if (this.modo !== 'leer') { this.modo = 'leer'; this.aplicarPrefs(); return; }
      return this.cerrar();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') { e.preventDefault(); e.stopPropagation(); this.abrirBuscar(); return; }
    if (escribiendo) return; // dejamos escribir en los campos del temario
    e.stopPropagation(); // nada llega a la pantalla de estudio mientras el temario está abierto
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === 'ArrowRight' || (k === 'PageDown' && this.prefs.vista === 'libro')) { e.preventDefault(); this.paso(1); }
    else if (k === 'ArrowLeft' || (k === 'PageUp' && this.prefs.vista === 'libro')) { e.preventDefault(); this.paso(-1); }
    else if (k.toLowerCase() === 'i') this.abrirIndice();
    else if (k.toLowerCase() === 's') this.popSubrayador();
    else if (k.toLowerCase() === 'b') this.popMarcadores();
    else if (k.toLowerCase() === 'l') this.ponerListon();
    else if (k === '+') { this.prefs.fs = Math.min(28, this.prefs.fs + 1); this.reajustar(); }
    else if (k === '-') { this.prefs.fs = Math.max(12, this.prefs.fs - 1); this.reajustar(); }
  };

  cerrar() {
    window.removeEventListener('keydown', this.teclas, true);
    window.removeEventListener('resize', this.alRedimensionar);
    this.obs?.disconnect(); this.obsVista?.disconnect();
    clearTimeout(this.temporizadorLeida);
    sonar('deslizar', { volumen: 0.35 });
    gsap.to(this.marco, { scale: 0.97, y: 10, duration: dur(0.2), ease: 'power2.in' });
    gsap.to(this.capa, { opacity: 0, duration: dur(0.22), onComplete: () => { this.capa.remove(); abierto = false; } });
  }
}

