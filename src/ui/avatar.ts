import gsap from 'gsap';
import { guardarPerfil, leerPerfil, type Perfil } from '../motor/db';
import { iconoHTML } from '../diseno/iconos';
import { movimientoReducido } from '../diseno/movimiento';
import { h, esc } from './dom';

/** Aviso global cuando cambia el perfil (nombre o foto). */
export const EVENTO_PERFIL = 'oposita:perfil';
export function avisarPerfil() { window.dispatchEvent(new CustomEvent(EVENTO_PERFIL)); }

export const iniciales = (p: Perfil) => (`${p.nombre.trim()[0] ?? ''}${p.apellidos.trim()[0] ?? ''}`.toUpperCase() || '?');

/** Redimensiona y recorta en cuadrado una imagen a JPEG (por defecto 360 px) para guardarla en localStorage. */
export function prepararFoto(archivo: File, lado = 360): Promise<string> {
  return new Promise((ok, mal) => {
    if (!archivo.type.startsWith('image/')) return mal(new Error('El archivo no es una imagen.'));
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => {
      const m = Math.min(img.naturalWidth, img.naturalHeight);
      const c = document.createElement('canvas'); c.width = c.height = lado;
      const g = c.getContext('2d')!;
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 0, 0, lado, lado);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.86));
    };
    img.onerror = () => { URL.revokeObjectURL(url); mal(new Error('No se pudo leer la imagen.')); };
    img.src = url;
  });
}

/** Elige una foto con el selector de archivos y la guarda en el perfil. */
export function elegirFoto(): Promise<boolean> {
  return new Promise((ok) => {
    const input = h('input', { type: 'file', accept: 'image/*', hidden: true }) as HTMLInputElement;
    document.body.append(input);
    input.addEventListener('change', async () => {
      const f = input.files?.[0]; input.remove();
      if (!f) return ok(false);
      try {
        const foto = await prepararFoto(f);
        if (!guardarPerfil({ ...leerPerfil(), foto })) { alertaSuave('La foto es demasiado grande para guardarla en el navegador.'); return ok(false); }
        avisarPerfil(); ok(true);
      } catch (e) { alertaSuave((e as Error).message); ok(false); }
    });
    input.addEventListener('cancel', () => { input.remove(); ok(false); });
    input.click();
  });
}
function alertaSuave(t: string) { console.warn(t); }

/**
 * Foto de perfil. Si `editable`, al pulsarla se puede subir otra foto.
 * Late con la voz (sustituye al orbe en el panel de estudio).
 */
export class Avatar {
  readonly el: HTMLElement;
  private img: HTMLElement;
  private anillo: HTMLElement;
  private quitar: () => void;

  constructor(tam = 84, editable = true) {
    const Tag = editable ? 'button' : 'div';
    this.el = document.createElement(Tag);
    this.el.className = `avatar${editable ? ' editable' : ''}`;
    this.el.style.setProperty('--tam', `${tam}px`);
    if (editable) { this.el.setAttribute('type', 'button'); this.el.setAttribute('aria-label', 'Cambiar foto de perfil'); this.el.title = 'Cambiar foto de perfil'; }
    this.el.innerHTML = `<span class="avatar-anillo" aria-hidden="true"></span><span class="avatar-img"></span>${editable ? `<span class="avatar-camara" aria-hidden="true">${iconoHTML('camera')}</span>` : ''}`;
    this.img = this.el.querySelector('.avatar-img')!;
    this.anillo = this.el.querySelector('.avatar-anillo')!;
    this.pintar();
    if (editable) this.el.addEventListener('click', () => elegirFoto());
    const f = () => this.pintar();
    window.addEventListener(EVENTO_PERFIL, f);
    this.quitar = () => window.removeEventListener(EVENTO_PERFIL, f);
  }

  pintar(p: Perfil = leerPerfil()) {
    this.img.innerHTML = p.foto ? `<img src="${p.foto}" alt="Foto de ${esc(p.nombre)}">` : (iniciales(p) === '?' ? `<span class="avatar-iniciales vacio">${iconoHTML('usuario')}</span>` : `<span class="avatar-iniciales">${esc(iniciales(p))}</span>`);
    this.el.classList.toggle('sin-foto', !p.foto);
  }

  latir() {
    if (movimientoReducido()) return;
    gsap.fromTo(this.anillo, { scale: 1, opacity: 0.7 }, { scale: 1.16, opacity: 0, duration: 0.5, ease: 'power2.out', overwrite: true });
  }
  hablando(si: boolean) { this.el.classList.toggle('hablando', si); }
  destruir() { this.quitar(); gsap.killTweensOf(this.anillo); this.el.remove(); }
}
