// Prueba funcional del flujo completo con Playwright (sin voz): barajas → No (rebobinar) → Sí → estudio
// → 3 fallos seguidos (ventana del asistente) → objetivo de tiempo → fin de sesión. Falla si hay errores de consola.
import { chromium } from 'playwright';
const BASE = process.env.URL ?? 'http://localhost:5173/';
const SAL = process.env.SALIDA ?? 'capturas';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-ES' })).newPage();
await p.addInitScript(() => { if (!localStorage.getItem('oposita.perfil')) localStorage.setItem('oposita.perfil', JSON.stringify({ nombre: 'Prueba', apellidos: 'Automática', foto: null })); });
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
const paso = (t) => console.log('✓', t);

await p.goto(`${BASE}?escena=barajas&voz=0&modo=claro`); await esperar(1600);
await p.click('.baraja:not(.bloqueada)'); await esperar(3200);
if (!(await p.isVisible('.comenzamos.activo'))) throw new Error('No aparece ¿Comenzamos?');
paso('Carta girada y «¿Comenzamos?» visible');
await p.click('[data-r="no"]'); await esperar(1000);
await p.screenshot({ path: `${SAL}/09-rebobinando.png` });
await esperar(2200);
const rot = await p.$$eval('.baraja', (bs) => bs.map((x) => getComputedStyle(x).opacity));
if (rot.some((o) => +o < 0.99)) throw new Error('El rebobinado no devolvió las dos barajas: ' + rot);
paso('Rebobinado: vuelven las dos barajas');
await p.click('.baraja:not(.bloqueada)'); await esperar(3300);
await p.click('[data-r="si"]'); await esperar(2600);
if (!(await p.isVisible('.carta .enunciado'))) throw new Error('No se ve la carta de estudio');
paso('Entrada a estudio');

// Fallar 3 seguidas: busca la opción incorrecta leyendo los datos
for (let i = 0; i < 3; i++) {
  const idx = await p.evaluate(async () => {
    const datos = await (await fetch('/datos/preguntas.json')).json();
    const txt = document.querySelector('.enunciado').textContent;
    const q = datos.find((x) => x.enunciado === txt);
    const ops = [...document.querySelectorAll('.opcion')];
    return ops.findIndex((o) => o.dataset.orig !== q.correcta);
  });
  await p.keyboard.press(String(idx + 1)); await esperar(900);
  if (i < 2) { await p.keyboard.press('Enter'); await esperar(700); }
}
await esperar(600);
if (!(await p.isVisible('.ventana-asistente'))) throw new Error('No salta el mensaje de 3 fallos');
await p.screenshot({ path: `${SAL}/10-tres-fallos.png` });
paso('Tres fallos seguidos → mensaje del asistente');
const netas = await p.textContent('[data-m="netas"]');
if (netas.trim() !== '−1') throw new Error('Netas esperadas -1, hay ' + netas);
paso('Netas = −1 tras 3 fallos');
await p.click('.acciones .btn-fantasma'); await esperar(600); // Seguir

await p.click('.herramienta[aria-label="Objetivo de tiempo"]'); await esperar(700);
await p.click('.objetivo-rejilla button:first-child'); await esperar(300);
await p.screenshot({ path: `${SAL}/11-objetivo.png` });
await p.click('.acciones .btn-principal'); await esperar(1300);
if (!(await p.isVisible('.herramienta .tiempo'))) throw new Error('No se muestra el objetivo en el icono');
paso('Objetivo de tiempo activo');

await p.click('.fin-estudio'); await esperar(1200);
if (!(await p.isVisible('.fin-sesion'))) throw new Error('No aparece el resumen');
await p.screenshot({ path: `${SAL}/12-fin.png` });
paso('Resumen de fin de sesión');
await p.click('.acciones .btn-principal'); await esperar(1800);
if (!(await p.isVisible('.baraja'))) throw new Error('No vuelve a las barajas');
paso('Vuelta a las barajas');

// Recarga: la última sesión debe aparecer en el arranque
await p.goto(`${BASE}?voz=0`); await esperar(3500);
const ultima = await p.textContent('.arranque-col');
if (!/última sesión de estudio fue hace/.test(ultima)) throw new Error('No aparece la última sesión: ' + ultima);
paso('El arranque recuerda la última sesión');

await b.close();
if (errores.length) { console.error('ERRORES:\n' + errores.join('\n')); process.exit(1); }
console.log('\nFlujo completo OK, sin errores de consola.');
