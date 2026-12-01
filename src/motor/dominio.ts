import { db } from './db';
import type { AreaId, Pregunta, Resultado } from './tipos';

/** Semáforo de dominio: rojo (no lo controlas, y por defecto), amarillo (a medias) y verde (lo sueles acertar). */
export type Luz = 'rojo' | 'amarillo' | 'verde';
export const TEXTO_LUZ: Record<Luz, string> = { rojo: 'Aún no lo controlas', amarillo: 'Lo llevas a medias', verde: 'Lo sueles acertar' };

/** Mínimo de respuestas para que un área o tema pueda dejar de estar en rojo. */
const MIN_AREA = 8, MIN_TEMA = 5;
/** Ventana: solo cuentan las últimas respuestas (el dominio debe poder subir y bajar). */
const VENTANA = 40;

export interface Balance { n: number; aciertos: number; tasa: number; luz: Luz }

/** Historial de respuestas por pregunta (o grupo de duplicados), en orden cronológico. Se actualiza en memoria. */
export class Dominio {
  private porClave = new Map<string, Resultado[]>();
  /** Respuestas en orden, con su área y tema, para los balances. */
  private lineas: { area: AreaId; tema: number | null; res: Resultado }[] = [];
  constructor(private porId: Map<string, Pregunta>) {}

  private clave(id: string) { return this.porId.get(id)?.grupo_duplicado ?? id; }

  async cargar() {
    this.porClave.clear(); this.lineas = [];
    try {
      for (const r of await db.respuestas.orderBy('fecha_hora').toArray()) this.anotar(r.id_pregunta, r.correcta);
    } catch { /* sin historial */ }
    return this;
  }

  /** Registra una respuesta nueva (la sesión ya la guarda en el navegador). */
  anotar(id: string, res: Resultado) {
    const p = this.porId.get(id);
    if (!p) return;
    const k = this.clave(id);
    (this.porClave.get(k) ?? this.porClave.set(k, []).get(k)!).push(res);
    this.lineas.push({ area: p.area, tema: p.tema, res });
  }

  /** Luz de una pregunta: verde si aciertas la última y al menos 2 de las 3 últimas; amarillo si has acertado alguna reciente. */
  luzPregunta(id: string): Luz {
    const h = (this.porClave.get(this.clave(id)) ?? []).slice(-3);
    if (!h.length) return 'rojo';
    const ok = h.filter((r) => r === 'si').length;
    if (h.at(-1) === 'si' && ok >= 2) return 'verde';
    return ok ? 'amarillo' : 'rojo';
  }

  private balance(filtro: (l: { area: AreaId; tema: number | null }) => boolean, minimo: number): Balance {
    const ls = this.lineas.filter(filtro).slice(-VENTANA);
    const n = ls.length, aciertos = ls.filter((l) => l.res === 'si').length, tasa = n ? aciertos / n : 0;
    // Con pocas respuestas no hay evidencia de dominio: se queda en rojo aunque las hayas acertado.
    const luz: Luz = n < minimo ? (n && tasa >= 0.6 ? 'amarillo' : 'rojo') : tasa >= 0.75 ? 'verde' : tasa >= 0.5 ? 'amarillo' : 'rojo';
    return { n, aciertos, tasa, luz };
  }
  area(a: AreaId) { return this.balance((l) => l.area === a, MIN_AREA); }
  tema(t: number) { return this.balance((l) => l.tema === t, MIN_TEMA); }
  /** Total de respuestas registradas. */
  get respuestas() { return this.lineas.length; }
}

/** Mini semáforo (tres luces, se enciende la que corresponde). */
export function htmlSemaforo(luz: Luz, titulo = TEXTO_LUZ[luz]): string {
  return `<span class="semaforo luz-${luz}" role="img" aria-label="Semáforo: ${titulo}" title="${titulo}"><i class="l-rojo"></i><i class="l-amarillo"></i><i class="l-verde"></i></span>`;
}
