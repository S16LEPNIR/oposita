/** Patrón de líneas onduladas para el reverso de las barajas (ref. 15): trazos curvos con bucles. */
function rng(semilla: number) {
  let s = semilla >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/** Curva suave que pasa por los puntos (Catmull-Rom → Bézier cúbicas). */
function curva(p: [number, number][]): string {
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/** SVG (viewBox 500×700) con 6–7 trazos que vagan por la carta haciendo pequeños bucles. */
export function patronOndulado(semilla: number, color = 'rgba(255,255,255,.28)', grosor = 7): string {
  const r = rng(semilla);
  const caminos: string[] = [];
  for (let k = 0; k < 7; k++) {
    const pts: [number, number][] = [];
    let x = -60 + r() * 620, y = -60 + (k / 7) * 760 + r() * 60, ang = r() * Math.PI * 2;
    for (let i = 0; i < 26; i++) {
      // paso con giro aleatorio; de vez en cuando un bucle (giro grande en pocos pasos)
      const bucle = r() < 0.16;
      const pasos = bucle ? 6 : 1;
      for (let j = 0; j < pasos; j++) {
        ang += bucle ? Math.PI / 3 : (r() - 0.5) * 1.3;
        const paso = bucle ? 18 + r() * 6 : 45 + r() * 40;
        x += Math.cos(ang) * paso; y += Math.sin(ang) * paso;
        pts.push([x, y]);
      }
      // empuja suavemente hacia dentro para que no se escape
      if (x < -40) ang = 0; if (x > 540) ang = Math.PI; if (y < -40) ang = Math.PI / 2; if (y > 740) ang = -Math.PI / 2;
    }
    caminos.push(`<path d="${curva(pts)}"/>`);
  }
  return `<svg class="patron" viewBox="0 0 500 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round">${caminos.join('')}</g></svg>`;
}
