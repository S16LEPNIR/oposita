import './estadisticas_sesion.css';
import { abrirVentana } from './modal';
import { h, esc } from './dom';
import { fmt, fmtNum } from '../motor/puntuacion';
import { duracionTexto } from '../asistente/frases';
import { iconoHTML, ICONO_AREA } from '../diseno/iconos';
import type { Sesion } from '../motor/sesion';
import type { AreaId, Temario } from '../motor/tipos';
import type { Dominio } from '../motor/dominio';
import { htmlPerfil } from './forense';

/** Gráfica SVG de la nota /10 tras cada respuesta (con línea del aprobado y puntos por resultado). */
function grafica(s: Sesion): string {
  const hist = s.historial;
  const W = 520, H = 190, ml = 30, mr = 12, mt = 14, mb = 26;
  const iw = W - ml - mr, ih = H - mt - mb;
  if (hist.length < 1) return `<div class="es-vacia">${iconoHTML('chart')}<span>Responde alguna pregunta y aquí verás cómo evoluciona tu nota.</span></div>`;
  const n = hist.length;
  const x = (i: number) => ml + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v: number) => mt + ih - (Math.max(0, Math.min(10, v)) / 10) * ih;
  const pts = hist.map((p, i) => [x(i), y(p.nota)] as const);
  // Curva suave (Catmull-Rom → Bézier)
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  const area = `${d} L${pts[pts.length - 1][0].toFixed(1)},${(mt + ih).toFixed(1)} L${pts[0][0].toFixed(1)},${(mt + ih).toFixed(1)} Z`;
  const rejilla = [0, 2.5, 5, 7.5, 10].map((v) => `<line x1="${ml}" x2="${W - mr}" y1="${y(v)}" y2="${y(v)}" class="${v === 5 ? 'aprobado' : 'linea'}"/><text x="${ml - 8}" y="${y(v) + 4}" class="eje" text-anchor="end">${v === 2.5 || v === 7.5 ? '' : v}</text>`).join('');
  const marcasX = [...new Set([0, Math.floor((n - 1) / 2), n - 1])].map((i) => `<text x="${x(i)}" y="${H - 6}" class="eje" text-anchor="middle">${i + 1}</text>`).join('');
  const puntos = hist.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.nota).toFixed(1)}" r="${n > 60 ? 2.4 : 4}" class="p-${p.res}"><title>Pregunta ${i + 1}: ${p.res === 'si' ? 'acierto' : p.res === 'no' ? 'fallo' : 'en blanco'} · nota ${fmt(p.nota, 2)}</title></circle>`).join('');
  return `<svg class="es-grafica" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de la nota en la sesión">
    <defs><linearGradient id="es-relleno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--primario)" stop-opacity=".32"/><stop offset="1" stop-color="var(--primario)" stop-opacity="0"/></linearGradient></defs>
    ${rejilla}<text x="${W - mr}" y="${y(5) - 5}" class="eje aprob" text-anchor="end">aprobado</text>
    <path d="${area}" fill="url(#es-relleno)"/><path d="${d}" class="curva"/>${puntos}${marcasX}
  </svg>`;
}

