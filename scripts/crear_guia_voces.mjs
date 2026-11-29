// Genera «voces para subir/Guia de voces - donde descargarlas.pdf» con Playwright (Chromium imprime HTML a PDF).
import { chromium } from 'playwright';
import path from 'node:path';

const R = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/';
const voces = [
  ['Daniela', 'Mujer', 'Argentina', 'Alta', '116 MB', 'vits-piper-es_AR-daniela-high', '≈179 Hz · comprobada'],
  ['Claude', 'Mujer', 'México', 'Alta', '67 MB', 'vits-piper-es_MX-claude-high', '≈182 Hz · comprobada'],
  ['Sharvard', 'Mujer y hombre (2 voces)', 'España', 'Media', '80 MB', 'vits-piper-es_ES-sharvard-medium', 'Mujer ≈195 Hz · ya incluida en la app'],
  ['Davefx', 'Hombre', 'España', 'Media', '67 MB', 'vits-piper-es_ES-davefx-medium', 'Ya incluida en la app'],
  ['Miro', 'Hombre', 'España', 'Alta', '67 MB', 'vits-piper-es_ES-miro-high', '≈105 Hz · comprobada (grave)'],
  ['Ald', 'Hombre', 'México', 'Media', '67 MB', 'vits-piper-es_MX-ald-medium', 'Sin comprobar'],
  ['Carlfm', 'Hombre', 'España', 'Baja', '27 MB', 'vits-piper-es_ES-carlfm-x_low', 'Calidad baja'],
  ['Kokoro 1.0 (Dora, Álex, Santa…)', 'Mujer y hombres', 'Multilingüe', 'Muy alta', '350 MB', 'kokoro-multi-lang-v1_0', 'Ya incluida en la app (Dora es la voz por defecto)'],
];

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Guía de voces</title>
<style>
  @page { size: A4; margin: 18mm 16mm; }
  * { box-sizing: border-box; }
  body { font: 10.5pt/1.5 'Segoe UI', Inter, Arial, sans-serif; color: #1E1B2E; margin: 0; }
  h1 { font: 700 22pt/1.15 'Segoe UI', Arial; margin: 0 0 4pt; letter-spacing: -0.02em; }
  .sub { color: #5E5A73; margin: 0 0 16pt; }
  h2 { font: 700 13pt/1.2 'Segoe UI', Arial; margin: 18pt 0 6pt; color: #4B3FBF; }
  .caja { border: 1px solid #DDD8F5; background: #F6F4FE; border-radius: 10pt; padding: 10pt 12pt; margin: 8pt 0; }
  .aviso { border-color: #F5D58A; background: #FFF8E6; }
  ol, ul { margin: 4pt 0; padding-left: 16pt; } li { margin: 3pt 0; }
  a { color: #5B49E0; text-decoration: none; word-break: break-all; }
  table { width: 100%; border-collapse: collapse; font-size: 9pt; margin-top: 6pt; }
  th { text-align: left; background: #8B7CF6; color: #fff; padding: 5pt 6pt; font-weight: 600; }
  td { padding: 5pt 6pt; border-bottom: 1px solid #E6E3F3; vertical-align: top; }
  tr:nth-child(even) td { background: #FAF9FE; }
  .f { color: #B83C7A; font-weight: 600; } .m { color: #3C6FB8; font-weight: 600; }
  code { font: 9pt Consolas, monospace; background: #EFEDF8; padding: 1pt 4pt; border-radius: 3pt; }
  .pie { margin-top: 18pt; font-size: 8.5pt; color: #7A7690; border-top: 1px solid #E6E3F3; padding-top: 6pt; }
</style></head><body>
<h1>Guía de voces para la app de repaso</h1>
<p class="sub">Dónde descargar modelos de voz naturales y cómo subirlos a la app · Actualizada el 28/11/2026</p>

<div class="caja"><b>Lo esencial:</b> la app usa modelos de voz en el formato de <b>sherpa-onnx</b> (paquetes <code>.tar.bz2</code> o <code>.zip</code>, de tipo Piper/VITS o Kokoro). Descárgalos <b>siempre desde la página de modelos de sherpa-onnx</b> (enlace 1), porque ya vienen preparados. No hace falta descomprimirlos: la app lo hace sola.</div>

<h2>1. Páginas de descarga</h2>
<ol>
  <li><b>Modelos de voz de sherpa-onnx (descarga directa, formato compatible)</b><br><a href="https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models">https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models</a><br>Es la página principal: más de 600 paquetes. Usa Ctrl+F y busca <code>es_</code> para ver los de español.</li>
  <li><b>Documentación con todas las voces y ejemplos de audio</b><br><a href="https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/index.html">https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/index.html</a><br>Voces Piper/VITS: <a href="https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/vits.html">vits.html</a> · Voces Kokoro: <a href="https://k2-fsa.github.io/sherpa/onnx/tts/pretrained_models/kokoro.html">kokoro.html</a></li>
  <li><b>Escuchar las voces Piper antes de descargarlas</b><br><a href="https://rhasspy.github.io/piper-samples/">https://rhasspy.github.io/piper-samples/</a><br>Elige «Español» y escucha cada voz. Luego descarga la misma voz desde el enlace 1 (con el prefijo <code>vits-piper-</code>).</li>
  <li><b>Repositorio original de las voces Piper</b> (solo para consultar): <a href="https://huggingface.co/rhasspy/piper-voices/tree/main/es">https://huggingface.co/rhasspy/piper-voices/tree/main/es</a><br>Ojo: estos archivos sueltos (<code>.onnx</code> + <code>.onnx.json</code>) <b>no</b> sirven directamente; usa el paquete equivalente del enlace 1.</li>
  <li><b>Kokoro</b> (modelo de la voz Dora): <a href="https://huggingface.co/hexgrad/Kokoro-82M">https://huggingface.co/hexgrad/Kokoro-82M</a> · lista de voces: <a href="https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md">VOICES.md</a></li>
  <li><b>Proyectos de código abierto</b>: sherpa-onnx <a href="https://github.com/k2-fsa/sherpa-onnx">github.com/k2-fsa/sherpa-onnx</a> · Piper <a href="https://github.com/rhasspy/piper">github.com/rhasspy/piper</a></li>
</ol>

<h2>2. Voces en español (enlaces de descarga directa)</h2>
<table><thead><tr><th>Voz</th><th>Género</th><th>Acento</th><th>Calidad</th><th>Tamaño</th><th>Notas</th></tr></thead><tbody>
${voces.map(([n, g, a, c, t, , nota]) => `<tr><td><b>${n}</b></td><td class="${/^Mujer/.test(g) ? 'f' : 'm'}">${g}</td><td>${a}</td><td>${c}</td><td>${t}</td><td>${nota}</td></tr>`).join('')}
</tbody></table>
<p style="font-size:9pt;margin-top:8pt"><b>Enlaces directos:</b></p>
<ul style="font-size:8.6pt">${voces.map(([n, , , , , f]) => `<li><b>${n}:</b> <a href="${R}${f}.tar.bz2">${R}${f}.tar.bz2</a></li>`).join('')}</ul>
<p style="font-size:9pt">Las versiones que terminan en <code>-int8</code> o <code>-fp16</code> ocupan menos y también funcionan, aunque con algo menos de calidad.<br>«Hz» es el tono medio que medí al probar cada voz: las voces femeninas suelen estar entre 165 y 255 Hz; cuanto más bajo, más grave.</p>

<h2>3. Cómo subir una voz a la app</h2>
<ol>
  <li>Descarga el paquete <code>.tar.bz2</code> (o <code>.zip</code>) y guárdalo, por ejemplo, en la carpeta <b>«voces para subir»</b> del proyecto. Ya tienes ahí <b>Daniela</b> (Argentina) y <b>Claude</b> (México).</li>
  <li>Abre la app con <b>«Abrir la app.bat»</b> (la voz se genera en tu ordenador, por eso hace falta).</li>
  <li>Pulsa la <b>rueda de Ajustes</b> → sección <b>Voz</b> → <b>«Subir tu propio modelo de voz»</b>.</li>
  <li>Elige el archivo, escribe un nombre para la voz y pulsa <b>«Instalar voz»</b>.</li>
  <li>En unos segundos la app la descomprime, la prueba y la deja <b>elegida</b>: aparece como una tarjeta más («Tu voz») y te saluda con ella.</li>
  <li>Para quitarla, pasa el ratón por su tarjeta y pulsa la <b>×</b>.</li>
</ol>

<div class="caja aviso"><b>Si algo falla:</b> asegúrate de que el archivo viene de la página del enlace 1 (los paquetes contienen un archivo <code>.onnx</code>, un <code>tokens.txt</code> y la carpeta <code>espeak-ng-data</code>). Si la app dice que se ha perdido la conexión, vuelve a abrirla con «Abrir la app.bat».</div>

<p class="pie">Licencias: sherpa-onnx (Apache 2.0), Piper (MIT) y Kokoro (Apache 2.0). Cada voz tiene la licencia de su conjunto de datos (indicada en el archivo MODEL_CARD o LICENSE de cada paquete). Uso personal.</p>
</body></html>`;

const navegador = await chromium.launch();
const p = await navegador.newPage();
await p.setContent(html, { waitUntil: 'load' });
const salida = path.resolve('voces para subir', 'Guia de voces - donde descargarlas.pdf');
await p.pdf({ path: salida, format: 'A4', printBackground: true, margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' } });
await navegador.close();
console.log('PDF creado:', salida);
