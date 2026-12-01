// Une preguntas extraídas + explicaciones, valida y genera public/datos/*.json
// Uso: node scripts/construir_datos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { cargar as cargarBoe } from './boe_indice.mjs';
import { asignarPrevision, construirForense } from './forense.mjs';
import { construirApuntes } from './apuntes.mjs';
import { EXAMENES } from './extraer.mjs';
import { rutaImagen } from './recortar_tablas.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATOS = path.join(RAIZ, 'public/datos');
const OFI = path.join(RAIZ, 'scripts/datos/oficiales');
const CONT = path.join(RAIZ, 'scripts/contenido');

const IMAGENES_TABLA = {
  '2026-L|Préstamos': 'datos/imagenes/2026-L-tabla-prestamos.png',
  '2026-L|Desplazamientos': 'datos/imagenes/2026-L-tabla-desplazamientos.png',
};

// —— Temario (convocatoria: Resolución de 24/11/2026, BOE-A-2026-24839; mismo programa que la de 18/12/2025) ——
const temario = {
  fuente: 'Resolución de 24 de noviembre de 2026, de la Secretaría de Estado de Función Pública (BOE-A-2026-24839, de 26/11/2026), recogida en el Código BOE-435 actualizado a 30/11/2026. Programa idéntico al de la Resolución de 18 de diciembre de 2025 (BOE-A-2025-26262)',
  areas: {
    A: { nombre: 'Constitución y poderes del Estado', corto: 'Constitución', color: '#F2785C', icono: 'landmark' },
    B: { nombre: 'Gobierno abierto, transparencia y datos', corto: 'Transparencia', color: '#F5B841', icono: 'eye' },
    C: { nombre: 'Organización administrativa: AGE, territorial y UE', corto: 'Organización', color: '#6CC4A1', icono: 'building-2' },
    D: { nombre: 'Procedimiento y régimen jurídico', corto: 'Procedimiento', color: '#8B7CF6', icono: 'scale' },
    E: { nombre: 'Función pública y presupuesto', corto: 'Función pública', color: '#5FA8E8', icono: 'id-card' },
    F: { nombre: 'Igualdad, LGTBI y discapacidad', corto: 'Igualdad', color: '#EC7FB0', icono: 'heart-handshake' },
    G: { nombre: 'Actividad administrativa', corto: 'Atención y registro', color: '#9BC53D', icono: 'folder-open' },
    H: { nombre: 'Ofimática e informática', corto: 'Ofimática', color: '#56657A', icono: 'monitor' },
    P: { nombre: 'Psicotécnicos', corto: 'Psicotécnicos', color: '#C9A27A', icono: 'brain' },
  },
  temas: [
    [1, 'I', 'A', 'La Constitución Española de 1978. Características. Los principios constitucionales y los valores superiores. Derechos y deberes fundamentales. Su garantía y suspensión.'],
    [2, 'I', 'A', 'El Tribunal Constitucional. La reforma de la Constitución. La Corona: funciones constitucionales del Rey. Sucesión y regencia.'],
    [3, 'I', 'A', 'Las Cortes Generales: composición, atribuciones y funcionamiento del Congreso de los Diputados y Senado. El Defensor del Pueblo.'],
    [4, 'I', 'A', 'El Poder Judicial. El Consejo General del Poder Judicial. El Tribunal Supremo. La organización judicial española.'],
    [5, 'I', 'A', 'El Gobierno y la Administración. El Presidente del Gobierno. El Consejo de Ministros. Designación, causas de cese y responsabilidad del Gobierno.'],
    [6, 'I', 'B', 'El Gobierno Abierto: concepto y principios informadores. La Agenda 2030 y los Objetivos de Desarrollo Sostenible.'],
    [7, 'I', 'B', 'La Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno.'],
    [8, 'I', 'C', 'La Administración General del Estado. Órganos centrales. Órganos superiores y órganos directivos. Órganos territoriales. Otros órganos administrativos. La Administración del Estado en el exterior.'],
    [9, 'I', 'C', 'La Organización territorial del Estado. Las Comunidades Autónomas: Constitución y distribución de competencias entre el Estado y las Comunidades Autónomas. La Administración local: entidades que la integran. La provincia, el municipio y la isla.'],
    [10, 'I', 'C', 'La organización de la Unión Europea. El Consejo Europeo, el Consejo, el Parlamento Europeo, la Comisión Europea y el Tribunal de Justicia de la Unión Europea.'],
    [11, 'I', 'D', 'Las Leyes del Procedimiento Administrativo Común de las Administraciones Públicas y del Régimen Jurídico del Sector Público. El procedimiento administrativo común y sus fases. La revisión de los actos en vía administrativa: revisión de oficio y recursos administrativos. El recurso contencioso-administrativo. Actividad administrativa impugnable. Las partes: capacidad, legitimación, representación y defensa.'],
    [12, 'I', 'B', 'La protección de datos personales y su régimen jurídico: principios, derechos y obligaciones.'],
    [13, 'I', 'E', 'El personal funcionario al servicio de las Administraciones públicas: concepto y clases. Régimen jurídico. El Registro Central de Personal. Programación de efectivos y Oferta de Empleo Público. Selección. Provisión de puestos de trabajo. Situaciones administrativas de los funcionarios.'],
    [14, 'I', 'E', 'Derechos y deberes de los funcionarios. La carrera administrativa. Promoción interna. El sistema de retribuciones e indemnizaciones. Régimen disciplinario. El régimen de la Seguridad Social de los funcionarios.'],
    [15, 'I', 'E', 'El presupuesto del Estado en España. Contenido, elaboración y estructura. Fases del ciclo presupuestario.'],
    [16, 'I', 'F', 'Políticas de igualdad y contra la violencia de género. Políticas de igualdad de trato y no discriminación de las personas LGTBI. Discapacidad y dependencia: régimen jurídico.'],
    [17, 'II', 'G', 'Atención al público: acogida e información al ciudadano. Atención de personas con discapacidad.'],
    [18, 'II', 'G', 'Los servicios de información administrativa. Información general y particular al ciudadano. Iniciativas. Reclamaciones. Quejas. Peticiones.'],
    [19, 'II', 'G', 'Concepto de documento, registro y archivo. Funciones del registro y del archivo. Clases de archivo y criterios de ordenación.'],
    [20, 'II', 'G', 'Administración electrónica y servicios al ciudadano. La información administrativa. Análisis de principales páginas web de carácter público. Servicios telemáticos. Oficinas integradas de atención al ciudadano. Ventanilla única empresarial. El Punto de Acceso General de la Administración General del Estado.'],
    [21, 'II', 'H', 'Informática básica: conceptos fundamentales sobre el hardware y el software. Sistemas de almacenamiento de datos. Sistemas operativos. Nociones básicas de seguridad informática.'],
    [22, 'II', 'H', 'Introducción al sistema operativo: el entorno Windows. Fundamentos. Trabajo en el entorno gráfico de Windows: ventanas, iconos, menús contextuales, cuadros de diálogo. El escritorio y sus elementos. El menú inicio. Copilot.'],
    [23, 'II', 'H', 'El explorador de Windows. Gestión de carpetas y archivos. Operaciones de búsqueda. Herramientas «Este equipo» y «Acceso rápido». Accesorios. Herramientas del sistema.'],
    [24, 'II', 'H', 'Procesadores de texto: Word 365. Principales funciones y utilidades. Creación y estructuración del documento. Gestión, grabación, recuperación e impresión de ficheros. Personalización del entorno de trabajo.'],
    [25, 'II', 'H', 'Hojas de cálculo: Excel 365. Principales funciones y utilidades. Libros, hojas y celdas. Configuración. Introducción y edición de datos. Fórmulas y funciones. Gráficos. Gestión de datos. Personalización del entorno de trabajo.'],
    [26, 'II', 'H', 'Bases de datos: Access 365. Principales funciones y utilidades. Tablas. Consultas. Formularios. Informes. Relaciones. Importación, vinculación y exportación de datos.'],
    [27, 'II', 'H', 'Correo electrónico: Outlook 365. Conceptos elementales y funcionamiento. El entorno de trabajo. Enviar, recibir, responder y reenviar mensajes. Creación de mensajes. Reglas de mensaje. Libreta de direcciones. Microsoft Teams y OneDrive (novedad de la convocatoria de 2027).'],
    [28, 'II', 'H', 'La Red Internet: origen, evolución y estado actual. Conceptos elementales sobre protocolos y servicios en Internet. Funcionalidades básicas de los navegadores web. Asistentes de inteligencia artificial en el puesto de trabajo: uso responsable y riesgos (novedad de la convocatoria de 2027).'],
  ].map(([numero, bloque, area, titulo]) => ({ numero, bloque, numero_en_bloque: bloque === 'I' ? numero : numero - 16, area, titulo })),
  versiones_ofimatica: 'Windows 11 y Microsoft 365 versión de escritorio',
};

