import {
  createElement, Landmark, Eye, Building2, Scale, IdCard, HeartHandshake, FolderOpen, Monitor, Brain,
  Timer, ChartNoAxesCombined, CalendarDays, Settings, Check, X, ArrowRight, Volume2, VolumeX, SkipForward,
  ChevronDown, TriangleAlert, Repeat, Flame, Snowflake, Shuffle, Layers, RotateCcw, Target, Ellipsis, Square,
  Download, Upload, Trash2, Sparkles, Mic, Play, Pause, Coffee, Lock, Info, Camera, UserPen, UserX, UserRound, ChevronLeft, ChevronRight, Microscope,
  BookOpen, Bookmark, Highlighter, Flag, ZoomIn, ZoomOut, ALargeSmall, Columns2, ScrollText, Eraser, ExternalLink, Search, Minus, Plus, CircleHelp, Pipette,
} from 'lucide';
import type { AreaId } from '../motor/tipos';

const MAPA = {
  landmark: Landmark, eye: Eye, 'building-2': Building2, scale: Scale, 'id-card': IdCard, 'heart-handshake': HeartHandshake,
  'folder-open': FolderOpen, monitor: Monitor, brain: Brain, timer: Timer, chart: ChartNoAxesCombined, calendar: CalendarDays,
  settings: Settings, check: Check, x: X, 'arrow-right': ArrowRight, volume: Volume2, 'volume-off': VolumeX, skip: SkipForward,
  'chevron-down': ChevronDown, alert: TriangleAlert, repeat: Repeat, flame: Flame, snowflake: Snowflake, shuffle: Shuffle,
  layers: Layers, rewind: RotateCcw, target: Target, more: Ellipsis, square: Square, download: Download, upload: Upload,
  microscope: Microscope, trash: Trash2, sparkles: Sparkles, mic: Mic, play: Play, pause: Pause, coffee: Coffee, lock: Lock, info: Info, camera: Camera, 'user-pen': UserPen, 'user-x': UserX, usuario: UserRound, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  libro: BookOpen, liston: Bookmark, subrayador: Highlighter, bandera: Flag, ojo: Eye, 'zoom-mas': ZoomIn, 'zoom-menos': ZoomOut, texto: ALargeSmall,
  'doble-pagina': Columns2, 'pergamino': ScrollText, borrador: Eraser, 'enlace-externo': ExternalLink, buscar: Search, menos: Minus, mas: Plus, ayuda: CircleHelp, cuentagotas: Pipette,
} as const;
export type NombreIcono = keyof typeof MAPA;

/** Icono de línea Lucide como elemento SVG (un único estilo en toda la app). */
export function icono(nombre: NombreIcono, clase = ''): SVGElement {
  const el = createElement(MAPA[nombre]);
  el.setAttribute('aria-hidden', 'true');
  el.classList.add('lucide');
  if (clase) el.classList.add(...clase.split(' '));
  return el;
}
export const iconoHTML = (nombre: NombreIcono, clase = '') => icono(nombre, clase).outerHTML;

export const ICONO_AREA: Record<AreaId, NombreIcono> = {
  A: 'landmark', B: 'eye', C: 'building-2', D: 'scale', E: 'id-card', F: 'heart-handshake', G: 'folder-open', H: 'monitor', P: 'brain',
};
