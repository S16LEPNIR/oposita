// Graba fotogramas de la burbuja del asistente para compararla con el vídeo de referencia.
import { chromium } from 'playwright';
const SAL = process.env.SALIDA ?? 'capturas';
const modo = process.env.MODO ?? 'oscuro';
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: 900, height: 700 }, deviceScaleFactor: 2 })).newPage();
const errores = [];
p.on('pageerror', (e) => errores.push(e.message));
p.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
await p.addInitScript(() => localStorage.setItem('oposita.perfil', JSON.stringify({ nombre: 'Prueba', apellidos: '', foto: null })));
await p.goto(`http://localhost:5173/?voz=0&modo=${modo}`);
await new Promise((r) => setTimeout(r, 1600));
const orbe = await p.$('.arranque .orbe');
const tiene3d = await p.evaluate(() => !!document.querySelector('.orbe-3d canvas'));
console.log('burbuja WebGL:', tiene3d);
const r = await orbe.boundingBox(); const m = r.width * 0.45;
const clip = { x: r.x - m, y: r.y - m, width: r.width + 2 * m, height: r.height + 2 * m };
for (let i = 0; i < 4; i++) { await p.screenshot({ path: `${SAL}/burbuja-${modo}-${i}.png`, clip }); await new Promise((r2) => setTimeout(r2, 700)); }
await b.close();
if (errores.length) { console.log('ERRORES:\n' + errores.join('\n')); process.exitCode = 1; }
