// Capturas automáticas con Playwright para revisar cada pantalla en escritorio/móvil y claro/oscuro.
// Uso: node scripts/capturas.mjs [escena] [--solo=nombre]   (requiere `npm run dev` en marcha)
// Escenas: arranque | barajas | flip | estudio | respuesta | ajustes | fin | todas
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.URL ?? 'http://localhost:5173/';
const SAL = process.env.SALIDA ?? path.resolve('capturas');
fs.mkdirSync(SAL, { recursive: true });
const escena = process.argv[2] ?? 'todas';
const VISTAS = {
  escritorio: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  movil: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const MODOS = (process.env.MODOS ?? 'claro,oscuro').split(',');
const PALETA = process.env.PALETA ?? 'lavanda';
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const navegador = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const errores = [];
for (const [nv, vista] of Object.entries(VISTAS)) {
  if (process.env.VISTA && process.env.VISTA !== nv) continue;
  for (const modo of MODOS) {
    const ctx = await navegador.newContext({ ...vista, locale: 'es-ES', colorScheme: modo === 'oscuro' ? 'dark' : 'light' });
    const p = await ctx.newPage();
    await p.addInitScript(() => { if (!localStorage.getItem('oposita.perfil')) localStorage.setItem('oposita.perfil', JSON.stringify({ nombre: 'Prueba', apellidos: 'Automática', foto: null })); });
    p.on('pageerror', (e) => errores.push(`[${nv}/${modo}] ${e.message}`));
    p.on('console', (m) => { if (m.type() === 'error') errores.push(`[${nv}/${modo}] console: ${m.text()}`); });
    const url = (esc) => `${BASE}?modo=${modo}&paleta=${PALETA}&voz=0${esc ? `&escena=${esc}` : ''}`;
    const foto = async (n) => { const f = path.join(SAL, `${n}-${nv}-${modo}.png`); await p.screenshot({ path: f }); console.log(f); };
    const quiero = (e) => escena === 'todas' || escena === e;

    if (quiero('arranque')) {
      await p.goto(url()); await espera(1500); await foto('01-arranque-orbe');
      await espera(2600); await foto('02-arranque-saludo');
    }
    if (quiero('barajas') || quiero('flip')) {
      await p.goto(url('barajas')); await espera(1800); await foto('03-barajas');
      if (nv === 'escritorio') { await p.hover('.baraja:not(.bloqueada)'); await espera(700); await foto('03b-barajas-hover'); }
      if (quiero('flip') || escena === 'todas') {
        await p.click('.baraja:not(.bloqueada)'); await espera(1500); await foto('04a-baraja-girando');
        await espera(1800); await foto('04-baraja-frente');
      }
    }
    if (quiero('estudio') || quiero('respuesta') || quiero('fin')) {
      await p.goto(url('estudio')); await espera(2200); await foto('05-estudio');
      if (quiero('respuesta') || escena === 'todas') {
        // Responde mal a propósito: elige una opción incorrecta si se puede
        const idx = await p.evaluate(() => { const b = [...document.querySelectorAll('.opcion')]; return 0; });
        await p.keyboard.press('1'); await espera(900); await foto('06-respuesta');
        if (nv === 'movil') { await espera(300); }
        await p.keyboard.press('Enter'); await espera(900);
        await p.keyboard.press('2'); await espera(900); await foto('06b-respuesta-2');
        void idx;
      }
      if (quiero('fin') || escena === 'todas') {
        if (nv === 'movil') { await p.click('.boton-detener'); } else { await p.click('.fin-estudio'); }
        await espera(1200); await foto('08-fin');
      }
    }
    if (quiero('ajustes')) {
      await p.goto(url('barajas')); await espera(1500);
      await p.click('.barra-superior .boton-flotante'); await espera(900); await foto('07-ajustes');
    }
    await ctx.close();
  }
}
await navegador.close();
if (errores.length) { console.log('\nERRORES EN CONSOLA:\n' + [...new Set(errores)].join('\n')); process.exitCode = 1; }
