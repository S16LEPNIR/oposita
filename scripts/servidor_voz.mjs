// Voz neuronal LOCAL (sin internet) para el asistente.
// Complemento de Vite: añade al servidor local las rutas
//   GET  /api/voz/voces           → voces neuronales instaladas
//   POST /api/voz  {texto, voz, velocidad} → audio WAV
// Motor: sherpa-onnx (Apache-2.0) con modelos Kokoro v1.0 (Apache-2.0) y Piper (MIT; datos con su licencia).
// Los modelos están en herramientas/voces/ (no se publican; uso personal).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(RAIZ, 'herramientas', 'voces');
const require = createRequire(import.meta.url);

/** Catálogo de voces en español. `sid` = hablante dentro del modelo. */
export const CATALOGO = {
  'kokoro-dora': { modelo: 'kokoro-multi-lang-v1_0', motor: 'kokoro', sid: 28, nombre: 'Dora', detalle: 'Mujer, tono grave · neuronal (Kokoro)', genero: 'f' },
  'kokoro-alex': { modelo: 'kokoro-multi-lang-v1_0', motor: 'kokoro', sid: 29, nombre: 'Álex', detalle: 'Hombre · neuronal (Kokoro)', genero: 'm' },
  'kokoro-santa': { modelo: 'kokoro-multi-lang-v1_0', motor: 'kokoro', sid: 53, nombre: 'Santa', detalle: 'Hombre · neuronal (Kokoro)', genero: 'm' },
  'piper-sharvard-f': { modelo: 'vits-piper-es_ES-sharvard-medium', motor: 'vits', sid: 1, nombre: 'Sharvard', detalle: 'Mujer · España (Piper)', genero: 'f' },
  'piper-sharvard-m': { modelo: 'vits-piper-es_ES-sharvard-medium', motor: 'vits', sid: 0, nombre: 'Sharvard', detalle: 'Hombre · España (Piper)', genero: 'm' },
  'piper-davefx': { modelo: 'vits-piper-es_ES-davefx-medium', motor: 'vits', sid: 0, nombre: 'Davefx', detalle: 'Hombre · España (Piper)', genero: 'm' },
};

const motores = new Map();
const DIR_USUARIO = path.join(DIR, 'usuario');

/** Voces subidas por el usuario: herramientas/voces/usuario/<id>/ con un voz.json {nombre, motor, carpeta}. */
function vocesUsuario() {
  if (!fs.existsSync(DIR_USUARIO)) return {};
  const r = {};
  for (const id of fs.readdirSync(DIR_USUARIO)) {
    const meta = path.join(DIR_USUARIO, id, 'voz.json');
    if (!fs.existsSync(meta)) continue;
    try { const m = JSON.parse(fs.readFileSync(meta, 'utf8')); r['usuario-' + id] = { modelo: path.join('usuario', id, m.carpeta), motor: m.motor, sid: m.sid ?? 0, nombre: m.nombre, detalle: 'Tu modelo de voz', genero: 'f', propia: true }; } catch { /* meta dañado */ }
  }
  return r;
}
const catalogo = () => ({ ...CATALOGO, ...vocesUsuario() });
let sherpa = null;

function buscar(dir, patron) {
  if (!fs.existsSync(dir)) return null;
  const f = fs.readdirSync(dir).find((x) => patron.test(x));
  return f ? path.join(dir, f) : null;
}

export function vocesInstaladas() {
  return Object.entries(catalogo()).filter(([, v]) => fs.existsSync(path.join(DIR, v.modelo))).map(([id, v]) => ({ id, nombre: v.nombre, detalle: v.detalle, genero: v.genero, propia: !!v.propia }));
}