// —— Oposición y puntuación (nunca en el código de la app) ——
const oposiciones = {
  oposiciones: [
    { id: 'aux-c2', nombre: 'Auxiliar Administrativo del Estado', subgrupo: 'C2', acceso: 'libre', disponible: true, color: 'lavanda',
      convocatoria: 'Resolución de 24 de noviembre de 2026 (BOE-A-2026-24839, 26/11/2026)', anio_convocatoria: 2027, fecha_boe: '26/11/2026', plazas: 1450,
      ejercicio: {
        minutos: 110,
        partes: [
          { parte: 1, nombre: 'Primera parte', preguntas: 60, reserva: 5, reparto: [{ bloque: 'I', preguntas: 30, nombre: 'Organización Pública' }, { tipo: 'psicotecnica', preguntas: 30, nombre: 'Psicotécnicos' }], escala: { min: 0, max: 50, aprobado: 25 } },
          { parte: 2, nombre: 'Segunda parte', preguntas: 50, reserva: 5, reparto: [{ bloque: 'II', preguntas: 50, nombre: 'Actividad administrativa y ofimática' }], escala: { min: 0, max: 50, aprobado: 25 } },
        ],
      },
      puntuacion: {
        penalizacion_error: 1 / 3, blanco_penaliza: false,
        formula_app: 'netas = aciertos − fallos × penalización; nota_sobre_10 = max(0, netas) / preguntas_presentadas × 10',
        escala_oficial: {
          descripcion: 'Cada parte se califica de 0 a 50 puntos (mínimo 25 para superarla) transformando las puntuaciones directas (netas) según los baremos de la Comisión Permanente de Selección. La puntuación directa mínima no puede ser inferior al 30 % de la máxima. Calificación final = suma de ambas partes (0–100).',
          minimo_directo_por_defecto: 0.30,
          nota: 'El baremo exacto lo fija la CPS en cada convocatoria. La app aproxima la transformación de forma lineal por tramos: [0, mínimo] → [0, 25] y [mínimo, máximo] → [25, 50].',
        },
      } },
    { id: 'adm-c1', nombre: 'Administrativo del Estado', subgrupo: 'C1', acceso: 'libre', disponible: false, color: 'salvia', etiqueta: 'Próximamente' },
  ],
};

