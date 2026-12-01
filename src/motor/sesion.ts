import { db } from './db';
import { ordenOpciones, ordenPonderado } from './barajar';
import { actualizarSM2 } from './sm2';
import { netas, notaSobre10, type ReglaPuntuacion } from './puntuacion';
import type { Ajustes, AreaId, Letra, ModoEstudio, Pregunta, RegistroRepeticion, RegistroSesion, Resultado } from './tipos';

export interface CartaActual { pregunta: Pregunta; orden: Letra[]; inicio: number; respondida: boolean; dada: Letra | null; resultado: Resultado | null }

export interface PasoHistorial { id: string; area: AreaId; res: Resultado; tiempoMs: number; nota: number; netas: number; t: number }

export interface Estado {
  aciertos: number; fallos: number; blancos: number;
  rachaAciertos: number; rachaFallos: number; mejorRacha: number;
  netas: number; nota: number; vistas: number; total: number;
}

type Oyente = () => void;

export class Sesion {
  readonly id = `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  readonly inicio = Date.now();
  private cola: Pregunta[] = [];
  private oyentes = new Set<Oyente>();
  carta: CartaActual | null = null;
  estado: Estado = { aciertos: 0, fallos: 0, blancos: 0, rachaAciertos: 0, rachaFallos: 0, mejorRacha: 0, netas: 0, nota: 0, vistas: 0, total: 0 };
  objetivoMinutos: number | null = null;
  /** Una entrada por respuesta, para ver la evolución de la sesión. */
  historial: PasoHistorial[] = [];

  constructor(
    private banco: Pregunta[],
    readonly oposicion: string,
    public modo: ModoEstudio,
    private regla: ReglaPuntuacion,
    private ajustes: Ajustes,
    public areas: AreaId[] = [],
  ) {}

  al(cambio: Oyente) { this.oyentes.add(cambio); return () => this.oyentes.delete(cambio); }
  private avisar() { this.oyentes.forEach((f) => f()); }

  /** Banco filtrado según ajustes (anuladas, origen) y modo. */
  private filtrar(): Pregunta[] {
    return this.banco.filter((p) =>
      (p.estado === 'vigente' || (this.ajustes.mostrar_anuladas && p.estado === 'anulada')) && p.correcta !== null &&
      (this.ajustes.filtro_origen === 'ambas' || p.origen === this.ajustes.filtro_origen) &&
      (this.modo !== 'areas' || !this.areas.length || this.areas.includes(p.area)) &&
      // «Imprescindibles»: lo que el análisis forense da por casi seguro (incluidas reservas) y las creadas por IA para 2027.
      (this.modo !== 'clave' || (p.area !== 'P' && (p.prevision === 'casi_seguro' || p.origen === 'generada'))));
  }

  async preparar() {
    const ahora = Date.now();
    let rep: RegistroRepeticion[] = [];
    let ultimas = new Map<string, Resultado>();
    /** Por pregunta (o grupo de duplicados): en cuántas sesiones atrás salió por última vez (0 = la anterior; -1 = esta). */
    const sesionesAtras = new Map<string, number>();
    // Las preguntas repetidas entre exámenes comparten clave: ver una cuenta como haber visto sus duplicados.
    const grupo = new Map(this.banco.map((p) => [p.id, p.grupo_duplicado ?? p.id]));
    const clave = (id: string) => grupo.get(id) ?? id;
    try {
      rep = await db.repeticion.toArray();
      const resp = await db.respuestas.orderBy('fecha_hora').toArray();
      ultimas = new Map(resp.map((r) => [r.id_pregunta, r.correcta]));
      // Sesiones previas, de la más reciente a la más antigua
      const orden: string[] = [];
      for (let i = resp.length - 1; i >= 0; i--) { const s = resp[i].id_sesion; if (s !== this.id && !orden.includes(s)) orden.push(s); }
      const rango = new Map(orden.map((s, i) => [s, i]));
      for (const r of resp) {
        const n = r.id_sesion === this.id ? -1 : rango.get(r.id_sesion)!;
        const k = clave(r.id_pregunta), prev = sesionesAtras.get(k);
        if (prev === undefined || n < prev) sesionesAtras.set(k, n);
      }
    } catch { /* sin progreso */ }
    const porId = new Map(rep.map((r) => [r.id_pregunta, r]));
    let base = this.filtrar();
    if (this.modo === 'fallos') base = base.filter((p) => ultimas.get(p.id) === 'no' && !porId.get(p.id)?.dominada);
    /**
     * Cada sesión empieza por preguntas distintas a las de las anteriores: lo visto hace poco pasa al
     * final de la cola (aunque se fallara: así no se memoriza el orden de salida), lo nunca visto y lo
     * visto hace varias sesiones va antes, y las falladas o vencidas antiguas tienen algo más de prioridad.
     */
    const peso = (p: Pregunta) => {
      const r = porId.get(p.id);
      const fallada = ultimas.get(p.id) === 'no' && !r?.dominada;
      const atras = sesionesAtras.get(clave(p.id));
      let w = r || ultimas.has(p.id) || atras !== undefined ? 1 : 1.5;               // nunca vista: un poco más de prioridad
      if (fallada) w += 1;
      if (r && r.proxima_revision <= ahora) w += 0.5;
      if (r?.dominada) w *= 0.6;
      if (atras !== undefined) {
        const reciente = atras < 0 ? 0.02 : atras === 0 ? 0.08 : atras === 1 ? 0.25 : atras === 2 ? 0.55 : 1;
        w *= this.modo === 'fallos' ? Math.max(reciente, 0.3) : reciente; // en «fallos» todas son vistas: se atenúa menos
      }
      return w;
    };
    // De cada grupo de duplicados entra solo una pregunta en la cola (la primera del orden ponderado).
    const vistos = new Set<string>();
    this.cola = ordenPonderado(base, peso).filter((p) => !p.grupo_duplicado || (!vistos.has(p.grupo_duplicado) && !!vistos.add(p.grupo_duplicado)));
    this.estado.total = this.cola.length;
    try {
      await db.sesiones.put(this.registro());
    } catch { /* sin almacenamiento */ }
  }

  get quedan() { return this.cola.length; }
  /** Siguiente pregunta de la cola, sin sacarla (para precargar su voz). */
  asomar(): Pregunta | undefined { return this.elegir() ?? undefined; }

  /** Pregunta ya elegida para salir a continuación (para que asomar() y siguiente() coincidan). */
  private elegida: Pregunta | null = null;
  /** Área de la última carta de una sesión anterior (al cambiar de modo o de áreas a mitad). */
  areaPrevia: AreaId | null = null;

  /** Áreas de las últimas preguntas mostradas, de la más antigua a la más reciente. */
  private recientes(): AreaId[] {
    const r = this.historial.slice(-4).map((x) => x.area);
    const c = this.carta?.pregunta;
    if (c && this.historial[this.historial.length - 1]?.id !== c.id) r.push(c.area);
    return r;
  }

  /**
   * Elige la siguiente pregunta intercalando temáticas (áreas):
   *  1. Nunca la misma área que la pregunta anterior, mientras quede otra área disponible.
   *  2. Entre las áreas permitidas se sortea una, con probabilidad proporcional a las preguntas
   *     que le quedan (así no se agotan las pequeñas al principio ni queda un tramo final de una
   *     sola área) y dando menos peso al área de hace dos preguntas.
   *  3. Si un área acumula más de la mitad de lo que queda, sale ella (si no fue la anterior),
   *     para que sus preguntas no acaben saliendo seguidas al final.
   *  4. Dentro del área sorteada se toma la primera de la cola, que respeta la prioridad de
   *     falladas y vencidas del orden ponderado.
   */
  private elegir(): Pregunta | null {
    const ultima = this.carta?.pregunta.area ?? this.areaPrevia ?? this.historial[this.historial.length - 1]?.area ?? null;
    const hayOtra = this.cola.some((p) => p.area !== ultima);
    if (this.elegida && this.cola.includes(this.elegida) && (this.elegida.area !== ultima || !hayOtra)) return this.elegida;
    this.elegida = null;
    if (!this.cola.length) return null;
    const cuenta = new Map<AreaId, number>();
    for (const p of this.cola) cuenta.set(p.area, (cuenta.get(p.area) ?? 0) + 1);
    let permitidas = [...cuenta.keys()].filter((a) => a !== ultima);
    if (!permitidas.length) permitidas = [...cuenta.keys()]; // solo queda esa área: no hay alternativa
    const total = this.cola.length;
    const dominante = permitidas.find((a) => cuenta.get(a)! * 2 > total);
    let area: AreaId;
    if (dominante) area = dominante;
    else {
      const rec = this.recientes();
      const peso = (a: AreaId) => {
        const i = rec.lastIndexOf(a);
        const hace = rec.length - i; // 1 = la anterior, 2 = la de antes…
        const factor = i >= 0 && hace <= 2 ? 0.5 : 1; // la de hace dos preguntas pesa la mitad
        return cuenta.get(a)! * factor;
      };
      const pesos = permitidas.map(peso);
      let u = Math.random() * pesos.reduce((x, y) => x + y, 0);
      area = permitidas[permitidas.length - 1];
      for (let i = 0; i < permitidas.length; i++) { u -= pesos[i]; if (u <= 0) { area = permitidas[i]; break; } }
    }
    this.elegida = this.cola.find((p) => p.area === area)!;
    return this.elegida;
  }

  siguiente(): CartaActual | null {
    const p = this.elegir();
    this.elegida = null;
    if (p) this.cola.splice(this.cola.indexOf(p), 1);
    if (!p) { this.carta = null; this.avisar(); return null; }
    this.carta = { pregunta: p, orden: ordenOpciones(p), inicio: performance.now(), respondida: false, dada: null, resultado: null };
    this.avisar();
    return this.carta;
  }

  /** Responde con la letra ORIGINAL (no la visual). null = saltar (cuenta como blanco). */
  async responder(letra: Letra | null): Promise<Resultado> {
    const c = this.carta;
    if (!c || c.respondida) return c?.resultado ?? 'blanco';
    const tiempo = Math.round(performance.now() - c.inicio);
    const res: Resultado = letra === null ? 'blanco' : letra === c.pregunta.correcta ? 'si' : 'no';
    c.respondida = true; c.dada = letra; c.resultado = res;
    const e = this.estado;
    e.vistas++;
    if (res === 'si') { e.aciertos++; e.rachaAciertos++; e.rachaFallos = 0; e.mejorRacha = Math.max(e.mejorRacha, e.rachaAciertos); }
    else if (res === 'no') { e.fallos++; e.rachaFallos++; e.rachaAciertos = 0; }
    else { e.blancos++; }
    e.netas = netas(e, this.regla);
    e.nota = notaSobre10(e, this.regla);
    this.historial.push({ id: c.pregunta.id, area: c.pregunta.area, res, tiempoMs: tiempo, nota: e.nota, netas: e.netas, t: Date.now() });
    // En "Repasar fallos" la pregunta fallada vuelve más adelante en la misma sesión.
    if (this.modo === 'fallos' && res !== 'si') this.cola.splice(Math.min(this.cola.length, 3 + Math.floor(Math.random() * 4)), 0, c.pregunta);
    this.avisar();
    try {
      await db.respuestas.add({ id_pregunta: c.pregunta.id, fecha_hora: Date.now(), respuesta_dada: letra, correcta: res, tiempo_ms: tiempo, id_sesion: this.id });
      const prev = await db.repeticion.get(c.pregunta.id);
      await db.repeticion.put(actualizarSM2(prev, c.pregunta.id, res, tiempo));
      await db.sesiones.put(this.registro());
    } catch { /* sin almacenamiento: la sesión sigue en memoria */ }
    return res;
  }

  registro(fin: number | null = null): RegistroSesion {
    const e = this.estado;
    return { id: this.id, inicio: this.inicio, fin, oposicion: this.oposicion, modo: this.modo, objetivo_minutos: this.objetivoMinutos,
      aciertos: e.aciertos, fallos: e.fallos, blancos: e.blancos, netas: e.netas, nota: e.nota };
  }

  async terminar(): Promise<{ actual: RegistroSesion; anterior: RegistroSesion | null }> {
    const actual = this.registro(Date.now());
    let anterior: RegistroSesion | null = null;
    try {
      await db.sesiones.put(actual);
      const todas = await db.sesiones.orderBy('inicio').reverse().toArray();
      anterior = todas.find((s) => s.id !== this.id && s.aciertos + s.fallos + s.blancos > 0) ?? null;
    } catch { /* sin almacenamiento */ }
    return { actual, anterior };
  }
}