function motor(idModelo, tipo) {
  if (motores.has(idModelo)) return motores.get(idModelo);
  sherpa ??= require('sherpa-onnx-node');
  const d = path.join(DIR, idModelo);
  const hilos = Math.max(2, Math.min(4, (globalThis.navigator?.hardwareConcurrency ?? 4) - 1));
  let config;
  if (tipo === 'kokoro') {
    config = { model: { kokoro: {
      model: path.join(d, 'model.onnx'), voices: path.join(d, 'voices.bin'), tokens: path.join(d, 'tokens.txt'),
      dataDir: path.join(d, 'espeak-ng-data'), lexicon: [buscar(d, /^lexicon-us-en\.txt$/), buscar(d, /^lexicon-zh\.txt$/)].filter(Boolean).join(','), lang: 'es',
    }, numThreads: hilos, debug: 0, provider: 'cpu' }, maxNumSentences: 1 };
  } else {
    config = { model: { vits: {
      model: buscar(d, /\.onnx$/), tokens: path.join(d, 'tokens.txt'), dataDir: path.join(d, 'espeak-ng-data'),
      noiseScale: 0.667, noiseScaleW: 0.8, lengthScale: 1.0,
    }, numThreads: hilos, debug: 0, provider: 'cpu' }, maxNumSentences: 1 };
  }
  const t = new sherpa.OfflineTts(config);
  motores.set(idModelo, t);
  return t;
}

function wav(samples, sampleRate) {
  const n = samples.length, buf = Buffer.alloc(44 + n * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(samples[i] * 32767))), 44 + i * 2);
  return buf;
}

const cache = new Map();
const MAX_CACHE = 300;

/** Genera (o recupera de la caché) el WAV de un texto. */
export async function sintetizar(texto, idVoz = 'kokoro-dora', velocidad = 1) {
  const cat = catalogo();
  const v = cat[idVoz] ?? cat['kokoro-dora'];
  const clave = `${idVoz}|${velocidad}|${texto}`;
  if (cache.has(clave)) return cache.get(clave);
  const tts = motor(v.modelo, v.motor);
  const audio = await tts.generateAsync({ text: texto, sid: v.sid, speed: velocidad });
  const out = wav(audio.samples, audio.sampleRate);
  cache.set(clave, out);
  if (cache.size > MAX_CACHE) cache.delete(cache.keys().next().value);
  return out;
}

import { execFileSync } from 'node:child_process';
import os from 'node:os';

/** Busca recursivamente la carpeta del modelo (la que contiene tokens.txt y un .onnx). */
function carpetaModelo(dir, prof = 0) {
  const archivos = fs.readdirSync(dir);
  if (archivos.includes('tokens.txt') && archivos.some((a) => a.endsWith('.onnx'))) return dir;
  if (prof > 3) return null;
  for (const a of archivos) { const p = path.join(dir, a); if (fs.statSync(p).isDirectory()) { const r = carpetaModelo(p, prof + 1); if (r) return r; } }
  return null;
}

/** Instala un paquete de voz (.tar.bz2, .tar.gz, .tar o .zip con formato sherpa-onnx). */
export async function instalarVoz(buffer, nombreArchivo, nombreVoz) {
  if (!/.(tar.bz2|tbz2|tar.gz|tgz|tar|zip)$/i.test(nombreArchivo)) throw new Error('Formato no admitido. Sube un paquete .tar.bz2 o .zip de sherpa-onnx (Piper/VITS o Kokoro).');
  const id = (nombreVoz || nombreArchivo).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/.(tar.bz2|tbz2|tar.gz|tgz|tar|zip)$/i, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'voz';
  const destino = path.join(DIR_USUARIO, id);
  const tmp = path.join(os.tmpdir(), 'oposita-voz-' + Date.now() + path.extname(nombreArchivo));
  fs.writeFileSync(tmp, buffer);
  try {
    fs.rmSync(destino, { recursive: true, force: true });
    fs.mkdirSync(destino, { recursive: true });
    // En Windows se usa el tar del sistema (bsdtar: admite .tar.bz2 y .zip); el de Git confunde «C:» con un servidor remoto.
    const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot ?? 'C:\Windows', 'System32', 'tar.exe') : 'tar';
    execFileSync(tar, ['-xf', tmp, '-C', destino], { stdio: 'pipe' });
    const carpeta = carpetaModelo(destino);
    if (!carpeta) throw new Error('El paquete no contiene un modelo válido (faltan tokens.txt o el archivo .onnx).');
    const motorTipo = fs.existsSync(path.join(carpeta, 'voices.bin')) ? 'kokoro' : 'vits';
    const meta = { nombre: nombreVoz || id, motor: motorTipo, carpeta: path.relative(destino, carpeta), sid: 0, subida: new Date().toISOString(), archivo: nombreArchivo };
    fs.writeFileSync(path.join(destino, 'voz.json'), JSON.stringify(meta, null, 1));
    // Prueba real antes de aceptarla
    await sintetizar('Hola, esta es mi voz.', 'usuario-' + id, 1);
    return { id: 'usuario-' + id, nombre: meta.nombre, detalle: 'Tu modelo de voz', genero: 'f', propia: true };
  } catch (e) {
    motores.delete(path.join('usuario', id));
    fs.rmSync(destino, { recursive: true, force: true });
    throw e;
  } finally { fs.rmSync(tmp, { force: true }); }
}