function contenido(s: Sesion, temario: Temario, terminada: boolean, dom?: Dominio): HTMLElement {
  const e = s.estado, hist = s.historial;
  const total = e.aciertos + e.fallos + e.blancos;
  const pct = (v: number) => (total ? Math.round((v / total) * 100) : 0);
  const duracion = Date.now() - s.inicio;
  const tiempos = hist.map((p) => p.tiempoMs);
  const ritmo = tiempos.length ? tiempos.reduce((a, b) => a + b, 0) / tiempos.length / 1000 : 0;
  // Tendencia: nota de las últimas 10 frente a las 10 anteriores
  const ult = hist.slice(-10), ant = hist.slice(-20, -10);
  const tasa = (arr: typeof hist) => (arr.length ? arr.filter((p) => p.res === 'si').length / arr.length : 0);
  const tendencia = ant.length >= 5 ? tasa(ult) - tasa(ant) : null;
  const tendenciaTxt = tendencia === null ? 'Necesitas unas 15 respuestas para ver la tendencia' : Math.abs(tendencia) < 0.05 ? 'Estable en las últimas 10' : tendencia > 0 ? `Mejorando: +${Math.round(tendencia * 100)} % de aciertos en las últimas 10` : `Bajando: ${Math.round(tendencia * 100)} % de aciertos en las últimas 10`;
  const tendenciaClase = tendencia === null ? 'neutra' : Math.abs(tendencia) < 0.05 ? 'igual' : tendencia > 0 ? 'mejor' : 'peor';

  // Por área
  const porArea = new Map<AreaId, { si: number; no: number; blanco: number }>();
  for (const p of hist) { const a = porArea.get(p.area) ?? { si: 0, no: 0, blanco: 0 }; a[p.res]++; porArea.set(p.area, a); }
  const filasArea = [...porArea.entries()].sort((a, b) => (b[1].si + b[1].no + b[1].blanco) - (a[1].si + a[1].no + a[1].blanco)).map(([id, a]) => {
    const n = a.si + a.no + a.blanco, p = Math.round((a.si / n) * 100);
    return `<div class="es-area" style="--c: var(--area-${id})"><span class="es-area-ico">${iconoHTML(ICONO_AREA[id])}</span><span class="es-area-nombre">${esc(temario.areas[id].corto)}</span>
      <span class="es-area-barra"><i style="width:${p}%"></i></span><span class="es-area-dato"><b>${p} %</b> · ${a.si}/${n}</span></div>`;
  }).join('');

  const el = h('div', { class: 'es' });
  el.innerHTML = `
    <div class="es-cabecera">
      <div class="es-nota"><span class="etiqueta">Nota /10</span><b>${total ? fmt(e.nota, 2) : '–'}</b><span>${fmtNum(Math.round(e.netas * 100) / 100)} ${Math.abs(e.netas) === 1 ? "neta" : "netas"}</span></div>
      <div class="es-kpis">
        <div><span>Tiempo</span><b>${duracionTexto(duracion)}</b></div>
        <div><span>Preguntas</span><b>${total}</b></div>
        <div><span>Ritmo</span><b>${ritmo ? `${Math.round(ritmo)} s` : '–'}</b><small>por pregunta</small></div>
        <div><span>Mejor racha</span><b>${e.mejorRacha}</b><small>aciertos seguidos</small></div>
      </div>
    </div>
    <section class="es-bloque"><h3>Evolución de la nota ${terminada ? '' : '<span class="en-vivo">en directo</span>'}</h3>${grafica(s)}
      <p class="es-tendencia ${tendenciaClase}">${esc(tendenciaTxt)}</p></section>
    <section class="es-bloque"><h3>Resultados</h3>
      <div class="es-reparto" role="img" aria-label="Aciertos ${pct(e.aciertos)} %, fallos ${pct(e.fallos)} %, en blanco ${pct(e.blancos)} %">
        <i class="r-si" style="flex:${e.aciertos || 0}"></i><i class="r-no" style="flex:${e.fallos || 0}"></i><i class="r-blanco" style="flex:${e.blancos || 0}"></i>${total ? '' : '<i class="r-vacio" style="flex:1"></i>'}
      </div>
      <div class="es-leyenda"><span><i class="r-si"></i>Aciertos <b>${e.aciertos}</b> (${pct(e.aciertos)} %)</span><span><i class="r-no"></i>Fallos <b>${e.fallos}</b> (${pct(e.fallos)} %)</span><span><i class="r-blanco"></i>En blanco <b>${e.blancos}</b> (${pct(e.blancos)} %)</span></div>
    </section>
    <section class="es-bloque"><h3>Por área en esta sesión</h3>${filasArea || '<p class="es-nada">Todavía no hay respuestas.</p>'}</section>
    ${dom ? `<section class="es-bloque"><h3>${iconoHTML('usuario')} Tu perfil · todas tus respuestas</h3>${htmlPerfil(dom)}</section>` : ''}`;
  return el;
}

/** Estadísticas de la sesión en curso (o recién terminada). Se actualiza en directo mientras está abierta. */
export function ventanaEstadisticasSesion(s: Sesion, temario: Temario, terminada = false, dom?: Dominio): Promise<boolean> {
  const cont = h('div');
  const pintar = () => cont.replaceChildren(contenido(s, temario, terminada, dom));
  pintar();
  const desuscribir = s.al(pintar);
  const reloj = window.setInterval(pintar, 30000); // el tiempo transcurrido avanza
  return abrirVentana({
    titulo: terminada ? 'Estadísticas de la sesión' : 'Tu sesión, ahora mismo', contenido: cont, cerrar: true, ancho: 640,
    acciones: [{ texto: terminada ? 'Cerrar' : 'Seguir estudiando', valor: true, tipo: 'principal' }],
  }).finally(() => { desuscribir(); clearInterval(reloj); });
}