// —— Duplicados entre exámenes ——
const normaliza = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const bigramas = (s) => { const w = normaliza(s).split(' '), t = new Set(); for (let i = 0; i < w.length - 1; i++) t.add(w[i] + ' ' + w[i + 1]); return t; };
const dice = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return a.size + b.size ? 2 * i / (a.size + b.size) : 0; };
export const UMBRAL_DUPLICADO = 0.85;

/**
 * Agrupa preguntas cuyo texto normalizado (enunciado + opciones ordenadas) tiene similitud ≥ 0,85 (coeficiente de
 * Dice sobre pares de palabras). Las que dependen de una tabla no se agrupan: el texto («Empresa 1») puede coincidir
 * aunque la tabla sea otra.
 */
function agruparDuplicados(preguntas) {
  const candidatas = preguntas.filter((q) => !q.tabla);
  const sets = candidatas.map((q) => bigramas(q.enunciado + ' ' + Object.values(q.opciones).sort().join(' ')));
  const padre = candidatas.map((_, i) => i);
  const raiz = (i) => (padre[i] === i ? i : (padre[i] = raiz(padre[i])));
  for (let i = 0; i < candidatas.length; i++)
    for (let j = i + 1; j < candidatas.length; j++)
      if (dice(sets[i], sets[j]) >= UMBRAL_DUPLICADO) padre[raiz(j)] = raiz(i);
  const grupos = new Map();
  candidatas.forEach((q, i) => { const r = raiz(i); if (!grupos.has(r)) grupos.set(r, []); grupos.get(r).push(q); });
  const res = [...grupos.values()].filter((g) => g.length > 1)
    .sort((a, b) => a[0].id.localeCompare(b[0].id));
  res.forEach((g, n) => { for (const q of g) q.grupo = `D${String(n + 1).padStart(3, '0')}`; });
  return res;
}

