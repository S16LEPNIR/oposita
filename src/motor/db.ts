import type { Ajustes, RegistroRespuesta, RegistroRepeticion, RegistroSesion } from './tipos';
import { AJUSTES_POR_DEFECTO } from './tipos';

/**
 * Almacenamiento en localStorage (decisión de Sergio, 28/11/2026): todo se guarda en el navegador que se esté usando.
 * Cada «tabla» es un array JSON bajo una clave. Interfaz mínima parecida a la de Dexie para no tocar el motor.
 */
const PREFIJO = 'oposita.';

function leer<T>(clave: string, defecto: T): T {
  try { const v = localStorage.getItem(PREFIJO + clave); return v ? (JSON.parse(v) as T) : defecto; } catch { return defecto; }
}
function escribir(clave: string, valor: unknown): boolean {
  try { localStorage.setItem(PREFIJO + clave, JSON.stringify(valor)); return true; }
  catch (e) { console.warn('No se pudo guardar en el navegador', clave, e); return false; }
}

class Tabla<T extends object> {
  constructor(private clave: string, private llave?: keyof T) {}
  async toArray(): Promise<T[]> { return leer<T[]>(this.clave, []); }
  async get(id: unknown): Promise<T | undefined> { return (await this.toArray()).find((x) => this.llave && x[this.llave] === id); }
  async put(fila: T) {
    const todas = await this.toArray();
    const i = this.llave ? todas.findIndex((x) => x[this.llave!] === fila[this.llave!]) : -1;
    if (i >= 0) todas[i] = fila; else todas.push(fila);
    escribir(this.clave, todas);
  }
  async add(fila: T) { const todas = await this.toArray(); todas.push(fila); escribir(this.clave, todas); }
  async bulkPut(filas: T[]) { for (const f of filas) await this.put(f); }
  async clear() { try { localStorage.removeItem(PREFIJO + this.clave); } catch { /* nada */ } }
  orderBy(campo: keyof T) {
    const ordenar = async () => (await this.toArray()).sort((a, b) => (a[campo] as number) - (b[campo] as number));
    return {
      toArray: ordenar,
      last: async () => (await ordenar()).at(-1),
      reverse: () => ({ toArray: async () => (await ordenar()).reverse() }),
    };
  }
}

export const db = {
  respuestas: new Tabla<RegistroRespuesta>('respuestas'),
  sesiones: new Tabla<RegistroSesion>('sesiones', 'id'),
  repeticion: new Tabla<RegistroRepeticion>('repeticion', 'id_pregunta'),
};

// —— Ajustes ——
export async function leerAjustes(): Promise<Ajustes> { return { ...AJUSTES_POR_DEFECTO, ...leer<Partial<Ajustes>>('ajustes', {}) }; }
export async function guardarAjustes(a: Ajustes) { escribir('ajustes', a); }

// —— Perfil del usuario ——
export interface Perfil { nombre: string; apellidos: string; foto: string | null }
export const PERFIL_POR_DEFECTO: Perfil = { nombre: '', apellidos: '', foto: null };
/** ¿Hay alguien registrado en este navegador? Si no, lo primero es la pantalla de bienvenida. */
export const perfilRegistrado = () => leerPerfil().nombre.trim() !== '';
export function leerPerfil(): Perfil { return { ...PERFIL_POR_DEFECTO, ...leer<Partial<Perfil>>('perfil', {}) }; }
export function guardarPerfil(p: Perfil): boolean { return escribir('perfil', p); }

/** "Última sesión" = hora de la última respuesta registrada (§5.2). */
export async function ultimaRespuesta(): Promise<number | null> {
  const r = await db.respuestas.orderBy('fecha_hora').last();
  return r?.fecha_hora ?? null;
}

export async function exportarProgreso(): Promise<Blob> {
  const datos = {
    app: 'oposita', version: 2, exportado: new Date().toISOString(),
    perfil: leerPerfil(), ajustes: await leerAjustes(),
    respuestas: await db.respuestas.toArray(), sesiones: await db.sesiones.toArray(), repeticion: await db.repeticion.toArray(),
  };
  return new Blob([JSON.stringify(datos)], { type: 'application/json' });
}

export async function importarProgreso(texto: string): Promise<{ respuestas: number; sesiones: number }> {
  const d = JSON.parse(texto);
  if (d?.app !== 'oposita' || !Array.isArray(d.respuestas)) throw new Error('El archivo no es una copia de progreso de esta app.');
  escribir('respuestas', d.respuestas);
  escribir('sesiones', d.sesiones ?? []);
  escribir('repeticion', d.repeticion ?? []);
  if (d.perfil) escribir('perfil', d.perfil);
  if (d.ajustes && !Array.isArray(d.ajustes)) escribir('ajustes', d.ajustes);
  return { respuestas: d.respuestas.length, sesiones: (d.sesiones ?? []).length };
}

export async function reiniciarEstadisticas() {
  await Promise.all([db.respuestas.clear(), db.sesiones.clear(), db.repeticion.clear()]);
}

/** Borra todo lo del usuario: perfil (nombre y foto) y progreso. Los ajustes visuales se mantienen. */
export async function borrarDatosUsuario() {
  await reiniciarEstadisticas();
  escribir('perfil', { nombre: '', apellidos: '', foto: null });
}
