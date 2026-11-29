// Publica la app en GitHub Pages: dos versiones de la misma app en el repositorio S16LEPNIR/oposita.
//   https://s16lepnir.github.io/oposita/pc/     → versión de PC
//   https://s16lepnir.github.io/oposita/movil/  → versión de móvil (diseño móvil activado por defecto, instalable aparte)
// Uso: npm run publicar
// Compila ambas en web/ y sube el contenido a la rama gh-pages (que es lo que sirve GitHub Pages).
// La versión publicada no tiene servidor de voces neuronales: usa las voces del navegador.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'oposita';
const REMOTO = `https://github.com/S16LEPNIR/${REPO}.git`;
const WEB = path.join(RAIZ, 'web');
const sh = (c, o = {}) => execSync(c, { stdio: 'inherit', cwd: RAIZ, ...o });

fs.rmSync(WEB, { recursive: true, force: true });
for (const v of ['pc', 'movil']) {
  console.log(`\n— Compilando versión ${v} —`);
  sh(`npx vite build --outDir web/${v} --emptyOutDir`, { env: { ...process.env, BASE: `/${REPO}/${v}/`, VITE_ONLINE: '1', VITE_VARIANTE: v } });
}

// Portada con los dos enlaces
fs.writeFileSync(path.join(WEB, 'index.html'), `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Oposita · Repaso de oposiciones</title>
<style>
  body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;background:#F3F1FA;color:#2E2A47}
  main{text-align:center;padding:24px} h1{font-weight:600;margin:0 0 24px}
  a{display:block;margin:12px auto;max-width:280px;padding:16px 20px;border-radius:16px;background:#8B7CF6;color:#fff;text-decoration:none;font-size:18px}
  a.sec{background:#fff;color:#5B4CC4;border:1px solid #D9D3F5}
</style></head>
<body><main><h1>Oposita</h1>
<a href="pc/">Versión de PC</a>
<a class="sec" href="movil/">Versión de móvil</a>
</main></body></html>
`);
fs.writeFileSync(path.join(WEB, '.nojekyll'), '');

// Subida a la rama gh-pages desde una copia temporal (no toca la rama principal)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'oposita-pages-'));
fs.cpSync(WEB, tmp, { recursive: true });
const g = (c) => execSync(c, { stdio: 'inherit', cwd: tmp });
g('git init -q -b gh-pages');
g('git add -A');
g('git -c user.name="Oposita" -c user.email="oposita@users.noreply.github.com" commit -q -m "Publicar versiones PC y móvil"');
g(`git push -q -f ${REMOTO} gh-pages`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n✓ Publicado:\n  PC:    https://s16lepnir.github.io/${REPO}/pc/\n  Móvil: https://s16lepnir.github.io/${REPO}/movil/`);
