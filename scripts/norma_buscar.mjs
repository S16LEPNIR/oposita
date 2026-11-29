// Busca un pasaje en el texto consolidado de una norma (txt de pdftotext), saltando el índice.
// Uso: node scripts/norma_buscar.mjs <archivo.txt> "<regex>" [caracteres=900]
import fs from 'node:fs';
const [, , archivo, patron, largo = '900'] = process.argv;
const t = fs.readFileSync(archivo, 'utf8')
  .replace(/Página \d+\s*\n?\s*BOLETÍN OFICIAL DEL ESTADO\s*\n?\s*LEGISLACIÓN CONSOLIDADA/g, ' ')
  .replace(/\s+/g, ' ');
const re = new RegExp(patron, 'gi');
let m, n = 0;
while ((m = re.exec(t)) && n < 3) {
  const trozo = t.slice(m.index, m.index + Number(largo));
  if (/\. \. \. \./.test(trozo.slice(0, 160))) continue; // entrada del índice
  console.log('»', trozo, '\n'); n++;
}
if (!n) console.log('SIN COINCIDENCIAS');
