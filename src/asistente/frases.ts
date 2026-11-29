/** Banco de frases del asistente (§8.1). Tono: algo sarcástico y con humor, pero cariñoso y servicial. */
import { leerPerfil } from '../motor/db';

/** Nombre del usuario registrado (personalizable en Ajustes). */
export const nombreUsuario = () => leerPerfil().nombre.trim() || 'opositor';
export const nombreCompleto = () => { const p = leerPerfil(); return `${p.nombre} ${p.apellidos}`.trim() || 'Sin nombre'; };

export function saludo(ahora = new Date()): string {
  const h = ahora.getHours();
  if (h >= 6 && h < 14) return `Buenos días, ${nombreUsuario()}`;
  if (h >= 14 && h < 21) return `Buenas tardes, ${nombreUsuario()}`;
  return `Buenas noches, ${nombreUsuario()}`;
}

const BANCO = {
  primera: [
    'Encantado, {n}. Soy tu asistente de estudio: te leeré las preguntas, te diré por qué aciertas o fallas y llevaré la cuenta. Tú pones las ganas.',
    'Te doy la bienvenida. Seré tu compañero de repaso: preguntas reales del INAP, explicaciones con su artículo y cero excusas. Empezamos cuando quieras.',
    'Hola, {n}. Me presento: soy quien te va a tomar la lección cada día. Prometo ser justo… y un poco pesado.',
    'Primera vez por aquí. Te cuento cómo va: tú respondes, yo te explico, y entre los dos sacamos esa plaza.',
    'Te doy la bienvenida a tu sala de estudio. Yo me encargo de las preguntas, las cuentas y los ánimos. Tú, de aprender.',
  ],
  menos12: [
    'Te estás esforzando mucho, sigue así.',
    '¿Otra vez por aquí? Así se hace. La constancia es la mitad del aprobado.',
    'Dos sesiones en el mismo día. Empiezo a sospechar que vas en serio.',
    'Vuelves pronto. Al temario ya le estás dando miedo tú a él.',
    'Qué ritmo llevas. Si sigues así me vas a dejar sin preguntas.',
    'Mismo día, misma garra. Me gusta.',
  ],
  entre12y36: [
    'Buen momento para repasar. Vamos a ello.',
    'Un día más, un paso más cerca de la plaza.',
    'Ayer estudiaste, hoy también. Así se construye un aprobado.',
    'Todo listo. Café en mano y a por unas cuantas preguntas.',
    'Hoy toca seguir sumando. Yo me encargo de las preguntas difíciles.',
  ],
  entre36y72: [
    'Llevas un par de días sin estudiar. Recuerda que tienes una meta que alcanzar.',
    'Dos días sin vernos. No pasa nada, pero que no se convierta en costumbre.',
    'Te he echado de menos. Y el temario también, aunque no lo diga.',
    'Un pequeño parón está bien. Ahora toca retomar el hilo.',
    'Volvemos tras un par de días. Vamos con calma, pero vamos.',
  ],
  mas72: [
    'Empezaba a pensar que me habías cambiado por el sofá… Venga, que la plaza no se saca sola.',
    'Cuánto tiempo. Ya estaba repasando yo solo para no aburrirme.',
    'Has vuelto. El artículo 103 de la Constitución y yo te estábamos esperando.',
    'Hacía días que no sabía de ti. Sin dramas: hoy recuperamos el ritmo.',
    'Pensaba poner tu foto en un cartón de leche. Me alegro de verte, de verdad. A por ello.',
  ],
  tresFallos: [
    'Respira. ¿Hacemos una pausa de un minuto o cambiamos de área?',
    'Tres seguidas que se resisten. Pasa a cualquiera. ¿Paramos un minuto o cambiamos de tema?',
    'Mal momento, no mala cabeza. ¿Una pausa corta o probamos con otra área?',
  ],
};

const azar = (a: string[]) => a[Math.floor(Math.random() * a.length)].replace(/{n}/g, nombreUsuario());

export function reaccion(ultima: number | null, ahora = Date.now()): string {
  if (ultima === null) return azar(BANCO.primera);
  const h = (ahora - ultima) / 36e5;
  if (h < 12) return azar(BANCO.menos12);
  if (h < 36) return azar(BANCO.entre12y36);
  if (h < 72) return azar(BANCO.entre36y72);
  return azar(BANCO.mas72);
}
export const fraseTresFallos = () => azar(BANCO.tresFallos);

const pad = (n: number) => String(n).padStart(2, '0');
export const fechaES = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
export const horaES = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

/** "Tu última sesión de estudio fue hace X horas" o "…fue el día DD/MM/AAAA". */
export function textoUltimaSesion(ultima: number | null, ahora = Date.now()): string | null {
  if (ultima === null) return null;
  const min = Math.round((ahora - ultima) / 60000);
  if (min < 60) return min <= 1 ? 'Tu última sesión de estudio fue hace un momento' : `Tu última sesión de estudio fue hace ${min} minutos`;
  const h = Math.round(min / 60);
  if (h < 24) return `Tu última sesión de estudio fue hace ${h === 1 ? 'una hora' : `${h} horas`}`;
  return `Tu última sesión de estudio fue el día ${fechaES(new Date(ultima))}`;
}

export function duracionTexto(ms: number): string {
  const m = Math.round(ms / 60000);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}
