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
  /** Previsión forense de que caiga (o caiga algo equivalente) en la próxima convocatoria. */
  prevision: Prevision;
  /** Solo en las creadas por IA: la oficial más parecida (si se parece algo). */
  parecida_a?: string | null;
}

export type Prevision = 'casi_seguro' | 'muy_probable' | 'probable' | 'posible';
export const TEXTO_PREVISION: Record<Prevision, string> = { casi_seguro: 'Casi seguro', muy_probable: 'Muy probable', probable: 'Probable', posible: 'Posible' };

export interface Area { nombre: string; corto: string; color: string; icono: string }
export interface Temario { areas: Record<AreaId, Area>; temas: { numero: number; bloque: 'I' | 'II'; area: AreaId; titulo: string }[] }

export interface Oposicion {
  id: string; nombre: string; subgrupo: string; disponible: boolean; anio_convocatoria?: number; fecha_boe?: string; plazas?: number; color: 'lavanda' | 'salvia' | 'arena'; etiqueta?: string;
  ejercicio?: { minutos: number; partes: { parte: number; preguntas: number; reserva: number; escala: { min: number; max: number; aprobado: number } }[] };
  puntuacion?: { penalizacion_error: number; blanco_penaliza: boolean; escala_oficial: { minimo_directo_por_defecto: number } };
}

export type ModoEstudio = 'libre' | 'areas' | 'fallos' | 'clave' | 'simulacro';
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

// —— Datos forenses (public/datos/forense.json, generados por scripts/forense.mjs) ——
export interface NormaForense { norma: string; apodo: string | null; n: number; url: string | null }
export interface ArticuloForense { norma: string; apodo: string | null; art: string; n: number; anios: number[]; area: AreaId; tema: number | null; ids: string[]; url: string | null; texto: string | null }
export interface RepetidaForense { area: AreaId; ids: string[]; examenes: string[]; enunciado: string; respuesta: string | null }
export interface AreaForense {
  descripcion: string; consejos: string[]; porEx: Record<string, number>; mediaRec: number; puntos: number; parte: 1 | 2; etiqueta: Prevision;
  temas: number[]; normas: NormaForense[]; articulos: string[]; repetidas: RepetidaForense[];
  programas: { nombre: string; porEx: Record<string, number> }[] | null; subtipos: { nombre: string; porEx: Record<string, number> }[] | null;
}
export interface TemaForense {
  numero: number; bloque: 'I' | 'II'; area: AreaId; titulo: string; etiqueta: Prevision; porEx: Record<string, number>; total: number; presencia: number;
  mediaRec: number; min: number; max: number; puntos: number; epigrafes: string[]; normas: NormaForense[]; articulos: string[];
}
export interface Forense {
  generado: string; examenes: { clave: string; nombre: string }[]; recientes: string[]; criterio: string;
  areas: Record<AreaId, AreaForense>; temas: TemaForense[]; articulos: Record<string, ArticuloForense>; repetidas: RepetidaForense[];
  curiosidades: { letras: Record<Letra, number>; total: number; largaPct: number }; practicos: { t: string; d: string }[];
}