/**
 * Correspondencia uno a uno entre las opciones de dos duplicados: se emparejan primero los pares de textos más
 * parecidos (texto idéntico > uno contiene al otro > similitud de pares de palabras) sin repetir letra.
 */
function correspondencia(origen, destino) {
  const L = ['a', 'b', 'c', 'd'], pares = [];
  for (const x of L) for (const y of L) {
    const a = normaliza(origen.opciones[x]), b = normaliza(destino.opciones[y]);
    pares.push({ x, y, s: (a === b ? 3 : 0) + (a && b && (a.startsWith(b) || b.startsWith(a)) ? 1.5 : 0) + dice(bigramas(a), bigramas(b)) + (a.split(' ')[0] === b.split(' ')[0] ? 0.01 : 0) });
  }
  pares.sort((p, q) => q.s - p.s);
  const mapa = {}, usadas = new Set();
  for (const p of pares) if (!(p.x in mapa) && !usadas.has(p.y)) { mapa[p.x] = p.y; usadas.add(p.y); }
  return mapa;
}
const letraEquivalente = (origen, letra, destino) => correspondencia(origen, destino)[letra];

async function main() {
  const boe = cargarBoe();
  // Explicaciones: un archivo por examen (y parte), formato id -> { tema, area, tipo, r, no, f, aviso? }
  const ex = {};
  for (const f of fs.readdirSync(CONT).filter((f) => /^explicaciones_.*\.mjs$/.test(f)).sort()) {
    const mod = (await import(pathToFileURL(path.join(CONT, f)))).default;
    for (const [id, e] of Object.entries(mod)) { if (ex[id]) throw new Error(`${id} explicado dos veces (${f})`); ex[id] = e; }
  }
  const oficiales = [];
  for (const f of fs.readdirSync(OFI).filter((f) => f.endsWith('.json')).sort().reverse()) oficiales.push(...JSON.parse(fs.readFileSync(path.join(OFI, f), 'utf8')));
  const grupos = agruparDuplicados(oficiales);
  const porId = new Map(oficiales.map((q) => [q.id, q]));

  /** Explicación propia o heredada de un duplicado con la misma respuesta (letras reasignadas por el texto de cada opción). */
  const heredadas = new Map(), conflictos = [];
  function explicacion(q) {
    if (ex[q.id]) return ex[q.id];
    if (!q.grupo) return null;
    for (const o of oficiales) {
      if (o.grupo !== q.grupo || o.id === q.id || !ex[o.id]) continue;
      const e = ex[o.id];
      if (q.estado !== 'vigente') return { tema: e.tema, area: e.area, tipo: e.tipo };
      if (o.estado !== 'vigente') continue;
      if (letraEquivalente(o, o.correcta, q) !== q.correcta) { conflictos.push(`${q.id} (${q.correcta}) ≠ ${o.id} (${o.correcta})`); continue; }
      const no = {};
      for (const [l, txt] of Object.entries(e.no)) no[letraEquivalente(o, l, q)] = txt;
      heredadas.set(q.id, o.id);
      return { ...e, no };
    }
    return null;
  }

  const preguntas = [], errores = [], avisos = [], pendientes = [];
  for (const q of oficiales) {
    const e = explicacion(q);
    if (!e || (q.estado === 'vigente' && !e.r)) { pendientes.push(q.id); continue; }
    const clave = q.id.split('-').slice(0, 2).join('-');
    const req = q.tabla ? (IMAGENES_TABLA[`${clave}|${q.tabla}`] ?? rutaImagen(clave, q.tabla)) : null;
    if (req && !fs.existsSync(path.join(RAIZ, 'public', req))) errores.push(`${q.id}: falta la imagen ${req}`);
    const [norma, articulo, refBoe = null, consolidado = null] = e.f ?? [];
    const salida = {
      id: q.id, origen: q.origen, examen: q.examen, plantilla: q.plantilla, estado: q.estado,
      enunciado: q.enunciado, opciones: q.opciones, correcta: q.correcta,
      tema: e.tema, area: e.area, tipo: e.tipo,
      contexto: q.contexto, requiere_imagen: req,
      no_barajar_opciones: q.no_barajar_opciones,
      explicacion: q.estado === 'anulada' ? null : {
        resumen: e.r, por_que_no: e.no,
        fuente: { norma, articulo, referencia_boe: refBoe, texto_consolidado: consolidado },
      },
      grupo_duplicado: q.grupo ?? null,
      aviso_vigencia: e.aviso || null,
    };
    // —— Validaciones ——
    if (Object.keys(q.opciones).length !== 4) errores.push(`${q.id}: no tiene 4 opciones`);
    if (!temario.areas[e.area]) errores.push(`${q.id}: área «${e.area}» desconocida`);
    if (e.tema !== null && !temario.temas.some((t) => t.numero === e.tema)) errores.push(`${q.id}: tema ${e.tema} no existe`);
    if (q.estado === 'vigente') {
      if (!['a', 'b', 'c', 'd'].includes(q.correcta)) errores.push(`${q.id}: sin respuesta correcta`);
      const incorrectas = ['a', 'b', 'c', 'd'].filter((l) => l !== q.correcta);
      const faltan = incorrectas.filter((l) => !e.no?.[l]);
      if (faltan.length) errores.push(`${q.id}: falta «por qué no» de ${faltan.join(', ')}`);
      if (e.no?.[q.correcta]) errores.push(`${q.id}: explica como incorrecta la opción correcta (${q.correcta})`);
      if (!e.r || e.r.length < 20) errores.push(`${q.id}: resumen vacío`);
      if (!norma) errores.push(`${q.id}: sin fuente`);
      if (refBoe) {
        const sec = Number(refBoe.match(/§(\d+)/)?.[1]);
        const s = boe.find((x) => x.seccion === sec);
        const artBase = String(articulo).match(/^(\d+(?: bis| ter| quater| quinquies| sexies)?)/)?.[1];
        if (!s) errores.push(`${q.id}: ${refBoe} no existe`);
        else if (artBase && !Object.keys(s.articulos).length) avisos.push(`${q.id}: ${refBoe} sin artículos indexados`);
        else if (artBase && !s.articulos[artBase] && !/Preámbulo|Disposición|Exposición/.test(articulo)) errores.push(`${q.id}: art. ${artBase} no está en ${refBoe} (${s.norma})`);
      } else if (e.tipo === 'juridica') avisos.push(`${q.id}: jurídica sin referencia BOE-435 (${norma}${consolidado ? ', consolidado ' + consolidado : ''})`);
    }
    preguntas.push(salida);
  }
  const defsIA = [];
  for (const f of fs.readdirSync(CONT).filter((f) => /^generadas_.*.mjs$/.test(f)).sort()) defsIA.push(...(await import(pathToFileURL(path.join(CONT, f)))).default);
  generadas(defsIA, preguntas, errores, boe);
  asignarPrevision(preguntas, temario);
  const apuntes = await construirApuntes({ dir: CONT, boe, preguntas, temario, errores });
  preguntas.sort((a, b) => (b.examen?.anio ?? 0) - (a.examen?.anio ?? 0) || a.id.localeCompare(b.id));
  fs.mkdirSync(DATOS, { recursive: true });
  fs.writeFileSync(path.join(DATOS, 'preguntas.json'), JSON.stringify(preguntas));
  fs.writeFileSync(path.join(DATOS, 'temario.json'), JSON.stringify(temario, null, 1));
  fs.writeFileSync(path.join(DATOS, 'oposiciones.json'), JSON.stringify(oposiciones, null, 1));
  fs.writeFileSync(path.join(DATOS, 'apuntes.json'), JSON.stringify(apuntes));
  console.log(`Apuntes: ${Object.keys(apuntes.temas).length} temas, ${Object.keys(apuntes.textos).length} artículos citados`);
  fs.writeFileSync(path.join(DATOS, 'forense.json'), JSON.stringify(construirForense(preguntas, temario, boe, oposiciones.oposiciones[0])));
  const prev = preguntas.reduce((m, q) => (m[q.prevision] = (m[q.prevision] || 0) + 1, m), {});
  console.log('Previsión:', JSON.stringify(prev));
  escribirInforme({ oficiales, preguntas: preguntas.filter((q) => q.origen === 'oficial'), grupos, pendientes, heredadas, conflictos, errores, avisos, porId });
  const porArea = preguntas.reduce((m, q) => (m[q.area] = (m[q.area] || 0) + 1, m), {});
  console.log(`${preguntas.length} preguntas → public/datos/preguntas.json (${heredadas.size} con explicación heredada de un duplicado)`);
  console.log('Por área:', JSON.stringify(porArea));
  console.log(`Duplicados: ${grupos.length} grupos (${grupos.flat().length} preguntas)`);
  if (pendientes.length) console.log(`\n… ${pendientes.length} preguntas pendientes de explicación (no se incluyen todavía).`);
  if (conflictos.length) console.log(`\n! ${conflictos.length} duplicados con respuesta oficial distinta:\n  ` + conflictos.join('\n  '));
  console.log(errores.length ? `\n✗ ${errores.length} ERRORES:\n  ` + errores.join('\n  ') : '\n✓ Sin errores de validación.');
  if (avisos.length) console.log(`\n! ${avisos.length} avisos:\n  ` + avisos.join('\n  '));
  if (errores.length) process.exitCode = 1;
}

