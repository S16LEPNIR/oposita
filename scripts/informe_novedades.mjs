// Genera «Informe_actualizacion_BOE-435_2026-11-30.pdf»: notas de versión de la app tras la edición del Código BOE-435
// actualizada a 30/11/2026 (frente a la de 20/05/2026). HTML → PDF con Playwright.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = path.join(RAIZ, 'Informe_actualizacion_BOE-435_2026-11-30.pdf');
const st = JSON.parse(fs.readFileSync(path.join(RAIZ, 'scripts/datos/manual_stats.json'), 'utf8'));
const fuente = (f, w) => pathToFileURL(path.join(RAIZ, 'node_modules/@fontsource', f, 'files', `${f}-latin-${w}-normal.woff2`)).href;

const barra = (pct, color) => `<span class="barra"><i style="width:${Math.max(2, Math.min(100, pct))}%;background:${color}"></i></span><b class="pct">${pct.toLocaleString('es-ES', { maximumFractionDigits: 1 })} %</b>`;
const CAMBIOS_NORMA = [
  ['Ley 39/2006, de Dependencia (§ 69)', 'Tema 16 · Área F', 49.4, '#EC7FB0', 'Reescrita por la <b>Ley 4/2026</b> (1-10-2026). 275 de 557 párrafos nuevos o modificados: definiciones (art. 2), principios y derechos (arts. 3–4), nuevo <b>art. 4 bis</b> (persona cuidadora principal), catálogo de servicios con <b>cuidados y apoyos en viviendas</b> y <b>productos de apoyo</b> (arts. 15, 19 bis, 24 bis, 25 bis), teleasistencia como <b>derecho</b> (art. 22), <b>plazo de 3 meses</b> para resolver (art. 28), capacidad económica (art. 32 bis), <b>menores de 6 años</b> (DA 13.ª, antes 3), compatibilidad domiciliaria antes de 2030 (DA 21.ª). Desaparece el antiguo régimen de incompatibilidades (art. 25 bis).'],
  ['RDL 4/2000, Seguridad Social de los funcionarios · MUFACE (§ 59)', 'Tema 14 · Área E', 2.3, '#5FA8E8', 'Art. 7: lenguaje inclusivo y nueva situación que conserva la condición de mutualista: <b>excedencia temporal (Ley 14/2011)</b>. Art. 19: incapacidad temporal especial de las funcionarias (art. 169.1.a LGSS), <b>con efectos desde el 1-12-2026</b> (RDL 31/2026).'],
  ['Ley 3/2024, ELA (§ 71)', 'Tema 16 · Área F', 1.3, '#EC7FB0', 'Nuevo apartado: la revisión del grado de discapacidad <b>no suspende ni retrasa</b> el acceso a derechos y prestaciones.'],
  ['Introducción · Programa (§ 1)', 'Todo el temario', 5, '#8B7CF6', 'Cita la nueva convocatoria: <b>Resolución de 24 de noviembre de 2026</b> (antes, 18-12-2025). <b>El programa de los 16 temas jurídicos no cambia.</b>'],
  ['TREBEP, LBRL y resto', '—', 0, '#A7A3BA', 'Solo cambia la fecha de «última modificación» (TREBEP 25-11-2026; LBRL 3-10-2026): <b>ningún cambio de texto</b> en los artículos que recoge el Código. El 97,9 % del Código es idéntico.'],
];
const CAMBIOS_APP = [
  ['Mi Temario (nuevo)', 100, '#FF8A65', `Nueva herramienta: el Código BOE-435 vigente como manual interactivo (${st.finales} páginas tras la criba).`],
  ['Apuntes', 7.1, '#F5B841', '2 de 28 temas actualizados: T16 (tabla del SAAD con el nuevo catálogo, 6 novedades clave y 2 tarjetas) y T14 (aviso de MUFACE). Textos literales del art. 26 Ley 39/2006 renovados.'],
  ['Análisis forense', 22.2, '#6CC4A1', '2 de 9 áreas con consejo nuevo (E y F). Texto del art. 26 Ley 39/2006 renovado en la ficha de artículos.'],
  ['Banco de preguntas', 0.5, '#8B7CF6', '+6 preguntas IA sobre las novedades (IA-050 a IA-055). <b>0 preguntas oficiales modificadas</b> (1.190 intactas; las 2 de dependencia siguen siendo válidas).'],
  ['Base normativa de la app', 2.1, '#5FA8E8', 'El índice de artículos (scripts/datos/boe435.json) se genera ahora con la edición de 30/11/2026. 284 de 13.432 párrafos cambian.'],
  ['Temario / convocatoria', 0, '#A9DDBE', 'Solo cambia la referencia: fuente del temario: Resolución de 24-11-2026 (BOE-A-2026-24839). Mismos 28 temas.'],
];

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face { font-family: Poppins; font-weight: 400; src: url(${fuente('poppins', 400)}); }
@font-face { font-family: Poppins; font-weight: 600; src: url(${fuente('poppins', 600)}); }
@font-face { font-family: Poppins; font-weight: 700; src: url(${fuente('poppins', 700)}); }
@font-face { font-family: Inter; font-weight: 400; src: url(${fuente('inter', 400)}); }
@font-face { font-family: Inter; font-weight: 600; src: url(${fuente('inter', 600)}); }
@page { size: A4; margin: 16mm 15mm 16mm; }
* { box-sizing: border-box; }
body { margin: 0; font: 400 10pt/1.5 Inter, sans-serif; color: #1E1B2E; }
h1, h2, h3, .pct { font-family: Poppins, sans-serif; }
.cab { display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: 16px; color: #fff; background: linear-gradient(120deg, #FF8A5B, #F7A1C4 50%, #8FB8F0); }
.cab .v { font: 700 9pt Poppins; padding: 4px 10px; border-radius: 999px; background: rgba(255,255,255,.25); white-space: nowrap; }
.cab h1 { margin: 0; font-size: 18pt; line-height: 1.15; }
.cab p { margin: 3px 0 0; font-size: 9.5pt; opacity: .95; }
h2 { font-size: 12.5pt; margin: 20px 0 8px; display: flex; align-items: center; gap: 8px; }
h2 i { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: #E7E3FD; color: #6A5BDC; font-style: normal; font-size: 10pt; }
.resumen { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 14px; }
.kpi { padding: 10px 12px; border-radius: 12px; background: #F3F1FA; }
.kpi b { display: block; font: 700 17pt/1.1 Poppins; }
.kpi span { font-size: 8.5pt; color: #5E5A73; }
table { width: 100%; border-collapse: collapse; }
td, th { padding: 7px 8px; vertical-align: top; border-bottom: 1px solid #ECEAF3; text-align: left; }
th { font: 600 8pt Poppins; color: #5E5A73; text-transform: uppercase; letter-spacing: .04em; }
td.n { width: 26%; font-weight: 600; }
td.n small { display: block; font-weight: 400; color: #5E5A73; font-size: 8.5pt; }
td.i { width: 22%; white-space: nowrap; }
.barra { display: inline-block; width: 70px; height: 7px; border-radius: 4px; background: #ECEAF3; vertical-align: middle; overflow: hidden; }
.barra i { display: block; height: 100%; border-radius: 4px; }
.pct { font-size: 9pt; margin-left: 6px; }
ul { margin: 4px 0; padding-left: 16px; } li { margin: 2px 0; }
.nota { margin-top: 10px; padding: 9px 12px; border-radius: 10px; background: #FFF6E0; font-size: 9pt; }
.dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.caja { padding: 10px 12px; border-radius: 12px; border: 1px solid #ECEAF3; break-inside: avoid; }
.caja h3 { margin: 0 0 4px; font-size: 10pt; }
.caja p { margin: 0; font-size: 9pt; color: #3D3950; }
.pie { margin-top: 16px; font-size: 8pt; color: #8A869C; }
.salto { break-before: page; }
</style></head><body>
<div class="cab"><div style="flex:1"><h1>Actualización de Oposita · Código BOE-435</h1><p>Edición actualizada a 30 de noviembre de 2026 frente a la de 20 de mayo de 2026 · Informe de cambios y novedades</p></div><span class="v">1 dic 2026</span></div>

<div class="resumen">
  <div class="kpi"><b>2,1 %</b><span>del texto del Código cambia (284 párrafos)</span></div>
  <div class="kpi"><b>4</b><span>normas con cambios de texto; 1 reforma de calado</span></div>
  <div class="kpi"><b>0</b><span>preguntas oficiales afectadas (1.190 intactas)</span></div>
  <div class="kpi"><b>+1</b><span>herramienta nueva: «Mi Temario»</span></div>
</div>

<h2><i>1</i>Qué cambia en el documento</h2>
<table><thead><tr><th>Norma</th><th>Impacto en la norma</th><th>Cambio</th></tr></thead><tbody>
${CAMBIOS_NORMA.map(([n, a, p, c, d]) => `<tr><td class="n">${n}<small>${a}</small></td><td class="i">${barra(p, c)}</td><td>${d}</td></tr>`).join('')}
</tbody></table>
<div class="nota"><b>Impacto en el examen: medio-bajo.</b> La reforma afecta sobre todo al tema 16 (área F, ≈ 2 preguntas por examen; la Ley 39/2006 ha caído 2 veces en 11 exámenes, siempre por los grados del art. 26, que no cambian en lo esencial). Pero las reformas recientes suelen preguntarse: los nuevos plazos, edades y servicios son buen material para 2027. En la 1.ª parte afecta, como mucho, a 1–2 de 30 preguntas jurídicas (≈ 11,6 % del tema 16 y 0,6 % del tema 14).</div>

<h2><i>2</i>Qué cambia en la app</h2>
<table><thead><tr><th>Área de la app</th><th>Impacto</th><th>Cambio</th></tr></thead><tbody>
${CAMBIOS_APP.map(([n, p, c, d]) => `<tr><td class="n">${n}</td><td class="i">${barra(p, c)}</td><td>${d}</td></tr>`).join('')}
</tbody></table>

<h2><i>3</i>Novedad: Mi Temario</h2>
<p>Botón con forma de libro arriba a la derecha del panel de estudio, alineado con el perfil y disponible en todos los modos (en móvil, en el menú ⋯; atajo <b>T</b>). Abre el Código a pantalla completa dentro de un marco con herramientas.</p>
<div class="dos">
  <div class="caja"><h3>Criba del documento</h3><p>De ${st.originales} páginas con texto a <b>${st.finales}</b>. Fuera: portada, sumario e índice sistemático, introducción, ${st.fuera.preambulo} párrafos de preámbulos y exposiciones de motivos, ${st.fuera.firma} fórmulas de promulgación y firma, ${st.fuera.anexo} párrafos de anexos y ${st.fuera.redaccion} de «redacciones anteriores». Numeración original del BOE.</p></div>
  <div class="caja"><h3>Prioridad de cada página</h3><p>Etiqueta <b>Casi seguro / Muy probable / Probable / Posible</b> con el criterio del informe forense: artículos que han caído y peso del tema. Borde de color en cada página.</p></div>
  <div class="caja"><h3>Subrayado previo de Oposita</h3><p>${st.nRespuestas} frases que contestan preguntas oficiales y ${st.nMarcas} claves de los apuntes. Al pulsarlas se ve la pregunta y su respuesta.</p></div>
  <div class="caja"><h3>Iconos</h3><p>🔥 artículos fetiche (70); ⚠ «manual insuficiente» con enlace a la ley (${st.avisosElision} puntos + ${st.avisosNormas} normas que no están en el Código, incluido el tema 10 de la UE); ✨ novedades de esta edición (${st.nNov} párrafos).</p></div>
  <div class="caja"><h3>Herramientas del marco</h3><p><b>i</b> índice por temas, normas y artículos (filtro y «solo lo que cae») · buscador · <b>subrayador</b> con 6 colores, color propio por código y borrador · <b>bandera</b> de marcadores · <b>listón</b> («abrirás aquí la próxima vez») · <b>ojo</b>: modo libro a doble página o lectura continua · <b>lupa</b> · <b>tamaño del texto</b> · leyenda.</p></div>
  <div class="caja"><h3>Mejoras añadidas</h3><p>Clic en una línea para subrayar la frase entera · páginas leídas y progreso · salto a la página más cercana si escribes una cribada · atajos de teclado · deslizar para pasar página en el móvil · Ctrl + rueda como lupa · enlace al BOE consolidado de cada norma · todo se guarda en el navegador.</p></div>
</div>

<h2><i>4</i>Lo que no se ha tocado</h2>
<ul>
  <li>Las <b>1.190 preguntas oficiales</b> (exámenes y plantillas) y sus explicaciones: comprobado campo a campo tras regenerar los datos.</li>
  <li>El programa: los 28 temas son los mismos.</li>
  <li>Las previsiones del análisis forense (se basan en los exámenes, que no cambian).</li>
</ul>
<p class="pie">Archivos: Código vigente en recursos/normativa/BOE-435_…_2026-11-30.pdf · manual interactivo public/datos/manual.json (npm run temario) · comparación automática párrafo a párrafo entre ambas ediciones (scripts/manual.mjs).</p>
</body></html>`;

const tmp = path.join(RAIZ, 'scripts/datos/_informe.html');
fs.writeFileSync(tmp, html);
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(pathToFileURL(tmp).href); await p.waitForTimeout(400);
await p.pdf({ path: SALIDA, format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' } });
await b.close();
fs.unlinkSync(tmp);
console.log('→', SALIDA);
