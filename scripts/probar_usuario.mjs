// Prueba: foto de perfil, personalizar datos, borrar datos del usuario, interruptor «Sonido efectos» y localStorage.
import { chromium } from 'playwright';
import path from 'node:path';
const BASE = process.env.URL ?? 'http://localhost:5173/';
const SAL = process.env.SALIDA ?? 'capturas';
const FOTO = path.resolve('public/iconos/icono-512.png');
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, locale: 'es-ES' })).newPage();
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
const ok = (t) => console.log('✓', t);

// Primera vez: pantalla de bienvenida con nombre y foto
await p.goto(`${BASE}?voz=0&modo=claro`); await esperar(1500);
if (!(await p.isVisible('.registro-tarjeta'))) throw new Error('No aparece la pantalla de bienvenida');
if (!(await p.isDisabled('.registro-empezar'))) throw new Error('«Empezar» debería estar desactivado sin nombre');
ok('Primera vez: pantalla de bienvenida, «Empezar» bloqueado sin nombre');
const [sel0] = await Promise.all([p.waitForEvent('filechooser'), p.click('text=Elegir foto')]);
await sel0.setFiles(FOTO); await esperar(700);
await p.fill('input[aria-label="Nombre"]', 'Marta'); await p.fill('input[aria-label="Apellidos"]', 'Sanz');
await p.screenshot({ path: `${SAL}/17-registro.png` });
await p.click('.registro-empezar'); await esperar(3000);
if (!/Marta/.test(await p.textContent('.arranque-saludo'))) throw new Error('El saludo no usa el nombre registrado');
if (!(await p.$('.arranque-ficha .avatar img'))) throw new Error('La ficha no muestra la foto');
await p.screenshot({ path: `${SAL}/18-saludo-registrado.png` });
ok('Registro → saludo personalizado con nombre y foto');
await p.goto(`${BASE}?escena=estudio&voz=0&modo=claro`); await esperar(2200);
if ((await p.textContent('.nombre-usuario')) !== 'Marta Sanz') throw new Error('El panel no muestra el nombre registrado');
ok('Panel de estudio con el nombre registrado');
const [selector] = await Promise.all([p.waitForEvent('filechooser'), p.click('.panel-cabecera .avatar')]);
await selector.setFiles(FOTO); await esperar(800);
if (!(await p.$('.panel-cabecera .avatar img'))) throw new Error('La foto no aparece en el panel');
const guardada = await p.evaluate(() => JSON.parse(localStorage.getItem('oposita.perfil') || '{}').foto?.slice(0, 22));
if (guardada !== 'data:image/jpeg;base64') throw new Error('La foto no se guardó en localStorage');
ok('Foto subida, visible en el panel y guardada en localStorage');
await p.screenshot({ path: `${SAL}/13-panel-foto.png` });

// Responder una para comprobar que el progreso va a localStorage
await p.keyboard.press('1'); await esperar(700);
const nResp = await p.evaluate(() => JSON.parse(localStorage.getItem('oposita.respuestas') || '[]').length);
if (nResp !== 1) throw new Error('La respuesta no se guardó en localStorage: ' + nResp);
ok('Respuesta guardada en localStorage');

// Ajustes → personalizar
await p.click('.herramienta[aria-label="Ajustes"]'); await esperar(800);
if (!(await p.isVisible('text=Sonido efectos'))) throw new Error('Falta el interruptor «Sonido efectos»');
ok('Interruptor «Sonido efectos» presente');
await p.screenshot({ path: `${SAL}/14-ajustes-usuario.png` });
await p.click('text=Personalizar datos del usuario'); await esperar(700);
await p.fill('input[aria-label="Nombre"]', 'Ana'); await p.fill('input[aria-label="Apellidos"]', 'López Ruiz');
await p.screenshot({ path: `${SAL}/15-personalizar.png` });
await p.keyboard.press('Enter'); await esperar(700);
const nombrePanel = await p.textContent('.nombre-usuario');
if (nombrePanel !== 'Ana López Ruiz') throw new Error('El panel no se actualizó: ' + nombrePanel);
ok('Datos personalizados y panel actualizado');

// Borrar datos del usuario
await p.click('text=Borrar datos del usuario'); await esperar(700);
await p.click('.velo:last-child .acciones .btn-principal'); await esperar(1200);
if (!(await p.isVisible('.registro-tarjeta'))) throw new Error('No lleva a la bienvenida del nuevo usuario');
const tras = await p.evaluate(() => ({ r: JSON.parse(localStorage.getItem('oposita.respuestas') || '[]').length, f: JSON.parse(localStorage.getItem('oposita.perfil') || '{}').foto }));
if (tras.r !== 0 || tras.f) throw new Error('No se borraron los datos: ' + JSON.stringify(tras));
ok('Datos del usuario borrados (progreso y foto)');
await p.fill('input[aria-label="Nombre"]', 'Luis'); await p.fill('input[aria-label="Apellidos"]', 'Gómez');
await p.click('.registro-empezar'); await esperar(3500);
await p.screenshot({ path: `${SAL}/16-debug.png` });
console.log('escena:', await p.evaluate(() => document.querySelector('#app section')?.className), '| modales:', await p.evaluate(() => document.querySelectorAll('.velo').length));
const saludo = await p.textContent('.arranque-saludo', { timeout: 5000 });
if (!/Luis/.test(saludo)) throw new Error('El arranque no saluda al nuevo usuario: ' + saludo);
await p.screenshot({ path: `${SAL}/16-nuevo-usuario.png` });
ok('El arranque saluda al nuevo usuario: ' + saludo);

// Persistencia tras recargar
await p.goto(`${BASE}?voz=0`); await esperar(3000);
if (!/Luis/.test(await p.textContent('.arranque-saludo'))) throw new Error('No persiste tras recargar');
ok('El nombre persiste tras recargar');
await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('oposita.')).forEach((k) => localStorage.removeItem(k)));
await b.close();
if (errores.length) { console.error('ERRORES:\n' + errores.join('\n')); process.exit(1); }
console.log('\nTodo OK, sin errores de consola.');
