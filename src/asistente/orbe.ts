import gsap from 'gsap';
import { movimientoReducido } from '../diseno/movimiento';
import { Burbuja, webglDisponible } from './burbuja';

/**
 * Orbe del asistente.
 * - Con WebGL: burbuja 3D líquida (Three.js + shaders), que se deforma continuamente y reacciona a la voz.
 * - Sin WebGL o con «Reducir efectos»: esfera con degradado aurora en CSS.
 * En ambos casos respira (1 ↔ 1,04, 4 s) y late con cada palabra (evento boundary).
 */
export class Orbe {
  readonly el: HTMLElement;
  private respiracion?: gsap.core.Tween;
  private nucleo: HTMLElement;
  private halo: HTMLElement;
  private burbuja: Burbuja | null = null;

  constructor(tam = 96, clase = '') {
    this.el = document.createElement('div');
    this.el.className = `orbe ${clase}`.trim();
    this.el.style.setProperty('--tam', `${tam}px`);
    this.el.setAttribute('aria-hidden', 'true');
    this.el.innerHTML = `<div class="orbe-halo"></div><div class="orbe-nucleo"><div class="orbe-remolino"></div><div class="orbe-brillo"></div></div>`;
    this.nucleo = this.el.querySelector('.orbe-nucleo')!;
    this.halo = this.el.querySelector('.orbe-halo')!;
    if (webglDisponible && !movimientoReducido()) {
      try {
        this.burbuja = new Burbuja(tam);
        this.el.classList.add('orbe-3d');
        this.el.append(this.burbuja.canvas);
      } catch { this.burbuja = null; }
    }
    this.respirar();
  }

  private get cuerpo(): HTMLElement { return this.burbuja ? this.burbuja.canvas : this.nucleo; }

  respirar() {
    this.respiracion?.kill();
    if (movimientoReducido()) return;
    gsap.set(this.cuerpo, { scale: 1 });
    this.respiracion = gsap.to(this.cuerpo, { scale: 1.04, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  /** Latido breve con cada palabra (evento boundary). */
  latir() {
    this.burbuja?.latir();
    if (movimientoReducido()) return;
    gsap.fromTo(this.halo, { scale: 1, opacity: 0.5 }, { scale: 1.25, opacity: 0, duration: 0.5, ease: 'power2.out', overwrite: true });
  }

  hablando(si: boolean) { this.el.classList.toggle('hablando', si); this.burbuja?.hablando(si); }

  destruir() {
    this.respiracion?.kill();
    gsap.killTweensOf([this.nucleo, this.halo, this.el, this.cuerpo]);
    this.burbuja?.destruir();
    this.el.remove();
  }
}
