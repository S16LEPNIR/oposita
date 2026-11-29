// Comprobación §13: 10 aciertos, 3 fallos y 2 en blanco → netas = 9 y nota = 9/15 × 10 = 6,0
import { netas, notaSobre10, escalaParte } from '../src/motor/puntuacion.ts';
const regla = { penalizacion_error: 1 / 3, blanco_penaliza: false };
const m = { aciertos: 10, fallos: 3, blancos: 2 };
const n = netas(m, regla), nota = notaSobre10(m, regla);
console.log(`netas = ${n} · nota = ${nota}`);
if (Math.abs(n - 9) > 1e-9 || Math.abs(nota - 6) > 1e-9) { console.error('FALLO'); process.exit(1); }
console.log('Escala oficial parte (60 preg.): 18 netas →', escalaParte(18, 60).toFixed(2), '· 60 netas →', escalaParte(60, 60));
console.log('OK');
