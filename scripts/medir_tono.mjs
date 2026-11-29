// Mide el tono medio (F0, mediana) de varias voces con la misma frase, vía la API local.
const FRASE = 'Según el artículo veintiuno de la Ley treinta y nueve de dos mil quince, el plazo máximo para resolver y notificar será de tres meses.';
const voces = process.argv.slice(2);
function f0(buf) {
  const sr = buf.readUInt32LE(24), n = (buf.length - 44) / 2, x = new Float32Array(n);
  for (let i = 0; i < n; i++) x[i] = buf.readInt16LE(44 + i * 2) / 32768;
  const ventana = Math.round(sr * 0.04), paso = Math.round(sr * 0.01), tonos = [];
  for (let i = 0; i + ventana < n; i += paso) {
    let e = 0; for (let j = 0; j < ventana; j++) e += x[i + j] ** 2;
    if (e / ventana < 1e-4) continue;
    let mejor = 0, lag = 0;
    for (let l = Math.round(sr / 400); l <= Math.round(sr / 70); l++) {
      let c = 0, a = 0, b = 0;
      for (let j = 0; j < ventana - l; j++) { c += x[i + j] * x[i + j + l]; a += x[i + j] ** 2; b += x[i + j + l] ** 2; }
      const r = c / Math.sqrt(a * b + 1e-12);
      if (r > mejor) { mejor = r; lag = l; }
    }
    if (mejor > 0.75) tonos.push(sr / lag);
  }
  tonos.sort((a, b) => a - b);
  return { mediana: tonos[Math.floor(tonos.length / 2)], duracion: n / sr };
}
for (const v of voces) {
  const t0 = Date.now();
  const r = await fetch('http://localhost:5173/api/voz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto: FRASE, voz: v, velocidad: 1 }) });
  const buf = Buffer.from(await r.arrayBuffer());
  const m = f0(buf);
  console.log(`${v.padEnd(18)} tono ≈ ${Math.round(m.mediana)} Hz · ${m.duracion.toFixed(1)} s de audio · generado en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
