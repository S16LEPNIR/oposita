// Verificación por código de los psicotécnicos numéricos y de tablas del examen 2026 (modelo A).
// Compara el resultado calculado con la plantilla oficial. Uso: node scripts/verificar_psicotecnicos_2026.mjs
import fs from 'node:fs';
const Q = Object.fromEntries(JSON.parse(fs.readFileSync(new URL('./datos/oficiales/2026-L.json', import.meta.url))).map(q => [q.id, q]));
const r2 = (x) => Math.round(x * 100) / 100;
const res = [];
const check = (id, calculada, detalle) => res.push({ id, oficial: Q[id].correcta, calculada, ok: Q[id].correcta === calculada, detalle });
const opcionMasCercana = (id, valor) => Object.entries(Q[id].opciones).map(([k, v]) => [k, Math.abs(parseFloat(v.replace('.', '').replace(',', '.')) - valor)]).sort((a, b) => a[1] - b[1])[0][0];

// 40-48 cálculo
check('2026-L-P1-040', opcionMasCercana('2026-L-P1-040', 45 * 0.92), `45 × 0,92 = ${r2(45 * .92)}`);
check('2026-L-P1-041', opcionMasCercana('2026-L-P1-041', 58 * 1.04), `58 × 1,04 = ${r2(58 * 1.04)}`);
check('2026-L-P1-042', opcionMasCercana('2026-L-P1-042', 50 * 0.36), `50 × 0,36 = ${50 * .36}`);
check('2026-L-P1-043', opcionMasCercana('2026-L-P1-043', 616 * 3 / 8), `616 × 3/8 = ${616 * 3 / 8}`);
// Serie 5,3,15,4,60,5,_ : a·b alternando -> 5·3=15, 15·4=60, 60·5=300
check('2026-L-P1-044', opcionMasCercana('2026-L-P1-044', 60 * 5), '5×3=15; 15×4=60; 60×5=300');
check('2026-L-P1-045', opcionMasCercana('2026-L-P1-045', 24 / 4), '÷4 sucesivo: 384, 96, 24, 6');
check('2026-L-P1-046', opcionMasCercana('2026-L-P1-046', 15 / 24), '25x − 15 = x → 24x = 15 → x = 0,625');
check('2026-L-P1-047', opcionMasCercana('2026-L-P1-047', 118 / 64), '63x − 117 = −x + 1 → 64x = 118 → x = 1,84375');
check('2026-L-P1-048', opcionMasCercana('2026-L-P1-048', 26 / 13), '10 − 9x = 4x − 16 → 26 = 13x → x = 2');
check('2026-L-P1-R05', Object.entries(Q['2026-L-P1-R05'].opciones).find(([, v]) => { const [a, b] = v.match(/\d+/g).map(Number); return a + b === 25 && (b === 4 * a || a === 4 * b); })[0], '5 + 20 = 25 y 20 = 4 × 5');

// Tabla Préstamos
const P = [
  ['Aranmanoth', 'Matute, Ana María', 'Barcelona', 2000, 'Destino', 5, 2, 249],
  ['Contra Vosotros', 'Soriano, Mercedes', 'Madrid', 1998, 'Alfaguara', 5, 4, 114],
  ['Mano de sombra', 'Marías, Javier', 'Madrid', 1997, 'Santillana', 7, 5, 311],
  ['Adiós a las novias', 'Puértolas, Soledad', 'Barcelona', 1998, 'Anagrama', 14, 6, 201],
  ['La temporada de caza', 'Camilleri, Andrea', 'Barcelona', 2000, 'Anagrama', 15, 5, 154],
  ['El equipaje del viajero', 'Saramago, José', 'Madrid', 1999, 'Alfaguara', 11, 3, 248],
  ['El amante lesbiano', 'Sampedro, José Luis', 'Barcelona', 2000, 'Plaza & Janés', 8, 7, 130],
  ['Entre visillos', 'Martín Gaite, Carmen', 'Barcelona', 1998, 'Destino', 10, 3, 268],
  ['Un calor tan cercano', 'Torres, Maruja', 'Madrid', 1997, 'Santillana', 15, 5, 290],
  ['Hija de la fortuna', 'Allende, Isabel', 'Barcelona', 1999, 'Plaza & Janés', 13, 7, 206],
].map(([titulo, autor, lugar, anio, ed, disp, prest, real]) => ({ titulo, autor, lugar, anio, ed, disp, prest, real }));
const sumaPor = (arr, k, v) => arr.reduce((m, x) => (m[x[k]] = (m[x[k]] || 0) + x[v], m), {});
const mejorOpcion = (id, mapa, alto = true) => {
  const ops = Object.entries(Q[id].opciones).map(([k, v]) => [k, mapa[v.replace(/\.$/, '')]]);
  ops.sort((a, b) => alto ? b[1] - a[1] : a[1] - b[1]); return [ops[0][0], ops.map(([k, x]) => `${k}=${typeof x === 'number' ? r2(x) : x}`).join(' ')];
};
let m, d;
[m, d] = mejorOpcion('2026-L-P1-049', sumaPor(P, 'ed', 'disp')); check('2026-L-P1-049', m, d);
[m, d] = mejorOpcion('2026-L-P1-050', sumaPor(P, 'ed', 'real')); check('2026-L-P1-050', m, d);
const cumple = P.filter(x => x.lugar === 'Barcelona' && x.anio > 1998 && x.disp > 10).map(x => x.titulo);
check('2026-L-P1-051', Object.entries(Q['2026-L-P1-051'].opciones).find(([, v]) => cumple.includes(v.replace(/\.$/, '')))[0], `Cumplen: ${cumple.join(', ')}`);
[m, d] = mejorOpcion('2026-L-P1-052', sumaPor(P, 'ed', 'prest')); check('2026-L-P1-052', m, d);
[m, d] = mejorOpcion('2026-L-P1-053', Object.fromEntries(P.map(x => [x.titulo, 100 * x.prest / x.disp]))); check('2026-L-P1-053', m, d);
[m, d] = mejorOpcion('2026-L-P1-054', Object.fromEntries(P.map(x => [x.autor, 100 * x.prest / x.real]))); check('2026-L-P1-054', m, d);

