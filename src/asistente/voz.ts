/** Voz del asistente (Web Speech API, es-ES). Prioriza las voces «Natural» de Microsoft Edge. */

const UNIDADES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const CENTENAS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

export function numeroAPalabras(n: number): string {
  if (n < 30) return UNIDADES[n];
  if (n < 100) return DECENAS[Math.floor(n / 10)] + (n % 10 ? ' y ' + UNIDADES[n % 10] : '');
  if (n === 100) return 'cien';
  if (n < 1000) return CENTENAS[Math.floor(n / 100)] + (n % 100 ? ' ' + numeroAPalabras(n % 100) : '');
  if (n < 1_000_000) {
    const m = Math.floor(n / 1000), r = n % 1000;
    return (m === 1 ? 'mil' : numeroAPalabras(m).replace(/uno$/, 'un') + ' mil') + (r ? ' ' + numeroAPalabras(r) : '');
  }
  return String(n);
}

/** Prepara un texto para leerlo en voz alta: abreviaturas jurídicas y números de normas. */
export function textoParaVoz(t: string): string {
  return t
    .replace(/\b(\d{1,4})\/(\d{4})\b/g, (_, a, b) => `${numeroAPalabras(+a)} de ${numeroAPalabras(+b)}`)
    .replace(/\bart(?:s)?\.\s?/gi, (m) => (/s\./i.test(m) ? 'artículos ' : 'artículo '))
    .replace(/\bRDLeg\b|\bRDL\b/g, 'Real Decreto Legislativo')
    .replace(/\bRD\b/g, 'Real Decreto')
    .replace(/\bLO\b/g, 'Ley Orgánica')
    .replace(/\bCE\b/g, 'Constitución Española')
    .replace(/\bAGE\b/g, 'Administración General del Estado')
    .replace(/\bTREBEP\b|\bEBEP\b/g, 'Estatuto Básico del Empleado Público')
    .replace(/\bCCAA\b/g, 'Comunidades Autónomas')
    .replace(/\bUE\b/g, 'Unión Europea')
    .replace(/\bBOE\b/g, 'B O E')
    .replace(/\bODS\b/g, 'Objetivos de Desarrollo Sostenible')
    .replace(/\bCPS\b/g, 'Comisión Permanente de Selección')
    .replace(/\bnúm\.\s?/gi, 'número ')
    .replace(/\bapdo\.\s?/gi, 'apartado ')
    .replace(/\bCtrl\b/g, 'Control')
    .replace(/\bSupr\b/g, 'Suprimir')
    .replace(/\s*_\s*\?/g, ' … ?')
    .replace(/(\d)\.(\d{3})\b/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

let vozElegida: SpeechSynthesisVoice | null = null;
let activa = true, velocidad = 1, nombrePreferido: string | null = null;

export function vocesES(): SpeechSynthesisVoice[] {
  if (!('speechSynthesis' in window)) return [];
  const vs = speechSynthesis.getVoices().filter((v) => /^es(-|_)ES/i.test(v.lang) || v.lang === 'es');
  // Preferencia: voces «Natural» (Edge) y, dentro de ellas, femeninas (Ximena, Elvira) antes que masculinas.
  const puntuar = (v: SpeechSynthesisVoice) => (/natural/i.test(v.name) ? 100 : 0) + (/online/i.test(v.name) ? 20 : 0) + (/google/i.test(v.name) ? 10 : 0)
    + (/ximena|elvira|helena|laura|lucia|female|mujer/i.test(v.name) ? 3 : 0) + (/es-ES/i.test(v.lang) ? 5 : 0);
  return vs.sort((a, b) => puntuar(b) - puntuar(a));
}

// —————————————— Voz neuronal local (servidor de la app) ——————————————
export interface VozNeural { id: string; nombre: string; detalle: string; genero: 'f' | 'm'; propia?: boolean }
export const PREFIJO_NEURAL = 'neural:';
let neurales: VozNeural[] = [];
let consultaNeurales: Promise<VozNeural[]> | null = null;

/** Voces neuronales disponibles en el servidor local (vacío si no lo hay, p. ej. en la PWA instalada sin servidor). */
export function vocesNeurales(): Promise<VozNeural[]> {
  consultaNeurales ??= import.meta.env.VITE_ONLINE ? Promise.resolve(neurales = []) : fetch('/api/voz/voces').then((r) => (r.ok ? r.json() : [])).catch(() => []).then((v: VozNeural[]) => (neurales = Array.isArray(v) ? v : []));
  return consultaNeurales;
}
/** Vuelve a consultar las voces (tras subir o quitar una). */
export function refrescarVocesNeurales() { consultaNeurales = null; return vocesNeurales(); }

/** Sube un paquete de voz (sherpa-onnx .tar.bz2/.zip) al servidor local, que lo instala y lo prueba. */
export async function subirVoz(archivo: File, nombre: string): Promise<VozNeural> {
  const r = await fetch(`/api/voz/subir?archivo=${encodeURIComponent(archivo.name)}&nombre=${encodeURIComponent(nombre)}`, { method: 'POST', body: archivo });
  if (!r.ok) throw new Error((await r.text()) || 'No se pudo instalar la voz.');
  const v = (await r.json()) as VozNeural;
  await refrescarVocesNeurales();
  return v;
}

export async function quitarVozPropia(id: string) {
  const r = await fetch(`/api/voz/subir?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!r.ok) throw new Error(await r.text());
  await refrescarVocesNeurales();
}

/** Orden de preferencia: mujer (Dora) → hombre grave (Santa) → resto. */
const PREFERENCIA_NEURAL = ['kokoro-dora', 'kokoro-santa', 'kokoro-alex', 'piper-sharvard-f', 'piper-davefx', 'piper-sharvard-m'];
function neuralElegida(): VozNeural | null {
  if (nombrePreferido && !nombrePreferido.startsWith(PREFIJO_NEURAL)) return null; // el usuario eligió una del navegador
  const id = nombrePreferido?.slice(PREFIJO_NEURAL.length);
  return neurales.find((v) => v.id === id) ?? PREFERENCIA_NEURAL.map((p) => neurales.find((v) => v.id === p)).find(Boolean) ?? null;
}

let ctx: AudioContext | null = null;
let fuente: AudioBufferSourceNode | null = null;
let abortar: AbortController | null = null;
let rafPulso = 0;
/** Turno de lectura: cada llamada a hablar() o callar() lo incrementa; una lectura de un turno pasado no debe sonar nunca. */
let turno = 0;
/** El navegador no deja reproducir audio hasta que la persona interactúa con la página (política de autoplay). */
class AudioBloqueado extends Error {}
/** Primer clic o tecla: se desbloquea el audio para las lecturas siguientes. */
function desbloquearAudio() {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
if (typeof window !== 'undefined') for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, desbloquearAudio, { capture: true, passive: true });
const audios = new Map<string, Promise<ArrayBuffer>>();

function pedirAudio(texto: string, voz: string): Promise<ArrayBuffer> {
  const clave = `${voz}|${velocidad}|${texto}`;
  let p = audios.get(clave);
  if (!p) {
    p = fetch('/api/voz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto, voz, velocidad }) })
      .then((r) => { if (!r.ok) throw new Error('voz ' + r.status); return r.arrayBuffer(); });
    p.catch(() => audios.delete(clave));
    audios.set(clave, p);
    if (audios.size > 60) audios.delete(audios.keys().next().value!);
  }
  return p;
}

/** Genera por adelantado el audio de un texto (p. ej. el enunciado de la siguiente pregunta). */
export function precargar(texto: string) {
  const v = activa ? neuralElegida() : null;
  if (v && texto.trim()) pedirAudio(textoParaVoz(texto), v.id).catch(() => {});
}

function pararNeural() {
  abortar?.abort(); abortar = null;
  cancelAnimationFrame(rafPulso);
  try { fuente?.stop(); } catch { /* ya parado */ }
  fuente = null;
}

/** Reproduce con la voz neuronal. El latido del orbe sigue la envolvente real del audio (sílabas). */
async function hablarNeural(texto: string, v: VozNeural, cb: { onPalabra?: () => void; onInicio?: () => void }): Promise<void> {
  // El control se registra ANTES de cualquier espera: así callar() o la siguiente lectura lo cancelan aunque siga pendiente.
  const control = new AbortController(); abortar = control;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') {
    // Sin interacción previa, resume() no se resuelve hasta el primer clic. No se deja la lectura en espera
    // (sonaría más tarde, encima de otra): si no se desbloquea enseguida, se descarta.
    await Promise.race([ctx.resume().catch(() => {}), new Promise((ok) => setTimeout(ok, 350))]);
    if ((ctx.state as AudioContextState) !== 'running') throw new AudioBloqueado();
  }
  if (control.signal.aborted) return;
  const datos = await pedirAudio(textoParaVoz(texto), v.id);
  if (control.signal.aborted) return;
  const buf = await ctx.decodeAudioData(datos.slice(0));
  if (control.signal.aborted) return;
  const src = ctx.createBufferSource(); src.buffer = buf;
  const analizador = ctx.createAnalyser(); analizador.fftSize = 512;
  src.connect(analizador); analizador.connect(ctx.destination);
  fuente = src;
  const muestras = new Float32Array(analizador.fftSize);
  let previo = 0, ultimo = 0;
  const pulso = () => {
    analizador.getFloatTimeDomainData(muestras);
    let s = 0; for (const x of muestras) s += x * x;
    const rms = Math.sqrt(s / muestras.length), t = performance.now();
    if (rms > 0.04 && rms > previo * 1.35 && t - ultimo > 140) { ultimo = t; cb.onPalabra?.(); } // inicio de sílaba
    previo = previo * 0.8 + rms * 0.2;
    rafPulso = requestAnimationFrame(pulso);
  };
  await new Promise<void>((ok) => {
    src.onended = () => { cancelAnimationFrame(rafPulso); if (fuente === src) fuente = null; ok(); };
    control.signal.addEventListener('abort', () => ok());
    cb.onInicio?.();
    src.start();
    pulso();
  });
}

function elegirVoz() {
  const vs = vocesES();
  vozElegida = (nombrePreferido && vs.find((v) => v.name === nombrePreferido)) || vs[0] || null;
}

export function configurarVoz(on: boolean, nombre: string | null, vel: number) {
  activa = on; nombrePreferido = nombre; velocidad = vel;
  elegirVoz();
  if (!on) callar();
}

export function prepararVoz(): Promise<void> {
  const navegador = !('speechSynthesis' in window) ? Promise.resolve() : new Promise<void>((ok) => {
    elegirVoz();
    if (vozElegida) return ok();
    const t = setTimeout(ok, 1500);
    speechSynthesis.addEventListener('voiceschanged', () => { elegirVoz(); clearTimeout(t); ok(); }, { once: true });
  });
  return Promise.all([navegador, vocesNeurales()]).then(() => undefined);
}

export function callar() { turno++; pararNeural(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }

/**
 * Lee un texto con la mejor voz disponible: neuronal local si existe; si no, la del navegador.
 * Cancela cualquier lectura anterior. onPalabra marca el ritmo del habla (el orbe late).
 */
export function hablar(texto: string, cb: { onPalabra?: () => void; onInicio?: () => void; onFin?: () => void } = {}): Promise<void> {
  if (!activa || !texto.trim()) { cb.onFin?.(); return Promise.resolve(); }
  callar();
  const mio = turno;
  const v = neuralElegida();
  if (v) {
    return hablarNeural(texto, v, cb)
      .catch((e) => {
        // Audio bloqueado por el navegador o lectura ya sustituida por otra: no se intenta con otra voz.
        if (e instanceof AudioBloqueado || mio !== turno) return;
        return hablarNavegador(texto, { ...cb, onFin: undefined }, mio); // si el servidor falla, voz del navegador
      })
      .finally(() => cb.onFin?.());
  }
  return hablarNavegador(texto, cb, mio);
}

function hablarNavegador(texto: string, { onPalabra, onInicio, onFin }: { onPalabra?: () => void; onInicio?: () => void; onFin?: () => void }, mio = turno): Promise<void> {
  return new Promise((ok) => {
    if (!('speechSynthesis' in window)) { onFin?.(); return ok(); }
    const u = new SpeechSynthesisUtterance(textoParaVoz(texto));
    u.lang = 'es-ES';
    if (vozElegida) u.voice = vozElegida;
    u.rate = velocidad;
    u.pitch = 1;
    let fin = false;
    const terminar = () => { if (!fin) { fin = true; onFin?.(); ok(); } };
    u.onstart = () => onInicio?.();
    u.onboundary = (e) => { if (e.name === 'word' || e.name === undefined) onPalabra?.(); };
    u.onend = terminar;
    u.onerror = terminar;
    // Algunos navegadores necesitan un tick tras cancel() antes de hablar.
    // Si entretanto empezó otra lectura (o se pidió silencio), ésta ya no se pronuncia.
    setTimeout(() => { if (mio === turno) speechSynthesis.speak(u); else terminar(); }, 60);
    setTimeout(terminar, 4000 + texto.length * 140);
  });
}
