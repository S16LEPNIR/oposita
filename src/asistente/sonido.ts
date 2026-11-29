/** Efectos de sonido CC0 (Kenney) con Web Audio: baja latencia y volumen global. */
export type Efecto = 'acierto' | 'fallo' | 'voltear' | 'deslizar' | 'rebobinar' | 'objetivo' | 'clic' | 'carta';
const EFECTOS: Efecto[] = ['acierto', 'fallo', 'voltear', 'deslizar', 'rebobinar', 'objetivo', 'clic', 'carta'];

let ctx: AudioContext | null = null;
let ganancia: GainNode | null = null;
const buffers = new Map<Efecto, AudioBuffer>();
let activo = true, volumen = 0.8;

function asegurarContexto() {
  if (!ctx) {
    ctx = new AudioContext();
    ganancia = ctx.createGain();
    ganancia.gain.value = volumen;
    ganancia.connect(ctx.destination);
    for (const e of EFECTOS) {
      fetch(`${import.meta.env.BASE_URL}sonidos/${e}.mp3`).then((r) => r.arrayBuffer()).then((b) => ctx!.decodeAudioData(b)).then((buf) => buffers.set(e, buf)).catch(() => {});
    }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}

/** Los navegadores solo permiten audio tras un gesto del usuario: se desbloquea con la primera interacción. */
export function prepararSonido() {
  // Se crean el contexto y los sonidos desde el arranque (suspendidos) para que el primer acierto ya suene.
  try { asegurarContexto(); } catch { /* sin Web Audio */ }
  const desbloquear = () => { asegurarContexto(); window.removeEventListener('pointerdown', desbloquear); window.removeEventListener('keydown', desbloquear); };
  window.addEventListener('pointerdown', desbloquear);
  window.addEventListener('keydown', desbloquear);
}

export function configurarSonido(on: boolean, vol: number) {
  activo = on; volumen = vol;
  if (ganancia && ctx) ganancia.gain.setTargetAtTime(vol, ctx.currentTime, 0.05);
}

export function sonar(e: Efecto, { volumen: v = 1, tono = 1 }: { volumen?: number; tono?: number } = {}) {
  if (!activo) return;
  asegurarContexto();
  const buf = buffers.get(e);
  if (!ctx || !ganancia || !buf) return;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = tono;
  const g = ctx.createGain();
  g.gain.value = v;
  src.connect(g).connect(ganancia);
  src.start();
}
