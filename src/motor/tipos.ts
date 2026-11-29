export type Letra = 'a' | 'b' | 'c' | 'd';
export type AreaId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'P';

export interface Pregunta {
  id: string;
  origen: 'oficial' | 'generada';
  examen: { anio: number; proceso: string; llamamiento: string; modelo: string; parte: 1 | 2; numero: number; reserva: boolean } | null;
  plantilla: 'definitiva' | 'provisional' | null;
  estado: 'vigente' | 'anulada' | 'desactualizada';
  enunciado: string;
  opciones: Record<Letra, string>;
  correcta: Letra | null;
  tema: number | null;
  area: AreaId;
  tipo: 'juridica' | 'ofimatica' | 'psicotecnica' | 'actividad_administrativa';
  contexto: string | null;
  requiere_imagen: string | null;
  no_barajar_opciones: boolean;
  explicacion: {
    resumen: string;
    por_que_no: Partial<Record<Letra, string>>;
    fuente: { norma: string; articulo: string; referencia_boe: string | null; texto_consolidado: string | null };
  } | null;
  grupo_duplicado: string | null;
  aviso_vigencia: string | null;
}

export interface Area { nombre: string; corto: string; color: string; icono: string }
export interface Temario { areas: Record<AreaId, Area>; temas: { numero: number; bloque: 'I' | 'II'; area: AreaId; titulo: string }[] }

export interface Oposicion {
  id: string; nombre: string; subgrupo: string; disponible: boolean; color: 'lavanda' | 'salvia' | 'arena'; etiqueta?: string;
  ejercicio?: { minutos: number; partes: { parte: number; preguntas: number; reserva: number; escala: { min: number; max: number; aprobado: number } }[] };
  puntuacion?: { penalizacion_error: number; blanco_penaliza: boolean; escala_oficial: { minimo_directo_por_defecto: number } };
}

export type ModoEstudio = 'libre' | 'areas' | 'fallos' | 'simulacro';
export type Resultado = 'si' | 'no' | 'blanco';

export interface RegistroRespuesta {
  id?: number; id_pregunta: string; fecha_hora: number; respuesta_dada: Letra | null; correcta: Resultado; tiempo_ms: number; id_sesion: string;
}
export interface RegistroSesion {
  id: string; inicio: number; fin: number | null; oposicion: string; modo: ModoEstudio; objetivo_minutos: number | null;
  aciertos: number; fallos: number; blancos: number; netas: number; nota: number;
}
export interface RegistroRepeticion { id_pregunta: string; intervalo: number; facilidad: number; repeticiones: number; proxima_revision: number; dominada: boolean }

export interface Ajustes {
  paleta: 'lavanda' | 'salvia' | 'arena';
  modo: 'claro' | 'oscuro' | 'auto';
  tamano: 'S' | 'M' | 'L';
  voz: boolean; voz_nombre: string | null; voz_velocidad: number;
  sonido: boolean; volumen: number;
  reducir_efectos: boolean;
  modo_movil: boolean;
  mostrar_anuladas: boolean;
  filtro_origen: 'ambas' | 'oficial' | 'generada';
}

export const AJUSTES_POR_DEFECTO: Ajustes = {
  paleta: 'lavanda', modo: 'auto', tamano: 'M',
  voz: true, voz_nombre: null, voz_velocidad: 1,
  sonido: true, volumen: 0.8,
  reducir_efectos: false, modo_movil: import.meta.env.VITE_VARIANTE === 'movil', mostrar_anuladas: false, filtro_origen: 'ambas',
};
