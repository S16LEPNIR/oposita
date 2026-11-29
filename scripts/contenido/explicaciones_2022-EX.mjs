// Explicaciones del examen 2022 de estabilización (extraordinario). Casi todas heredan las de 2022-LX (preguntas comunes);
// las de la tabla Digitalización son idénticas a las de 2022-LX (misma tabla) pero no se agrupan como duplicadas.
import lx from './explicaciones_2022-LX.mjs';
const mismaQue = (id) => ({ ...lx[id] });
export default {
  '2022-EX-P1-010': { tema: 8, area: 'C', tipo: 'juridica', r: 'El Subsecretario desempeña la jefatura superior de todo el personal del Ministerio (art. 63.1 Ley 40/2015).', no: { a: 'El Ministro dirige el departamento, pero la jefatura del personal es del Subsecretario.', c: 'El Secretario de Estado dirige un sector de actividad.', d: 'El Secretario General Técnico depende del Subsecretario.' }, f: ['Ley 40/2015, de Régimen Jurídico del Sector Público', '63.1', 'BOE-435 §31'] },
  '2022-EX-P1-022': mismaQue('2022-LX-P1-046'),
  '2022-EX-P1-023': mismaQue('2022-LX-P1-047'),
  '2022-EX-P1-024': mismaQue('2022-LX-P1-048'),
  '2022-EX-P1-025': mismaQue('2022-LX-P1-049'),
  '2022-EX-P1-026': mismaQue('2022-LX-P1-050'),
  '2022-EX-P1-027': mismaQue('2022-LX-P1-051'),
  '2022-EX-P1-R04': { tema: 7, area: 'B', tipo: 'juridica', r: 'Si la información no obra en poder del sujeto, éste remite la solicitud al competente, si lo conoce, e informa al solicitante (art. 19.1 Ley 19/2013).', no: { a: 'Se inadmite solo si se desconoce el competente (art. 18.1.d).', b: 'No se suspende el plazo por esa causa.', c: 'No se declara la caducidad.' }, f: ['Ley 19/2013, de transparencia', '19.1', 'BOE-435 §28'] },
  '2022-EX-P2-027': { tema: 28, area: 'H', tipo: 'ofimatica', r: 'HTML es el lenguaje de marcado estándar de las páginas web.', no: { a: 'TypeScript es un lenguaje de programación.', c: 'CSS es el lenguaje de estilos.', d: 'Pascal es un lenguaje de programación.' }, f: ['Internet', 'HTML', null, null] },
};