// Tabla Desplazamientos
const D = [
  ['A-115', 'Administración', 'Zaragoza', 1, 505, 40.64], ['M-254', 'Marketing', 'Zaragoza', 0.5, 721, 16.60],
  ['C-491', 'Administración', 'Valencia', 2, 678, 10.84], ['A-115', 'Marketing', 'Tarragona', 1, 1425, 38.90],
  ['M-254', 'Técnico', 'Bilbao', 2, 1250, 30.40], ['C-510', 'Comercial', 'Valencia', 3, 707, 22.34],
  ['C-510', 'Marketing', 'Bilbao', 0.5, 1388, 11.78], ['M-254', 'Técnico', 'Málaga', 3, 962, 35.87],
  ['C-510', 'Comercial', 'Tarragona', 2, 1104, 5.97], ['A-115', 'Comercial', 'Málaga', 2, 1541, 22.72],
].map(([proy, dep, of, dias, km, peaje]) => ({ proy, dep, of, dias, km, peaje }));
const media = (arr, k, v) => { const s = sumaPor(arr, k, v), n = sumaPor(arr.map(x => ({ ...x, uno: 1 })), k, 'uno'); return Object.fromEntries(Object.keys(s).map(c => [c, s[c] / n[c]])); };
[m, d] = mejorOpcion('2026-L-P1-055', sumaPor(D, 'of', 'km')); check('2026-L-P1-055', m, d);
[m, d] = mejorOpcion('2026-L-P1-056', media(D, 'dep', 'dias')); check('2026-L-P1-056', m, d);
[m, d] = mejorOpcion('2026-L-P1-057', media(D, 'dep', 'peaje')); check('2026-L-P1-057', m, d);
const pk = sumaPor(D, 'proy', 'peaje'), kk = sumaPor(D, 'proy', 'km');
[m, d] = mejorOpcion('2026-L-P1-058', Object.fromEntries(Object.keys(pk).map(p => [p, pk[p] / kk[p]]))); check('2026-L-P1-058', m, d);
const totalKm = D.reduce((s, x) => s + x.km, 0);
check('2026-L-P1-059', opcionMasCercana('2026-L-P1-059', 100 * sumaPor(D, 'of', 'km').Tarragona / totalKm), `Tarragona ${sumaPor(D, 'of', 'km').Tarragona} / ${totalKm} = ${r2(100 * sumaPor(D, 'of', 'km').Tarragona / totalKm)} %`);
check('2026-L-P1-060', opcionMasCercana('2026-L-P1-060', 100 * kk['A-115'] / totalKm), `A-115 ${kk['A-115']} / ${totalKm} = ${r2(100 * kk['A-115'] / totalKm)} %`);

for (const r of res) console.log(`${r.ok ? 'OK ' : 'XX '} ${r.id}  oficial=${r.oficial} calculada=${r.calculada}  ${r.detalle}`);
console.log(`\n${res.filter(r => r.ok).length}/${res.length} coinciden con la plantilla oficial.`);
fs.writeFileSync(new URL('./datos/verificacion_psicotecnicos_2026.json', import.meta.url), JSON.stringify(res, null, 1));