// —— Preguntas creadas por IA (scripts/contenido/generadas_*.mjs) ——
const UMBRAL_PARECIDO = 0.6;
/**
 * Añade las preguntas creadas por IA tras validarlas: 4 opciones, 1 correcta, «por qué no» de las otras 3, fuente,
 * artículo presente en el BOE-435 si lo cita, y que no sea una copia de una oficial (similitud < 0,6).
 */
function generadas(defs, preguntas, errores, boe) {
  const textoSet = (q) => bigramas(q.enunciado + ' ' + Object.values(q.opciones).join(' '));
  const oficiales = preguntas.map((q) => [q.id, textoSet(q)]);
  const ids = new Set();
  for (const g of defs) {
    const err = (m) => errores.push(`${g.id}: ${m}`);
    if (ids.has(g.id)) err('id repetido'); ids.add(g.id);
    if (Object.keys(g.opciones).length !== 4) err('no tiene 4 opciones');
    if (!['a', 'b', 'c', 'd'].includes(g.correcta)) err('sin respuesta correcta');
    const faltan = ['a', 'b', 'c', 'd'].filter((l) => l !== g.correcta && !g.no?.[l]);
    if (faltan.length) err(`falta «por qué no» de ${faltan.join(', ')}`);
    if (g.no?.[g.correcta]) err('explica como incorrecta la correcta');
    if (!temario.areas[g.area]) err(`área ${g.area}`);
    if (!temario.temas.some((t) => t.numero === g.tema)) err(`tema ${g.tema}`);
    if (!['casi_seguro', 'muy_probable', 'probable', 'posible'].includes(g.prevision)) err('previsión no válida');
    const [norma, articulo, refBoe = null, consolidado = null] = g.f ?? [];
    if (!norma) err('sin fuente');
    if (refBoe) {
      const s = boe.find((x) => x.seccion === Number(refBoe.match(/§(\d+)/)?.[1]));
      const a = String(articulo).match(/^(\d+)/)?.[1];
      if (!s) err(`${refBoe} no existe`); else if (a && !s.articulos[a]) err(`art. ${a} no está en ${refBoe}`);
    }
    const set = textoSet(g);
    const [masId, mas] = oficiales.reduce((m, [id, o]) => { const d = dice(set, o); return d > m[1] ? [id, d] : m; }, [null, 0]);
    if (mas >= UMBRAL_PARECIDO) err(`demasiado parecida a ${masId} (${mas.toFixed(2)})`);
    preguntas.push({
      id: g.id, origen: 'generada', examen: null, plantilla: null, estado: 'vigente',
      enunciado: g.enunciado, opciones: g.opciones, correcta: g.correcta, tema: g.tema, area: g.area, tipo: g.tipo,
      contexto: null, requiere_imagen: null, no_barajar_opciones: false,
      explicacion: { resumen: g.r, por_que_no: g.no, fuente: { norma, articulo, referencia_boe: refBoe, texto_consolidado: consolidado } },
      grupo_duplicado: null, aviso_vigencia: null, prevision: g.prevision,
      parecida_a: mas >= 0.3 ? masId : null,
    });
  }
}

