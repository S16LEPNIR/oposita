import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './diseno/tokens.css';
import './diseno/base.css';
import './diseno/componentes.css';
import './ui/escenas.css';

import { app, aplicarAjustes, mostrarEscena } from './app';
import { leerAjustes, perfilRegistrado } from './motor/db';
import { escenaRegistro } from './ui/registro';
import { vigilarConexion } from './ui/errores';
import { cargarDatos } from './motor/datos';
import { prepararSonido } from './asistente/sonido';
import { prepararVoz } from './asistente/voz';
import { escenaArranque } from './ui/arranque';
import { escenaBarajas } from './ui/barajas';
import { escenaEstudio } from './ui/estudio';
import { aplicarTema } from './diseno/tema';

async function iniciar() {
  app.ajustes = await leerAjustes();
  // Parámetros de prueba (capturas): ?modo=oscuro&paleta=salvia&movil=1&escena=estudio
  const q = new URLSearchParams(location.search);
  if (q.get('modo')) app.ajustes.modo = q.get('modo') as never;
  if (q.get('paleta')) app.ajustes.paleta = q.get('paleta') as never;
  if (q.get('movil')) app.ajustes.modo_movil = q.get('movil') === '1';
  if (q.get('efectos') === 'reducidos') app.ajustes.reducir_efectos = true;
  if (q.get('voz') === '0') app.ajustes.voz = false;
  aplicarAjustes(app.ajustes);
  window.matchMedia('(max-width: 899px)').addEventListener('change', () => aplicarTema(app.ajustes));
  prepararSonido();
  vigilarConexion();
  const [datos] = await Promise.all([cargarDatos(), prepararVoz()]);
  app.datos = datos;
  const escena = q.get('escena');
  if (!perfilRegistrado()) mostrarEscena(escenaRegistro); // primera vez: registrar nombre y foto
  else if (escena === 'barajas') mostrarEscena(escenaBarajas);
  else if (escena === 'estudio') mostrarEscena(escenaEstudio);
  else mostrarEscena(escenaArranque);
}

iniciar().catch((e) => {
  console.error(e);
  document.getElementById('app')!.innerHTML = `<div class="error-carga"><h1>No se ha podido cargar la app</h1><p>${String(e?.message ?? e)}</p></div>`;
});
