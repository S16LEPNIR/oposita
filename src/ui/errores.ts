import { abrirVentana } from './modal';
import { h } from './dom';

/** ¿El error se debe a que el servidor local de la app ya no responde? */
const esDeConexion = (e: unknown) => /dynamically imported module|Failed to fetch|NetworkError|Load failed|error loading dynamically/i.test(String((e as Error)?.message ?? e));

let avisando = false;
/** Muestra un aviso claro en lugar de "no pasar nada" cuando algo falla. */
export async function avisarError(e: unknown) {
  console.error(e);
  if (avisando || document.querySelector('.velo')) return;
  avisando = true;
  const conexion = esDeConexion(e);
  await abrirVentana({
    titulo: conexion ? 'Se ha perdido la conexión con la app' : 'Algo no ha funcionado',
    contenido: h('p', { class: 'texto' }, conexion
      ? 'El servidor de la app se ha cerrado o reiniciado. Vuelve a abrir la app con «Abrir la app.bat» y pulsa Recargar. Tu progreso está guardado.'
      : `Detalle: ${String((e as Error)?.message ?? e)}. Si se repite, recarga la página (F5). Tu progreso está guardado.`),
    cerrar: false,
    acciones: [{ texto: 'Cerrar', valor: false }, { texto: 'Recargar', valor: true, tipo: 'principal' }],
  }).then((recargar) => { if (recargar) location.reload(); });
  avisando = false;
}

/** Envuelve un manejador para que cualquier fallo se muestre al usuario. */
export const seguro = <A extends unknown[]>(fn: (...a: A) => unknown) => async (...a: A) => {
  try { await fn(...a); } catch (e) { avisarError(e); }
};

/** Comprueba cada 20 s que el servidor local sigue vivo y avisa con una banda discreta si no. */
export function vigilarConexion() {
  if (!location.port) return; // versión instalada sin servidor: no aplica
  let banda: HTMLElement | null = null;
  const comprobar = async () => {
    let ok = true;
    try { const r = await fetch('/api/voz/voces', { cache: 'no-store' }); ok = r.ok; } catch { ok = false; }
    if (!ok && !banda) {
      banda = h('div', { class: 'banda-conexion', role: 'alert' },
        h('span', {}, 'Se ha perdido la conexión con la app. Ábrela de nuevo con «Abrir la app.bat» y recarga.'),
        h('button', { class: 'btn btn-principal', type: 'button', onclick: () => location.reload() }, 'Recargar'));
      document.body.append(banda);
    } else if (ok && banda) { banda.remove(); banda = null; }
  };
  setInterval(comprobar, 20000);
  window.addEventListener('focus', comprobar);
}

window.addEventListener('unhandledrejection', (ev) => { if (esDeConexion(ev.reason)) avisarError(ev.reason); });
