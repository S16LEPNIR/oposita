// Prueba de «Mi Temario»: botón en el panel, índice, subrayado, marcadores, listón, modo libro, lupa y texto.
import { chromium } from 'playwright';
import fs from 'node:fs';
const BASE = process.env.URL ?? 'http://localhost:5173/';
const SAL = process.env.SALIDA ?? 'capturas';
fs.mkdirSync(SAL, { recursive: true });
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: Number(process.env.ANCHO ?? 1440), height: Number(process.env.ALTO ?? 900) }, locale: 'es-ES' });
await ctx.addInitScript(() => { if (!localStorage.getItem('oposita.perfil')) localStorage.setItem('oposita.perfil', JSON.stringify({ nombre: 'Prueba', apellidos: 'Temario', foto: null })); });
const p = await ctx.newPage();
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
const ok = (t) => console.log('✓', t);
const foto = (n) => p.screenshot({ path: `${SAL}/${n}.png` });

await p.goto(`${BASE}?escena=estudio&voz=0&modo=${process.env.MODO ?? 'claro'}`); await esperar(2500);
await foto('tm-01-panel');
if (!(await p.isVisible('.boton-temario'))) throw new Error('No está el botón Mi Temario');
const caja = await p.$eval('.boton-temario', (el) => { const r = el.getBoundingClientRect(), c = el.parentElement.getBoundingClientRect(); return { dr: c.right - r.right, dt: r.top - c.top }; });
ok(`Botón Mi Temario en la cabecera (a ${Math.round(caja.dr)} px del borde derecho)`);
await p.click('.boton-temario'); await p.waitForSelector('.tm-hoja:not(.tm-hueco)', { timeout: 20000 }); await esperar(900);
await foto('tm-02-abierto');
ok('Se abre a pantalla completa');
// índice
await p.click('.tm-herr[data-h="indice"]'); await esperar(500);
await foto('tm-03-indice');
await p.click('.tm-ind-tema:nth-child(11) summary'); await esperar(300);
const art = await p.$('.tm-ind-tema:nth-child(11) .tm-ind-h.n3');
await art.click(); await esperar(1200);
ok(`Índice → ${await p.inputValue('.tm-num')}`);
await foto('tm-04-tras-indice');
// ir a página 9 y subrayar arrastrando
await p.fill('.tm-num', '9'); await p.press('.tm-num', 'Enter'); await esperar(900);
await p.click('.tm-herr[data-h="subrayador"]'); await esperar(400);
await foto('tm-05-subrayador');
await p.click('.tm-color[data-c="#A8E6A1"]'); await esperar(200);
await p.keyboard.press('Escape'); await esperar(200);
const t = await p.$('.tm-hoja[data-n="9"] .tm-p .tm-t');
const bb = await t.boundingBox();
await p.mouse.move(bb.x + 10, bb.y + 8); await p.mouse.down(); await p.mouse.move(bb.x + 260, bb.y + 8, { steps: 8 }); await p.mouse.up(); await esperar(300);
const subs = await p.evaluate(() => JSON.parse(localStorage.getItem('oposita.temario.subrayados') || '{}'));
if (!Object.keys(subs).length) throw new Error('No se guardó el subrayado');
ok(`Subrayado guardado: ${JSON.stringify(subs).slice(0, 80)}`);
// clic en una línea → frase
const t2 = await p.$$('.tm-hoja[data-n="9"] .tm-p .tm-t');
const bb2 = await t2[2].boundingBox();
await p.mouse.click(bb2.x + 40, bb2.y + 6); await esperar(300);
ok(`Clic en línea: ${await p.$$eval('.tm-hoja[data-n="9"] mark.tm-sub', (m) => m.length)} subrayados en la página`);
await p.keyboard.press('Escape');
await foto('tm-06-subrayado');
// marcadores
await p.click('.tm-herr[data-h="bandera"]'); await esperar(300);
await p.fill('.tm-marc-nuevo input', '250'); await p.click('.tm-marc-nuevo .btn'); await esperar(300);
await foto('tm-07-marcadores');
await p.click('.tm-marc-ir'); await esperar(900);
ok(`Marcador → pág. ${await p.inputValue('.tm-num')}`);
// listón
await p.click('.tm-herr[data-h="liston"]'); await esperar(500);
await foto('tm-08-liston');
const liston = await p.evaluate(() => localStorage.getItem('oposita.temario.liston'));
ok(`Listón guardado en ${liston}`);
// aviso de manual insuficiente
await p.fill('.tm-num', '521'); await p.press('.tm-num', 'Enter'); await esperar(900);
const av = await p.$('.tm-hoja[data-n="521"] .tm-aviso');
if (av) { await av.click(); await esperar(400); await foto('tm-09-aviso'); ok('Aviso «revisa la ley» con enlaces'); await p.keyboard.press('Escape'); }
// fetiche
await p.fill('.tm-num', '7'); await p.press('.tm-num', 'Enter'); await esperar(900);
const fet = await p.$('.tm-fet.fuego');
if (fet) { await fet.click(); await esperar(400); await foto('tm-10-fetiche'); ok('Ventana de artículo fetiche'); await p.keyboard.press('Escape'); }
// novedad dependencia
await p.fill('.tm-num', '895'); await p.press('.tm-num', 'Enter'); await esperar(900);
await foto('tm-11-novedad');
// modo libro
await p.click('.tm-herr[data-h="ojo"]'); await esperar(300);
await p.click('.tm-opcion:first-child'); await esperar(900);
await foto('tm-12-libro');
await p.keyboard.press('ArrowRight'); await esperar(700);
ok(`Modo libro, flecha → pág. ${await p.inputValue('.tm-num')}`);
// lupa y texto
await p.click('.tm-herr[data-h="texto"]'); await esperar(300);
await p.click('.tm-pas[aria-label="Más"]'); await p.click('.tm-pas[aria-label="Más"]'); await esperar(300);
await foto('tm-13-texto');
await p.keyboard.press('Escape');
// buscar
await p.keyboard.press('Control+f'); await esperar(300);
await p.fill('.tm-cajon input[type="search"]', 'silencio administrativo'); await esperar(700);
await foto('tm-14-buscar');
ok(`Búsqueda: ${await p.textContent('.tm-resultados .tm-ayuda')}`);
await p.click('.tm-res'); await esperar(900);
// leyenda
await p.click('.tm-herr[data-h="ayuda"]'); await esperar(300);
await foto('tm-15-leyenda');
await p.keyboard.press('Escape');
// cerrar y reabrir → listón
for (let k = 0; k < 4 && (await p.$('.tm-capa')); k++) { await p.keyboard.press('Escape'); await esperar(350); }
if (await p.$('.tm-capa')) throw new Error('No se cerró');
await p.click('.boton-temario'); await esperar(1500);
ok(`Reabierto en pág. ${await p.inputValue('.tm-num')} (listón ${liston})`);
await foto('tm-16-reabierto');
console.log(errores.length ? `✗ Errores:\n${errores.join('\n')}` : '✓ Sin errores en consola');
await b.close();
