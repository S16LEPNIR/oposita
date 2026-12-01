import { app, cambiarAjustes, mostrarEscena } from '../app';
import { Avatar, EVENTO_PERFIL, avisarPerfil, elegirFoto } from './avatar';
import { nombreCompleto, nombreUsuario } from '../asistente/frases';
import { abrirVentana } from './modal';
import { h } from './dom';
import { interruptor, interruptorDiaNoche, segmentos } from './interruptores';
import { modoEfectivo } from '../diseno/tema';
import { icono } from '../diseno/iconos';
import { vocesES, hablar, vocesNeurales, refrescarVocesNeurales, subirVoz, quitarVozPropia, PREFIJO_NEURAL, type VozNeural } from '../asistente/voz';
import { Orbe } from '../asistente/orbe';

const MEJORES_VOCES = ['kokoro-dora', 'kokoro-santa', 'kokoro-alex'];
const ETIQUETA_VOZ: Record<string, string> = { 'kokoro-dora': 'Femenina · grave', 'kokoro-santa': 'Masculina', 'kokoro-alex': 'Masculina' };
import { sonar } from '../asistente/sonido';
import { borrarDatosUsuario, exportarProgreso, guardarPerfil, importarProgreso, leerPerfil, reiniciarEstadisticas } from '../motor/db';
import { fechaES } from '../asistente/frases';
import type { Ajustes } from '../motor/tipos';

const fila = (texto: string, control: Node, ayuda?: string) =>
  h('div', { class: 'ajuste' }, h('span', {}, texto, ayuda ? h('small', {}, ayuda) : null), control);