// —— Informe de extracción (docs/informe_extraccion.md) ——
function escribirInforme({ oficiales, preguntas, grupos, pendientes, heredadas, conflictos, errores, avisos }) {
  const claves = [...new Set(oficiales.map((q) => q.id.split('-').slice(0, 2).join('-')))]
    .sort((a, b) => Number(b.slice(0, 4)) - Number(a.slice(0, 4)) || a.localeCompare(b));
  const de = (c) => oficiales.filter((q) => q.id.startsWith(c + '-'));
  const fila = (c) => {
    const qs = de(c), conf = EXAMENES[c], n = (p, r) => qs.filter((q) => q.examen.parte === p && q.examen.reserva === r).length;
    const proc = `${conf.proceso === 'estabilizacion' ? 'Estabilización' : 'Libre'}${conf.llamamiento === 'extraordinario' ? ', extraordinario' : ''}`;
    const enApp = preguntas.filter((q) => q.id.startsWith(c + '-') && q.estado === 'vigente').length;
    return `| ${c} | ${conf.anio} | ${proc} | ${conf.oep} | ${n(1, false)} + ${n(1, true)} R | ${n(2, false)} + ${n(2, true)} R | **${qs.length}** | ${qs.filter((q) => q.estado === 'anulada').length} | ${enApp} | ${conf.escaneado ? 'Escaneado: transcrito de la imagen' : 'pdftotext'}${conf.plantilla === 'provisional' ? ' · plantilla provisional' : ''} |`;
  };
  const tot = oficiales.length, anul = oficiales.filter((q) => q.estado === 'anulada');
  const tablas = [...new Set(oficiales.filter((q) => q.tabla).map((q) => `${q.id.split('-').slice(0, 2).join('-')} · ${q.tabla}`))];
  const md = `# Informe de extracción de preguntas oficiales

Generado por \`node scripts/construir_datos.mjs\` el ${new Date().toLocaleDateString('es-ES')}. Fuente: \`recursos/examenes/\`, solo el **modelo A** de cada examen (o el único modelo publicado).

## Recuento por examen

| Clave | Año | Proceso | OEP | 1.ª parte | 2.ª parte | Total | Anuladas | En la app (vigentes con explicación) | Extracción |
|---|---|---|---|---|---|---|---|---|---|
${claves.map(fila).join('\n')}
| **Total** | | | | | | **${tot}** | ${anul.length} | ${preguntas.filter((q) => q.estado === 'vigente').length} | |

Todos los recuentos por parte coinciden con su plantilla de respuestas (cada pregunta tiene su letra y cada letra su pregunta).
Estructura: desde 2022 libre, 60 + 50 (+ 5 + 5 de reserva); estabilización 2022, 40 + 30 (+ 5 + 5); estabilización 2023, 70 numeradas seguidas (1–40 primera parte, 41–70 segunda) + 5 de reserva; 2017 y 2019, estructura antigua de 60 + 30 (+ 3/5 de reserva).

## Anuladas (${anul.length})

Se conservan en los datos con \`estado: "anulada"\` y sin respuesta; no salen al estudiar (salvo que se active «Mostrar anuladas» en Ajustes).

${anul.map((q) => `- \`${q.id}\`: ${q.enunciado.slice(0, 110)}${q.enunciado.length > 110 ? '…' : ''}`).join('\n')}

