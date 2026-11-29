import * as THREE from 'three';

/**
 * Burbuja del asistente en WebGL (referencia: «animacion burbuja ia ejemplo.mp4»).
 * - Esfera deformada en tiempo real con ruido simplex 3D (silueta líquida con 10–12 ondulaciones).
 * - Piel con brillo Fresnel violeta → lila/rosa en el borde y vetas de luz internas.
 * - Trama de puntos sobre la misma superficie (el «grano» punteado del vídeo).
 * - Reacciona a la voz: más amplitud mientras habla y un impulso con cada palabra.
 * Modo oscuro: mezcla aditiva (brilla como en el vídeo). Modo claro: mezcla normal para que no se lave.
 */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

/** Desplazamiento común a la piel y a los puntos: dos octavas de ruido, lentas y orgánicas. */
const DESPLAZA = /* glsl */ `
uniform float uTiempo; uniform float uAmp;
float desplaza(vec3 p){
  float t = uTiempo;
  float n = snoise(p * 1.45 + vec3(t * 0.32, t * 0.27, -t * 0.21)) * 0.85;
  n += snoise(p * 2.7 + vec3(-t * 0.45, t * 0.38, t * 0.3)) * 0.15;
  return n * uAmp;
}
vec3 desplazado(vec3 p){ vec3 d = normalize(p); return d * (1.0 + desplaza(d)); }`;

const VERT_PIEL = /* glsl */ `
${NOISE}
${DESPLAZA}
varying vec3 vNormal; varying vec3 vVista; varying vec3 vPos;
void main(){
  vec3 p = desplazado(position);
  // normal recalculada por diferencias finitas sobre la superficie deformada
  vec3 n = normalize(position);
  vec3 t = normalize(cross(n, abs(n.y) < 0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0)));
  vec3 b = cross(n, t);
  float e = 0.01;
  vec3 pt = desplazado(normalize(n + t * e)); vec3 pb = desplazado(normalize(n + b * e));
  vec3 nn = normalize(cross(pt - p, pb - p));
  if (dot(nn, n) < 0.0) nn = -nn;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * nn);
  vVista = normalize(-mv.xyz);
  vPos = p;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG_PIEL = /* glsl */ `