/** §8.7 Ajustes. Cada cambio se aplica y guarda al momento. */
export function abrirAjustes() {
  const a = app.ajustes;
  const set = (c: Partial<Ajustes>) => cambiarAjustes(c);

  // —— Apariencia ——
  const paletas = h('div', { class: 'paletas', role: 'group', 'aria-label': 'Tema de color' });
  ([['lavanda', 'Lavanda', '#8B7CF6'], ['salvia', 'Salvia', '#5FAF8C'], ['arena', 'Arena', '#C08A4E']] as const).forEach(([v, t, c]) => {
    const b = h('button', { class: 'paleta', type: 'button', 'aria-pressed': String(a.paleta === v) }, h('i'), t);
    b.style.setProperty('--p', c);
    b.addEventListener('click', () => { paletas.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); set({ paleta: v }); sonar('clic', { volumen: 0.5 }); });
    paletas.append(b);
  });
  let dn: HTMLButtonElement;
  const auto = interruptor(a.modo === 'auto', (v) => {
    set({ modo: v ? 'auto' : modoEfectivo(app.ajustes) });
    dn.setAttribute('aria-checked', String(modoEfectivo(app.ajustes) === 'oscuro'));
    sonar('clic', { volumen: 0.5 });
  }, 'Automático según la hora');
  dn = interruptorDiaNoche(modoEfectivo(a) === 'oscuro', (oscuro) => {
    set({ modo: oscuro ? 'oscuro' : 'claro' });
    auto.setAttribute('aria-checked', 'false');
    sonar('clic', { volumen: 0.5, tono: oscuro ? 0.85 : 1.15 });
  }, 'Modo oscuro');
  const tam = segmentos([{ valor: 'S', texto: 'S' }, { valor: 'M', texto: 'M' }, { valor: 'L', texto: 'L' }], a.tamano, (v) => set({ tamano: v as Ajustes['tamano'] }), 'Tamaño de letra');
  tam.style.width = '150px';

  // —— Voz ——
  const voces = vocesES();
  const MUESTRA = () => `Hola, ${nombreUsuario()}. Según el artículo 21 de la Ley 39/2015, el plazo máximo para resolver será de tres meses.`;
  // Las tres mejores voces naturales (neuronales, generadas en el propio ordenador)
  const tarjetasVoz = h('div', { class: 'voces-naturales', role: 'radiogroup', 'aria-label': 'Voz natural del asistente' });
  const selVoz = h('select', { 'aria-label': 'Otras voces' }) as HTMLSelectElement;
  const pintarVoces = (neurales: VozNeural[]) => {
    const disponibles = [...(MEJORES_VOCES.map((id) => neurales.find((v) => v.id === id)).filter(Boolean) as VozNeural[]), ...neurales.filter((v) => v.propia)];
    const actual = app.ajustes.voz_nombre;
    const elegidaId = actual?.startsWith(PREFIJO_NEURAL) ? actual.slice(PREFIJO_NEURAL.length) : actual ? null : disponibles[0]?.id ?? null;
    tarjetasVoz.replaceChildren(...disponibles.map((v) => {
      const envoltura = h('div', { class: 'tarjeta-envoltura' });
      const t = h('button', { class: 'tarjeta-voz', type: 'button', role: 'radio', 'aria-checked': String(v.id === elegidaId) },
        h('span', { class: 'tv-icono' }, icono('mic')),
        h('span', { class: 'tv-texto' }, h('b', {}, v.nombre), h('small', {}, v.propia ? 'Tu voz' : ETIQUETA_VOZ[v.id] ?? v.detalle)),
        h('span', { class: 'tv-play', 'aria-hidden': 'true' }, icono('play')));
      t.addEventListener('click', async () => {
        tarjetasVoz.querySelectorAll('.tarjeta-voz').forEach((x) => x.setAttribute('aria-checked', String(x === t)));
        selVoz.value = '';
        await set({ voz_nombre: PREFIJO_NEURAL + v.id });
        t.classList.add('sonando');
        await hablar(MUESTRA());
        t.classList.remove('sonando');
      });
      envoltura.append(t);
      if (v.propia) {
        const q = h('button', { class: 'tv-quitar', type: 'button', 'aria-label': `Quitar la voz ${v.nombre}`, title: 'Quitar esta voz' }, icono('x'));
        q.addEventListener('click', async () => {
          const ok = await abrirVentana({ titulo: `¿Quitar la voz «${v.nombre}»?`, contenido: h('p', { class: 'texto' }, 'Se borrará este modelo de voz del ordenador. Podrás volver a subirlo cuando quieras.'), cerrar: false, acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Quitar', valor: true, tipo: 'principal' }] });
          if (!ok) return;
          await quitarVozPropia(v.id).catch(() => {});
          if (app.ajustes.voz_nombre === PREFIJO_NEURAL + v.id) await set({ voz_nombre: null });
          pintarVoces(await vocesNeurales());
        });
        envoltura.append(q);
      }
      return envoltura;
    }));
    if (!disponibles.length) tarjetasVoz.append(h('p', { class: 'nota-ajuste' }, 'Las voces naturales funcionan cuando la app se abre con «Abrir la app.bat». Ahora se usan las voces del navegador.'));
    // Otras voces: el resto de neuronales y las del navegador
    selVoz.replaceChildren(h('option', { value: '' }, disponibles.length ? 'Usar la voz natural elegida' : 'Elige una voz'));
    for (const v of neurales.filter((x) => !MEJORES_VOCES.includes(x.id))) selVoz.append(h('option', { value: PREFIJO_NEURAL + v.id, selected: actual === PREFIJO_NEURAL + v.id }, `${v.nombre} · ${v.detalle}`));
    for (const v of voces) selVoz.append(h('option', { value: v.name, selected: actual === v.name }, `${v.name.replace(/^Microsoft /, '').replace(/ - Spanish \(Spain\)| \(Spain\)/i, '')} · navegador`));
  };
  pintarVoces([]);
  refrescarVocesNeurales().then(pintarVoces);

  // Subir tu propio modelo de voz (paquete sherpa-onnx: Piper/VITS o Kokoro)
  const archivoVoz = h('input', { type: 'file', accept: '.bz2,.tbz2,.gz,.tgz,.tar,.zip', hidden: true }) as HTMLInputElement;
  const bSubirVoz = h('button', { class: 'btn btn-secundario boton-subir-voz', type: 'button' }, icono('upload'), 'Subir tu propio modelo de voz');
  bSubirVoz.addEventListener('click', () => archivoVoz.click());
  archivoVoz.addEventListener('change', async () => {
    const archivo = archivoVoz.files?.[0];
    archivoVoz.value = '';
    if (!archivo) return;
    const sugerido = archivo.name.replace(/\.(tar\.bz2|tbz2|tar\.gz|tgz|tar|zip)$/i, '').replace(/^vits-(piper|mimic3|coqui)-/, '')
      .replace(/^[a-z]{2}_[A-Z]{2}-/, '').replace(/-(x_low|low|medium|high)(-int8|-fp16)?$/, '');
    const campo = h('input', { type: 'text', value: sugerido.charAt(0).toUpperCase() + sugerido.slice(1), maxlength: '24', 'aria-label': 'Nombre de la voz' }) as HTMLInputElement;
    const ok = await abrirVentana({
      titulo: 'Nombre de tu voz', cerrar: false, alMontar: () => setTimeout(() => campo.select(), 80),
      contenido: h('div', { class: 'perfil-form' }, h('p', { class: 'texto' }, `Archivo: ${archivo.name} (${(archivo.size / 1e6).toFixed(0)} MB)`), h('label', {}, h('span', {}, 'Nombre'), campo)),
      acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Instalar voz', valor: true, tipo: 'principal' }],
    });
    if (!ok) return;
    const orbe = new Orbe(72);
    let cerrarEspera: (v: boolean) => void = () => {};
    abrirVentana({
      etiqueta: 'Instalando voz', alMontar: (c) => { cerrarEspera = c; },
      contenido: h('div', { class: 'ventana-asistente' }, orbe.el, h('div', {}, h('h2', {}, 'Instalando tu voz…'), h('p', { class: 'texto' }, 'La estoy descomprimiendo y probando. Puede tardar unos segundos.'))),
    }).finally(() => orbe.destruir());
    try {
      const v = await subirVoz(archivo, campo.value.trim() || sugerido);
      cerrarEspera(true);
      await set({ voz_nombre: PREFIJO_NEURAL + v.id });
      pintarVoces(await vocesNeurales());
      sonar('objetivo', { volumen: 0.6 });
      await hablar(`Hola, ${nombreUsuario()}. Soy ${v.nombre}, tu nueva voz. ¿Empezamos a estudiar?`);
    } catch (e) {
      cerrarEspera(false);
      await abrirVentana({ titulo: 'No se pudo instalar la voz', contenido: h('p', { class: 'texto' }, `${(e as Error).message} Recuerda que la app debe estar abierta con «Abrir la app.bat».`), cerrar: true, acciones: [{ texto: 'Vale', valor: true, tipo: 'principal' }] });
    }
  });
  selVoz.addEventListener('change', () => {
    if (selVoz.value) tarjetasVoz.querySelectorAll('.tarjeta-voz').forEach((x) => x.setAttribute('aria-checked', 'false'));
    set({ voz_nombre: selVoz.value || null }).then(() => vocesNeurales().then(pintarVoces));
  });
  const vel = h('input', { type: 'range', min: '0.8', max: '1.4', step: '0.05', value: String(a.voz_velocidad), 'aria-label': 'Velocidad de la voz' }) as HTMLInputElement;
  vel.addEventListener('change', () => set({ voz_velocidad: Number(vel.value) }));
  const probar = h('button', { class: 'btn btn-secundario', type: 'button', style: { height: '38px', padding: '0 14px', fontSize: '13.5px' } }, icono('play'), 'Probar');
  probar.addEventListener('click', () => hablar(MUESTRA()));

  // —— Sonido ——
  const vol = h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(a.volumen), 'aria-label': 'Volumen' }) as HTMLInputElement;
  vol.addEventListener('input', () => set({ volumen: Number(vol.value) }));
  vol.addEventListener('change', () => sonar('acierto'));

  const relleno = (r: HTMLInputElement) => { const pinta = () => r.style.setProperty('--v', `${((+r.value - +r.min) / (+r.max - +r.min)) * 100}%`); pinta(); r.addEventListener('input', pinta); };
  relleno(vel); relleno(vol);

  // —— Datos ——
  const bExp = h('button', { class: 'btn btn-secundario', type: 'button' }, icono('download'), 'Exportar progreso');
  bExp.addEventListener('click', async () => {
    const blob = await exportarProgreso();
    const url = URL.createObjectURL(blob);
    const enlace = h('a', { href: url, download: `progreso-oposita-${fechaES(new Date()).replace(/\//g, '-')}.json` });
    document.body.append(enlace); enlace.click(); enlace.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  const archivo = h('input', { type: 'file', accept: 'application/json,.json', hidden: true }) as HTMLInputElement;
  const bImp = h('button', { class: 'btn btn-secundario', type: 'button' }, icono('upload'), 'Importar');
  bImp.addEventListener('click', () => archivo.click());
  archivo.addEventListener('change', async () => {
    const f = archivo.files?.[0]; if (!f) return;
    const ok = await abrirVentana({ titulo: '¿Importar este progreso?', contenido: h('p', { class: 'texto' }, 'Se sustituirá el progreso guardado en este navegador por el del archivo. No se puede deshacer.'), cerrar: false, acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Importar', valor: true, tipo: 'principal' }] });
    if (!ok) return;
    try { const r = await importarProgreso(await f.text()); await abrirVentana({ titulo: 'Progreso importado', contenido: h('p', { class: 'texto' }, `${r.respuestas} respuestas y ${r.sesiones} sesiones.`), cerrar: true, acciones: [{ texto: 'Vale', valor: true, tipo: 'principal' }] }); }
    catch (e) { await abrirVentana({ titulo: 'No se pudo importar', contenido: h('p', { class: 'texto' }, String((e as Error).message)), cerrar: true, acciones: [{ texto: 'Vale', valor: true, tipo: 'principal' }] }); }
  });
  const bReset = h('button', { class: 'btn btn-fantasma btn-peligro', type: 'button' }, icono('trash'), 'Reiniciar estadísticas');
  bReset.addEventListener('click', async () => {
    const ok = await abrirVentana({ titulo: '¿Reiniciar las estadísticas?', contenido: h('p', { class: 'texto' }, 'Se borrarán todas tus respuestas, sesiones y el historial de repaso de este navegador. Los ajustes se mantienen. No se puede deshacer: si quieres, exporta antes tu progreso.'), cerrar: false, acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Borrar todo', valor: true, tipo: 'principal' }] });
    if (ok) await reiniciarEstadisticas();
  });

  // —— Usuario ——
  let cerrarAjustes: (v: boolean) => void = () => {};
  const avatar = new Avatar(68);
  const nombreUs = h('b', { class: 'usuario-nombre' }, nombreCompleto());
  const refrescar = () => { nombreUs.textContent = nombreCompleto(); };
  window.addEventListener(EVENTO_PERFIL, refrescar);
  const bPerso = h('button', { class: 'btn btn-secundario', type: 'button' }, icono('user-pen'), 'Personalizar datos del usuario');
  bPerso.addEventListener('click', () => { sonar('clic', { volumen: 0.6 }); personalizarUsuario(); });
  const bBorrarUs = h('button', { class: 'btn btn-fantasma btn-peligro', type: 'button' }, icono('user-x'), 'Borrar datos del usuario');
  bBorrarUs.addEventListener('click', async () => {
    const ok = await abrirVentana({ titulo: '¿Borrar los datos del usuario?', contenido: h('p', { class: 'texto' }, `Se borrarán el nombre, la foto y todo el progreso de ${nombreCompleto()} (respuestas, sesiones y repaso) guardados en este navegador. Los ajustes de apariencia, voz y sonido se mantienen. No se puede deshacer.`), cerrar: false, acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Borrar datos', valor: true, tipo: 'principal' }] });
    if (!ok) return;
    await borrarDatosUsuario();
    avisarPerfil();
    cerrarAjustes(true);
    // Nuevo usuario: pantalla de bienvenida para registrar nombre y foto
    mostrarEscena((await import('./registro')).escenaRegistro);
  });
  const seccionUsuario = h('section', { class: 'seccion-usuario' }, h('h3', {}, 'Usuario'),
    h('div', { class: 'usuario-ficha' }, avatar.el, h('div', {}, nombreUs, h('small', {}, 'Pulsa la foto para cambiarla'))),
    h('div', { class: 'botones-datos' }, bPerso, bBorrarUs));

  const contenido = h('div', { class: 'ajustes' },
    seccionUsuario,
    h('section', {}, h('h3', {}, 'Apariencia'),
      fila('Tema', paletas),
      fila('Claro / oscuro', h('div', { class: 'modo-fila' }, dn)),
      fila('Automático según la hora', auto, 'Cambia solo al amanecer y al anochecer (Madrid)'),
      fila('Tamaño de letra', tam)),
    h('section', {}, h('h3', {}, 'Voz'),
      fila('Leer enunciados y mensajes', interruptor(a.voz, (v) => set({ voz: v }), 'Voz')),
      // En la versión publicada en internet no hay servidor de voces neuronales: solo las del navegador.
      ...(import.meta.env.VITE_ONLINE ? [] : [h('div', { class: 'ajuste-bloque' }, h('span', {}, 'Voz natural del asistente', h('small', {}, 'Pulsa una para elegirla y escucharla')), tarjetasVoz,
        h('div', { class: 'fila-subir-voz' }, bSubirVoz, archivoVoz, h('small', {}, 'Paquete de voz .tar.bz2 o .zip (Piper o Kokoro, formato sherpa-onnx). Tienes uno de ejemplo en la carpeta «voces para subir».')))]),
      fila('Otras voces', h('div', { class: 'modo-fila' }, selVoz, probar)),
      fila('Velocidad', vel)),
    h('section', {}, h('h3', {}, 'Sonido'),
      h('div', { class: 'ajuste' }, h('span', { class: 'con-icono' }, icono(a.sonido ? 'volume' : 'volume-off'), 'Sonido efectos', h('small', {}, 'Sonido al acertar, al fallar y al pasar cartas')), interruptor(a.sonido, (v) => { set({ sonido: v }); const ic = contenido.querySelector('.con-icono svg'); ic?.replaceWith(icono(v ? 'volume' : 'volume-off')); if (v) sonar('acierto'); }, 'Sonido efectos')),
      fila('Volumen', vol)),
    h('section', {}, h('h3', {}, 'Rendimiento y diseño'),
      fila('Reducir efectos', interruptor(a.reducir_efectos, (v) => set({ reducir_efectos: v }), 'Reducir efectos'), 'Quita cristal, aurora y animaciones largas'),
      fila('Forzar diseño móvil', interruptor(a.modo_movil, (v) => set({ modo_movil: v }), 'Modo móvil'), 'Se activa solo por debajo de 900 px'),
      fila('Mostrar preguntas anuladas', interruptor(a.mostrar_anuladas, (v) => set({ mostrar_anuladas: v }), 'Mostrar anuladas')),
      fila('Qué preguntas', segmentos([{ valor: 'ambas', texto: 'Todas' }, { valor: 'oficial', texto: 'Oficiales' }, { valor: 'generada', texto: 'Creadas por IA' }], a.filtro_origen, (v) => set({ filtro_origen: v as Ajustes['filtro_origen'] }), 'Origen de las preguntas'), 'Se aplica al empezar la siguiente sesión o al cambiar de modo')),
    h('section', {}, h('h3', {}, 'Datos'),
      h('div', { class: 'botones-datos' }, bExp, bImp, bReset, archivo),
      h('p', { class: 'nota-ajuste' }, 'El progreso vive en este navegador. El PC y el móvil no se sincronizan solos: usa exportar e importar.')),
  );
  return abrirVentana({ titulo: 'Ajustes', contenido, cerrar: true, ancho: 600, acciones: [{ texto: 'Listo', valor: true, tipo: 'principal' }], alMontar: (c) => { cerrarAjustes = c; } })
    .finally(() => { window.removeEventListener(EVENTO_PERFIL, refrescar); avatar.destruir(); });
}

/** Registrar o cambiar los datos del usuario (nombre, apellidos y foto). */
export async function personalizarUsuario(nuevo = false): Promise<boolean> {
  const p = leerPerfil();
  const nombre = h('input', { type: 'text', value: p.nombre, placeholder: 'Nombre', autocomplete: 'given-name', maxlength: '40', 'aria-label': 'Nombre' }) as HTMLInputElement;
  const apellidos = h('input', { type: 'text', value: p.apellidos, placeholder: 'Apellidos', autocomplete: 'family-name', maxlength: '60', 'aria-label': 'Apellidos' }) as HTMLInputElement;
  const av = new Avatar(96);
  const bFoto = h('button', { class: 'btn btn-secundario', type: 'button' }, icono('camera'), 'Cambiar foto');
  bFoto.addEventListener('click', () => elegirFoto());
  const bQuitar = h('button', { class: 'btn btn-fantasma', type: 'button' }, 'Quitar foto');
  bQuitar.addEventListener('click', () => { guardarPerfil({ ...leerPerfil(), foto: null }); avisarPerfil(); });
  const cont = h('div', { class: 'perfil-form' },
    h('p', { class: 'texto' }, nuevo ? 'Escribe tu nombre para que el asistente te salude y lleve tu progreso.' : 'Estos datos solo se guardan en este navegador.'),
    h('div', { class: 'perfil-foto' }, av.el, h('div', { class: 'botones-datos' }, bFoto, bQuitar)),
    h('label', {}, h('span', {}, 'Nombre'), nombre),
    h('label', {}, h('span', {}, 'Apellidos'), apellidos));
  const ok = await abrirVentana({ titulo: nuevo ? 'Nuevo usuario' : 'Datos del usuario', contenido: cont, cerrar: false, ancho: 480,
    acciones: [{ texto: 'Cancelar', valor: false }, { texto: 'Guardar', valor: true, tipo: 'principal' }],
    alMontar: () => { setTimeout(() => nombre.focus(), 80); } });
  av.destruir();
  if (!ok) return false;
  guardarPerfil({ ...leerPerfil(), nombre: nombre.value.trim(), apellidos: apellidos.value.trim() });
  avisarPerfil();
  return true;
}