export function quitarVoz(id) {
  if (!id?.startsWith('usuario-')) throw new Error('Solo se pueden quitar voces subidas por ti.');
  const carpeta = id.slice('usuario-'.length).replace(/[^a-z0-9-]/g, '');
  for (const k of [...motores.keys()]) if (k.startsWith(path.join('usuario', carpeta))) motores.delete(k);
  fs.rmSync(path.join(DIR_USUARIO, carpeta), { recursive: true, force: true });
}

/** Complemento de Vite (servidor de desarrollo y `vite preview`). */
export function vozNeural() {
  const rutas = (server) => {
    // Precalienta el modelo por defecto para que la primera frase no tarde
    setTimeout(() => sintetizar('Hola.', 'kokoro-dora').catch(() => {}), 300);
    server.middlewares.use('/api/voz/subir', (req, res, next) => {
      const url = new URL(req.url ?? '/', 'http://x');
      if (req.method === 'DELETE') {
        try { quitarVoz(url.searchParams.get('id')); res.end('ok'); } catch (e) { res.statusCode = 400; res.end(String(e?.message ?? e)); }
        return;
      }
      if (req.method !== 'POST') return next();
      const trozos = []; let total = 0;
      req.on('data', (c) => { total += c.length; if (total > 1.2e9) { req.destroy(); } else trozos.push(c); });
      req.on('end', async () => {
        try {
          const v = await instalarVoz(Buffer.concat(trozos), url.searchParams.get('archivo') ?? 'voz.tar.bz2', url.searchParams.get('nombre') ?? '');
          res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(v));
        } catch (e) { console.error('[voz] Subida fallida:', e?.message ?? e); res.statusCode = 400; res.end(String(e?.message ?? e)); }
      });
    });
    server.middlewares.use('/api/voz/voces', (_req, res) => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(vocesInstaladas()));
    });
    server.middlewares.use('/api/voz', (req, res, next) => {
      if (req.method !== 'POST') return next();
      let cuerpo = '';
      req.on('data', (c) => { cuerpo += c; if (cuerpo.length > 20000) req.destroy(); });
      req.on('end', async () => {
        try {
          const { texto, voz, velocidad } = JSON.parse(cuerpo || '{}');
          if (!texto || typeof texto !== 'string') { res.statusCode = 400; return res.end('Falta el texto'); }
          const t0 = Date.now();
          const audio = await sintetizar(texto.slice(0, 2000), voz, Math.min(1.6, Math.max(0.6, Number(velocidad) || 1)));
          res.setHeader('Content-Type', 'audio/wav');
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('X-Tiempo-Ms', String(Date.now() - t0));
          res.end(audio);
        } catch (e) {
          console.error('[voz] Error:', e);
          res.statusCode = 500; res.end(String(e?.message ?? e));
        }
      });
    });
  };
  return { name: 'voz-neural-local', configureServer: rutas, configurePreviewServer: rutas };
}

// Prueba desde la terminal: node scripts/servidor_voz.mjs kokoro-dora "Hola, ¿qué tal?" salida.wav
if (process.argv[1]?.endsWith('servidor_voz.mjs')) {
  const [, , voz = 'kokoro-dora', texto = 'Según el artículo veintiuno de la Ley treinta y nueve de dos mil quince, el plazo máximo para resolver será de tres meses.', salida = 'prueba-voz.wav'] = process.argv;
  console.log('Voces instaladas:', vocesInstaladas().map((v) => v.id).join(', '));
  const t0 = Date.now();
  const w = await sintetizar(texto, voz, 1);
  fs.writeFileSync(salida, w);
  console.log(`${voz}: ${salida} (${(w.length / 1024).toFixed(0)} KB) en ${Date.now() - t0} ms`);
}