${NOISE}
uniform float uTiempo; uniform float uClaro; uniform float uEnergia; uniform float uPequeno;
uniform vec3 uNucleo; uniform vec3 uBorde; uniform vec3 uBrillo;
varying vec3 vNormal; varying vec3 vVista; varying vec3 vPos;
void main(){
  float ndv = abs(dot(normalize(vNormal), normalize(vVista)));
  float fres = pow(1.0 - ndv, mix(2.6, 1.7, uPequeno));
  float fresFino = pow(1.0 - ndv, mix(7.0, 4.0, uPequeno));
  // zonas del borde que se encienden y apagan (los destellos lila/rosa del vídeo)
  float zonas = smoothstep(0.05, 0.75, snoise(vPos * 1.8 + vec3(0.0, uTiempo * 0.4, uTiempo * 0.25)) * 0.5 + 0.5);
  // vetas internas: pliegues de luz suaves que fluyen
  float v = snoise(vPos * 2.6 + vec3(uTiempo * 0.18, -uTiempo * 0.22, uTiempo * 0.12));
  float vetas = smoothstep(0.62, 0.0, abs(v)) * 0.55;
  vec3 col = uNucleo * (0.75 + vetas * 1.1);
  col = mix(col, uBorde, fres);
  col += uBrillo * fresFino * (0.45 + zonas * 1.35) * (1.0 + uEnergia * 0.6) * (1.0 + uClaro * 0.5);
  col += uBorde * fres * uClaro * 0.35;
  float alfa = mix(0.42, mix(0.88, 0.62, uPequeno), uClaro) + vetas * 0.22 + fres * 0.95 + fresFino * 0.6;
  gl_FragColor = vec4(col, clamp(alfa, 0.0, 1.0));
}`;

const VERT_PUNTOS = /* glsl */ `
${NOISE}
${DESPLAZA}
uniform float uTam;
varying float vFres; varying float vFrente;
void main(){
  vec3 p = desplazado(position) * 0.995;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec3 n = normalize(normalMatrix * normalize(position));
  vFres = 1.0 - abs(dot(n, normalize(-mv.xyz)));
  vFrente = step(0.0, n.z);
  gl_PointSize = uTam;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG_PUNTOS = /* glsl */ `
uniform vec3 uPunto; uniform float uClaro;
varying float vFres; varying float vFrente;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.15, d) * (0.05 + vFres * 0.16) * mix(0.35, 1.0, vFrente);
  gl_FragColor = vec4(uPunto, a);
}`;

export const webglDisponible = (() => {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
})();

const PALETA = {
  oscuro: { nucleo: '#2A1680', borde: '#6A3BF5', brillo: '#E7B6FF', punto: '#9C86FF' },
  claro: { nucleo: '#2B1785', borde: '#7448FF', brillo: '#F2BDFF', punto: '#A58FFF' },
};

export class Burbuja {
  readonly canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private escena = new THREE.Scene();
  private camara = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  private grupo = new THREE.Group();
  private piel: THREE.ShaderMaterial;
  private puntos: THREE.ShaderMaterial;
  private reloj = new THREE.Clock();
  private raf = 0;
  private visible = true;
  private impulso = 0;
  private hablandoObj = 0;
  private hablandoAct = 0;
  private obs: IntersectionObserver;
  private obsModo: MutationObserver;
  private alVisibilidad = () => this.bucle();

  constructor(tam: number) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'burbuja-gl';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true, powerPreference: 'low-power', premultipliedAlpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    const lado = Math.round(tam * 1.5); // margen para la deformación y el brillo
    this.renderer.setSize(lado, lado, false);
    this.camara.position.set(0, 0, 4.6);

    const uniformesComunes = { uTiempo: { value: 0 }, uAmp: { value: 0.085 } };
    this.piel = new THREE.ShaderMaterial({
      vertexShader: VERT_PIEL, fragmentShader: FRAG_PIEL, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { ...uniformesComunes, uClaro: { value: 0 }, uEnergia: { value: 0 }, uPequeno: { value: tam < 90 ? 1 : 0 }, uNucleo: { value: new THREE.Color() }, uBorde: { value: new THREE.Color() }, uBrillo: { value: new THREE.Color() } },
    });
    this.puntos = new THREE.ShaderMaterial({
      vertexShader: VERT_PUNTOS, fragmentShader: FRAG_PUNTOS, transparent: true, depthWrite: false,
      uniforms: { uTiempo: this.piel.uniforms.uTiempo, uAmp: this.piel.uniforms.uAmp, uTam: { value: Math.max(1.1, tam / 120) * this.renderer.getPixelRatio() }, uPunto: { value: new THREE.Color() }, uClaro: this.piel.uniforms.uClaro },
    });
    const detalle = tam > 100 ? 64 : 40;
    this.grupo.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1, detalle), this.piel));
    // La trama de puntos solo aporta en tamaños grandes; en pequeño se vería como ruido.
    if (tam >= 90) this.grupo.add(new THREE.Points(new THREE.IcosahedronGeometry(1, tam > 120 ? 34 : 24), this.puntos));
    this.escena.add(this.grupo);
    this.aplicarModo();

    // Solo se anima cuando se ve y la pestaña está activa
    this.obs = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.bucle(); });
    this.obs.observe(this.canvas);
    this.obsModo = new MutationObserver(() => this.aplicarModo());
    this.obsModo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-modo'] });
    document.addEventListener('visibilitychange', this.alVisibilidad);
    this.bucle();
  }

  private aplicarModo() {
    const claro = document.documentElement.dataset.modo !== 'oscuro';
    const p = claro ? PALETA.claro : PALETA.oscuro;
    const u = this.piel.uniforms;
    (u.uNucleo.value as THREE.Color).set(p.nucleo);
    (u.uBorde.value as THREE.Color).set(p.borde);
    (u.uBrillo.value as THREE.Color).set(p.brillo);
    (this.puntos.uniforms.uPunto.value as THREE.Color).set(p.punto);
    u.uClaro.value = claro ? 1 : 0;
    const mezcla = claro ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.piel.blending = mezcla; this.puntos.blending = mezcla;
    this.piel.needsUpdate = true; this.puntos.needsUpdate = true;
  }

  private bucle() {
    cancelAnimationFrame(this.raf);
    if (!this.visible || document.hidden) return;
    const paso = () => {
      const dt = Math.min(this.reloj.getDelta(), 0.05);
      const u = this.piel.uniforms;
      this.hablandoAct += (this.hablandoObj - this.hablandoAct) * Math.min(1, dt * 4);
      this.impulso *= Math.pow(0.02, dt); // decae en ~0,5 s
      const velocidad = 1 + this.hablandoAct * 0.9 + this.impulso * 1.5;
      u.uTiempo.value += dt * velocidad;
      u.uAmp.value = 0.085 + this.hablandoAct * 0.045 + this.impulso * 0.06;
      u.uEnergia.value = this.hablandoAct * 0.6 + this.impulso;
      this.grupo.rotation.y += dt * 0.18;
      this.grupo.rotation.x = Math.sin(u.uTiempo.value * 0.21) * 0.25;
      this.renderer.render(this.escena, this.camara);
      this.raf = requestAnimationFrame(paso);
    };
    this.reloj.getDelta();
    this.raf = requestAnimationFrame(paso);
  }

  latir() { this.impulso = Math.min(1, this.impulso + 0.55); }
  hablando(si: boolean) { this.hablandoObj = si ? 1 : 0; }

  destruir() {
    cancelAnimationFrame(this.raf);
    this.obs.disconnect(); this.obsModo.disconnect();
    document.removeEventListener('visibilitychange', this.alVisibilidad);
    this.grupo.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); });
    this.piel.dispose(); this.puntos.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.canvas.remove();
  }
}