**Examen 2026:** la app muestra 119 de 120 porque la n.º 13 de la segunda parte (\`2026-L-P2-013\`, «¿Qué es un insider en ciberseguridad?») figura como **«Anulada»** en la plantilla definitiva.

## Dudosas o revisadas a mano

- **2017 y 2019 son escaneados** sin capa de texto: se transcribieron leyendo cada página (\`scripts/datos/transcripciones/\`). Las fórmulas de Excel se comprobaron ampliando la imagen. Erratas del original conservadas tal cual (p. ej. \`2017-L-P2-003\` a) incluye el texto «C) El Registro Electrónico…»).
- **2017: plantilla provisional** (es la única publicada en \`recursos/\`); se indica en la carta.
- **Preguntas agrupadas** («31 a 32. ¿Cuál…? 31. EXTREMO»): la instrucción común se incluye en el enunciado de cada una para que se entiendan sueltas.
- **Enunciado común de varias preguntas** (\`2017-L-P1-051/052\`, el edificio): va en \`contexto\`.
- **Preguntas de clasificar** («Marque a) para la categoría A…»): las opciones no se barajan.
- **Tablas** (${tablas.length}): se muestran como imagen recortada del cuestionario (\`public/datos/imagenes/\`), revisadas una a una. La de \`2024-L · Laboratorios\` es una imagen dentro del PDF.
${conflictos.length ? `- **Duplicados con respuesta oficial distinta** (no heredan explicación):\n${conflictos.map((c) => `  - ${c}`).join('\n')}` : '- Ningún duplicado tiene respuesta oficial distinta entre años.'}

## Respuestas oficiales dudosas o normativa cambiada (${preguntas.filter((q) => q.aviso_vigencia).length})

Se mantiene siempre la respuesta de la plantilla oficial (es la que puntuó en el examen); la carta muestra un aviso destacado.

${preguntas.filter((q) => q.aviso_vigencia).map((q) => `- \`${q.id}\`: ${q.aviso_vigencia}`).join('\n')}

## Duplicados entre exámenes

Similitud ≥ ${UMBRAL_DUPLICADO} del texto normalizado (enunciado + opciones). **${grupos.length} grupos con ${grupos.flat().length} preguntas.** En la app solo entra una de cada grupo por sesión y la carta indica «Ha caído en: …». ${heredadas.size} preguntas usan la explicación de su duplicado.

${grupos.map((g) => `- ${g.map((q) => q.id).join(' = ')}`).join('\n')}

## Validación

${errores.length ? `✗ ${errores.length} errores:\n${errores.map((e) => `- ${e}`).join('\n')}` : '✓ Sin errores: 4 opciones, una correcta, «por qué no» de cada incorrecta, fuente presente y, en las jurídicas con referencia, artículo existente en el BOE-435.'}
${pendientes.length ? `\n**Pendientes de explicación:** ${pendientes.length} (todavía no se incluyen en la app).` : ''}
${avisos.length ? `\nAvisos (${avisos.length}): jurídicas cuya norma no está en el BOE-435; se citan con su texto consolidado.` : ''}
`;
  fs.writeFileSync(path.join(RAIZ, 'docs/informe_extraccion.md'), md);
}

main();
