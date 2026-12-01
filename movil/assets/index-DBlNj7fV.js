(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const rl={casi_seguro:"Casi seguro",muy_probable:"Muy probable",probable:"Probable",posible:"Posible"},Yf={paleta:"lavanda",modo:"auto",tamano:"M",voz:!0,voz_nombre:null,voz_velocidad:1,sonido:!0,volumen:.8,reducir_efectos:!1,modo_movil:!0,mostrar_anuladas:!1,filtro_origen:"ambas"},_c="oposita.";function vc(a,e){try{const t=localStorage.getItem(_c+a);return t?JSON.parse(t):e}catch{return e}}function In(a,e){try{return localStorage.setItem(_c+a,JSON.stringify(e)),!0}catch(t){return console.warn("No se pudo guardar en el navegador",a,t),!1}}class fo{constructor(e,t){this.clave=e,this.llave=t}async toArray(){return vc(this.clave,[])}async get(e){return(await this.toArray()).find(t=>this.llave&&t[this.llave]===e)}async put(e){const t=await this.toArray(),n=this.llave?t.findIndex(i=>i[this.llave]===e[this.llave]):-1;n>=0?t[n]=e:t.push(e),In(this.clave,t)}async add(e){const t=await this.toArray();t.push(e),In(this.clave,t)}async bulkPut(e){for(const t of e)await this.put(t)}async clear(){try{localStorage.removeItem(_c+this.clave)}catch{}}orderBy(e){const t=async()=>(await this.toArray()).sort((n,i)=>n[e]-i[e]);return{toArray:t,last:async()=>(await t()).at(-1),reverse:()=>({toArray:async()=>(await t()).reverse()})}}}const At={respuestas:new fo("respuestas"),sesiones:new fo("sesiones","id"),repeticion:new fo("repeticion","id_pregunta")};async function Wd(){return{...Yf,...vc("ajustes",{})}}async function Zf(a){In("ajustes",a)}const Kf={nombre:"",apellidos:"",foto:null},Jf=()=>xn().nombre.trim()!=="";function xn(){return{...Kf,...vc("perfil",{})}}function Os(a){return In("perfil",a)}async function Qf(){return(await At.respuestas.orderBy("fecha_hora").last())?.fecha_hora??null}async function ep(){const a={app:"oposita",version:2,exportado:new Date().toISOString(),perfil:xn(),ajustes:await Wd(),respuestas:await At.respuestas.toArray(),sesiones:await At.sesiones.toArray(),repeticion:await At.repeticion.toArray()};return new Blob([JSON.stringify(a)],{type:"application/json"})}async function tp(a){const e=JSON.parse(a);if(e?.app!=="oposita"||!Array.isArray(e.respuestas))throw new Error("El archivo no es una copia de progreso de esta app.");return In("respuestas",e.respuestas),In("sesiones",e.sesiones??[]),In("repeticion",e.repeticion??[]),e.perfil&&In("perfil",e.perfil),e.ajustes&&!Array.isArray(e.ajustes)&&In("ajustes",e.ajustes),{respuestas:e.respuestas.length,sesiones:(e.sesiones??[]).length}}async function qd(){await Promise.all([At.respuestas.clear(),At.sesiones.clear(),At.repeticion.clear()])}async function np(){await qd(),In("perfil",{nombre:"",apellidos:"",foto:null})}const cu=40.4168,ip=-3.7038,po=a=>a*Math.PI/180,ap=a=>a*180/Math.PI;function sl(a=new Date){const e=Date.UTC(a.getFullYear(),0,0),t=Math.floor((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-e)/864e5),n=2*Math.PI/365*(t-1),i=229.18*(75e-6+.001868*Math.cos(n)-.032077*Math.sin(n)-.014615*Math.cos(2*n)-.040849*Math.sin(2*n)),r=.006918-.399912*Math.cos(n)+.070257*Math.sin(n)-.006758*Math.cos(2*n)+907e-6*Math.sin(2*n)-.002697*Math.cos(3*n)+.00148*Math.sin(3*n),s=ap(Math.acos(Math.cos(po(90.833))/(Math.cos(po(cu))*Math.cos(r))-Math.tan(po(cu))*Math.tan(r))),o=c=>720-4*(ip+c)-i,l=c=>new Date(Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())+c*6e4);return{orto:l(o(s)),ocaso:l(o(-s))}}function rp(a=new Date){const{orto:e,ocaso:t}=sl(a);return a<e||a>=t}function sp(a=new Date){const{orto:e,ocaso:t}=sl(a),n=sl(new Date(a.getTime()+864e5)).orto,i=[e,t,n].filter(r=>r>a).sort((r,s)=>+r-+s)[0];return Math.max(6e4,+i-+a+1e3)}const op={A:"#F2785C",B:"#F5B841",C:"#6CC4A1",D:"#8B7CF6",E:"#5FA8E8",F:"#EC7FB0",G:"#9BC53D",H:"#56657A",P:"#C9A27A"};function lp(a,e=.15){const[t,n,i]=[1,3,5].map(m=>parseInt(a.slice(m,m+2),16)/255),r=Math.max(t,n,i),s=Math.min(t,n,i),o=(r+s)/2,l=r-s;let c=0,u=0;l&&(u=o>.5?l/(2-r-s):l/(r+s),c=r===t?(n-i)/l+(n<i?6:0):r===n?(i-t)/l+2:(t-n)/l+4,c/=6);const d=o*(1-e),h=d<.5?d*(1+u):d+u-d*u,f=2*d-h,_=m=>(m=(m+1)%1,m<1/6?f+(h-f)*6*m:m<1/2?h:m<2/3?f+(h-f)*(2/3-m)*6:f);return"#"+[_(c+1/3),_(c),_(c-1/3)].map(m=>Math.round(m*255).toString(16).padStart(2,"0")).join("")}let uu;const cp=new Set;function Ts(a){return a.modo==="auto"?rp()?"oscuro":"claro":a.modo}function jd(a){return a.modo_movil||window.matchMedia("(max-width: 899px)").matches}function xc(a){const e=document.documentElement,t=Ts(a),n=e.dataset.modo!==t;e.dataset.paleta=a.paleta,e.dataset.modo=t,e.dataset.tamano=a.tamano,e.dataset.efectos=a.reducir_efectos?"reducidos":"completos",e.dataset.movil=jd(a)?"si":"no";for(const[r,s]of Object.entries(op))e.style.setProperty(`--area-${r}`,t==="oscuro"?lp(s):s);const i=getComputedStyle(e).getPropertyValue("--fondo").trim();document.querySelector('meta[name="theme-color"]')?.setAttribute("content",i||"#F3F1FA"),window.clearTimeout(uu),a.modo==="auto"&&(uu=window.setTimeout(()=>xc(a),sp())),n&&cp.forEach(r=>r(t))}const up=["acierto","fallo","voltear","deslizar","rebobinar","objetivo","clic","carta"];let pn=null,na=null;const Xd=new Map;let Yd=!0,Zd=.8;function ol(){if(!pn){pn=new AudioContext,na=pn.createGain(),na.gain.value=Zd,na.connect(pn.destination);for(const a of up)fetch(`/oposita/movil/sonidos/${a}.mp3`).then(e=>e.arrayBuffer()).then(e=>pn.decodeAudioData(e)).then(e=>Xd.set(a,e)).catch(()=>{})}pn.state==="suspended"&&pn.resume().catch(()=>{})}function dp(){try{ol()}catch{}const a=()=>{ol(),window.removeEventListener("pointerdown",a),window.removeEventListener("keydown",a)};window.addEventListener("pointerdown",a),window.addEventListener("keydown",a)}function hp(a,e){Yd=a,Zd=e,na&&pn&&na.gain.setTargetAtTime(e,pn.currentTime,.05)}function Re(a,{volumen:e=1,tono:t=1}={}){if(!Yd)return;ol();const n=Xd.get(a);if(!pn||!na||!n)return;const i=pn.createBufferSource();i.buffer=n,i.playbackRate.value=t;const r=pn.createGain();r.gain.value=e,i.connect(r).connect(na),i.start()}const du=["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","diez","once","doce","trece","catorce","quince","dieciséis","diecisiete","dieciocho","diecinueve","veinte","veintiuno","veintidós","veintitrés","veinticuatro","veinticinco","veintiséis","veintisiete","veintiocho","veintinueve"],fp=["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"],pp=["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];function Mr(a){if(a<30)return du[a];if(a<100)return fp[Math.floor(a/10)]+(a%10?" y "+du[a%10]:"");if(a===100)return"cien";if(a<1e3)return pp[Math.floor(a/100)]+(a%100?" "+Mr(a%100):"");if(a<1e6){const e=Math.floor(a/1e3),t=a%1e3;return(e===1?"mil":Mr(e).replace(/uno$/,"un")+" mil")+(t?" "+Mr(t):"")}return String(a)}function bc(a){return a.replace(/\b(\d{1,4})\/(\d{4})\b/g,(e,t,n)=>`${Mr(+t)} de ${Mr(+n)}`).replace(/\bart(?:s)?\.\s?/gi,e=>/s\./i.test(e)?"artículos ":"artículo ").replace(/\bRDLeg\b|\bRDL\b/g,"Real Decreto Legislativo").replace(/\bRD\b/g,"Real Decreto").replace(/\bLO\b/g,"Ley Orgánica").replace(/\bCE\b/g,"Constitución Española").replace(/\bAGE\b/g,"Administración General del Estado").replace(/\bTREBEP\b|\bEBEP\b/g,"Estatuto Básico del Empleado Público").replace(/\bCCAA\b/g,"Comunidades Autónomas").replace(/\bUE\b/g,"Unión Europea").replace(/\bBOE\b/g,"B O E").replace(/\bODS\b/g,"Objetivos de Desarrollo Sostenible").replace(/\bCPS\b/g,"Comisión Permanente de Selección").replace(/\bnúm\.\s?/gi,"número ").replace(/\bapdo\.\s?/gi,"apartado ").replace(/\bCtrl\b/g,"Control").replace(/\bSupr\b/g,"Suprimir").replace(/\s*_\s*\?/g," … ?").replace(/(\d)\.(\d{3})\b/g,"$1$2").replace(/\s+/g," ").trim()}let zs=null,yc=!0,Bs=1,za=null;function Kd(){if(!("speechSynthesis"in window))return[];const a=speechSynthesis.getVoices().filter(t=>/^es(-|_)ES/i.test(t.lang)||t.lang==="es"),e=t=>(/natural/i.test(t.name)?100:0)+(/online/i.test(t.name)?20:0)+(/google/i.test(t.name)?10:0)+(/ximena|elvira|helena|laura|lucia|female|mujer/i.test(t.name)?3:0)+(/es-ES/i.test(t.lang)?5:0);return a.sort((t,n)=>e(n)-e(t))}const Qn="neural:";let ll=[],cl=null;function Sr(){return cl??=Promise.resolve(ll=[]),cl}function Mc(){return cl=null,Sr()}async function mp(a,e){const t=await fetch(`/api/voz/subir?archivo=${encodeURIComponent(a.name)}&nombre=${encodeURIComponent(e)}`,{method:"POST",body:a});if(!t.ok)throw new Error(await t.text()||"No se pudo instalar la voz.");const n=await t.json();return await Mc(),n}async function gp(a){const e=await fetch(`/api/voz/subir?id=${encodeURIComponent(a)}`,{method:"DELETE"});if(!e.ok)throw new Error(await e.text());await Mc()}const _p=["kokoro-dora","kokoro-santa","kokoro-alex","piper-sharvard-f","piper-davefx","piper-sharvard-m"];function Jd(){if(za&&!za.startsWith(Qn))return null;const a=za?.slice(Qn.length);return ll.find(e=>e.id===a)??_p.map(e=>ll.find(t=>t.id===e)).find(Boolean)??null}let An=null,Er=null,ul=null,dl=0,Cr=0;class Qd extends Error{}function vp(){An??=new AudioContext,An.state==="suspended"&&An.resume().catch(()=>{})}if(typeof window<"u")for(const a of["pointerdown","keydown"])window.addEventListener(a,vp,{capture:!0,passive:!0});const pa=new Map;function eh(a,e){const t=`${e}|${Bs}|${a}`;let n=pa.get(t);return n||(n=fetch("/api/voz",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({texto:a,voz:e,velocidad:Bs})}).then(i=>{if(!i.ok)throw new Error("voz "+i.status);return i.arrayBuffer()}),n.catch(()=>pa.delete(t)),pa.set(t,n),pa.size>60&&pa.delete(pa.keys().next().value)),n}function xp(a){const e=yc?Jd():null;e&&a.trim()&&eh(bc(a),e.id).catch(()=>{})}function bp(){ul?.abort(),ul=null,cancelAnimationFrame(dl);try{Er?.stop()}catch{}Er=null}async function yp(a,e,t){const n=new AbortController;if(ul=n,An??=new AudioContext,An.state==="suspended"&&(await Promise.race([An.resume().catch(()=>{}),new Promise(h=>setTimeout(h,350))]),An.state!=="running"))throw new Qd;if(n.signal.aborted)return;const i=await eh(bc(a),e.id);if(n.signal.aborted)return;const r=await An.decodeAudioData(i.slice(0));if(n.signal.aborted)return;const s=An.createBufferSource();s.buffer=r;const o=An.createAnalyser();o.fftSize=512,s.connect(o),o.connect(An.destination),Er=s;const l=new Float32Array(o.fftSize);let c=0,u=0;const d=()=>{o.getFloatTimeDomainData(l);let h=0;for(const m of l)h+=m*m;const f=Math.sqrt(h/l.length),_=performance.now();f>.04&&f>c*1.35&&_-u>140&&(u=_,t.onPalabra?.()),c=c*.8+f*.2,dl=requestAnimationFrame(d)};await new Promise(h=>{s.onended=()=>{cancelAnimationFrame(dl),Er===s&&(Er=null),h()},n.signal.addEventListener("abort",()=>h()),t.onInicio?.(),s.start(),d()})}function hl(){const a=Kd();zs=za&&a.find(e=>e.name===za)||a[0]||null}function Mp(a,e,t){yc=a,za=e,Bs=t,hl(),a||Nt()}function Sp(){const a="speechSynthesis"in window?new Promise(e=>{if(hl(),zs)return e();const t=setTimeout(e,1500);speechSynthesis.addEventListener("voiceschanged",()=>{hl(),clearTimeout(t),e()},{once:!0})}):Promise.resolve();return Promise.all([a,Sr()]).then(()=>{})}function Nt(){Cr++,bp(),"speechSynthesis"in window&&speechSynthesis.cancel()}function si(a,e={}){if(!yc||!a.trim())return e.onFin?.(),Promise.resolve();Nt();const t=Cr,n=Jd();return n?yp(a,n,e).catch(i=>{if(!(i instanceof Qd||t!==Cr))return hu(a,{...e,onFin:void 0},t)}).finally(()=>e.onFin?.()):hu(a,e,t)}function hu(a,{onPalabra:e,onInicio:t,onFin:n},i=Cr){return new Promise(r=>{if(!("speechSynthesis"in window))return n?.(),r();const s=new SpeechSynthesisUtterance(bc(a));s.lang="es-ES",zs&&(s.voice=zs),s.rate=Bs,s.pitch=1;let o=!1;const l=()=>{o||(o=!0,n?.(),r())};s.onstart=()=>t?.(),s.onboundary=c=>{(c.name==="word"||c.name===void 0)&&e?.()},s.onend=l,s.onerror=l,setTimeout(()=>{i===Cr?speechSynthesis.speak(s):l()},60),setTimeout(l,4e3+a.length*140)})}const Oe={ajustes:null,datos:null,oposicion:"aux-c2"},fl=new Set,Ep=a=>(fl.add(a),()=>fl.delete(a));function th(a){xc(a),hp(a.sonido,a.volumen),Mp(a.voz,a.voz_nombre,a.voz_velocidad)}async function Tp(a){Oe.ajustes={...Oe.ajustes,...a},th(Oe.ajustes),fl.forEach(e=>e(Oe.ajustes)),await Zf(Oe.ajustes)}let mo;function ii(a){const e=document.getElementById("app");typeof mo=="function"&&mo(),e.replaceChildren(),mo=a(e)}const Ap="modulepreload",wp=function(a){return"/oposita/movil/"+a},fu={},to=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let s=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");i=s(t.map(c=>{if(c=wp(c),c in fu)return;fu[c]=!0;const u=c.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const h=document.createElement("link");if(h.rel=u?"stylesheet":Ap,u||(h.as="script"),h.crossOrigin="",h.href=c,l&&h.setAttribute("nonce",l),document.head.appendChild(h),u)return new Promise((f,_)=>{h.addEventListener("load",f),h.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return i.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};function ei(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function nh(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var on={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Rr={duration:.5,overwrite:!1,delay:0},Sc,Lt,mt,_n=1e8,ot=1/_n,pl=Math.PI*2,Cp=pl/4,Rp=0,ih=Math.sqrt,Pp=Math.cos,Lp=Math.sin,Pt=function(e){return typeof e=="string"},bt=function(e){return typeof e=="function"},ci=function(e){return typeof e=="number"},Ec=function(e){return typeof e>"u"},Hn=function(e){return typeof e=="object"},$t=function(e){return e!==!1},Tc=function(){return typeof window<"u"},Qr=function(e){return bt(e)||Pt(e)},ah=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ot=Array.isArray,Dp=/random\([^)]+\)/g,Ip=/,\s*/g,pu=/(?:-?\.?\d|\.)+/gi,rh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Na=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,go=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,sh=/[+-]=-?[.\d]+/,Up=/[^,'"\[\]\s]+/gi,Np=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,_t,Ln,ml,Ac,ln={},ks={},oh,lh=function(e){return(ks=qa(e,ln))&&Kt},wc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Pr=function(e,t){return!t&&console.warn(e)},ch=function(e,t){return e&&(ln[e]=t)&&ks&&(ks[e]=t)||ln},Lr=function(){return 0},Fp={suppressEvents:!0,isStart:!0,kill:!1},As={suppressEvents:!0,kill:!1},Op={suppressEvents:!0},Cc={},Ai=[],gl={},uh,tn={},_o={},mu=30,ws=[],Rc="",Pc=function(e){var t=e[0],n,i;if(Hn(t)||bt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ws.length;i--&&!ws[i].targetTest(t););n=ws[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Dh(e[i],n)))||e.splice(i,1);return e},ia=function(e){return e._gsap||Pc(vn(e))[0]._gsap},dh=function(e,t,n){return(n=e[t])&&bt(n)?e[t]():Ec(n)&&e.getAttribute&&e.getAttribute(t)||n},Wt=function(e,t){return(e=e.split(",")).forEach(t)||e},yt=function(e){return Math.round(e*1e5)/1e5||0},gt=function(e){return Math.round(e*1e7)/1e7||0},Ba=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},zp=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Vs=function(){var e=Ai.length,t=Ai.slice(0),n,i;for(gl={},Ai.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Lc=function(e){return!!(e._initted||e._startAt||e.add)},hh=function(e,t,n,i){Ai.length&&!Lt&&Vs(),e.render(t,n,!!(Lt&&t<0&&Lc(e))),Ai.length&&!Lt&&Vs()},fh=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Up).length<2?t:Pt(e)?e.trim():e},ph=function(e){return e},cn=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Bp=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},qa=function(e,t){for(var n in t)e[n]=t[n];return e},gu=function a(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Hn(t[n])?a(e[n]||(e[n]={}),t[n]):t[n]);return e},Hs=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Tr=function(e){var t=e.parent||_t,n=e.keyframes?Bp(Ot(e.keyframes)):cn;if($t(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},kp=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},mh=function(e,t,n,i,r){var s=e[i],o;if(r)for(o=t[r];s&&s[r]>o;)s=s._prev;return s?(t._next=s._next,s._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=s,t.parent=t._dp=e,t},no=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,s=t._next;r?r._next=s:e[n]===t&&(e[n]=s),s?s._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Li=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},aa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Vp=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},_l=function(e,t,n,i){return e._startAt&&(Lt?e._startAt.revert(As):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Hp=function a(e){return!e||e._ts&&a(e.parent)},_u=function(e){return e._repeat?ja(e._tTime,e=e.duration()+e._rDelay)*e:0},ja=function(e,t){var n=Math.floor(e=gt(e/t));return e&&n===e?n-1:n},Gs=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},io=function(e){return e._end=gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||ot)||0))},ao=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),io(e),n._dirty||aa(n,e)),e},gh=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Gs(e.rawTime(),t),(!t._dur||Hr(0,t.totalDuration(),n)-t._tTime>ot)&&t.render(n,!0)),aa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-ot}},Un=function(e,t,n,i){return t.parent&&Li(t),t._start=gt((ci(n)?n:!n&&$s(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==_t?fn(e,n,t):e._time)+t._delay),t._end=gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),mh(e,t,"_first","_last",e._sort?"_start":0),$s(t)||(e._recent=t),i||gh(e,t),e._ts<0&&ao(e,e._tTime),e},_h=function(e,t){return(ln.ScrollTrigger||wc("scrollTrigger",t))&&ln.ScrollTrigger.create(t,e)},vh=function(e,t,n,i,r){if(Ic(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Lt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&uh!==nn.frame)return Ai.push(e),e._lazy=[r,i],1},Gp=function a(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||a(t))},$s=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},$p=function(e,t,n,i){var r=e.ratio,s=t<0||!t&&(!e._start&&Gp(e)&&!(!e._initted&&$s(e))||(e._ts<0||e._dp._ts<0)&&!$s(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=Hr(0,e._tDur,t),u=ja(l,o),e._yoyo&&u&1&&(s=1-s),u!==ja(e._tTime,o)&&(r=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==r||Lt||i||e._zTime===ot||!t&&e._zTime){if(!e._initted&&vh(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?ot:0),n||(n=t&&!d),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,c=e._pt;c;)c.r(s,c.d),c=c._next;t<0&&_l(e,t,n,!0),e._onUpdate&&!n&&rn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&rn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===s&&(s&&Li(e,1),!n&&!Lt&&(rn(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Wp=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Xa=function(e,t,n,i){var r=e._repeat,s=gt(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=s/e._dur),e._dur=s,e._tDur=r?r<0?1e10:gt(s*(r+1)+e._rDelay*r):s,o>0&&!i&&ao(e,e._tTime=e._tDur*o),e.parent&&io(e),n||aa(e.parent,e),e},vu=function(e){return e instanceof Gt?aa(e):Xa(e,e._dur)},qp={_start:0,endTime:Lr,totalDuration:Lr},fn=function a(e,t,n){var i=e.labels,r=e._recent||qp,s=e.duration()>=_n?r.endTime(!1):e._dur,o,l,c;return Pt(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=s),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Ot(n)?n[0]:n).totalDuration()),o>1?a(e,t.substr(0,o-1),n)+l:s+l)):t==null?s:+t},Ar=function(e,t,n){var i=ci(t[1]),r=(i?2:1)+(e<2?0:1),s=t[r],o,l;if(i&&(s.duration=t[1]),s.parent=n,e){for(o=s,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=$t(l.vars.inherit)&&l.parent;s.immediateRender=$t(o.immediateRender),e<2?s.runBackwards=1:s.startAt=t[r-1]}return new Tt(t[0],s,t[r+1])},Fi=function(e,t){return e||e===0?t(e):t},Hr=function(e,t,n){return n<e?e:n>t?t:n},Ft=function(e,t){return!Pt(e)||!(t=Np.exec(e))?"":t[1]},jp=function(e,t,n){return Fi(n,function(i){return Hr(e,t,i)})},vl=[].slice,xh=function(e,t){return e&&Hn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Hn(e[0]))&&!e.nodeType&&e!==Ln},Xp=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Pt(i)&&!t||xh(i,1)?(r=n).push.apply(r,vn(i)):n.push(i)})||n},vn=function(e,t,n){return mt&&!t&&mt.selector?mt.selector(e):Pt(e)&&!n&&(ml||!Ya())?vl.call((t||Ac).querySelectorAll(e),0):Ot(e)?Xp(e,n):xh(e)?vl.call(e,0):e?[e]:[]},xl=function(e){return e=vn(e)[0]||Pr("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vn(t,n.querySelectorAll?n:n===e?Pr("Invalid scope")||Ac.createElement("div"):e)}},bh=function(e){return e.sort(function(){return .5-Math.random()})},yh=function(e){if(bt(e))return e;var t=Hn(e)?e:{each:e},n=ra(t.ease),i=t.from||0,r=parseFloat(t.base)||0,s={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return Pt(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,_){var m=(_||t).length,g=s[m],p,y,b,v,T,C,A,R,M;if(!g){if(M=t.grid==="auto"?0:(t.grid||[1,_n])[1],!M){for(A=-_n;A<(A=_[M++].getBoundingClientRect().left)&&M<m;);M<m&&M--}for(g=s[m]=[],p=l?Math.min(M,m)*u-.5:i%M,y=M===_n?0:l?m*d/M-.5:i/M|0,A=0,R=_n,C=0;C<m;C++)b=C%M-p,v=y-(C/M|0),g[C]=T=c?Math.abs(c==="y"?v:b):ih(b*b+v*v),T>A&&(A=T),T<R&&(R=T);i==="random"&&bh(g),g.max=A-R,g.min=R,g.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(M>m?m-1:c?c==="y"?m/M:M:Math.max(M,m/M))||0)*(i==="edges"?-1:1),g.b=m<0?r-m:r,g.u=Ft(t.amount||t.each)||0,n=n&&m<0?om(n):n}return m=(g[h]-g.min)/g.max||0,gt(g.b+(n?n(m):m)*g.v)+g.u}},bl=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=gt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ci(n)?0:Ft(n))}},Mh=function(e,t){var n=Ot(e),i,r;return!n&&Hn(e)&&(i=n=e.radius||_n,e.values?(e=vn(e.values),(r=!ci(e[0]))&&(i*=i)):e=bl(e.increment)),Fi(t,n?bt(e)?function(s){return r=e(s),Math.abs(r-s)<=i?r:s}:function(s){for(var o=parseFloat(r?s.x:s),l=parseFloat(r?s.y:0),c=_n,u=0,d=e.length,h,f;d--;)r?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:s,r||u===s||ci(s)?u:u+Ft(s)}:bl(e))},Sh=function(e,t,n,i){return Fi(Ot(e)?!t:n===!0?!!(n=0):!i,function(){return Ot(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Yp=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,s){return s(r)},i)}},Zp=function(e,t){return function(n){return e(parseFloat(n))+(t||Ft(n))}},Kp=function(e,t,n){return Th(e,t,0,1,n)},Eh=function(e,t,n){return Fi(n,function(i){return e[~~t(i)]})},Jp=function a(e,t,n){var i=t-e;return Ot(e)?Eh(e,a(0,e.length),t):Fi(n,function(r){return(i+(r-e)%i)%i+e})},Qp=function a(e,t,n){var i=t-e,r=i*2;return Ot(e)?Eh(e,a(0,e.length-1),t):Fi(n,function(s){return s=(r+(s-e)%r)%r||0,e+(s>i?r-s:s)})},Dr=function(e){return e.replace(Dp,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Ip);return Sh(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Th=function(e,t,n,i,r){var s=t-e,o=i-n;return Fi(r,function(l){return n+((l-e)/s*o||0)})},em=function a(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var s=Pt(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),s)e={p:e},t={p:t};else if(Ot(e)&&!Ot(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(a(e[c-1],e[c]));d--,r=function(_){_*=d;var m=Math.min(h,~~_);return u[m](_-m)},n=t}else i||(e=qa(Ot(e)?[]:{},e));if(!u){for(l in t)Dc.call(o,e,l,"get",t[l]);r=function(_){return Fc(_,o)||(s?e.p:e)}}}return Fi(n,r)},xu=function(e,t,n){var i=e.labels,r=_n,s,o,l;for(s in i)o=i[s]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=s,r=o);return l},rn=function(e,t,n){var i=e.vars,r=i[t],s=mt,o=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ai.length&&Vs(),o&&(mt=o),u=l?r.apply(c,l):r.call(c),mt=s,u},_r=function(e){return Li(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Lt),e.progress()<1&&rn(e,"onInterrupt"),e},Fa,Ah=[],wh=function(e){if(e)if(e=!e.name&&e.default||e,Tc()||e.headless){var t=e.name,n=bt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Lr,render:Fc,add:Dc,kill:_m,modifier:gm,rawVars:0},s={targetTest:0,get:0,getSetter:Nc,aliases:{},register:0};if(Ya(),e!==i){if(tn[t])return;cn(i,cn(Hs(e,r),s)),qa(i.prototype,qa(r,Hs(e,s))),tn[i.prop=t]=i,e.targetTest&&(ws.push(i),Cc[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}ch(t,i),e.register&&e.register(Kt,i,qt)}else Ah.push(e)},ut=255,vr={aqua:[0,ut,ut],lime:[0,ut,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ut],navy:[0,0,128],white:[ut,ut,ut],olive:[128,128,0],yellow:[ut,ut,0],orange:[ut,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ut,0,0],pink:[ut,192,203],cyan:[0,ut,ut],transparent:[ut,ut,ut,0]},vo=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*ut+.5|0},Ch=function(e,t,n){var i=e?ci(e)?[e>>16,e>>8&ut,e&ut]:0:vr.black,r,s,o,l,c,u,d,h,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vr[e])i=vr[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),s=e.charAt(2),o=e.charAt(3),e="#"+r+r+s+s+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&ut,i&ut,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&ut,e&ut]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(pu),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,s=u<=.5?u*(c+1):u+c-u*c,r=u*2-s,i.length>3&&(i[3]*=1),i[0]=vo(l+1/3,r,s),i[1]=vo(l,r,s),i[2]=vo(l-1/3,r,s);else if(~e.indexOf("="))return i=e.match(rh),n&&i.length<4&&(i[3]=1),i}else i=e.match(pu)||vr.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/ut,s=i[1]/ut,o=i[2]/ut,d=Math.max(r,s,o),h=Math.min(r,s,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===r?(s-o)/f+(s<o?6:0):d===s?(o-r)/f+2:(r-s)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Rh=function(e){var t=[],n=[],i=-1;return e.split(wi).forEach(function(r){var s=r.match(Na)||[];t.push.apply(t,s),n.push(i+=s.length+1)}),t.c=n,t},bu=function(e,t,n){var i="",r=(e+i).match(wi),s=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!r)return e;if(r=r.map(function(h){return(h=Ch(h,t,1))&&s+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Rh(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(wi,"1").split(Na),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||s+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(wi),d=c.length-1;o<d;o++)i+=c[o]+r[o];return i+c[d]},wi=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vr)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),tm=/hsl[a]?\(/,Ph=function(e){var t=e.join(" "),n;if(wi.lastIndex=0,wi.test(t))return n=tm.test(t),e[1]=bu(e[1],n),e[0]=bu(e[0],n,Rh(e[1])),!0},Ir,nn=(function(){var a=Date.now,e=500,t=33,n=a(),i=n,r=1e3/240,s=r,o=[],l,c,u,d,h,f,_=function m(g){var p=a()-i,y=g===!0,b,v,T,C;if((p>e||p<0)&&(n+=p-t),i+=p,T=i-n,b=T-s,(b>0||y)&&(C=++d.frame,h=T-d.time*1e3,d.time=T=T/1e3,s+=b+(b>=r?0:r-b),v=1),y||(l=c(m)),v)for(f=0;f<o.length;f++)o[f](T,h,C,g)};return d={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){oh&&(!ml&&Tc()&&(Ln=ml=window,Ac=Ln.document||{},ln.gsap=Kt,(Ln.gsapVersions||(Ln.gsapVersions=[])).push(Kt.version),lh(ks||Ln.GreenSockGlobals||!Ln.gsap&&Ln||{}),Ah.forEach(wh)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(g){return setTimeout(g,s-d.time*1e3+1|0)},Ir=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ir=0,c=Lr},lagSmoothing:function(g,p){e=g||1/0,t=Math.min(p||33,e)},fps:function(g){r=1e3/(g||240),s=d.time*1e3+r},add:function(g,p,y){var b=p?function(v,T,C,A){g(v,T,C,A),d.remove(b)}:g;return d.remove(g),o[y?"unshift":"push"](b),Ya(),b},remove:function(g,p){~(p=o.indexOf(g))&&o.splice(p,1)&&f>=p&&f--},_listeners:o},d})(),Ya=function(){return!Ir&&nn.wake()},Ye={},nm=/^[\d.\-M][\d.\-,\s]/,im=/["']/g,am=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,s=n.length,o,l,c;r<s;r++)l=n[r],o=r!==s-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(im,"").trim():+c,i=l.substr(o+1).trim();return t},rm=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},sm=function(e){var t=(e+"").split("("),n=Ye[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[am(t[1])]:rm(e).split(",").map(fh)):Ye._CE&&nm.test(e)?Ye._CE("",e):n},om=function(e){return function(t){return 1-e(1-t)}},ra=function(e,t){return e&&(bt(e)?e:Ye[e]||sm(e))||t},ha=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},s;return Wt(e,function(o){Ye[o]=ln[o]=r,Ye[s=o.toLowerCase()]=n;for(var l in r)Ye[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ye[o+"."+l]=r[l]}),r},Lh=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},xo=function a(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),s=r/pl*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*Lp((u-s)*r)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Lh(o);return r=pl/r,l.config=function(c,u){return a(e,c,u)},l},bo=function a(e,t){t===void 0&&(t=1.70158);var n=function(s){return s?--s*s*((t+1)*s+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Lh(n);return i.config=function(r){return a(e,r)},i};Wt("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var t=e<5?e+1:e;ha(a+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Ye.Linear.easeNone=Ye.none=Ye.Linear.easeIn;ha("Elastic",xo("in"),xo("out"),xo());(function(a,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?a*o*o:o<n?a*Math.pow(o-1.5/e,2)+.75:o<i?a*(o-=2.25/e)*o+.9375:a*Math.pow(o-2.625/e,2)+.984375};ha("Bounce",function(s){return 1-r(1-s)},r)})(7.5625,2.75);ha("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});ha("Circ",function(a){return-(ih(1-a*a)-1)});ha("Sine",function(a){return a===1?1:-Pp(a*Cp)+1});ha("Back",bo("in"),bo("out"),bo());Ye.SteppedEase=Ye.steps=ln.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,s=1-ot;return function(o){return((i*Hr(0,s,o)|0)+r)*n}}};Rr.ease=Ye["quad.out"];Wt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return Rc+=a+","+a+"Params,"});var Dh=function(e,t){this.id=Rp++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:dh,this.set=t?t.getSetter:Nc},Ur=(function(){function a(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Xa(this,+t.duration,1,1),this.data=t.data,mt&&(this._ctx=mt,mt.data.push(this)),Ir||nn.wake()}var e=a.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Xa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ya(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(ao(this,n),!r._dp||r.parent||gh(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Un(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ot||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),hh(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+_u(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+_u(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?ja(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-ot?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Gs(this.parent._time,this):this._tTime,s=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ot?0:this._rts;var o=this.totalDuration();return(s!==this._rts<0||r>0&&r<o)&&this.totalTime(Hr(-Math.abs(this._delay),o,r),i!==!1),io(this),Vp(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ya(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ot,s;if(r)for(this._tTime-=ot,s=this._first;s;){if(!s._dur&&s._zTime<0&&s._ts&&s._start<=i+ot){r=!1;break}s=s._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=gt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Un(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+($t(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Gs(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Op);var i=Lt;return Lt=n,Lc(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Lt=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,vu(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,vu(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(fn(this,n),$t(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,$t(i)),this._dur||(this._zTime=-ot),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ot:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ot,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ot)},e.eventCallback=function(n,i,r){var s=this.vars;return arguments.length>1?(i?(s[n]=i,r&&(s[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete s[n],this):s[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(s){var o=bt(n)?n:ph,l=function(){var u=i.then;i.then=null,r&&r(),bt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),s(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){_r(this)},a})();cn(Ur.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ot,_prom:0,_ps:!1,_rts:1});var Gt=(function(a){nh(e,a);function e(n,i){var r;return n===void 0&&(n={}),r=a.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=$t(n.sortChildren),_t&&Un(n.parent||_t,ei(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&_h(ei(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,s){return Ar(0,arguments,this),this},t.from=function(i,r,s){return Ar(1,arguments,this),this},t.fromTo=function(i,r,s,o){return Ar(2,arguments,this),this},t.set=function(i,r,s){return r.duration=0,r.parent=this,Tr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Tt(i,r,fn(this,s),1),this},t.call=function(i,r,s){return Un(this,Tt.delayedCall(0,i,r),s)},t.staggerTo=function(i,r,s,o,l,c,u){return s.duration=r,s.stagger=s.stagger||o,s.onComplete=c,s.onCompleteParams=u,s.parent=this,new Tt(i,s,fn(this,l)),this},t.staggerFrom=function(i,r,s,o,l,c,u){return s.runBackwards=1,Tr(s).immediateRender=$t(s.immediateRender),this.staggerTo(i,r,s,o,l,c,u)},t.staggerFromTo=function(i,r,s,o,l,c,u,d){return o.startAt=s,Tr(o).immediateRender=$t(o.immediateRender),this.staggerTo(i,r,o,l,c,u,d)},t.render=function(i,r,s){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:gt(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,_,m,g,p,y,b,v,T,C,A;if(this!==_t&&u>l&&i>=0&&(u=l),u!==this._tTime||s||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,v=this._start,b=this._ts,p=!b,d&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(C=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,r,s);if(h=gt(u%g),u===l?(m=this._repeat,h=c):(T=gt(u/g),m=~~T,m&&m===T&&(h=c,m--),h>c&&(h=c)),T=ja(this._tTime,g),!o&&this._tTime&&T!==m&&this._tTime-T*g-this._dur<=0&&(T=m),C&&m&1&&(h=c-h,A=1),m!==T&&!this._lock){var R=C&&T&1,M=R===(C&&m&1);if(m<T&&(R=!R),o=R?0:u%c?c:u,this._lock=1,this.render(o||(A?0:gt(m*g)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&rn(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,T=m),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,o=R?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Wp(this,gt(o),gt(h)),y&&(u-=h-(h=y._start))),this._tTime=u,this._time=h,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!T&&(rn(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||h>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,s),h!==this._time||!this._ts&&!p){y=0,_&&(u+=this._zTime=-ot);break}}f=_}else{f=this._last;for(var S=i<0?i:h;f;){if(_=f._prev,(f._act||S<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,r,s||Lt&&Lc(f)),h!==this._time||!this._ts&&!p){y=0,_&&(u+=this._zTime=S?-ot:ot);break}}f=_}}if(y&&!r&&(this.pause(),y.render(h>=o?0:-ot)._zTime=h>=o?1:-1,this._ts))return this._start=v,io(this),this.render(i,r,s);this._onUpdate&&!r&&rn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Li(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(rn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var s=this;if(ci(r)||(r=fn(this,r,i)),!(i instanceof Ur)){if(Ot(i))return i.forEach(function(o){return s.add(o,r)}),this;if(Pt(i))return this.addLabel(i,r);if(bt(i))i=Tt.delayedCall(0,i);else return this}return this!==i?Un(this,i,r):this},t.getChildren=function(i,r,s,o){i===void 0&&(i=!0),r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=-_n);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Tt?r&&l.push(c):(s&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,s)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),s=r.length;s--;)if(r[s].vars.id===i)return r[s]},t.remove=function(i){return Pt(i)?this.removeLabel(i):bt(i)?this.killTweensOf(i):(i.parent===this&&no(this,i),i===this._recent&&(this._recent=this._last),aa(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gt(nn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=fn(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,s){var o=Tt.delayedCall(0,r||Lr,s);return o.data="isPause",this._hasPause=1,Un(this,o,fn(this,i))},t.removePause=function(i){var r=this._first;for(i=fn(this,i);r;)r._start===i&&r.data==="isPause"&&Li(r),r=r._next},t.killTweensOf=function(i,r,s){for(var o=this.getTweensOf(i,s),l=o.length;l--;)Si!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var s=[],o=vn(i),l=this._first,c=ci(r),u;l;)l instanceof Tt?zp(l._targets,o)&&(c?(!Si||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&s.push(l):(u=l.getTweensOf(o,r)).length&&s.push.apply(s,u),l=l._next;return s},t.tweenTo=function(i,r){r=r||{};var s=this,o=fn(s,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,_=Tt.to(s,cn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale())||ot,onStart:function(){if(s.pause(),!f){var g=r.duration||Math.abs((o-(c&&"time"in c?c.time:s._time))/s.timeScale());_._dur!==g&&Xa(_,g,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,d||[])}},r));return h?_.render(0):_},t.tweenFromTo=function(i,r,s){return this.tweenTo(r,cn({startAt:{time:fn(this,i)}},s))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),xu(this,fn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),xu(this,fn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ot)},t.shiftChildren=function(i,r,s){s===void 0&&(s=0);var o=this._first,l=this.labels,c;for(i=gt(i);o;)o._start>=s&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=s&&(l[c]+=i);return aa(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return a.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,s;r;)s=r._next,this.remove(r),r=s;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),aa(this)},t.totalDuration=function(i){var r=0,s=this,o=s._last,l=_n,c,u,d;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-i:i));if(s._dirty){for(d=s.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&s._sort&&o._ts&&!s._lock?(s._lock=1,Un(s,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!d&&!s._dp||d&&d.smoothChildTiming)&&(s._start+=gt(u/s._ts),s._time-=u,s._tTime-=u),s.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Xa(s,s===_t&&s._time>r?s._time:r,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(i){if(_t._ts&&(hh(_t,Gs(i,_t)),uh=nn.frame),nn.frame>=mu){mu+=on.autoSleep||120;var r=_t._first;if((!r||!r._ts)&&on.autoSleep&&nn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||nn.sleep()}}},e})(Ur);cn(Gt.prototype,{_lock:0,_hasPause:0,_forcing:0});var lm=function(e,t,n,i,r,s,o){var l=new qt(this._pt,e,t,0,1,Oh,null,r),c=0,u=0,d,h,f,_,m,g,p,y;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=Dr(i)),s&&(y=[n,i],s(y,e,t),n=y[0],i=y[1]),h=n.match(go)||[];d=go.exec(i);)_=d[0],m=i.substring(c,d.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),_!==h[u++]&&(g=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:g,c:_.charAt(1)==="="?Ba(g,_)-g:parseFloat(_)-g,m:f&&f<4?Math.round:0},c=go.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(sh.test(i)||p)&&(l.e=0),this._pt=l,l},Dc=function(e,t,n,i,r,s,o,l,c,u){bt(i)&&(i=i(r||0,e,s));var d=e[t],h=n!=="get"?n:bt(d)?c?e[t.indexOf("set")||!bt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=bt(d)?c?fm:Nh:Uc,_;if(Pt(i)&&(~i.indexOf("random(")&&(i=Dr(i)),i.charAt(1)==="="&&(_=Ba(h,i)+(Ft(h)||0),(_||_===0)&&(i=_))),!u||h!==i||yl)return!isNaN(h*i)&&i!==""?(_=new qt(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?mm:Fh,0,f),c&&(_.fp=c),o&&_.modifier(o,this,e),this._pt=_):(!d&&!(t in e)&&wc(t,i),lm.call(this,e,t,h,i,f,l||on.stringFilter,c))},cm=function(e,t,n,i,r){if(bt(e)&&(e=wr(e,r,t,n,i)),!Hn(e)||e.style&&e.nodeType||Ot(e)||ah(e))return Pt(e)?wr(e,r,t,n,i):e;var s={},o;for(o in e)s[o]=wr(e[o],r,t,n,i);return s},Ih=function(e,t,n,i,r,s){var o,l,c,u;if(tn[e]&&(o=new tn[e]).init(r,o.rawVars?t[e]:cm(t[e],i,r,s,n),n,i,s)!==!1&&(n._pt=l=new qt(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==Fa))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Si,yl,Ic=function a(e,t,n){var i=e.vars,r=i.ease,s=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,_=e._dur,m=e._startAt,g=e._targets,p=e.parent,y=p&&p.data==="nested"?p.vars.targets:g,b=e._overwrite==="auto"&&!Sc,v=e.timeline,T=i.easeReverse||d,C,A,R,M,S,D,$,I,V,q,Y,k,H;if(v&&(!h||!r)&&(r="none"),e._ease=ra(r,Rr.ease),e._rEase=T&&(ra(T)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||h&&!i.stagger){if(I=g[0]?ia(g[0]).harness:0,k=I&&i[I.prop],C=Hs(i,Cc),m&&(m._zTime<0&&m.progress(1),t<0&&u&&o&&!f?m.render(-1,!0):m.revert(u&&_?As:Fp),m._lazy=0),s){if(Li(e._startAt=Tt.set(g,cn({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!m&&$t(l),startAt:null,delay:0,onUpdate:c&&function(){return rn(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Lt||!o&&!f)&&e._startAt.revert(As),o&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!m){if(t&&(o=!1),R=cn({overwrite:!1,data:"isFromStart",lazy:o&&!m&&$t(l),immediateRender:o,stagger:0,parent:p},C),k&&(R[I.prop]=k),Li(e._startAt=Tt.set(g,R)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Lt?e._startAt.revert(As):e._startAt.render(-1,!0)),e._zTime=t,!o)a(e._startAt,ot,ot);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&$t(l)||l&&!_,A=0;A<g.length;A++){if(S=g[A],$=S._gsap||Pc(g)[A]._gsap,e._ptLookup[A]=q={},gl[$.id]&&Ai.length&&Vs(),Y=y===g?A:y.indexOf(S),I&&(V=new I).init(S,k||C,e,Y,y)!==!1&&(e._pt=M=new qt(e._pt,S,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(ae){q[ae]=M}),V.priority&&(D=1)),!I||k)for(R in C)tn[R]&&(V=Ih(R,C,e,Y,S,y))?V.priority&&(D=1):q[R]=M=Dc.call(e,S,R,"get",C[R],Y,y,0,i.stringFilter);e._op&&e._op[A]&&e.kill(S,e._op[A]),b&&e._pt&&(Si=e,_t.killTweensOf(S,q,e.globalTime(t)),H=!e.parent,Si=0),e._pt&&l&&(gl[$.id]=1)}D&&zh(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!H,h&&t<=0&&v.render(_n,!0,!0)},um=function(e,t,n,i,r,s,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return yl=1,e.vars[t]="+=0",Ic(e,o),yl=0,l?Pr(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+s*u.c,u.c=n-u.s,d.e&&(d.e=yt(n)+Ft(d.e)),d.b&&(d.b=u.s+Ft(d.b))},dm=function(e,t){var n=e[0]?ia(e[0]).harness:0,i=n&&n.aliases,r,s,o,l;if(!i)return t;r=qa({},t);for(s in i)if(s in r)for(l=i[s].split(","),o=l.length;o--;)r[l[o]]=r[s];return r},hm=function(e,t,n,i){var r=t.ease||i||"power1.inOut",s,o;if(Ot(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:r})});else for(s in t)o=n[s]||(n[s]=[]),s==="ease"||o.push({t:parseFloat(e),v:t[s],e:r})},wr=function(e,t,n,i,r){return bt(e)?e.call(t,n,i,r):Pt(e)&&~e.indexOf("random(")?Dr(e):e},Ws=Rc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Uh={};Wt(Ws+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Uh[a]=1});Ws=Ws.split(",");var Tt=(function(a){nh(e,a);function e(n,i,r,s){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=a.call(this,s?i:Tr(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,_=l.keyframes,m=l.defaults,g=l.scrollTrigger,p=i.parent||_t,y=(Ot(n)||ah(n)?ci(n[0]):"length"in i)?[n]:vn(n),b,v,T,C,A,R,M,S;if(o._targets=y.length?Pc(y):Pr("GSAP target "+n+" not found. https://gsap.com",!on.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,_||h||Qr(c)||Qr(u)){i=o.vars;var D=i.easeReverse||i.yoyoEase;if(b=o.timeline=new Gt({data:"nested",defaults:m||{},targets:p&&p.data==="nested"?p.vars.targets:y}),b.kill(),b.parent=b._dp=ei(o),b._start=0,h||Qr(c)||Qr(u)){if(C=y.length,M=h&&yh(h),Hn(h))for(A in h)~Ws.indexOf(A)&&(S||(S={}),S[A]=h[A]);for(v=0;v<C;v++)T=Hs(i,Uh),T.stagger=0,D&&(T.easeReverse=D),S&&qa(T,S),R=y[v],T.duration=+wr(c,ei(o),v,R,y),T.delay=(+wr(u,ei(o),v,R,y)||0)-o._delay,!h&&C===1&&T.delay&&(o._delay=u=T.delay,o._start+=u,T.delay=0),b.to(R,T,M?M(v,R,y):0),b._ease=Ye.none;b.duration()?c=u=0:o.timeline=0}else if(_){Tr(cn(b.vars.defaults,{ease:"none"})),b._ease=ra(_.ease||i.ease||"none");var $=0,I,V,q;if(Ot(_))_.forEach(function(Y){return b.to(y,Y,">")}),b.duration();else{T={};for(A in _)A==="ease"||A==="easeEach"||hm(A,_[A],T,_.easeEach);for(A in T)for(I=T[A].sort(function(Y,k){return Y.t-k.t}),$=0,v=0;v<I.length;v++)V=I[v],q={ease:V.e,duration:(V.t-(v?I[v-1].t:0))/100*c},q[A]=V.v,b.to(y,q,$),$+=q.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return f===!0&&!Sc&&(Si=ei(o),_t.killTweensOf(y),Si=0),Un(p,ei(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!_&&o._start===gt(p._time)&&$t(d)&&Hp(ei(o))&&p.data!=="nested")&&(o._tTime=-ot,o.render(Math.max(0,-u)||0)),g&&_h(ei(o),g),o}var t=e.prototype;return t.render=function(i,r,s){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-ot&&!u?l:i<ot?0:i,h,f,_,m,g,p,y,b;if(!c)$p(this,i,r,s);else if(d!==this._tTime||!i||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,b=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+i,r,s);if(h=gt(d%m),d===l?(_=this._repeat,h=c):(g=gt(d/m),_=~~g,_&&_===g?(h=c,_--):h>c&&(h=c)),p=this._yoyo&&_&1,p&&(h=c-h),g=ja(this._tTime,m),h===o&&!s&&this._initted&&_===g)return this._tTime=d,this;_!==g&&this.vars.repeatRefresh&&!p&&!this._lock&&h!==m&&this._initted&&(this._lock=s=1,this.render(gt(m*_),!0).invalidate()._lock=0)}if(!this._initted){if(vh(this,u?i:h,s,r,d))return this._tTime=0,this;if(o!==this._time&&!(s&&this.vars.repeatRefresh&&_!==g))return this;if(c!==this._dur)return this.render(i,r,s)}if(this._rEase){var v=h<o;if(v!==this._inv){var T=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(h/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!g&&(rn(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(h/this._dur),r,s)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&_l(this,i,r,s),rn(this,"onUpdate")),this._repeat&&_!==g&&this.vars.onRepeat&&!r&&this.parent&&rn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&_l(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Li(this,1),!r&&!(u&&!o)&&(d||o||p)&&(rn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,s,o,l){Ir||nn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Ic(this,c),u=this._ease(c/this._dur),um(this,i,r,s,o,u,c,l)?this.resetTo(i,r,s,o,1):(ao(this,0),this.parent||mh(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?_r(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Lt),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Si&&Si.vars.overwrite!==!0)._first||_r(this),this.parent&&s!==this.timeline.totalDuration()&&Xa(this,this._dur*this.timeline._tDur/s,0,1),this}var o=this._targets,l=i?vn(i):o,c=this._ptLookup,u=this._pt,d,h,f,_,m,g,p;if((!r||r==="all")&&kp(o,l))return r==="all"&&(this._pt=0),_r(this);for(d=this._op=this._op||[],r!=="all"&&(Pt(r)&&(m={},Wt(r,function(y){return m[y]=1}),r=m),r=dm(o,r)),p=o.length;p--;)if(~l.indexOf(o[p])){h=c[p],r==="all"?(d[p]=r,_=h,f={}):(f=d[p]=d[p]||{},_=r);for(m in _)g=h&&h[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&no(this,g,"_pt"),delete h[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&u&&_r(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Ar(1,arguments)},e.delayedCall=function(i,r,s,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:o})},e.fromTo=function(i,r,s){return Ar(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,s){return _t.killTweensOf(i,r,s)},e})(Ur);cn(Tt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wt("staggerTo,staggerFrom,staggerFromTo",function(a){Tt[a]=function(){var e=new Gt,t=vl.call(arguments,0);return t.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,t)}});var Uc=function(e,t,n){return e[t]=n},Nh=function(e,t,n){return e[t](n)},fm=function(e,t,n,i){return e[t](i.fp,n)},pm=function(e,t,n){return e.setAttribute(t,n)},Nc=function(e,t){return bt(e[t])?Nh:Ec(e[t])&&e.setAttribute?pm:Uc},Fh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},mm=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Oh=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Fc=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},gm=function(e,t,n,i){for(var r=this._pt,s;r;)s=r._next,r.p===i&&r.modifier(e,t,n),r=s},_m=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?no(this,t,"_pt"):t.dep||(n=1),t=i;return!n},vm=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},zh=function(e){for(var t=e._pt,n,i,r,s;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:s)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:s=t,t=n}e._pt=r},qt=(function(){function a(t,n,i,r,s,o,l,c,u){this.t=n,this.s=r,this.c=s,this.p=i,this.r=o||Fh,this.d=l||this,this.set=c||Uc,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=a.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=vm,this.m=n,this.mt=r,this.tween=i},a})();Wt(Rc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Cc[a]=1});ln.TweenMax=ln.TweenLite=Tt;ln.TimelineLite=ln.TimelineMax=Gt;_t=new Gt({sortChildren:!1,defaults:Rr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});on.stringFilter=Ph;var sa=[],Cs={},xm=[],yu=0,bm=0,yo=function(e){return(Cs[e]||xm).map(function(t){return t()})},Nr=function(){var e=Date.now(),t=[];e-yu>2&&(yo("matchMediaInit"),sa.forEach(function(n){var i=n.queries,r=n.conditions,s,o,l,c;for(o in i)s=Ln.matchMedia(i[o]).matches,s&&(l=1),s!==r[o]&&(r[o]=s,c=1);c&&(n.revert(),l&&t.push(n))}),yo("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),yu=e,yo("matchMedia"))},Bh=(function(){function a(t,n){this.selector=n&&xl(n),this.data=[],this._r=[],this.isReverted=!1,this.id=bm++,t&&this.add(t)}var e=a.prototype;return e.add=function(n,i,r){bt(n)&&(r=i,i=n,n=bt);var s=this,o=function(){var c=mt,u=s.selector,d;return c&&c!==s&&c.data.push(s),r&&(s.selector=xl(r)),mt=s,d=i.apply(s,arguments),bt(d)&&s._r.push(d),mt=c,s.selector=u,s.isReverted=!1,d};return s.last=o,n===bt?o(s,function(l){return s.add(null,l)}):n?s[n]=o:o},e.ignore=function(n){var i=mt;mt=null,n(this),mt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof Tt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Gt?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Tt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var s=sa.length;s--;)sa[s].id===this.id&&sa.splice(s,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Nr):o.removeEventListener("change",Nr)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},a})(),ym=(function(){function a(t){this.contexts=[],this.scope=t,mt&&mt.data.push(this)}var e=a.prototype;return e.add=function(n,i,r){Hn(n)||(n={matches:n});var s=new Bh(0,r||this.scope),o=s.conditions={},l,c,u;mt&&!s.selector&&(s.selector=mt.selector),this.contexts.push(s),i=s.add("onMatch",i),s.queries=n;for(c in n)c==="all"?u=1:(l=Ln.matchMedia(n[c]),l&&(sa.indexOf(s)<0&&sa.push(s),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Nr):l.addEventListener("change",Nr),(s._mqs||(s._mqs=[])).push(l)));return u&&i(s,function(d){return s.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),qs={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return wh(i)})},timeline:function(e){return new Gt(e)},getTweensOf:function(e,t){return _t.getTweensOf(e,t)},getProperty:function(e,t,n,i){Pt(e)&&(e=vn(e)[0]);var r=ia(e||{}).get,s=n?ph:fh;return n==="native"&&(n=""),e&&(t?s((tn[t]&&tn[t].get||r)(e,t,n,i)):function(o,l,c){return s((tn[o]&&tn[o].get||r)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=vn(e),e.length>1){var i=e.map(function(u){return Kt.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var s=tn[t],o=ia(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=s?function(u){var d=new s;Fa._pt=0,d.init(e,n?u+n:u,Fa,0,[e]),d.render(1,d),Fa._pt&&Fc(1,Fa)}:o.set(e,l);return s?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,r=Kt.to(e,cn((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),s=function(l,c,u){return r.resetTo(t,l,c,u)};return s.tween=r,s},isTweening:function(e){return _t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ra(e.ease,Rr.ease)),gu(Rr,e||{})},config:function(e){return gu(on,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,s=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!tn[o]&&!ln[o]&&Pr(t+" effect requires "+o+" plugin.")}),_o[t]=function(o,l,c){return n(vn(o),cn(l||{},r),c)},s&&(Gt.prototype[t]=function(o,l,c){return this.add(_o[t](o,Hn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Ye[e]=ra(t)},parseEase:function(e,t){return arguments.length?ra(e,t):Ye},getById:function(e){return _t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Gt(e),i,r;for(n.smoothChildTiming=$t(e.smoothChildTiming),_t.remove(n),n._dp=0,n._time=n._tTime=_t._time,i=_t._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Tt&&i.vars.onComplete===i._targets[0]))&&Un(n,i,i._start-i._delay),i=r;return Un(_t,n,0),n},context:function(e,t){return e?new Bh(e,t):mt},matchMedia:function(e){return new ym(e)},matchMediaRefresh:function(){return sa.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Nr()},addEventListener:function(e,t){var n=Cs[e]||(Cs[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Cs[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Jp,wrapYoyo:Qp,distribute:yh,random:Sh,snap:Mh,normalize:Kp,getUnit:Ft,clamp:jp,splitColor:Ch,toArray:vn,selector:xl,mapRange:Th,pipe:Yp,unitize:Zp,interpolate:em,shuffle:bh},install:lh,effects:_o,ticker:nn,updateRoot:Gt.updateRoot,plugins:tn,globalTimeline:_t,core:{PropTween:qt,globals:ch,Tween:Tt,Timeline:Gt,Animation:Ur,getCache:ia,_removeLinkedListItem:no,reverting:function(){return Lt},context:function(e){return e&&mt&&(mt.data.push(e),e._ctx=mt),mt},suppressOverwrites:function(e){return Sc=e}}};Wt("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return qs[a]=Tt[a]});nn.add(Gt.updateRoot);Fa=qs.to({},{duration:0});var Mm=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Sm=function(e,t){var n=e._targets,i,r,s;for(i in t)for(r=n.length;r--;)s=e._ptLookup[r][i],s&&(s=s.d)&&(s._pt&&(s=Mm(s,i)),s&&s.modifier&&s.modifier(t[i],e,n[r],i))},Mo=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,s){s._onInit=function(o){var l,c;if(Pt(r)&&(l={},Wt(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Sm(o,r)}}}},Kt=qs.registerPlugin({name:"attr",init:function(e,t,n,i,r){var s,o,l;this.tween=n;for(s in t)l=e.getAttribute(s)||"",o=this.add(e,"setAttribute",(l||0)+"",t[s],i,r,0,0,s),o.op=s,o.b=l,this._props.push(s)},render:function(e,t){for(var n=t._pt;n;)Lt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Mo("roundProps",bl),Mo("modifiers"),Mo("snap",Mh))||qs;Tt.version=Gt.version=Kt.version="3.15.1";oh=1;Tc()&&Ya();Ye.Power0;Ye.Power1;Ye.Power2;Ye.Power3;Ye.Power4;Ye.Linear;Ye.Quad;Ye.Cubic;Ye.Quart;Ye.Quint;Ye.Strong;Ye.Elastic;Ye.Back;Ye.SteppedEase;Ye.Bounce;Ye.Sine;Ye.Expo;Ye.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mu,Ei,ka,Oc,Ji,Su,zc,Em=function(){return typeof window<"u"},ui={},qi=180/Math.PI,Va=Math.PI/180,ma=Math.atan2,Eu=1e8,Bc=/([A-Z])/g,Tm=/(left|right|width|margin|padding|x)/i,Am=/[\s,\(]\S/,Fn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ml=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},wm=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Cm=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Rm=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Pm=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},kh=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vh=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Lm=function(e,t,n){return e.style[t]=n},Dm=function(e,t,n){return e.style.setProperty(t,n)},Im=function(e,t,n){return e._gsap[t]=n},Um=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Nm=function(e,t,n,i,r){var s=e._gsap;s.scaleX=s.scaleY=n,s.renderTransform(r,s)},Fm=function(e,t,n,i,r){var s=e._gsap;s[t]=n,s.renderTransform(r,s)},vt="transform",jt=vt+"Origin",Om=function a(e,t){var n=this,i=this.target,r=i.style,s=i._gsap;if(e in ui&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Fn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=ti(i,o)}):this.tfm[e]=s.x?s[e]:ti(i,e),e===jt&&(this.tfm.zOrigin=s.zOrigin);else return Fn.transform.split(",").forEach(function(o){return a.call(n,o,t)});if(this.props.indexOf(vt)>=0)return;s.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(jt,t,"")),e=vt}(r||t)&&this.props.push(e,t,r[e])},Hh=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},zm=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,s;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Bc,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)i[s]=this.tfm[s];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=zc(),(!r||!r.isStart)&&!n[vt]&&(Hh(n),i.zOrigin&&n[jt]&&(n[jt]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Gh=function(e,t){var n={target:e,props:[],revert:zm,save:Om};return e._gsap||Kt.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},$h,Sl=function(e,t){var n=Ei.createElementNS?Ei.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ei.createElement(e);return n&&n.style?n:Ei.createElement(e)},sn=function a(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Bc,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&a(e,Za(t)||t,1)||""},Tu="O,Moz,ms,Ms,Webkit".split(","),Za=function(e,t,n){var i=t||Ji,r=i.style,s=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(Tu[s]+e in r););return s<0?null:(s===3?"ms":s>=0?Tu[s]:"")+e},El=function(){Em()&&window.document&&(Mu=window,Ei=Mu.document,ka=Ei.documentElement,Ji=Sl("div")||{style:{}},Sl("div"),vt=Za(vt),jt=vt+"Origin",Ji.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$h=!!Za("perspective"),zc=Kt.core.reverting,Oc=1)},Au=function(e){var t=e.ownerSVGElement,n=Sl("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),ka.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),ka.removeChild(n),r},wu=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Wh=function(e){var t,n;try{t=e.getBBox()}catch{t=Au(e),n=1}return t&&(t.width||t.height)||n||(t=Au(e)),t&&!t.width&&!t.x&&!t.y?{x:+wu(e,["x","cx","x1"])||0,y:+wu(e,["y","cy","y1"])||0,width:0,height:0}:t},qh=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Wh(e))},Di=function(e,t){if(t){var n=e.style,i;t in ui&&t!==jt&&(t=vt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Bc,"-$1").toLowerCase())):n.removeAttribute(t)}},Ti=function(e,t,n,i,r,s){var o=new qt(e._pt,t,n,0,1,s?Vh:kh);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},Cu={deg:1,rad:1,turn:1},Bm={grid:1,flex:1},Ii=function a(e,t,n,i){var r=parseFloat(n)||0,s=(n+"").trim().substr((r+"").length)||"px",o=Ji.style,l=Tm.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",_,m,g,p;if(i===s||!r||Cu[i]||Cu[s])return r;if(s!=="px"&&!h&&(r=a(e,t,n,"px")),p=e.getCTM&&qh(e),(f||s==="%")&&(ui[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],yt(f?r/_*d:r/100*_);if(o[l?"width":"height"]=d+(h?s:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===Ei||!m.appendChild)&&(m=Ei.body),g=m._gsap,g&&f&&g.width&&l&&g.time===nn.time&&!g.uncache)return yt(r/g.width*d);if(f&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+i,_=e[u],y?e.style[t]=y:Di(e,t)}else(f||s==="%")&&!Bm[sn(m,"display")]&&(o.position=sn(e,"position")),m===e&&(o.position="static"),m.appendChild(Ji),_=Ji[u],m.removeChild(Ji),o.position="absolute";return l&&f&&(g=ia(m),g.time=nn.time,g.width=m[u]),yt(h?_*r/d:_&&r?d/_*r:0)},ti=function(e,t,n,i){var r;return Oc||El(),t in Fn&&t!=="transform"&&(t=Fn[t],~t.indexOf(",")&&(t=t.split(",")[0])),ui[t]&&t!=="transform"?(r=Or(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Xs(sn(e,jt))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=js[t]&&js[t](e,t,n)||sn(e,t)||dh(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Ii(e,t,r,n)+n:r},km=function(e,t,n,i){if(!n||n==="none"){var r=Za(t,e,1),s=r&&sn(e,r,1);s&&s!==n?(t=r,n=s):t==="borderColor"&&(n=sn(e,"borderTopColor"))}var o=new qt(this._pt,e.style,t,0,1,Oh),l=0,c=0,u,d,h,f,_,m,g,p,y,b,v,T;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=sn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=sn(e,t)||i,m?e.style[t]=m:Di(e,t)),u=[n,i],Ph(u),n=u[0],i=u[1],h=n.match(Na)||[],T=i.match(Na)||[],T.length){for(;d=Na.exec(i);)g=d[0],y=i.substring(l,d.index),_?_=(_+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(_=1),g!==(m=h[c++]||"")&&(f=parseFloat(m)||0,v=m.substr((f+"").length),g.charAt(1)==="="&&(g=Ba(f,g)+v),p=parseFloat(g),b=g.substr((p+"").length),l=Na.lastIndex-b.length,b||(b=b||on.units[t]||v,l===i.length&&(i+=b,o.e+=b)),v!==b&&(f=Ii(e,t,m,b)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:f,c:p-f,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?Vh:kh;return sh.test(i)&&(o.e=0),this._pt=o,o},Ru={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Vm=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Ru[n]||n,t[1]=Ru[i]||i,t.join(" ")},Hm=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,s=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],ui[o]&&(l=1,o=o==="transformOrigin"?jt:vt),Di(n,o);l&&(Di(n,vt),s&&(s.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Or(n,1),s.uncache=1,Hh(i)))}},js={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var s=e._pt=new qt(e._pt,t,n,0,0,Hm);return s.u=i,s.pr=-10,s.tween=r,e._props.push(n),1}}},Fr=[1,0,0,1,0,0],jh={},Xh=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Pu=function(e){var t=sn(e,vt);return Xh(t)?Fr:t.substr(7).match(rh).map(yt)},kc=function(e,t){var n=e._gsap||ia(e),i=e.style,r=Pu(e),s,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Fr:r):(r===Fr&&!e.offsetParent&&e!==ka&&!n.svg&&(l=i.display,i.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ka.appendChild(e)),r=Pu(e),l?i.display=l:Di(e,"display"),c&&(o?s.insertBefore(e,o):s?s.appendChild(e):ka.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Tl=function(e,t,n,i,r,s){var o=e._gsap,l=r||kc(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],_=l[1],m=l[2],g=l[3],p=l[4],y=l[5],b=t.split(" "),v=parseFloat(b[0])||0,T=parseFloat(b[1])||0,C,A,R,M;n?l!==Fr&&(A=f*g-_*m)&&(R=v*(g/A)+T*(-m/A)+(m*y-g*p)/A,M=v*(-_/A)+T*(f/A)-(f*y-_*p)/A,v=R,T=M):(C=Wh(e),v=C.x+(~b[0].indexOf("%")?v/100*C.width:v),T=C.y+(~(b[1]||b[0]).indexOf("%")?T/100*C.height:T)),i||i!==!1&&o.smooth?(p=v-c,y=T-u,o.xOffset=d+(p*f+y*m)-p,o.yOffset=h+(p*_+y*g)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=T,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[jt]="0px 0px",s&&(Ti(s,o,"xOrigin",c,v),Ti(s,o,"yOrigin",u,T),Ti(s,o,"xOffset",d,o.xOffset),Ti(s,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+T)},Or=function(e,t){var n=e._gsap||new Dh(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,s="px",o="deg",l=getComputedStyle(e),c=sn(e,jt)||"0",u,d,h,f,_,m,g,p,y,b,v,T,C,A,R,M,S,D,$,I,V,q,Y,k,H,ae,le,be,Ne,$e,Z,ie;return u=d=h=m=g=p=y=b=v=0,f=_=1,n.svg=!!(e.getCTM&&qh(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[vt]!=="none"?l[vt]:"")),i.scale=i.rotate=i.translate="none"),A=kc(e,n.svg),n.svg&&(n.uncache?(H=e.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Tl(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,A)),T=n.xOrigin||0,C=n.yOrigin||0,A!==Fr&&(D=A[0],$=A[1],I=A[2],V=A[3],u=q=A[4],d=Y=A[5],A.length===6?(f=Math.sqrt(D*D+$*$),_=Math.sqrt(V*V+I*I),m=D||$?ma($,D)*qi:0,y=I||V?ma(I,V)*qi+m:0,y&&(_*=Math.abs(Math.cos(y*Va))),n.svg&&(u-=T-(T*D+C*I),d-=C-(T*$+C*V))):(ie=A[6],$e=A[7],le=A[8],be=A[9],Ne=A[10],Z=A[11],u=A[12],d=A[13],h=A[14],R=ma(ie,Ne),g=R*qi,R&&(M=Math.cos(-R),S=Math.sin(-R),k=q*M+le*S,H=Y*M+be*S,ae=ie*M+Ne*S,le=q*-S+le*M,be=Y*-S+be*M,Ne=ie*-S+Ne*M,Z=$e*-S+Z*M,q=k,Y=H,ie=ae),R=ma(-I,Ne),p=R*qi,R&&(M=Math.cos(-R),S=Math.sin(-R),k=D*M-le*S,H=$*M-be*S,ae=I*M-Ne*S,Z=V*S+Z*M,D=k,$=H,I=ae),R=ma($,D),m=R*qi,R&&(M=Math.cos(R),S=Math.sin(R),k=D*M+$*S,H=q*M+Y*S,$=$*M-D*S,Y=Y*M-q*S,D=k,q=H),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,p=180-p),f=yt(Math.sqrt(D*D+$*$+I*I)),_=yt(Math.sqrt(Y*Y+ie*ie)),R=ma(q,Y),y=Math.abs(R)>2e-4?R*qi:0,v=Z?1/(Z<0?-Z:Z):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Xh(sn(e,vt)),k&&e.setAttribute("transform",k))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=m<=0?180:-180,m+=m<=0?180:-180):(_*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+s,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+s,n.z=h+s,n.scaleX=yt(f),n.scaleY=yt(_),n.rotation=yt(m)+o,n.rotationX=yt(g)+o,n.rotationY=yt(p)+o,n.skewX=y+o,n.skewY=b+o,n.transformPerspective=v+s,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[jt]=Xs(c)),n.xOffset=n.yOffset=0,n.force3D=on.force3D,n.renderTransform=n.svg?$m:$h?Yh:Gm,n.uncache=0,n},Xs=function(e){return(e=e.split(" "))[0]+" "+e[1]},So=function(e,t,n){var i=Ft(t);return yt(parseFloat(t)+parseFloat(Ii(e,"x",n+"px",i)))+i},Gm=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Yh(e,t)},zi="0deg",cr="0px",Bi=") ",Yh=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,s=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,_=n.scaleX,m=n.scaleY,g=n.transformPerspective,p=n.force3D,y=n.target,b=n.zOrigin,v="",T=p==="auto"&&e&&e!==1||p===!0;if(b&&(d!==zi||u!==zi)){var C=parseFloat(u)*Va,A=Math.sin(C),R=Math.cos(C),M;C=parseFloat(d)*Va,M=Math.cos(C),s=So(y,s,A*M*-b),o=So(y,o,-Math.sin(C)*-b),l=So(y,l,R*M*-b+b)}g!==cr&&(v+="perspective("+g+Bi),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(T||s!==cr||o!==cr||l!==cr)&&(v+=l!==cr||T?"translate3d("+s+", "+o+", "+l+") ":"translate("+s+", "+o+Bi),c!==zi&&(v+="rotate("+c+Bi),u!==zi&&(v+="rotateY("+u+Bi),d!==zi&&(v+="rotateX("+d+Bi),(h!==zi||f!==zi)&&(v+="skew("+h+", "+f+Bi),(_!==1||m!==1)&&(v+="scale("+_+", "+m+Bi),y.style[vt]=v||"translate(0, 0)"},$m=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,s=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,_=n.xOrigin,m=n.yOrigin,g=n.xOffset,p=n.yOffset,y=n.forceCSS,b=parseFloat(s),v=parseFloat(o),T,C,A,R,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Va,c*=Va,T=Math.cos(l)*d,C=Math.sin(l)*d,A=Math.sin(l-c)*-h,R=Math.cos(l-c)*h,c&&(u*=Va,M=Math.tan(c-u),M=Math.sqrt(1+M*M),A*=M,R*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),T*=M,C*=M)),T=yt(T),C=yt(C),A=yt(A),R=yt(R)):(T=d,R=h,C=A=0),(b&&!~(s+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(b=Ii(f,"x",s,"px"),v=Ii(f,"y",o,"px")),(_||m||g||p)&&(b=yt(b+_-(_*T+m*A)+g),v=yt(v+m-(_*C+m*R)+p)),(i||r)&&(M=f.getBBox(),b=yt(b+i/100*M.width),v=yt(v+r/100*M.height)),M="matrix("+T+","+C+","+A+","+R+","+b+","+v+")",f.setAttribute("transform",M),y&&(f.style[vt]=M)},Wm=function(e,t,n,i,r){var s=360,o=Pt(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?qi:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(c%=s,c!==c%(s/2)&&(c+=c<0?s:-s)),d==="cw"&&c<0?c=(c+s*Eu)%s-~~(c/s)*s:d==="ccw"&&c>0&&(c=(c-s*Eu)%s-~~(c/s)*s)),e._pt=h=new qt(e._pt,t,n,i,c,wm),h.e=u,h.u="deg",e._props.push(n),h},Lu=function(e,t){for(var n in t)e[n]=t[n];return e},qm=function(e,t,n){var i=Lu({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",s=n.style,o,l,c,u,d,h,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),s[vt]=t,o=Or(n,1),Di(n,vt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[vt],s[vt]=t,o=Or(n,1),s[vt]=c);for(l in ui)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(f=Ft(c),_=Ft(u),d=f!==_?Ii(n,l,c,_):parseFloat(c),h=parseFloat(u),e._pt=new qt(e._pt,o,l,d,h-d,Ml),e._pt.u=_||0,e._props.push(l));Lu(o,i)};Wt("padding,margin,Width,Radius",function(a,e){var t="Top",n="Right",i="Bottom",r="Left",s=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?a+o:"border"+o+a});js[e>1?"border"+a:a]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=s.map(function(_){return ti(o,_,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},s.forEach(function(_,m){return f[_]=h[m]=h[m]||h[(m-1)/2|0]}),o.init(l,f,d)}});var Zh={name:"css",register:El,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var s=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,_,m,g,p,y,b,v,T,C,A,R,M;Oc||El(),this.styles=this.styles||Gh(e),R=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(u=t[m],!(tn[m]&&Ih(m,t,n,i,e,r)))){if(f=typeof u,_=js[m],f==="function"&&(u=u.call(n,i,e,r),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Dr(u)),_)_(this,e,m,u,n)&&(A=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(m)+"").trim(),u+="",wi.lastIndex=0,wi.test(c)||(g=Ft(c),p=Ft(u),p?g!==p&&(c=Ii(e,m,c,p)+p):g&&(u+=g)),this.add(o,"setProperty",c,u,i,r,0,0,m),s.push(m),R.push(m,0,o[m]);else if(f!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,e,r):l[m],Pt(c)&&~c.indexOf("random(")&&(c=Dr(c)),Ft(c+"")||c==="auto"||(c+=on.units[m]||Ft(ti(e,m))||""),(c+"").charAt(1)==="="&&(c=ti(e,m))):c=ti(e,m),h=parseFloat(c),y=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),m in Fn&&(m==="autoAlpha"&&(h===1&&ti(e,"visibility")==="hidden"&&d&&(h=0),R.push("visibility",0,o.visibility),Ti(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),m!=="scale"&&m!=="transform"&&(m=Fn[m],~m.indexOf(",")&&(m=m.split(",")[0]))),b=m in ui,b){if(this.styles.save(m),M=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=sn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=u,u=sn(e,"perspective"),S?e.style.perspective=S:Di(e,"perspective")}d=parseFloat(u)}if(v||(T=e._gsap,T.renderTransform&&!t.parseTransform||Or(e,t.parseTransform),C=t.smoothOrigin!==!1&&T.smooth,v=this._pt=new qt(this._pt,o,vt,0,1,T.renderTransform,T,0,-1),v.dep=1),m==="scale")this._pt=new qt(this._pt,T,"scaleY",T.scaleY,(y?Ba(T.scaleY,y+d):d)-T.scaleY||0,Ml),this._pt.u=0,s.push("scaleY",m),m+="X";else if(m==="transformOrigin"){R.push(jt,0,o[jt]),u=Vm(u),T.svg?Tl(e,u,0,C,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==T.zOrigin&&Ti(this,T,"zOrigin",T.zOrigin,p),Ti(this,o,m,Xs(c),Xs(u)));continue}else if(m==="svgOrigin"){Tl(e,u,1,C,0,this);continue}else if(m in jh){Wm(this,T,m,h,y?Ba(h,y+u):u);continue}else if(m==="smoothOrigin"){Ti(this,T,"smooth",T.smooth,u);continue}else if(m==="force3D"){T[m]=u;continue}else if(m==="transform"){qm(this,u,e);continue}}else m in o||(m=Za(m)||m);if(b||(d||d===0)&&(h||h===0)&&!Am.test(u)&&m in o)g=(c+"").substr((h+"").length),d||(d=0),p=Ft(u)||(m in on.units?on.units[m]:g),g!==p&&(h=Ii(e,m,c,p)),this._pt=new qt(this._pt,b?T:o,m,h,(y?Ba(h,y+d):d)-h,!b&&(p==="px"||m==="zIndex")&&t.autoRound!==!1?Pm:Ml),this._pt.u=p||0,b&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=Rm):g!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Cm);else if(m in o)km.call(this,e,m,c,y?y+u:u);else if(m in e)this.add(e,m,c||e[m],y?y+u:u,i,r);else if(m!=="parseTransform"){wc(m,u);continue}b||(m in o?R.push(m,0,o[m]):typeof e[m]=="function"?R.push(m,2,e[m]()):R.push(m,1,c||e[m])),s.push(m)}}A&&zh(this)},render:function(e,t){if(t.tween._time||!zc())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ti,aliases:Fn,getSetter:function(e,t,n){var i=Fn[t];return i&&i.indexOf(",")<0&&(t=i),t in ui&&t!==jt&&(e._gsap.x||ti(e,"x"))?n&&Su===n?t==="scale"?Um:Im:(Su=n||{})&&(t==="scale"?Nm:Fm):e.style&&!Ec(e.style[t])?Lm:~t.indexOf("-")?Dm:Nc(e,t)},core:{_removeProperty:Di,_getMatrix:kc}};Kt.utils.checkPrefix=Za;Kt.core.getStyleSaver=Gh;(function(a,e,t,n){var i=Wt(a+","+e+","+t,function(r){ui[r]=1});Wt(e,function(r){on.units[r]="deg",jh[r]=1}),Fn[i[13]]=a+","+e,Wt(n,function(r){var s=r.split(":");Fn[s[1]]=i[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){on.units[a]="px"});Kt.registerPlugin(Zh);var xe=Kt.registerPlugin(Zh)||Kt;xe.core.Tween;function Ci(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.dataset.efectos==="reducidos"}function me(a){return Ci()?Math.min(a,.18):document.documentElement.dataset.movil==="si"?a*.8:a}const es=a=>new Promise(e=>setTimeout(e,a));xe.defaults({ease:"power3.out"});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vc="170",jm=0,Du=1,Xm=2,Kh=1,Ym=2,Kn=3,Ui=0,Xt=1,Nn=2,Ri=0,oa=1,Al=2,Iu=3,Uu=4,Zm=5,Zi=100,Km=101,Jm=102,Qm=103,eg=104,tg=200,ng=201,ig=202,ag=203,wl=204,Cl=205,rg=206,sg=207,og=208,lg=209,cg=210,ug=211,dg=212,hg=213,fg=214,Rl=0,Pl=1,Ll=2,Ka=3,Dl=4,Il=5,Ul=6,Nl=7,Jh=0,pg=1,mg=2,Pi=0,gg=1,_g=2,vg=3,xg=4,bg=5,yg=6,Mg=7,Qh=300,Ja=301,Qa=302,Fl=303,Ol=304,ro=306,zl=1e3,Qi=1001,Bl=1002,Rn=1003,Sg=1004,ts=1005,On=1006,Eo=1007,ea=1008,di=1009,ef=1010,tf=1011,zr=1012,Hc=1013,ca=1014,ai=1015,Gr=1016,Gc=1017,$c=1018,er=1020,nf=35902,af=1021,rf=1022,Cn=1023,sf=1024,of=1025,Ha=1026,tr=1027,lf=1028,Wc=1029,cf=1030,qc=1031,jc=1033,Rs=33776,Ps=33777,Ls=33778,Ds=33779,kl=35840,Vl=35841,Hl=35842,Gl=35843,$l=36196,Wl=37492,ql=37496,jl=37808,Xl=37809,Yl=37810,Zl=37811,Kl=37812,Jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,ac=37819,rc=37820,sc=37821,Is=36492,oc=36494,lc=36495,uf=36283,cc=36284,uc=36285,dc=36286,Eg=3200,Tg=3201,Ag=0,wg=1,Mi="",mn="srgb",ir="srgb-linear",so="linear",st="srgb",ga=7680,Nu=519,Cg=512,Rg=513,Pg=514,df=515,Lg=516,Dg=517,Ig=518,Ug=519,Fu=35044,Ou="300 es",ri=2e3,Ys=2001;class ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],To=Math.PI/180,hc=180/Math.PI;function $r(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[a&255]+It[a>>8&255]+It[a>>16&255]+It[a>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Ht(a,e,t){return Math.max(e,Math.min(t,a))}function Ng(a,e){return(a%e+e)%e}function Ao(a,e,t){return(1-t)*a+t*e}function ur(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Vt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class at{constructor(e=0,t=0){at.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,i,r,s,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c)}set(e,t,n,i,r,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],_=n[8],m=i[0],g=i[3],p=i[6],y=i[1],b=i[4],v=i[7],T=i[2],C=i[5],A=i[8];return r[0]=s*m+o*y+l*T,r[3]=s*g+o*b+l*C,r[6]=s*p+o*v+l*A,r[1]=c*m+u*y+d*T,r[4]=c*g+u*b+d*C,r[7]=c*p+u*v+d*A,r[2]=h*m+f*y+_*T,r[5]=h*g+f*b+_*C,r[8]=h*p+f*v+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-n*r*u+n*o*l+i*r*c-i*s*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,h=o*l-u*r,f=c*r-s*l,_=t*d+n*h+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return e[0]=d*m,e[1]=(i*c-u*n)*m,e[2]=(o*n-i*s)*m,e[3]=h*m,e[4]=(u*t-i*l)*m,e[5]=(i*r-o*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(s*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wo.makeScale(e,t)),this}rotate(e){return this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new Ge;function hf(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Zs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Fg(){const a=Zs("canvas");return a.style.display="block",a}const zu={};function xr(a){a in zu||(zu[a]=!0,console.warn(a))}function Og(a,e,t){return new Promise(function(n,i){function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zg(a){const e=a.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bg(a){const e=a.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(a,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(a.r=oi(a.r),a.g=oi(a.g),a.b=oi(a.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(a.applyMatrix3(this.spaces[e].toXYZ),a.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(a.r=Ga(a.r),a.g=Ga(a.g),a.b=Ga(a.b))),a},fromWorkingColorSpace:function(a,e){return this.convert(a,this.workingColorSpace,e)},toWorkingColorSpace:function(a,e){return this.convert(a,e,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Mi?so:this.spaces[a].transfer},getLuminanceCoefficients:function(a,e=this.workingColorSpace){return a.fromArray(this.spaces[e].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,e,t){return a.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function oi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Ga(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Bu=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Vu=[.3127,.329],Hu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[ir]:{primaries:Bu,whitePoint:Vu,transfer:so,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:Bu,whitePoint:Vu,transfer:st,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});let _a;class kg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_a===void 0&&(_a=Zs("canvas")),_a.width=e.width,_a.height=e.height;const n=_a.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=_a}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=oi(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vg=0;class ff{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(Co(i[s].image)):r.push(Co(i[s]))}else r=Co(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Co(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?kg.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hg=0;class Yt extends ar{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Qi,i=Qi,r=On,s=ea,o=Cn,l=di,c=Yt.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=$r(),this.name="",this.source=new ff(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zl:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zl:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Qh;Yt.DEFAULT_ANISOTROPY=1;class Mt{constructor(e=0,t=0,n=0,i=1){Mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],m=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,v=(f+1)/2,T=(p+1)/2,C=(u+h)/4,A=(d+m)/4,R=(_+g)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=C/n,r=A/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=R/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(d-m)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gg extends ar{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ff(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends Gg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pf extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $g extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wr{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=r[s+0],f=r[s+1],_=r[s+2],m=r[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=_,e[t+3]=m;return}if(d!==m||l!==h||c!==f||u!==_){let g=1-o;const p=l*h+c*f+u*_+d*m,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),C=Math.atan2(T,p*y);g=Math.sin(g*C)/T,o=Math.sin(o*C)/T}const v=o*y;if(l=l*g+h*v,c=c*g+f*v,u=u*g+_*v,d=d*g+m*v,g===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,s){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[s],h=r[s+1],f=r[s+2],_=r[s+3];return e[t]=o*_+u*d+l*f-c*h,e[t+1]=l*_+u*h+c*d-o*f,e[t+2]=c*_+u*f+o*h-l*d,e[t+3]=u*_-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),_=l(r/2);switch(s){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(s-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(s-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+s*o+i*c-r*l,this._y=i*u+s*l+r*o-n*c,this._z=r*u+s*c+n*l-i*o,this._w=s*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,s=this._w;let o=s*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*s+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=s*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($u.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),u=2*(o*t-r*i),d=2*(r*n-s*t);return this.x=t+l*c+s*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ro=new W,$u=new Wr;class qr{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Mn):Mn.fromBufferAttribute(r,s),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(e.matrixWorld),this.union(ns)}const i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),is.subVectors(this.max,dr),va.subVectors(e.a,dr),xa.subVectors(e.b,dr),ba.subVectors(e.c,dr),gi.subVectors(xa,va),_i.subVectors(ba,xa),ki.subVectors(va,ba);let t=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-ki.z,ki.y,gi.z,0,-gi.x,_i.z,0,-_i.x,ki.z,0,-ki.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-ki.y,ki.x,0];return!Po(t,va,xa,ba,is)||(t=[1,0,0,0,1,0,0,0,1],!Po(t,va,xa,ba,is))?!1:(as.crossVectors(gi,_i),t=[as.x,as.y,as.z],Po(t,va,xa,ba,is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qn=[new W,new W,new W,new W,new W,new W,new W,new W],Mn=new W,ns=new qr,va=new W,xa=new W,ba=new W,gi=new W,_i=new W,ki=new W,dr=new W,is=new W,as=new W,Vi=new W;function Po(a,e,t,n,i){for(let r=0,s=a.length-3;r<=s;r+=3){Vi.fromArray(a,r);const o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wg=new qr,hr=new W,Lo=new W;class oo{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(hr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Lo)),this.expandByPoint(hr.copy(e.center).sub(Lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new W,Do=new W,rs=new W,vi=new W,Io=new W,ss=new W,Uo=new W;class mf{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Do.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Do);const r=e.distanceTo(t)*.5,s=-this.direction.dot(rs),o=vi.dot(this.direction),l=-vi.dot(rs),c=vi.lengthSq(),u=Math.abs(1-s*s);let d,h,f,_;if(u>0)if(d=s*l-o,h=s*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){const m=1/u;d*=m,h*=m,f=d*(d+s*h+2*o)+h*(s*d+h+2*l)+c}else h=r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-s*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(s*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=s>0?-r:r,d=Math.max(0,-(s*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Do).addScaledVector(rs,h),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),i=jn.dot(jn)-n*n,r=e.radius*e.radius;if(i>r)return null;const s=Math.sqrt(r-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,i,r){Io.subVectors(t,e),ss.subVectors(n,e),Uo.crossVectors(Io,ss);let s=this.direction.dot(Uo),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;vi.subVectors(this.origin,e);const l=o*this.direction.dot(ss.crossVectors(vi,ss));if(l<0)return null;const c=o*this.direction.dot(Io.cross(vi));if(c<0||l+c>s)return null;const u=-o*vi.dot(Uo);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,i,r,s,o,l,c,u,d,h,f,_,m,g){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c,u,d,h,f,_,m,g)}set(e,t,n,i,r,s,o,l,c,u,d,h,f,_,m,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=_,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ya.setFromMatrixColumn(e,0).length(),r=1/ya.setFromMatrixColumn(e,1).length(),s=1/ya.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=s*u,f=s*d,_=o*u,m=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+_*c,t[5]=h-m*c,t[9]=-o*l,t[2]=m-h*c,t[6]=_+f*c,t[10]=s*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,_=c*u,m=c*d;t[0]=h+m*o,t[4]=_*o-f,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=f*o-_,t[6]=m+h*o,t[10]=s*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,_=c*u,m=c*d;t[0]=h-m*o,t[4]=-s*d,t[8]=_+f*o,t[1]=f+_*o,t[5]=s*u,t[9]=m-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const h=s*u,f=s*d,_=o*u,m=o*d;t[0]=l*u,t[4]=_*c-f,t[8]=h*c+m,t[1]=l*d,t[5]=m*c+h,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const h=s*l,f=s*c,_=o*l,m=o*c;t[0]=l*u,t[4]=m-h*d,t[8]=_*d+f,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+_,t[10]=h-m*d}else if(e.order==="XZY"){const h=s*l,f=s*c,_=o*l,m=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+m,t[5]=s*u,t[9]=f*d-_,t[2]=_*d-f,t[6]=o*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,jg)}lookAt(e,t,n){const i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),xi.crossVectors(n,Qt),xi.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),xi.crossVectors(n,Qt)),xi.normalize(),os.crossVectors(Qt,xi),i[0]=xi.x,i[4]=os.x,i[8]=Qt.x,i[1]=xi.y,i[5]=os.y,i[9]=Qt.y,i[2]=xi.z,i[6]=os.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],_=n[2],m=n[6],g=n[10],p=n[14],y=n[3],b=n[7],v=n[11],T=n[15],C=i[0],A=i[4],R=i[8],M=i[12],S=i[1],D=i[5],$=i[9],I=i[13],V=i[2],q=i[6],Y=i[10],k=i[14],H=i[3],ae=i[7],le=i[11],be=i[15];return r[0]=s*C+o*S+l*V+c*H,r[4]=s*A+o*D+l*q+c*ae,r[8]=s*R+o*$+l*Y+c*le,r[12]=s*M+o*I+l*k+c*be,r[1]=u*C+d*S+h*V+f*H,r[5]=u*A+d*D+h*q+f*ae,r[9]=u*R+d*$+h*Y+f*le,r[13]=u*M+d*I+h*k+f*be,r[2]=_*C+m*S+g*V+p*H,r[6]=_*A+m*D+g*q+p*ae,r[10]=_*R+m*$+g*Y+p*le,r[14]=_*M+m*I+g*k+p*be,r[3]=y*C+b*S+v*V+T*H,r[7]=y*A+b*D+v*q+T*ae,r[11]=y*R+b*$+v*Y+T*le,r[15]=y*M+b*I+v*k+T*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],_=e[3],m=e[7],g=e[11],p=e[15];return _*(+r*l*d-i*c*d-r*o*h+n*c*h+i*o*f-n*l*f)+m*(+t*l*f-t*c*h+r*s*h-i*s*f+i*c*u-r*l*u)+g*(+t*c*d-t*o*f-r*s*d+n*s*f+r*o*u-n*c*u)+p*(-i*o*u-t*l*d+t*o*h+i*s*d-n*s*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],_=e[12],m=e[13],g=e[14],p=e[15],y=d*g*c-m*h*c+m*l*f-o*g*f-d*l*p+o*h*p,b=_*h*c-u*g*c-_*l*f+s*g*f+u*l*p-s*h*p,v=u*m*c-_*d*c+_*o*f-s*m*f-u*o*p+s*d*p,T=_*d*l-u*m*l-_*o*h+s*m*h+u*o*g-s*d*g,C=t*y+n*b+i*v+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=y*A,e[1]=(m*h*r-d*g*r-m*i*f+n*g*f+d*i*p-n*h*p)*A,e[2]=(o*g*r-m*l*r+m*i*c-n*g*c-o*i*p+n*l*p)*A,e[3]=(d*l*r-o*h*r-d*i*c+n*h*c+o*i*f-n*l*f)*A,e[4]=b*A,e[5]=(u*g*r-_*h*r+_*i*f-t*g*f-u*i*p+t*h*p)*A,e[6]=(_*l*r-s*g*r-_*i*c+t*g*c+s*i*p-t*l*p)*A,e[7]=(s*h*r-u*l*r+u*i*c-t*h*c-s*i*f+t*l*f)*A,e[8]=v*A,e[9]=(_*d*r-u*m*r-_*n*f+t*m*f+u*n*p-t*d*p)*A,e[10]=(s*m*r-_*o*r+_*n*c-t*m*c-s*n*p+t*o*p)*A,e[11]=(u*o*r-s*d*r-u*n*c+t*d*c+s*n*f-t*o*f)*A,e[12]=T*A,e[13]=(u*m*i-_*d*i+_*n*h-t*m*h-u*n*g+t*d*g)*A,e[14]=(_*o*i-s*m*i-_*n*l+t*m*l+s*n*g-t*o*g)*A,e[15]=(s*d*i-u*o*i+u*n*l-t*d*l-s*n*h+t*o*h)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,u=r*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*s,0,c*l-i*o,u*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,u=s+s,d=o+o,h=r*c,f=r*u,_=r*d,m=s*u,g=s*d,p=o*d,y=l*c,b=l*u,v=l*d,T=n.x,C=n.y,A=n.z;return i[0]=(1-(m+p))*T,i[1]=(f+v)*T,i[2]=(_-b)*T,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(h+p))*C,i[6]=(g+y)*C,i[7]=0,i[8]=(_+b)*A,i[9]=(g-y)*A,i[10]=(1-(h+m))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ya.set(i[0],i[1],i[2]).length();const s=ya.set(i[4],i[5],i[6]).length(),o=ya.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);const c=1/r,u=1/s,d=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,t.setFromRotationMatrix(Sn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,i,r,s,o=ri){const l=this.elements,c=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i);let f,_;if(o===ri)f=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(o===Ys)f=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,s,o=ri){const l=this.elements,c=1/(t-e),u=1/(n-i),d=1/(s-r),h=(t+e)*c,f=(n+i)*u;let _,m;if(o===ri)_=(s+r)*d,m=-2*d;else if(o===Ys)_=r*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ya=new W,Sn=new St,qg=new W(0,0,0),jg=new W(1,1,1),xi=new W,os=new W,Qt=new W,Wu=new St,qu=new Wr;class hi{constructor(e=0,t=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],s=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qu.setFromEuler(this),this.setFromQuaternion(qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";let gf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xg=0;const ju=new W,Ma=new Wr,Xn=new St,ls=new W,fr=new W,Yg=new W,Zg=new Wr,Xu=new W(1,0,0),Yu=new W(0,1,0),Zu=new W(0,0,1),Ku={type:"added"},Kg={type:"removed"},Sa={type:"childadded",child:null},No={type:"childremoved",child:null};class Zt extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new W,t=new hi,n=new Wr,i=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new Ge}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Zu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(fr,ls,this.up):Xn.lookAt(ls,fr,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),f=s(e.animations),_=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Zt.DEFAULT_UP=new W(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new W,Yn=new W,Fo=new W,Zn=new W,Ea=new W,Ta=new W,Ju=new W,Oo=new W,zo=new W,Bo=new W,ko=new Mt,Vo=new Mt,Ho=new Mt;class wn{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),Yn.subVectors(n,t),Fo.subVectors(e,t);const s=En.dot(En),o=En.dot(Yn),l=En.dot(Fo),c=Yn.dot(Yn),u=Yn.dot(Fo),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,_=(s*u-o*l)*h;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,i,r,s,o,l){return this.getBarycoord(e,t,n,i,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(s,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,s){return ko.setScalar(0),Vo.setScalar(0),Ho.setScalar(0),ko.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,n),Ho.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(ko,r.x),s.addScaledVector(Vo,r.y),s.addScaledVector(Ho,r.z),s}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Yn.subVectors(e,t),En.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let s,o;Ea.subVectors(i,n),Ta.subVectors(r,n),Oo.subVectors(e,n);const l=Ea.dot(Oo),c=Ta.dot(Oo);if(l<=0&&c<=0)return t.copy(n);zo.subVectors(e,i);const u=Ea.dot(zo),d=Ta.dot(zo);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(n).addScaledVector(Ea,s);Bo.subVectors(e,r);const f=Ea.dot(Bo),_=Ta.dot(Bo);if(_>=0&&f<=_)return t.copy(r);const m=f*c-l*_;if(m<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ta,o);const g=u*_-f*d;if(g<=0&&d-u>=0&&f-_>=0)return Ju.subVectors(r,i),o=(d-u)/(d-u+(f-_)),t.copy(i).addScaledVector(Ju,o);const p=1/(g+m+h);return s=m*p,o=h*p,t.copy(n).addScaledVector(Ea,s).addScaledVector(Ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Go(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Ng(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Go(s,r,e+1/3),this.g=Go(s,r,e),this.b=Go(s,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const n=_f[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ga(e.r),this.g=Ga(e.g),this.b=Ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Ke.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Ht(Ut.r*255,0,255))*65536+Math.round(Ht(Ut.g*255,0,255))*256+Math.round(Ht(Ut.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Ut.copy(this),t);const n=Ut.r,i=Ut.g,r=Ut.b,s=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=mn){Ke.fromWorkingColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,i=Ut.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(cs);const n=Ao(bi.h,cs.h,t),i=Ao(bi.s,cs.s,t),r=Ao(bi.l,cs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Je;Je.NAMES=_f;let Jg=0;class jr extends ar{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=$r(),this.name="",this.blending=oa,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Cl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ka&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const s=[];for(const o in r){const l=r[o];delete l.metadata,s.push(l)}return s}if(t){const r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class vf extends jr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new W,us=new at;class kn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fu&&(e.usage=this.usage),e}}class xf extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bf extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Vn extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qg=0;const dn=new St,$o=new Zt,Aa=new W,en=new qr,pr=new qr,Rt=new W;class fi extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?bf:xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return $o.lookAt(e),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Vn(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(en.min,pr.min),en.expandByPoint(Rt),Rt.addVectors(en.max,pr.max),en.expandByPoint(Rt)):(en.expandByPoint(pr.min),en.expandByPoint(pr.max))}en.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rt.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(e,c),Rt.add(Aa)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new W,l[R]=new W;const c=new W,u=new W,d=new W,h=new at,f=new at,_=new at,m=new W,g=new W;function p(R,M,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,S),h.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),_.fromBufferAttribute(r,S),u.sub(c),d.sub(c),f.sub(h),_.sub(h);const D=1/(f.x*_.y-_.x*f.y);isFinite(D)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(D),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(D),o[R].add(m),o[M].add(m),o[S].add(m),l[R].add(g),l[M].add(g),l[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){const S=y[R],D=S.start,$=S.count;for(let I=D,V=D+$;I<V;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new W,v=new W,T=new W,C=new W;function A(R){T.fromBufferAttribute(i,R),C.copy(T);const M=o[R];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(C,M);const D=v.dot(l[R])<0?-1:1;s.setXYZW(R,b.x,b.y,b.z,D)}for(let R=0,M=y.length;R<M;++R){const S=y[R],D=S.start,$=S.count;for(let I=D,V=D+$;I<V;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new W,r=new W,s=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){const _=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),u.subVectors(s,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,_=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*u;for(let p=0;p<u;p++)h[_++]=c[f++]}return new kn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qu=new St,Hi=new mf,ds=new oo,ed=new W,hs=new W,fs=new W,ps=new W,Wo=new W,ms=new W,td=new W,gs=new W;class zn extends Zt{constructor(e=new fi,t=new vf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ms.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Wo.fromBufferAttribute(d,e),s?ms.addScaledVector(Wo,u):ms.addScaledVector(Wo.sub(t),u))}t.add(ms)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(ds.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ds,ed)===null||Hi.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,m=h.length;_<m;_++){const g=h[_],p=s[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=b;v<T;v+=3){const C=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);i=_s(this,p,e,n,c,u,d,C,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=_,p=m;g<p;g+=3){const y=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);i=_s(this,s,e,n,c,u,d,y,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,m=h.length;_<m;_++){const g=h[_],p=s[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=b;v<T;v+=3){const C=v,A=v+1,R=v+2;i=_s(this,p,e,n,c,u,d,C,A,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=_,p=m;g<p;g+=3){const y=g,b=g+1,v=g+2;i=_s(this,s,e,n,c,u,d,y,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function e_(a,e,t,n,i,r,s,o){let l;if(e.side===Xt?l=n.intersectTriangle(s,r,i,!0,o):l=n.intersectTriangle(i,r,s,e.side===Ui,o),l===null)return null;gs.copy(o),gs.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(gs);return c<t.near||c>t.far?null:{distance:c,point:gs.clone(),object:a}}function _s(a,e,t,n,i,r,s,o,l,c){a.getVertexPosition(o,hs),a.getVertexPosition(l,fs),a.getVertexPosition(c,ps);const u=e_(a,e,t,n,hs,fs,ps,td);if(u){const d=new W;wn.getBarycoord(td,hs,fs,ps,d),i&&(u.uv=wn.getInterpolatedAttribute(i,o,l,c,d,new at)),r&&(u.uv1=wn.getInterpolatedAttribute(r,o,l,c,d,new at)),s&&(u.normal=wn.getInterpolatedAttribute(s,o,l,c,d,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new W,materialIndex:0};wn.getNormal(hs,fs,ps,h.normal),u.face=h,u.barycoord=d}return u}class Xr extends fi{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],u=[],d=[];let h=0,f=0;_("z","y","x",-1,-1,n,t,e,s,r,0),_("z","y","x",1,-1,n,t,-e,s,r,1),_("x","z","y",1,1,e,n,t,i,s,2),_("x","z","y",1,-1,e,n,-t,i,s,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(u,3)),this.setAttribute("uv",new Vn(d,2));function _(m,g,p,y,b,v,T,C,A,R,M){const S=v/A,D=T/R,$=v/2,I=T/2,V=C/2,q=A+1,Y=R+1;let k=0,H=0;const ae=new W;for(let le=0;le<Y;le++){const be=le*D-I;for(let Ne=0;Ne<q;Ne++){const $e=Ne*S-$;ae[m]=$e*y,ae[g]=be*b,ae[p]=V,c.push(ae.x,ae.y,ae.z),ae[m]=0,ae[g]=0,ae[p]=C>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push(Ne/A),d.push(1-le/R),k+=1}}for(let le=0;le<R;le++)for(let be=0;be<A;be++){const Ne=h+be+q*le,$e=h+be+q*(le+1),Z=h+(be+1)+q*(le+1),ie=h+(be+1)+q*le;l.push(Ne,$e,ie),l.push($e,Z,ie),H+=6}o.addGroup(f,H,M),f+=H,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function nr(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(a){const e={};for(let t=0;t<a.length;t++){const n=nr(a[t]);for(const i in n)e[i]=n[i]}return e}function t_(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function yf(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const n_={clone:nr,merge:zt};var i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends jr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=a_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=t_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let Mf=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const yi=new W,nd=new at,id=new at;class gn extends Mf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wa=-90,Ca=1;class r_ extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new gn(wa,Ca,e,t);i.layers=this.layers,this.add(i);const r=new gn(wa,Ca,e,t);r.layers=this.layers,this.add(r);const s=new gn(wa,Ca,e,t);s.layers=this.layers,this.add(s);const o=new gn(wa,Ca,e,t);o.layers=this.layers,this.add(o);const l=new gn(wa,Ca,e,t);l.layers=this.layers,this.add(l);const c=new gn(wa,Ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,l]=t;for(const c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Sf extends Yt{constructor(e,t,n,i,r,s,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ja,super(e,t,n,i,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s_ extends ua{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:On}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Xr(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Ri});r.uniforms.tEquirect.value=t;const s=new zn(i,r),o=t.minFilter;return t.minFilter===ea&&(t.minFilter=On),new r_(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}}const qo=new W,o_=new W,l_=new Ge;class ji{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=qo.subVectors(n,t).cross(o_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||l_.getNormalMatrix(e),i=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new oo,vs=new W;class Ef{constructor(e=new ji,t=new ji,n=new ji,i=new ji,r=new ji,s=new ji){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri){const n=this.planes,i=e.elements,r=i[0],s=i[1],o=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],f=i[8],_=i[9],m=i[10],g=i[11],p=i[12],y=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,h-c,g-f,v-p).normalize(),n[1].setComponents(l+r,h+c,g+f,v+p).normalize(),n[2].setComponents(l+s,h+u,g+_,v+y).normalize(),n[3].setComponents(l-s,h-u,g-_,v-y).normalize(),n[4].setComponents(l-o,h-d,g-m,v-b).normalize(),t===ri)n[5].setComponents(l+o,h+d,g+m,v+b).normalize();else if(t===Ys)n[5].setComponents(o,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vs.x=i.normal.x>0?e.max.x:e.min.x,vs.y=i.normal.y>0?e.max.y:e.min.y,vs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tf(){let a=null,e=!1,t=null,n=null;function i(r,s){t(r,s),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function c_(a){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=a.createBuffer();a.bindBuffer(l,h),a.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,u);else{d.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<d.length;f++){const _=d[h],m=d[f];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++h,d[h]=m)}d.length=h+1;for(let f=0,_=d.length;f<_;f++){const m=d[f];a.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:s}}class lo extends fi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],_=[],m=[],g=[];for(let p=0;p<u;p++){const y=p*h-s;for(let b=0;b<c;b++){const v=b*d-r;_.push(v,-y,0),m.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const b=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),C=y+1+c*p;f.push(b,v,C),f.push(v,T,C)}this.setIndex(f),this.setAttribute("position",new Vn(_,3)),this.setAttribute("normal",new Vn(m,3)),this.setAttribute("uv",new Vn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.widthSegments,e.heightSegments)}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,E_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,I_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,U_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,N_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,l0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,c0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,av=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_v=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:u_,alphahash_pars_fragment:d_,alphamap_fragment:h_,alphamap_pars_fragment:f_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:__,batching_pars_vertex:v_,batching_vertex:x_,begin_vertex:b_,beginnormal_vertex:y_,bsdfs:M_,iridescence_fragment:S_,bumpmap_pars_fragment:E_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:A_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:C_,color_fragment:R_,color_pars_fragment:P_,color_pars_vertex:L_,color_vertex:D_,common:I_,cube_uv_reflection_fragment:U_,defaultnormal_vertex:N_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:z_,emissivemap_pars_fragment:B_,colorspace_fragment:k_,colorspace_pars_fragment:V_,envmap_fragment:H_,envmap_common_pars_fragment:G_,envmap_pars_fragment:$_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:n0,envmap_vertex:q_,fog_vertex:j_,fog_pars_vertex:X_,fog_fragment:Y_,fog_pars_fragment:Z_,gradientmap_pars_fragment:K_,lightmap_pars_fragment:J_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:a0,lights_phong_fragment:r0,lights_phong_pars_fragment:s0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:u0,lights_fragment_end:d0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:v0,map_particle_pars_fragment:x0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:w0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:z0,premultiplied_alpha_fragment:B0,project_vertex:k0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:q0,shadowmap_vertex:j0,shadowmask_pars_fragment:X0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:K0,skinnormal_vertex:J0,specularmap_fragment:Q0,specularmap_pars_fragment:ev,tonemapping_fragment:tv,tonemapping_pars_fragment:nv,transmission_fragment:iv,transmission_pars_fragment:av,uv_pars_fragment:rv,uv_pars_vertex:sv,uv_vertex:ov,worldpos_vertex:lv,background_vert:cv,background_frag:uv,backgroundCube_vert:dv,backgroundCube_frag:hv,cube_vert:fv,cube_frag:pv,depth_vert:mv,depth_frag:gv,distanceRGBA_vert:_v,distanceRGBA_frag:vv,equirect_vert:xv,equirect_frag:bv,linedashed_vert:yv,linedashed_frag:Mv,meshbasic_vert:Sv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:wv,meshmatcap_frag:Cv,meshnormal_vert:Rv,meshnormal_frag:Pv,meshphong_vert:Lv,meshphong_frag:Dv,meshphysical_vert:Iv,meshphysical_frag:Uv,meshtoon_vert:Nv,meshtoon_frag:Fv,points_vert:Ov,points_frag:zv,shadow_vert:Bv,shadow_frag:kv,sprite_vert:Vv,sprite_frag:Hv},de={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Dn={basic:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:zt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:zt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:zt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Je(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:zt([de.points,de.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:zt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:zt([de.common,de.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:zt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:zt([de.sprite,de.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:zt([de.common,de.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:zt([de.lights,de.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Dn.physical={uniforms:zt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const xs={r:0,b:0,g:0},$i=new hi,Gv=new St;function $v(a,e,t,n,i,r,s){const o=new Je(0);let l=r===!0?0:1,c,u,d=null,h=0,f=null;function _(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function m(y){let b=!1;const v=_(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),b=!0);const T=a.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(a.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(y,b){const v=_(b);v&&(v.isCubeTexture||v.mapping===ro)?(u===void 0&&(u=new zn(new Xr(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:nr(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),$i.copy(b.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler($i)),u.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,(d!==v||h!==v.version||f!==a.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=a.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new zn(new lo(2,2),new Gn({name:"BackgroundMaterial",uniforms:nr(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=a.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(xs,yf(a)),n.buffers.color.setClear(xs.r,xs.g,xs.b,b,s)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:m,addToRenderList:g}}function Wv(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,s=!1;function o(S,D,$,I,V){let q=!1;const Y=d(I,$,D);r!==Y&&(r=Y,c(r.object)),q=f(S,I,$,V),q&&_(S,I,$,V),V!==null&&e.update(V,a.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,v(S,D,$,I),V!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function u(S){return a.deleteVertexArray(S)}function d(S,D,$){const I=$.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let q=V[D.id];q===void 0&&(q={},V[D.id]=q);let Y=q[I];return Y===void 0&&(Y=h(l()),q[I]=Y),Y}function h(S){const D=[],$=[],I=[];for(let V=0;V<t;V++)D[V]=0,$[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:$,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,D,$,I){const V=r.attributes,q=D.attributes;let Y=0;const k=$.getAttributes();for(const H in k)if(k[H].location>=0){const le=V[H];let be=q[H];if(be===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(be=S.instanceColor)),le===void 0||le.attribute!==be||be&&le.data!==be.data)return!0;Y++}return r.attributesNum!==Y||r.index!==I}function _(S,D,$,I){const V={},q=D.attributes;let Y=0;const k=$.getAttributes();for(const H in k)if(k[H].location>=0){let le=q[H];le===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(le=S.instanceColor));const be={};be.attribute=le,le&&le.data&&(be.data=le.data),V[H]=be,Y++}r.attributes=V,r.attributesNum=Y,r.index=I}function m(){const S=r.newAttributes;for(let D=0,$=S.length;D<$;D++)S[D]=0}function g(S){p(S,0)}function p(S,D){const $=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;$[S]=1,I[S]===0&&(a.enableVertexAttribArray(S),I[S]=1),V[S]!==D&&(a.vertexAttribDivisor(S,D),V[S]=D)}function y(){const S=r.newAttributes,D=r.enabledAttributes;for(let $=0,I=D.length;$<I;$++)D[$]!==S[$]&&(a.disableVertexAttribArray($),D[$]=0)}function b(S,D,$,I,V,q,Y){Y===!0?a.vertexAttribIPointer(S,D,$,V,q):a.vertexAttribPointer(S,D,$,I,V,q)}function v(S,D,$,I){m();const V=I.attributes,q=$.getAttributes(),Y=D.defaultAttributeValues;for(const k in q){const H=q[k];if(H.location>=0){let ae=V[k];if(ae===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){const le=ae.normalized,be=ae.itemSize,Ne=e.get(ae);if(Ne===void 0)continue;const $e=Ne.buffer,Z=Ne.type,ie=Ne.bytesPerElement,ue=Z===a.INT||Z===a.UNSIGNED_INT||ae.gpuType===Hc;if(ae.isInterleavedBufferAttribute){const he=ae.data,Ue=he.stride,Fe=ae.offset;if(he.isInstancedInterleavedBuffer){for(let Be=0;Be<H.locationSize;Be++)p(H.location+Be,he.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<H.locationSize;Be++)g(H.location+Be);a.bindBuffer(a.ARRAY_BUFFER,$e);for(let Be=0;Be<H.locationSize;Be++)b(H.location+Be,be/H.locationSize,Z,le,Ue*ie,(Fe+be/H.locationSize*Be)*ie,ue)}else{if(ae.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)p(H.location+he,ae.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let he=0;he<H.locationSize;he++)g(H.location+he);a.bindBuffer(a.ARRAY_BUFFER,$e);for(let he=0;he<H.locationSize;he++)b(H.location+he,be/H.locationSize,Z,le,be*ie,be/H.locationSize*he*ie,ue)}}else if(Y!==void 0){const le=Y[k];if(le!==void 0)switch(le.length){case 2:a.vertexAttrib2fv(H.location,le);break;case 3:a.vertexAttrib3fv(H.location,le);break;case 4:a.vertexAttrib4fv(H.location,le);break;default:a.vertexAttrib1fv(H.location,le)}}}}y()}function T(){R();for(const S in n){const D=n[S];for(const $ in D){const I=D[$];for(const V in I)u(I[V].object),delete I[V];delete D[$]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const $ in D){const I=D[$];for(const V in I)u(I[V].object),delete I[V];delete D[$]}delete n[S.id]}function A(S){for(const D in n){const $=n[D];if($[S.id]===void 0)continue;const I=$[S.id];for(const V in I)u(I[V].object),delete I[V];delete $[S.id]}}function R(){M(),s=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function qv(a,e,t){let n;function i(c){n=c}function r(c,u){a.drawArrays(n,c,u),t.update(u,n,1)}function s(c,u,d){d!==0&&(a.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let _=0;_<d;_++)f+=u[_];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)s(c[_],u[_],h[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m]*h[m];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jv(a,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(A){return!(A!==Cn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==di&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!R)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),y=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),b=a.getParameter(a.MAX_VARYING_VECTORS),v=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,C=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:C}}function Xv(a){const e=this;let t=null,n=0,i=!1,r=!1;const s=new ji,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const _=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=a.get(d);if(!i||_===null||_.length===0||r&&!g)r?u(null):c();else{const y=r?0:n,b=y*4;let v=p.clippingState||null;l.value=v,v=u(_,h,b,f);for(let T=0;T!==b;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,_){const m=d!==null?d.length:0;let g=null;if(m!==0){if(g=l.value,_!==!0||g===null){const p=f+m*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=f;b!==m;++b,v+=4)s.copy(d[b]).applyMatrix4(y,o),s.normal.toArray(g,v),g[v+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}function Yv(a){let e=new WeakMap;function t(s,o){return o===Fl?s.mapping=Ja:o===Ol&&(s.mapping=Qa),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===Fl||o===Ol)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new s_(l.height);return c.fromEquirectangularTexture(a,s),e.set(s,c),s.addEventListener("dispose",i),t(c.texture,s.mapping)}else return null}}return s}function i(s){const o=s.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Zv extends Mf{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Oa=4,ad=[.125,.215,.35,.446,.526,.582],Ki=20,jo=new Zv,rd=new Je;let Xo=null,Yo=0,Zo=0,Ko=!1;const Xi=(1+Math.sqrt(5))/2,Ra=1/Xi,sd=[new W(-Xi,Ra,0),new W(Xi,Ra,0),new W(-Ra,0,Xi),new W(Ra,0,Xi),new W(0,Xi,-Ra),new W(0,Xi,Ra),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Yo,Zo),this._renderer.xr.enabled=Ko,e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ja||e.mapping===Qa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Gr,format:Cn,colorSpace:ir,depthBuffer:!1},i=ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kv(r)),this._blurMaterial=Jv(r,e,t)}return i}_compileMaterial(e){const t=new zn(this._lodPlanes[0],e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,n,i){const o=new gn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(rd),u.toneMapping=Pi,u.autoClear=!1;const f=new vf({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),_=new zn(new Xr,f);let m=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,m=!0):(f.color.copy(rd),m=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const b=this._cubeSize;bs(i,y*b,p>2?b:0,b,b),u.setRenderTarget(i),m&&u.render(_,o),u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ja||e.mapping===Qa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new zn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;bs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,jo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sd[(i-r-1)%sd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new zn(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),m=r/_,g=isFinite(r)?1+Math.floor(u*m):Ki;g>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);const p=[];let y=0;for(let A=0;A<Ki;++A){const R=A/m,M=Math.exp(-R*R/2);p.push(M),A===0?y+=M:A<g&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=s==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:b}=this;h.dTheta.value=_,h.mipInt.value=b-n;const v=this._sizeLods[i],T=3*v*(i>b-Oa?i-b+Oa:0),C=4*(this._cubeSize-v);bs(t,T,C,3*v,2*v),l.setRenderTarget(t),l.render(d,jo)}}function Kv(a){const e=[],t=[],n=[];let i=a;const r=a-Oa+1+ad.length;for(let s=0;s<r;s++){const o=Math.pow(2,i);t.push(o);let l=1/o;s>a-Oa?l=ad[s-a+Oa-1]:s===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,_=6,m=3,g=2,p=1,y=new Float32Array(m*_*f),b=new Float32Array(g*_*f),v=new Float32Array(p*_*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,R=C>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(M,m*_*C),b.set(h,g*_*C);const S=[C,C,C,C,C,C];v.set(S,p*_*C)}const T=new fi;T.setAttribute("position",new kn(y,m)),T.setAttribute("uv",new kn(b,g)),T.setAttribute("faceIndex",new kn(v,p)),e.push(T),i>Oa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ld(a,e,t){const n=new ua(a,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bs(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function Jv(a,e,t){const n=new Float32Array(Ki),i=new W(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function cd(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ud(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Xc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qv(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fl||l===Ol,u=l===Ja||l===Qa;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new od(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new od(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function ex(a){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tx(a,e,t,n){const i={},r=new WeakMap;function s(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);for(const _ in h.morphAttributes){const m=h.morphAttributes[_];for(let g=0,p=m.length;g<p;g++)e.remove(m[g])}h.removeEventListener("dispose",s),delete i[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",s),i[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const _ in h)e.update(h[_],a.ARRAY_BUFFER);const f=d.morphAttributes;for(const _ in f){const m=f[_];for(let g=0,p=m.length;g<p;g++)e.update(m[g],a.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,_=d.attributes.position;let m=0;if(f!==null){const y=f.array;m=f.version;for(let b=0,v=y.length;b<v;b+=3){const T=y[b+0],C=y[b+1],A=y[b+2];h.push(T,C,C,A,A,T)}}else if(_!==void 0){const y=_.array;m=_.version;for(let b=0,v=y.length/3-1;b<v;b+=3){const T=b+0,C=b+1,A=b+2;h.push(T,C,C,A,A,T)}}else return;const g=new(hf(h)?bf:xf)(h,1);g.version=m;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function nx(a,e,t){let n;function i(h){n=h}let r,s;function o(h){r=h.type,s=h.bytesPerElement}function l(h,f){a.drawElements(n,f,r,h*s),t.update(f,n,1)}function c(h,f,_){_!==0&&(a.drawElementsInstanced(n,f,r,h*s,_),t.update(f,n,_))}function u(h,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,_);let g=0;for(let p=0;p<_;p++)g+=f[p];t.update(g,n,1)}function d(h,f,_,m){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/s,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,m,0,_);let p=0;for(let y=0;y<_;y++)p+=f[y]*m[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ix(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case a.TRIANGLES:t.triangles+=o*(r/3);break;case a.LINES:t.lines+=o*(r/2);break;case a.LINE_STRIP:t.lines+=o*(r-1);break;case a.LINE_LOOP:t.lines+=o*r;break;case a.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ax(a,e,t){const n=new WeakMap,i=new Mt;function r(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var f=S;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let T=o.attributes.position.count*v,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*C*4*d),R=new pf(A,T,C,d);R.type=ai,R.needsUpdate=!0;const M=v*4;for(let D=0;D<d;D++){const $=p[D],I=y[D],V=b[D],q=T*C*4*D;for(let Y=0;Y<$.count;Y++){const k=Y*M;_===!0&&(i.fromBufferAttribute($,Y),A[q+k+0]=i.x,A[q+k+1]=i.y,A[q+k+2]=i.z,A[q+k+3]=0),m===!0&&(i.fromBufferAttribute(I,Y),A[q+k+4]=i.x,A[q+k+5]=i.y,A[q+k+6]=i.z,A[q+k+7]=0),g===!0&&(i.fromBufferAttribute(V,Y),A[q+k+8]=i.x,A[q+k+9]=i.y,A[q+k+10]=i.z,A[q+k+11]=V.itemSize===4?i.w:1)}}h={count:d,texture:R,size:new at(T,C)},n.set(o,h),o.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",s.morphTexture,t);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const m=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(a,"morphTargetBaseInfluence",m),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",h.size)}return{update:r}}function rx(a,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function s(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}class Af extends Yt{constructor(e,t,n,i,r,s,o,l,c,u=Ha){if(u!==Ha&&u!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ha&&(n=ca),n===void 0&&u===tr&&(n=er),super(null,i,r,s,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const wf=new Yt,dd=new Af(1,1),Cf=new pf,Rf=new $g,Pf=new Sf,hd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function rr(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let r=hd[i];if(r===void 0&&(r=new Float32Array(i),hd[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,a[s].toArray(r,o)}return r}function wt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Ct(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function co(a,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function sx(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function ox(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;a.uniform2fv(this.addr,e),Ct(t,e)}}function lx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;a.uniform3fv(this.addr,e),Ct(t,e)}}function cx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;a.uniform4fv(this.addr,e),Ct(t,e)}}function ux(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,n))return;gd.set(n),a.uniformMatrix2fv(this.addr,!1,gd),Ct(t,n)}}function dx(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,n))return;md.set(n),a.uniformMatrix3fv(this.addr,!1,md),Ct(t,n)}}function hx(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,n))return;pd.set(n),a.uniformMatrix4fv(this.addr,!1,pd),Ct(t,n)}}function fx(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function px(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;a.uniform2iv(this.addr,e),Ct(t,e)}}function mx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;a.uniform3iv(this.addr,e),Ct(t,e)}}function gx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;a.uniform4iv(this.addr,e),Ct(t,e)}}function _x(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function vx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;a.uniform2uiv(this.addr,e),Ct(t,e)}}function xx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;a.uniform3uiv(this.addr,e),Ct(t,e)}}function bx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;a.uniform4uiv(this.addr,e),Ct(t,e)}}function yx(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let r;this.type===a.SAMPLER_2D_SHADOW?(dd.compareFunction=df,r=dd):r=wf,t.setTexture2D(e||r,i)}function Mx(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rf,i)}function Sx(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pf,i)}function Ex(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cf,i)}function Tx(a){switch(a){case 5126:return sx;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return hx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return vx;case 36295:return xx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(a,e){a.uniform1fv(this.addr,e)}function wx(a,e){const t=rr(e,this.size,2);a.uniform2fv(this.addr,t)}function Cx(a,e){const t=rr(e,this.size,3);a.uniform3fv(this.addr,t)}function Rx(a,e){const t=rr(e,this.size,4);a.uniform4fv(this.addr,t)}function Px(a,e){const t=rr(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Lx(a,e){const t=rr(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Dx(a,e){const t=rr(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Ix(a,e){a.uniform1iv(this.addr,e)}function Ux(a,e){a.uniform2iv(this.addr,e)}function Nx(a,e){a.uniform3iv(this.addr,e)}function Fx(a,e){a.uniform4iv(this.addr,e)}function Ox(a,e){a.uniform1uiv(this.addr,e)}function zx(a,e){a.uniform2uiv(this.addr,e)}function Bx(a,e){a.uniform3uiv(this.addr,e)}function kx(a,e){a.uniform4uiv(this.addr,e)}function Vx(a,e,t){const n=this.cache,i=e.length,r=co(t,i);wt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||wf,r[s])}function Hx(a,e,t){const n=this.cache,i=e.length,r=co(t,i);wt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Rf,r[s])}function Gx(a,e,t){const n=this.cache,i=e.length,r=co(t,i);wt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||Pf,r[s])}function $x(a,e,t){const n=this.cache,i=e.length,r=co(t,i);wt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||Cf,r[s])}function Wx(a){switch(a){case 5126:return Ax;case 35664:return wx;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Ix;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return zx;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return $x}}class qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}}class jx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}}class Xx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function _d(a,e){a.seq.push(e),a.map[e.id]=e}function Yx(a,e,t){const n=a.name,i=n.length;for(Jo.lastIndex=0;;){const r=Jo.exec(n),s=Jo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===i){_d(t,c===void 0?new qx(o,a,e):new jx(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new Xx(o),_d(t,d)),t=d}}}class Us{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);Yx(r,s,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const s=e[i];s.id in t&&n.push(s)}return n}}function vd(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const Zx=37297;let Kx=0;function Jx(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const xd=new Ge;function Qx(a){Ke._getMatrix(xd,Ke.workingColorSpace,a);const e=`mat3( ${xd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(a)){case so:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function bd(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),i=a.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const s=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Jx(a.getShaderSource(e),s)}else return i}function eb(a,e){const t=Qx(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tb(a,e){let t;switch(e){case gg:t="Linear";break;case _g:t="Reinhard";break;case vg:t="Cineon";break;case xg:t="ACESFilmic";break;case yg:t="AgX";break;case Mg:t="Neutral";break;case bg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ys=new W;function nb(){Ke.getLuminanceCoefficients(ys);const a=ys.x.toFixed(4),e=ys.y.toFixed(4),t=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function ab(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rb(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=a.getActiveAttrib(e,i),s=r.name;let o=1;r.type===a.FLOAT_MAT2&&(o=2),r.type===a.FLOAT_MAT3&&(o=3),r.type===a.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:a.getAttribLocation(e,s),locationSize:o}}return t}function br(a){return a!==""}function yd(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(a){return a.replace(sb,lb)}const ob=new Map;function lb(a,e){let t=We[e];if(t===void 0){const n=ob.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}const cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(a){return a.replace(cb,ub)}function ub(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ed(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function db(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Kh?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===Ym?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function hb(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case Ja:case Qa:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fb(a){let e="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case Qa:e="ENVMAP_MODE_REFRACTION";break}return e}function pb(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Jh:e="ENVMAP_BLENDING_MULTIPLY";break;case pg:e="ENVMAP_BLENDING_MIX";break;case mg:e="ENVMAP_BLENDING_ADD";break}return e}function mb(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gb(a,e,t,n){const i=a.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=db(t),c=hb(t),u=fb(t),d=pb(t),h=mb(t),f=ib(t),_=ab(r),m=i.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(br).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(br).join(`
`),p.length>0&&(p+=`
`)):(g=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?We.tonemapping_pars_fragment:"",t.toneMapping!==Pi?tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,eb("linearToOutputTexel",t.outputColorSpace),nb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),s=fc(s),s=yd(s,t),s=Md(s,t),o=fc(o),o=yd(o,t),o=Md(o,t),s=Sd(s),o=Sd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=y+g+s,v=y+p+o,T=vd(i,i.VERTEX_SHADER,b),C=vd(i,i.FRAGMENT_SHADER,v);i.attachShader(m,T),i.attachShader(m,C),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(D){if(a.debug.checkShaderErrors){const $=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(T).trim(),V=i.getShaderInfoLog(C).trim();let q=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(q=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,m,T,C);else{const k=bd(i,T,"vertex"),H=bd(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+k+`
`+H)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(I===""||V==="")&&(Y=!1);Y&&(D.diagnostics={runnable:q,programLog:$,vertexShader:{log:I,prefix:g},fragmentShader:{log:V,prefix:p}})}i.deleteShader(T),i.deleteShader(C),R=new Us(i,m),M=rb(i,m)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Zx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=C,this}let _b=0;class vb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new xb(e),t.set(e,n)),n}}class xb{constructor(e){this.id=_b++,this.code=e,this.usedTimes=0}}function bb(a,e,t,n,i,r,s){const o=new gf,l=new vb,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,S,D,$,I){const V=$.fog,q=I.geometry,Y=M.isMeshStandardMaterial?$.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),H=k&&k.mapping===ro?k.image.height:null,ae=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=le!==void 0?le.length:0;let Ne=0;q.morphAttributes.position!==void 0&&(Ne=1),q.morphAttributes.normal!==void 0&&(Ne=2),q.morphAttributes.color!==void 0&&(Ne=3);let $e,Z,ie,ue;if(ae){const rt=Dn[ae];$e=rt.vertexShader,Z=rt.fragmentShader}else $e=M.vertexShader,Z=M.fragmentShader,l.update(M),ie=l.getVertexShaderID(M),ue=l.getFragmentShaderID(M);const he=a.getRenderTarget(),Ue=a.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,Be=I.isBatchedMesh===!0,ct=!!M.map,Xe=!!M.matcap,dt=!!k,N=!!M.aoMap,Bt=!!M.lightMap,Le=!!M.bumpMap,qe=!!M.normalMap,Me=!!M.displacementMap,tt=!!M.emissiveMap,Pe=!!M.metalnessMap,P=!!M.roughnessMap,E=M.anisotropy>0,G=M.clearcoat>0,L=M.dispersion>0,B=M.iridescence>0,O=M.sheen>0,J=M.transmission>0,te=E&&!!M.anisotropyMap,se=G&&!!M.clearcoatMap,De=G&&!!M.clearcoatNormalMap,ne=G&&!!M.clearcoatRoughnessMap,fe=B&&!!M.iridescenceMap,ce=B&&!!M.iridescenceThicknessMap,Ee=O&&!!M.sheenColorMap,oe=O&&!!M.sheenRoughnessMap,ke=!!M.specularMap,Ie=!!M.specularColorMap,Qe=!!M.specularIntensityMap,U=J&&!!M.transmissionMap,pe=J&&!!M.thicknessMap,K=!!M.gradientMap,ee=!!M.alphaMap,ve=M.alphaTest>0,ge=!!M.alphaHash,Ve=!!M.extensions;let xt=Pi;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(xt=a.toneMapping);const Dt={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:Z,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Be,batchingColor:Be&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:he===null?a.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ir,alphaToCoverage:!!M.alphaToCoverage,map:ct,matcap:Xe,envMap:dt,envMapMode:dt&&k.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:Bt,bumpMap:Le,normalMap:qe,displacementMap:h&&Me,emissiveMap:tt,normalMapObjectSpace:qe&&M.normalMapType===wg,normalMapTangentSpace:qe&&M.normalMapType===Ag,metalnessMap:Pe,roughnessMap:P,anisotropy:E,anisotropyMap:te,clearcoat:G,clearcoatMap:se,clearcoatNormalMap:De,clearcoatRoughnessMap:ne,dispersion:L,iridescence:B,iridescenceMap:fe,iridescenceThicknessMap:ce,sheen:O,sheenColorMap:Ee,sheenRoughnessMap:oe,specularMap:ke,specularColorMap:Ie,specularIntensityMap:Qe,transmission:J,transmissionMap:U,thicknessMap:pe,gradientMap:K,opaque:M.transparent===!1&&M.blending===oa&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:ve,alphaHash:ge,combine:M.combine,mapUv:ct&&m(M.map.channel),aoMapUv:N&&m(M.aoMap.channel),lightMapUv:Bt&&m(M.lightMap.channel),bumpMapUv:Le&&m(M.bumpMap.channel),normalMapUv:qe&&m(M.normalMap.channel),displacementMapUv:Me&&m(M.displacementMap.channel),emissiveMapUv:tt&&m(M.emissiveMap.channel),metalnessMapUv:Pe&&m(M.metalnessMap.channel),roughnessMapUv:P&&m(M.roughnessMap.channel),anisotropyMapUv:te&&m(M.anisotropyMap.channel),clearcoatMapUv:se&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:De&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(M.sheenRoughnessMap.channel),specularMapUv:ke&&m(M.specularMap.channel),specularColorMapUv:Ie&&m(M.specularColorMap.channel),specularIntensityMapUv:Qe&&m(M.specularIntensityMap.channel),transmissionMapUv:U&&m(M.transmissionMap.channel),thicknessMapUv:pe&&m(M.thicknessMap.channel),alphaMapUv:ee&&m(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(ct||ee),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ue,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:xt,decodeVideoTexture:ct&&M.map.isVideoTexture===!0&&Ke.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:tt&&M.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===Xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ve&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&M.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(y(S,M),b(S,M),S.push(a.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const S=_[M.type];let D;if(S){const $=Dn[S];D=n_.clone($.uniforms)}else D=M.uniforms;return D}function T(M,S){let D;for(let $=0,I=u.length;$<I;$++){const V=u[$];if(V.cacheKey===S){D=V,++D.usedTimes;break}}return D===void 0&&(D=new gb(a,S,M,r),u.push(D)),D}function C(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:R}}function yb(){let a=new WeakMap;function e(s){return a.has(s)}function t(s){let o=a.get(s);return o===void 0&&(o={},a.set(s,o)),o}function n(s){a.delete(s)}function i(s,o,l){a.get(s)[o]=l}function r(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Mb(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Td(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Ad(){const a=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function s(d,h,f,_,m,g){let p=a[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},a[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=m,p.group=g),e++,p}function o(d,h,f,_,m,g){const p=s(d,h,f,_,m,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,h,f,_,m,g){const p=s(d,h,f,_,m,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||Mb),n.length>1&&n.sort(h||Td),i.length>1&&i.sort(h||Td)}function u(){for(let d=e,h=a.length;d<h;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function Sb(){let a=new WeakMap;function e(n,i){const r=a.get(n);let s;return r===void 0?(s=new Ad,a.set(n,[s])):i>=r.length?(s=new Ad,r.push(s)):s=r[i],s}function t(){a=new WeakMap}return{get:e,dispose:t}}function Eb(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Je};break;case"SpotLight":t={position:new W,direction:new W,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new W,halfWidth:new W,halfHeight:new W};break}return a[e.id]=t,t}}}function Tb(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let Ab=0;function wb(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function Cb(a){const e=new Eb,t=Tb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const i=new W,r=new St,s=new St;function o(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,m=0,g=0,p=0,y=0,b=0,v=0,T=0,C=0,A=0;c.sort(wb);for(let M=0,S=c.length;M<S;M++){const D=c[M],$=D.color,I=D.intensity,V=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=$.r*I,d+=$.g*I,h+=$.b*I;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],I);A++}else if(D.isDirectionalLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,H=t.get(D);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=Y,f++}else if(D.isSpotLight){const Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy($).multiplyScalar(I),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[m]=Y;const k=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,k.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[m]=k.matrix,D.castShadow){const H=t.get(D);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[m]=H,n.spotShadowMap[m]=q,v++}m++}else if(D.isRectAreaLight){const Y=e.get(D);Y.color.copy($).multiplyScalar(I),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=Y,g++}else if(D.isPointLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const k=D.shadow,H=t.get(D);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[_]=H,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=D.shadow.matrix,b++}n.point[_]=Y,_++}else if(D.isHemisphereLight){const Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(I),Y.groundColor.copy(D.groundColor).multiplyScalar(I),n.hemi[p]=Y,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==f||R.pointLength!==_||R.spotLength!==m||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.directionalLength=f,R.pointLength=_,R.spotLength=m,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=Ab++)}function l(c,u){let d=0,h=0,f=0,_=0,m=0;const g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),s.identity(),r.copy(b.matrixWorld),r.premultiply(g),s.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const v=n.hemi[m];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function wd(a){const e=new Cb(a),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function s(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function Rb(a){let e=new WeakMap;function t(i,r=0){const s=e.get(i);let o;return s===void 0?(o=new wd(a),e.set(i,[o])):r>=s.length?(o=new wd(a),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Pb extends jr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lb extends jr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ub(a,e,t){let n=new Ef;const i=new at,r=new at,s=new Mt,o=new Pb({depthPacking:Tg}),l=new Lb,c={},u=t.maxTextureSize,d={[Ui]:Xt,[Xt]:Ui,[Nn]:Nn},h=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Db,fragmentShader:Ib}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const _=new fi;_.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new zn(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(C,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const M=a.getRenderTarget(),S=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),$=a.state;$.setBlending(Ri),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const I=p!==Kn&&this.type===Kn,V=p===Kn&&this.type!==Kn;for(let q=0,Y=C.length;q<Y;q++){const k=C[q],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const ae=H.getFrameExtents();if(i.multiply(ae),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ae.x),i.x=r.x*ae.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ae.y),i.y=r.y*ae.y,H.mapSize.y=r.y)),H.map===null||I===!0||V===!0){const be=this.type!==Kn?{minFilter:Rn,magFilter:Rn}:{};H.map!==null&&H.map.dispose(),H.map=new ua(i.x,i.y,be),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}a.setRenderTarget(H.map),a.clear();const le=H.getViewportCount();for(let be=0;be<le;be++){const Ne=H.getViewport(be);s.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),$.viewport(s),H.updateMatrices(k,be),n=H.getFrustum(),v(A,R,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&y(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(M,S,D)};function y(C,A){const R=e.update(m);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ua(i.x,i.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,a.setRenderTarget(C.mapPass),a.clear(),a.renderBufferDirect(A,null,R,h,m,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,a.setRenderTarget(C.map),a.clear(),a.renderBufferDirect(A,null,R,f,m,null)}function b(C,A,R,M){let S=null;const D=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const $=S.uuid,I=A.uuid;let V=c[$];V===void 0&&(V={},c[$]=V);let q=V[I];q===void 0&&(q=S.clone(),V[I]=q,A.addEventListener("dispose",T)),S=q}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Kn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const $=a.properties.get(S);$.light=R}return S}function v(C,A,R,M,S){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Kn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const I=e.update(C),V=C.material;if(Array.isArray(V)){const q=I.groups;for(let Y=0,k=q.length;Y<k;Y++){const H=q[Y],ae=V[H.materialIndex];if(ae&&ae.visible){const le=b(C,ae,M,S);C.onBeforeShadow(a,C,A,R,I,le,H),a.renderBufferDirect(R,null,I,le,C,H),C.onAfterShadow(a,C,A,R,I,le,H)}}}else if(V.visible){const q=b(C,V,M,S);C.onBeforeShadow(a,C,A,R,I,q,null),a.renderBufferDirect(R,null,I,q,C,null),C.onAfterShadow(a,C,A,R,I,q,null)}}const $=C.children;for(let I=0,V=$.length;I<V;I++)v($[I],A,R,M,S)}function T(C){C.target.removeEventListener("dispose",T);for(const R in c){const M=c[R],S=C.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Nb={[Rl]:Pl,[Ll]:Ul,[Dl]:Nl,[Ka]:Il,[Pl]:Rl,[Ul]:Ll,[Nl]:Dl,[Il]:Ka};function Fb(a,e){function t(){let U=!1;const pe=new Mt;let K=null;const ee=new Mt(0,0,0,0);return{setMask:function(ve){K!==ve&&!U&&(a.colorMask(ve,ve,ve,ve),K=ve)},setLocked:function(ve){U=ve},setClear:function(ve,ge,Ve,xt,Dt){Dt===!0&&(ve*=xt,ge*=xt,Ve*=xt),pe.set(ve,ge,Ve,xt),ee.equals(pe)===!1&&(a.clearColor(ve,ge,Ve,xt),ee.copy(pe))},reset:function(){U=!1,K=null,ee.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,K=null,ee=null,ve=null;return{setReversed:function(ge){if(pe!==ge){const Ve=e.get("EXT_clip_control");pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);const xt=ve;ve=null,this.setClear(xt)}pe=ge},getReversed:function(){return pe},setTest:function(ge){ge?he(a.DEPTH_TEST):Ue(a.DEPTH_TEST)},setMask:function(ge){K!==ge&&!U&&(a.depthMask(ge),K=ge)},setFunc:function(ge){if(pe&&(ge=Nb[ge]),ee!==ge){switch(ge){case Rl:a.depthFunc(a.NEVER);break;case Pl:a.depthFunc(a.ALWAYS);break;case Ll:a.depthFunc(a.LESS);break;case Ka:a.depthFunc(a.LEQUAL);break;case Dl:a.depthFunc(a.EQUAL);break;case Il:a.depthFunc(a.GEQUAL);break;case Ul:a.depthFunc(a.GREATER);break;case Nl:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ee=ge}},setLocked:function(ge){U=ge},setClear:function(ge){ve!==ge&&(pe&&(ge=1-ge),a.clearDepth(ge),ve=ge)},reset:function(){U=!1,K=null,ee=null,ve=null,pe=!1}}}function i(){let U=!1,pe=null,K=null,ee=null,ve=null,ge=null,Ve=null,xt=null,Dt=null;return{setTest:function(rt){U||(rt?he(a.STENCIL_TEST):Ue(a.STENCIL_TEST))},setMask:function(rt){pe!==rt&&!U&&(a.stencilMask(rt),pe=rt)},setFunc:function(rt,bn,$n){(K!==rt||ee!==bn||ve!==$n)&&(a.stencilFunc(rt,bn,$n),K=rt,ee=bn,ve=$n)},setOp:function(rt,bn,$n){(ge!==rt||Ve!==bn||xt!==$n)&&(a.stencilOp(rt,bn,$n),ge=rt,Ve=bn,xt=$n)},setLocked:function(rt){U=rt},setClear:function(rt){Dt!==rt&&(a.clearStencil(rt),Dt=rt)},reset:function(){U=!1,pe=null,K=null,ee=null,ve=null,ge=null,Ve=null,xt=null,Dt=null}}}const r=new t,s=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],_=null,m=!1,g=null,p=null,y=null,b=null,v=null,T=null,C=null,A=new Je(0,0,0),R=0,M=!1,S=null,D=null,$=null,I=null,V=null;const q=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,k=0;const H=a.getParameter(a.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),Y=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Y=k>=2);let ae=null,le={};const be=a.getParameter(a.SCISSOR_BOX),Ne=a.getParameter(a.VIEWPORT),$e=new Mt().fromArray(be),Z=new Mt().fromArray(Ne);function ie(U,pe,K,ee){const ve=new Uint8Array(4),ge=a.createTexture();a.bindTexture(U,ge),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ve=0;Ve<K;Ve++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(pe,0,a.RGBA,1,1,ee,0,a.RGBA,a.UNSIGNED_BYTE,ve):a.texImage2D(pe+Ve,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ve);return ge}const ue={};ue[a.TEXTURE_2D]=ie(a.TEXTURE_2D,a.TEXTURE_2D,1),ue[a.TEXTURE_CUBE_MAP]=ie(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[a.TEXTURE_2D_ARRAY]=ie(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ue[a.TEXTURE_3D]=ie(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),he(a.DEPTH_TEST),s.setFunc(Ka),Le(!1),qe(Du),he(a.CULL_FACE),N(Ri);function he(U){u[U]!==!0&&(a.enable(U),u[U]=!0)}function Ue(U){u[U]!==!1&&(a.disable(U),u[U]=!1)}function Fe(U,pe){return d[U]!==pe?(a.bindFramebuffer(U,pe),d[U]=pe,U===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=pe),U===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=pe),!0):!1}function Be(U,pe){let K=f,ee=!1;if(U){K=h.get(pe),K===void 0&&(K=[],h.set(pe,K));const ve=U.textures;if(K.length!==ve.length||K[0]!==a.COLOR_ATTACHMENT0){for(let ge=0,Ve=ve.length;ge<Ve;ge++)K[ge]=a.COLOR_ATTACHMENT0+ge;K.length=ve.length,ee=!0}}else K[0]!==a.BACK&&(K[0]=a.BACK,ee=!0);ee&&a.drawBuffers(K)}function ct(U){return _!==U?(a.useProgram(U),_=U,!0):!1}const Xe={[Zi]:a.FUNC_ADD,[Km]:a.FUNC_SUBTRACT,[Jm]:a.FUNC_REVERSE_SUBTRACT};Xe[Qm]=a.MIN,Xe[eg]=a.MAX;const dt={[tg]:a.ZERO,[ng]:a.ONE,[ig]:a.SRC_COLOR,[wl]:a.SRC_ALPHA,[cg]:a.SRC_ALPHA_SATURATE,[og]:a.DST_COLOR,[rg]:a.DST_ALPHA,[ag]:a.ONE_MINUS_SRC_COLOR,[Cl]:a.ONE_MINUS_SRC_ALPHA,[lg]:a.ONE_MINUS_DST_COLOR,[sg]:a.ONE_MINUS_DST_ALPHA,[ug]:a.CONSTANT_COLOR,[dg]:a.ONE_MINUS_CONSTANT_COLOR,[hg]:a.CONSTANT_ALPHA,[fg]:a.ONE_MINUS_CONSTANT_ALPHA};function N(U,pe,K,ee,ve,ge,Ve,xt,Dt,rt){if(U===Ri){m===!0&&(Ue(a.BLEND),m=!1);return}if(m===!1&&(he(a.BLEND),m=!0),U!==Zm){if(U!==g||rt!==M){if((p!==Zi||v!==Zi)&&(a.blendEquation(a.FUNC_ADD),p=Zi,v=Zi),rt)switch(U){case oa:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Al:a.blendFunc(a.ONE,a.ONE);break;case Iu:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Uu:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case oa:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Al:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Iu:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Uu:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,T=null,C=null,A.set(0,0,0),R=0,g=U,M=rt}return}ve=ve||pe,ge=ge||K,Ve=Ve||ee,(pe!==p||ve!==v)&&(a.blendEquationSeparate(Xe[pe],Xe[ve]),p=pe,v=ve),(K!==y||ee!==b||ge!==T||Ve!==C)&&(a.blendFuncSeparate(dt[K],dt[ee],dt[ge],dt[Ve]),y=K,b=ee,T=ge,C=Ve),(xt.equals(A)===!1||Dt!==R)&&(a.blendColor(xt.r,xt.g,xt.b,Dt),A.copy(xt),R=Dt),g=U,M=!1}function Bt(U,pe){U.side===Nn?Ue(a.CULL_FACE):he(a.CULL_FACE);let K=U.side===Xt;pe&&(K=!K),Le(K),U.blending===oa&&U.transparent===!1?N(Ri):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);const ee=U.stencilWrite;o.setTest(ee),ee&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?he(a.SAMPLE_ALPHA_TO_COVERAGE):Ue(a.SAMPLE_ALPHA_TO_COVERAGE)}function Le(U){S!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),S=U)}function qe(U){U!==jm?(he(a.CULL_FACE),U!==D&&(U===Du?a.cullFace(a.BACK):U===Xm?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ue(a.CULL_FACE),D=U}function Me(U){U!==$&&(Y&&a.lineWidth(U),$=U)}function tt(U,pe,K){U?(he(a.POLYGON_OFFSET_FILL),(I!==pe||V!==K)&&(a.polygonOffset(pe,K),I=pe,V=K)):Ue(a.POLYGON_OFFSET_FILL)}function Pe(U){U?he(a.SCISSOR_TEST):Ue(a.SCISSOR_TEST)}function P(U){U===void 0&&(U=a.TEXTURE0+q-1),ae!==U&&(a.activeTexture(U),ae=U)}function E(U,pe,K){K===void 0&&(ae===null?K=a.TEXTURE0+q-1:K=ae);let ee=le[K];ee===void 0&&(ee={type:void 0,texture:void 0},le[K]=ee),(ee.type!==U||ee.texture!==pe)&&(ae!==K&&(a.activeTexture(K),ae=K),a.bindTexture(U,pe||ue[U]),ee.type=U,ee.texture=pe)}function G(){const U=le[ae];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function L(){try{a.compressedTexImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{a.compressedTexImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{a.texSubImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{a.texSubImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{a.texStorage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{a.texStorage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{a.texImage2D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{a.texImage3D.apply(a,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){$e.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function oe(U){Z.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function ke(U,pe){let K=c.get(pe);K===void 0&&(K=new WeakMap,c.set(pe,K));let ee=K.get(U);ee===void 0&&(ee=a.getUniformBlockIndex(pe,U.name),K.set(U,ee))}function Ie(U,pe){const ee=c.get(pe).get(U);l.get(pe)!==ee&&(a.uniformBlockBinding(pe,ee,U.__bindingPointIndex),l.set(pe,ee))}function Qe(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),s.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),u={},ae=null,le={},d={},h=new WeakMap,f=[],_=null,m=!1,g=null,p=null,y=null,b=null,v=null,T=null,C=null,A=new Je(0,0,0),R=0,M=!1,S=null,D=null,$=null,I=null,V=null,$e.set(0,0,a.canvas.width,a.canvas.height),Z.set(0,0,a.canvas.width,a.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:he,disable:Ue,bindFramebuffer:Fe,drawBuffers:Be,useProgram:ct,setBlending:N,setMaterial:Bt,setFlipSided:Le,setCullFace:qe,setLineWidth:Me,setPolygonOffset:tt,setScissorTest:Pe,activeTexture:P,bindTexture:E,unbindTexture:G,compressedTexImage2D:L,compressedTexImage3D:B,texImage2D:fe,texImage3D:ce,updateUBOMapping:ke,uniformBlockBinding:Ie,texStorage2D:De,texStorage3D:ne,texSubImage2D:O,texSubImage3D:J,compressedTexSubImage2D:te,compressedTexSubImage3D:se,scissor:Ee,viewport:oe,reset:Qe}}function Cd(a,e,t,n){const i=Ob(n);switch(t){case af:return a*e;case sf:return a*e;case of:return a*e*2;case lf:return a*e/i.components*i.byteLength;case Wc:return a*e/i.components*i.byteLength;case cf:return a*e*2/i.components*i.byteLength;case qc:return a*e*2/i.components*i.byteLength;case rf:return a*e*3/i.components*i.byteLength;case Cn:return a*e*4/i.components*i.byteLength;case jc:return a*e*4/i.components*i.byteLength;case Rs:case Ps:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Ls:case Ds:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Gl:return Math.max(a,16)*Math.max(e,8)/4;case kl:case Hl:return Math.max(a,8)*Math.max(e,8)/2;case $l:case Wl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ql:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Is:case oc:case lc:return Math.ceil(a/4)*Math.ceil(e/4)*16;case uf:case cc:return Math.ceil(a/4)*Math.ceil(e/4)*8;case uc:case dc:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ob(a){switch(a){case di:case ef:return{byteLength:1,components:1};case zr:case tf:case Gr:return{byteLength:2,components:1};case Gc:case $c:return{byteLength:2,components:4};case ca:case Hc:case ai:return{byteLength:4,components:1};case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function zb(a,e,t,n,i,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return f?new OffscreenCanvas(P,E):Zs("canvas")}function m(P,E,G){let L=1;const B=Pe(P);if((B.width>G||B.height>G)&&(L=G/Math.max(B.width,B.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const O=Math.floor(L*B.width),J=Math.floor(L*B.height);d===void 0&&(d=_(O,J));const te=E?_(O,J):d;return te.width=O,te.height=J,te.getContext("2d").drawImage(P,0,0,O,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+O+"x"+J+")."),te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){a.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function b(P,E,G,L,B=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let O=E;if(E===a.RED&&(G===a.FLOAT&&(O=a.R32F),G===a.HALF_FLOAT&&(O=a.R16F),G===a.UNSIGNED_BYTE&&(O=a.R8)),E===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(O=a.R8UI),G===a.UNSIGNED_SHORT&&(O=a.R16UI),G===a.UNSIGNED_INT&&(O=a.R32UI),G===a.BYTE&&(O=a.R8I),G===a.SHORT&&(O=a.R16I),G===a.INT&&(O=a.R32I)),E===a.RG&&(G===a.FLOAT&&(O=a.RG32F),G===a.HALF_FLOAT&&(O=a.RG16F),G===a.UNSIGNED_BYTE&&(O=a.RG8)),E===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(O=a.RG8UI),G===a.UNSIGNED_SHORT&&(O=a.RG16UI),G===a.UNSIGNED_INT&&(O=a.RG32UI),G===a.BYTE&&(O=a.RG8I),G===a.SHORT&&(O=a.RG16I),G===a.INT&&(O=a.RG32I)),E===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(O=a.RGB8UI),G===a.UNSIGNED_SHORT&&(O=a.RGB16UI),G===a.UNSIGNED_INT&&(O=a.RGB32UI),G===a.BYTE&&(O=a.RGB8I),G===a.SHORT&&(O=a.RGB16I),G===a.INT&&(O=a.RGB32I)),E===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(O=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(O=a.RGBA16UI),G===a.UNSIGNED_INT&&(O=a.RGBA32UI),G===a.BYTE&&(O=a.RGBA8I),G===a.SHORT&&(O=a.RGBA16I),G===a.INT&&(O=a.RGBA32I)),E===a.RGB&&G===a.UNSIGNED_INT_5_9_9_9_REV&&(O=a.RGB9_E5),E===a.RGBA){const J=B?so:Ke.getTransfer(L);G===a.FLOAT&&(O=a.RGBA32F),G===a.HALF_FLOAT&&(O=a.RGBA16F),G===a.UNSIGNED_BYTE&&(O=J===st?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(O=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(O=a.RGB5_A1)}return(O===a.R16F||O===a.R32F||O===a.RG16F||O===a.RG32F||O===a.RGBA16F||O===a.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function v(P,E){let G;return P?E===null||E===ca||E===er?G=a.DEPTH24_STENCIL8:E===ai?G=a.DEPTH32F_STENCIL8:E===zr&&(G=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ca||E===er?G=a.DEPTH_COMPONENT24:E===ai?G=a.DEPTH_COMPONENT32F:E===zr&&(G=a.DEPTH_COMPONENT16),G}function T(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==On?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){const E=P.target;E.removeEventListener("dispose",C),R(E),E.isVideoTexture&&u.delete(E)}function A(P){const E=P.target;E.removeEventListener("dispose",A),S(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,L=h.get(G);if(L){const B=L[E.__cacheKey];B.usedTimes--,B.usedTimes===0&&M(P),Object.keys(L).length===0&&h.delete(G)}n.remove(P)}function M(P){const E=n.get(P);a.deleteTexture(E.__webglTexture);const G=P.source,L=h.get(G);delete L[E.__cacheKey],s.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(E.__webglFramebuffer[L]))for(let B=0;B<E.__webglFramebuffer[L].length;B++)a.deleteFramebuffer(E.__webglFramebuffer[L][B]);else a.deleteFramebuffer(E.__webglFramebuffer[L]);E.__webglDepthbuffer&&a.deleteRenderbuffer(E.__webglDepthbuffer[L])}else{if(Array.isArray(E.__webglFramebuffer))for(let L=0;L<E.__webglFramebuffer.length;L++)a.deleteFramebuffer(E.__webglFramebuffer[L]);else a.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&a.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&a.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let L=0;L<E.__webglColorRenderbuffer.length;L++)E.__webglColorRenderbuffer[L]&&a.deleteRenderbuffer(E.__webglColorRenderbuffer[L]);E.__webglDepthRenderbuffer&&a.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let L=0,B=G.length;L<B;L++){const O=n.get(G[L]);O.__webglTexture&&(a.deleteTexture(O.__webglTexture),s.memory.textures--),n.remove(G[L])}n.remove(P)}let D=0;function $(){D=0}function I(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function V(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function q(P,E){const G=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,E);return}}t.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+E)}function Y(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,E);return}t.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+E)}function k(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,E);return}t.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+E)}function H(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ie(G,P,E);return}t.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+E)}const ae={[zl]:a.REPEAT,[Qi]:a.CLAMP_TO_EDGE,[Bl]:a.MIRRORED_REPEAT},le={[Rn]:a.NEAREST,[Sg]:a.NEAREST_MIPMAP_NEAREST,[ts]:a.NEAREST_MIPMAP_LINEAR,[On]:a.LINEAR,[Eo]:a.LINEAR_MIPMAP_NEAREST,[ea]:a.LINEAR_MIPMAP_LINEAR},be={[Cg]:a.NEVER,[Ug]:a.ALWAYS,[Rg]:a.LESS,[df]:a.LEQUAL,[Pg]:a.EQUAL,[Ig]:a.GEQUAL,[Lg]:a.GREATER,[Dg]:a.NOTEQUAL};function Ne(P,E){if(E.type===ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===On||E.magFilter===Eo||E.magFilter===ts||E.magFilter===ea||E.minFilter===On||E.minFilter===Eo||E.minFilter===ts||E.minFilter===ea)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ae[E.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ae[E.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ae[E.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,le[E.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==ts&&E.minFilter!==ea||E.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");a.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $e(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C));const L=E.source;let B=h.get(L);B===void 0&&(B={},h.set(L,B));const O=V(E);if(O!==P.__cacheKey){B[O]===void 0&&(B[O]={texture:a.createTexture(),usedTimes:0},s.memory.textures++,G=!0),B[O].usedTimes++;const J=B[P.__cacheKey];J!==void 0&&(B[P.__cacheKey].usedTimes--,J.usedTimes===0&&M(E)),P.__cacheKey=O,P.__webglTexture=B[O].texture}return G}function Z(P,E,G){let L=a.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(L=a.TEXTURE_2D_ARRAY),E.isData3DTexture&&(L=a.TEXTURE_3D);const B=$e(P,E),O=E.source;t.bindTexture(L,P.__webglTexture,a.TEXTURE0+G);const J=n.get(O);if(O.version!==J.__version||B===!0){t.activeTexture(a.TEXTURE0+G);const te=Ke.getPrimaries(Ke.workingColorSpace),se=E.colorSpace===Mi?null:Ke.getPrimaries(E.colorSpace),De=E.colorSpace===Mi||te===se?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,E.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,E.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ne=m(E.image,!1,i.maxTextureSize);ne=tt(E,ne);const fe=r.convert(E.format,E.colorSpace),ce=r.convert(E.type);let Ee=b(E.internalFormat,fe,ce,E.colorSpace,E.isVideoTexture);Ne(L,E);let oe;const ke=E.mipmaps,Ie=E.isVideoTexture!==!0,Qe=J.__version===void 0||B===!0,U=O.dataReady,pe=T(E,ne);if(E.isDepthTexture)Ee=v(E.format===tr,E.type),Qe&&(Ie?t.texStorage2D(a.TEXTURE_2D,1,Ee,ne.width,ne.height):t.texImage2D(a.TEXTURE_2D,0,Ee,ne.width,ne.height,0,fe,ce,null));else if(E.isDataTexture)if(ke.length>0){Ie&&Qe&&t.texStorage2D(a.TEXTURE_2D,pe,Ee,ke[0].width,ke[0].height);for(let K=0,ee=ke.length;K<ee;K++)oe=ke[K],Ie?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,oe.width,oe.height,fe,ce,oe.data):t.texImage2D(a.TEXTURE_2D,K,Ee,oe.width,oe.height,0,fe,ce,oe.data);E.generateMipmaps=!1}else Ie?(Qe&&t.texStorage2D(a.TEXTURE_2D,pe,Ee,ne.width,ne.height),U&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ne.width,ne.height,fe,ce,ne.data)):t.texImage2D(a.TEXTURE_2D,0,Ee,ne.width,ne.height,0,fe,ce,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ie&&Qe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,pe,Ee,ke[0].width,ke[0].height,ne.depth);for(let K=0,ee=ke.length;K<ee;K++)if(oe=ke[K],E.format!==Cn)if(fe!==null)if(Ie){if(U)if(E.layerUpdates.size>0){const ve=Cd(oe.width,oe.height,E.format,E.type);for(const ge of E.layerUpdates){const Ve=oe.data.subarray(ge*ve/oe.data.BYTES_PER_ELEMENT,(ge+1)*ve/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,ge,oe.width,oe.height,1,fe,Ve)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,oe.width,oe.height,ne.depth,fe,oe.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,K,Ee,oe.width,oe.height,ne.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?U&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,K,0,0,0,oe.width,oe.height,ne.depth,fe,ce,oe.data):t.texImage3D(a.TEXTURE_2D_ARRAY,K,Ee,oe.width,oe.height,ne.depth,0,fe,ce,oe.data)}else{Ie&&Qe&&t.texStorage2D(a.TEXTURE_2D,pe,Ee,ke[0].width,ke[0].height);for(let K=0,ee=ke.length;K<ee;K++)oe=ke[K],E.format!==Cn?fe!==null?Ie?U&&t.compressedTexSubImage2D(a.TEXTURE_2D,K,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(a.TEXTURE_2D,K,Ee,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,oe.width,oe.height,fe,ce,oe.data):t.texImage2D(a.TEXTURE_2D,K,Ee,oe.width,oe.height,0,fe,ce,oe.data)}else if(E.isDataArrayTexture)if(Ie){if(Qe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,pe,Ee,ne.width,ne.height,ne.depth),U)if(E.layerUpdates.size>0){const K=Cd(ne.width,ne.height,E.format,E.type);for(const ee of E.layerUpdates){const ve=ne.data.subarray(ee*K/ne.data.BYTES_PER_ELEMENT,(ee+1)*K/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,fe,ce,ve)}E.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,ce,ne.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Ee,ne.width,ne.height,ne.depth,0,fe,ce,ne.data);else if(E.isData3DTexture)Ie?(Qe&&t.texStorage3D(a.TEXTURE_3D,pe,Ee,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,ce,ne.data)):t.texImage3D(a.TEXTURE_3D,0,Ee,ne.width,ne.height,ne.depth,0,fe,ce,ne.data);else if(E.isFramebufferTexture){if(Qe)if(Ie)t.texStorage2D(a.TEXTURE_2D,pe,Ee,ne.width,ne.height);else{let K=ne.width,ee=ne.height;for(let ve=0;ve<pe;ve++)t.texImage2D(a.TEXTURE_2D,ve,Ee,K,ee,0,fe,ce,null),K>>=1,ee>>=1}}else if(ke.length>0){if(Ie&&Qe){const K=Pe(ke[0]);t.texStorage2D(a.TEXTURE_2D,pe,Ee,K.width,K.height)}for(let K=0,ee=ke.length;K<ee;K++)oe=ke[K],Ie?U&&t.texSubImage2D(a.TEXTURE_2D,K,0,0,fe,ce,oe):t.texImage2D(a.TEXTURE_2D,K,Ee,fe,ce,oe);E.generateMipmaps=!1}else if(Ie){if(Qe){const K=Pe(ne);t.texStorage2D(a.TEXTURE_2D,pe,Ee,K.width,K.height)}U&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,fe,ce,ne)}else t.texImage2D(a.TEXTURE_2D,0,Ee,fe,ce,ne);g(E)&&p(L),J.__version=O.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ie(P,E,G){if(E.image.length!==6)return;const L=$e(P,E),B=E.source;t.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+G);const O=n.get(B);if(B.version!==O.__version||L===!0){t.activeTexture(a.TEXTURE0+G);const J=Ke.getPrimaries(Ke.workingColorSpace),te=E.colorSpace===Mi?null:Ke.getPrimaries(E.colorSpace),se=E.colorSpace===Mi||J===te?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,E.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,E.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const De=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,fe=[];for(let ee=0;ee<6;ee++)!De&&!ne?fe[ee]=m(E.image[ee],!0,i.maxCubemapSize):fe[ee]=ne?E.image[ee].image:E.image[ee],fe[ee]=tt(E,fe[ee]);const ce=fe[0],Ee=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ke=b(E.internalFormat,Ee,oe,E.colorSpace),Ie=E.isVideoTexture!==!0,Qe=O.__version===void 0||L===!0,U=B.dataReady;let pe=T(E,ce);Ne(a.TEXTURE_CUBE_MAP,E);let K;if(De){Ie&&Qe&&t.texStorage2D(a.TEXTURE_CUBE_MAP,pe,ke,ce.width,ce.height);for(let ee=0;ee<6;ee++){K=fe[ee].mipmaps;for(let ve=0;ve<K.length;ve++){const ge=K[ve];E.format!==Cn?Ee!==null?Ie?U&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,ge.width,ge.height,Ee,ge.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,ke,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,0,0,ge.width,ge.height,Ee,oe,ge.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve,ke,ge.width,ge.height,0,Ee,oe,ge.data)}}}else{if(K=E.mipmaps,Ie&&Qe){K.length>0&&pe++;const ee=Pe(fe[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,pe,ke,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){Ie?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,fe[ee].width,fe[ee].height,Ee,oe,fe[ee].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,fe[ee].width,fe[ee].height,0,Ee,oe,fe[ee].data);for(let ve=0;ve<K.length;ve++){const Ve=K[ve].image[ee].image;Ie?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,Ve.width,Ve.height,Ee,oe,Ve.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,ke,Ve.width,Ve.height,0,Ee,oe,Ve.data)}}else{Ie?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ee,oe,fe[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ke,Ee,oe,fe[ee]);for(let ve=0;ve<K.length;ve++){const ge=K[ve];Ie?U&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,0,0,Ee,oe,ge.image[ee]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ve+1,ke,Ee,oe,ge.image[ee])}}}g(E)&&p(a.TEXTURE_CUBE_MAP),O.__version=B.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ue(P,E,G,L,B,O){const J=r.convert(G.format,G.colorSpace),te=r.convert(G.type),se=b(G.internalFormat,J,te,G.colorSpace),De=n.get(E),ne=n.get(G);if(ne.__renderTarget=E,!De.__hasExternalTextures){const fe=Math.max(1,E.width>>O),ce=Math.max(1,E.height>>O);B===a.TEXTURE_3D||B===a.TEXTURE_2D_ARRAY?t.texImage3D(B,O,se,fe,ce,E.depth,0,J,te,null):t.texImage2D(B,O,se,fe,ce,0,J,te,null)}t.bindFramebuffer(a.FRAMEBUFFER,P),qe(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,L,B,ne.__webglTexture,0,Le(E)):(B===a.TEXTURE_2D||B>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,L,B,ne.__webglTexture,O),t.bindFramebuffer(a.FRAMEBUFFER,null)}function he(P,E,G){if(a.bindRenderbuffer(a.RENDERBUFFER,P),E.depthBuffer){const L=E.depthTexture,B=L&&L.isDepthTexture?L.type:null,O=v(E.stencilBuffer,B),J=E.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,te=Le(E);qe(E)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,te,O,E.width,E.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,te,O,E.width,E.height):a.renderbufferStorage(a.RENDERBUFFER,O,E.width,E.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,P)}else{const L=E.textures;for(let B=0;B<L.length;B++){const O=L[B],J=r.convert(O.format,O.colorSpace),te=r.convert(O.type),se=b(O.internalFormat,J,te,O.colorSpace),De=Le(E);G&&qe(E)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,De,se,E.width,E.height):qe(E)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,De,se,E.width,E.height):a.renderbufferStorage(a.RENDERBUFFER,se,E.width,E.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ue(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const L=n.get(E.depthTexture);L.__renderTarget=E,(!L.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const B=L.__webglTexture,O=Le(E);if(E.depthTexture.format===Ha)qe(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,B,0,O):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,B,0);else if(E.depthTexture.format===tr)qe(E)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,B,0,O):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Fe(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const L=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),L){const B=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,L.removeEventListener("dispose",B)};L.addEventListener("dispose",B),E.__depthDisposeCallback=B}E.__boundDepthTexture=L}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ue(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(a.FRAMEBUFFER,E.__webglFramebuffer[L]),E.__webglDepthbuffer[L]===void 0)E.__webglDepthbuffer[L]=a.createRenderbuffer(),he(E.__webglDepthbuffer[L],P,!1);else{const B=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,O=E.__webglDepthbuffer[L];a.bindRenderbuffer(a.RENDERBUFFER,O),a.framebufferRenderbuffer(a.FRAMEBUFFER,B,a.RENDERBUFFER,O)}}else if(t.bindFramebuffer(a.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=a.createRenderbuffer(),he(E.__webglDepthbuffer,P,!1);else{const L=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,B),a.framebufferRenderbuffer(a.FRAMEBUFFER,L,a.RENDERBUFFER,B)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Be(P,E,G){const L=n.get(P);E!==void 0&&ue(L.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&Fe(P)}function ct(P){const E=P.texture,G=n.get(P),L=n.get(E);P.addEventListener("dispose",A);const B=P.textures,O=P.isWebGLCubeRenderTarget===!0,J=B.length>1;if(J||(L.__webglTexture===void 0&&(L.__webglTexture=a.createTexture()),L.__version=E.version,s.memory.textures++),O){G.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[te]=[];for(let se=0;se<E.mipmaps.length;se++)G.__webglFramebuffer[te][se]=a.createFramebuffer()}else G.__webglFramebuffer[te]=a.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)G.__webglFramebuffer[te]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(J)for(let te=0,se=B.length;te<se;te++){const De=n.get(B[te]);De.__webglTexture===void 0&&(De.__webglTexture=a.createTexture(),s.memory.textures++)}if(P.samples>0&&qe(P)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let te=0;te<B.length;te++){const se=B[te];G.__webglColorRenderbuffer[te]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[te]);const De=r.convert(se.format,se.colorSpace),ne=r.convert(se.type),fe=b(se.internalFormat,De,ne,se.colorSpace,P.isXRRenderTarget===!0),ce=Le(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,ce,fe,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+te,a.RENDERBUFFER,G.__webglColorRenderbuffer[te])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),he(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(O){t.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture),Ne(a.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps&&E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)ue(G.__webglFramebuffer[te][se],P,E,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+te,se);else ue(G.__webglFramebuffer[te],P,E,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);g(E)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){for(let te=0,se=B.length;te<se;te++){const De=B[te],ne=n.get(De);t.bindTexture(a.TEXTURE_2D,ne.__webglTexture),Ne(a.TEXTURE_2D,De),ue(G.__webglFramebuffer,P,De,a.COLOR_ATTACHMENT0+te,a.TEXTURE_2D,0),g(De)&&p(a.TEXTURE_2D)}t.unbindTexture()}else{let te=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),Ne(te,E),E.mipmaps&&E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)ue(G.__webglFramebuffer[se],P,E,a.COLOR_ATTACHMENT0,te,se);else ue(G.__webglFramebuffer,P,E,a.COLOR_ATTACHMENT0,te,0);g(E)&&p(te),t.unbindTexture()}P.depthBuffer&&Fe(P)}function Xe(P){const E=P.textures;for(let G=0,L=E.length;G<L;G++){const B=E[G];if(g(B)){const O=y(P),J=n.get(B).__webglTexture;t.bindTexture(O,J),p(O),t.unbindTexture()}}}const dt=[],N=[];function Bt(P){if(P.samples>0){if(qe(P)===!1){const E=P.textures,G=P.width,L=P.height;let B=a.COLOR_BUFFER_BIT;const O=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,J=n.get(P),te=E.length>1;if(te)for(let se=0;se<E.length;se++)t.bindFramebuffer(a.FRAMEBUFFER,J.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+se,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,J.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+se,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let se=0;se<E.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(B|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(B|=a.STENCIL_BUFFER_BIT)),te){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const De=n.get(E[se]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,De,0)}a.blitFramebuffer(0,0,G,L,0,0,G,L,B,a.NEAREST),l===!0&&(dt.length=0,N.length=0,dt.push(a.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(dt.push(O),N.push(O),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,N)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),te)for(let se=0;se<E.length;se++){t.bindFramebuffer(a.FRAMEBUFFER,J.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+se,a.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const De=n.get(E[se]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,J.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+se,a.TEXTURE_2D,De,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[E])}}}function Le(P){return Math.min(i.maxSamples,P.samples)}function qe(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(P){const E=s.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function tt(P,E){const G=P.colorSpace,L=P.format,B=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ir&&G!==Mi&&(Ke.getTransfer(G)===st?(L!==Cn||B!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=$,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=qe}function Bb(a,e){function t(n,i=Mi){let r;const s=Ke.getTransfer(i);if(n===di)return a.UNSIGNED_BYTE;if(n===Gc)return a.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return a.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return a.BYTE;if(n===tf)return a.SHORT;if(n===zr)return a.UNSIGNED_SHORT;if(n===Hc)return a.INT;if(n===ca)return a.UNSIGNED_INT;if(n===ai)return a.FLOAT;if(n===Gr)return a.HALF_FLOAT;if(n===af)return a.ALPHA;if(n===rf)return a.RGB;if(n===Cn)return a.RGBA;if(n===sf)return a.LUMINANCE;if(n===of)return a.LUMINANCE_ALPHA;if(n===Ha)return a.DEPTH_COMPONENT;if(n===tr)return a.DEPTH_STENCIL;if(n===lf)return a.RED;if(n===Wc)return a.RED_INTEGER;if(n===cf)return a.RG;if(n===qc)return a.RG_INTEGER;if(n===jc)return a.RGBA_INTEGER;if(n===Rs||n===Ps||n===Ls||n===Ds)if(s===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Wl||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Wl)return s===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jl||n===Xl||n===Yl||n===Zl||n===Kl||n===Jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===ac||n===rc||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Is||n===oc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Is)return s===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uf||n===cc||n===uc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Is)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}class kb extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yr extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vb={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const m of e.hand.values()){const g=t.getJointPose(m,n),p=this._getHandJoint(c,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $b{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Yt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Gn({vertexShader:Hb,fragmentShader:Gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zn(new lo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wb extends ar{constructor(e,t){super();const n=this;let i=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null;const m=new $b,g=t.getContextAttributes();let p=null,y=null;const b=[],v=[],T=new at;let C=null;const A=new gn;A.viewport=new Mt;const R=new gn;R.viewport=new Mt;const M=[A,R],S=new kb;let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Qo,b[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Qo,b[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=b[Z];return ie===void 0&&(ie=new Qo,b[Z]=ie),ie.getHandSpace()};function I(Z){const ie=v.indexOf(Z.inputSource);if(ie===-1)return;const ue=b[ie];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||s),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",q);for(let Z=0;Z<b.length;Z++){const ie=v[Z];ie!==null&&(v[Z]=null,b[Z].disconnect(ie))}D=null,$=null,m.reset(),e.setRenderTarget(p),f=null,h=null,d=null,i=null,y=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",V),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){const ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ua(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,ue=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?tr:Ha,ue=g.stencil?er:ca);const Ue={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=new XRWebGLBinding(i,t),h=d.createProjectionLayer(Ue),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new ua(h.textureWidth,h.textureHeight,{format:Cn,type:di,depthTexture:new Af(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Z){for(let ie=0;ie<Z.removed.length;ie++){const ue=Z.removed[ie],he=v.indexOf(ue);he>=0&&(v[he]=null,b[he].disconnect(ue))}for(let ie=0;ie<Z.added.length;ie++){const ue=Z.added[ie];let he=v.indexOf(ue);if(he===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=v.length){v.push(ue),he=Fe;break}else if(v[Fe]===null){v[Fe]=ue,he=Fe;break}if(he===-1)break}const Ue=b[he];Ue&&Ue.connect(ue)}}const Y=new W,k=new W;function H(Z,ie,ue){Y.setFromMatrixPosition(ie.matrixWorld),k.setFromMatrixPosition(ue.matrixWorld);const he=Y.distanceTo(k),Ue=ie.projectionMatrix.elements,Fe=ue.projectionMatrix.elements,Be=Ue[14]/(Ue[10]-1),ct=Ue[14]/(Ue[10]+1),Xe=(Ue[9]+1)/Ue[5],dt=(Ue[9]-1)/Ue[5],N=(Ue[8]-1)/Ue[0],Bt=(Fe[8]+1)/Fe[0],Le=Be*N,qe=Be*Bt,Me=he/(-N+Bt),tt=Me*-N;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(tt),Z.translateZ(Me),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ue[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Pe=Be+Me,P=ct+Me,E=Le-tt,G=qe+(he-tt),L=Xe*ct/P*Pe,B=dt*ct/P*Pe;Z.projectionMatrix.makePerspective(E,G,L,B,Pe,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ae(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ie=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),S.near=R.near=A.near=ie,S.far=R.far=A.far=ue,(D!==S.near||$!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,$=S.far),A.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,S.layers.mask=A.layers.mask|R.layers.mask;const he=Z.parent,Ue=S.cameras;ae(S,he);for(let Fe=0;Fe<Ue.length;Fe++)ae(Ue[Fe],he);Ue.length===2?H(S,A,R):S.projectionMatrix.copy(A.projectionMatrix),le(Z,S,he)};function le(Z,ie,ue){ue===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)};let be=null;function Ne(Z,ie){if(u=ie.getViewerPose(c||s),_=ie,u!==null){const ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;ue.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let Fe=0;Fe<ue.length;Fe++){const Be=ue[Fe];let ct=null;if(f!==null)ct=f.getViewport(Be);else{const dt=d.getViewSubImage(h,Be);ct=dt.viewport,Fe===0&&(e.setRenderTargetTextures(y,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(y))}let Xe=M[Fe];Xe===void 0&&(Xe=new gn,Xe.layers.enable(Fe),Xe.viewport=new Mt,M[Fe]=Xe),Xe.matrix.fromArray(Be.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Be.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ct.x,ct.y,ct.width,ct.height),Fe===0&&(S.matrix.copy(Xe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(Xe)}const Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const Fe=d.getDepthInformation(ue[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(e,Fe,i.renderState)}}for(let ue=0;ue<b.length;ue++){const he=v[ue],Ue=b[ue];he!==null&&Ue!==void 0&&Ue.update(he,ie,c||s)}be&&be(Z,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),_=null}const $e=new Tf;$e.setAnimationLoop(Ne),this.setAnimationLoop=function(Z){be=Z},this.dispose=function(){}}}const Wi=new hi,qb=new St;function jb(a,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yf(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,Wi.copy(v),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Wi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xb(a,e,t,n){let i={},r={},s=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const v=b.program;n.uniformBlockBinding(y,v)}function c(y,b){let v=i[y.id];v===void 0&&(_(y),v=u(y),i[y.id]=v,y.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(y,T);const C=e.render.frame;r[y.id]!==C&&(h(y),r[y.id]=C)}function u(y){const b=d();y.__bindingPointIndex=b;const v=a.createBuffer(),T=y.__size,C=y.usage;return a.bindBuffer(a.UNIFORM_BUFFER,v),a.bufferData(a.UNIFORM_BUFFER,T,C),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,b,v),v}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const b=i[y.id],v=y.uniforms,T=y.__cache;a.bindBuffer(a.UNIFORM_BUFFER,b);for(let C=0,A=v.length;C<A;C++){const R=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,S=R.length;M<S;M++){const D=R[M];if(f(D,C,M,T)===!0){const $=D.__offset,I=Array.isArray(D.value)?D.value:[D.value];let V=0;for(let q=0;q<I.length;q++){const Y=I[q],k=m(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,a.bufferSubData(a.UNIFORM_BUFFER,$+V,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,V),V+=k.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,$,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(y,b,v,T){const C=y.value,A=b+"_"+v;if(T[A]===void 0)return typeof C=="number"||typeof C=="boolean"?T[A]=C:T[A]=C.clone(),!0;{const R=T[A];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return T[A]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function _(y){const b=y.uniforms;let v=0;const T=16;for(let A=0,R=b.length;A<R;A++){const M=Array.isArray(b[A])?b[A]:[b[A]];for(let S=0,D=M.length;S<D;S++){const $=M[S],I=Array.isArray($.value)?$.value:[$.value];for(let V=0,q=I.length;V<q;V++){const Y=I[V],k=m(Y),H=v%T,ae=H%k.boundary,le=H+ae;v+=ae,le!==0&&T-le<k.storage&&(v+=T-le),$.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=k.storage}}}const C=v%T;return C>0&&(v+=T-C),y.__size=v,y.__cache={},this}function m(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){const b=y.target;b.removeEventListener("dispose",g);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),a.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const y in i)a.deleteBuffer(i[y]);s=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Yb{constructor(e={}){const{canvas:t=Fg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;const _=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Pi,this.toneMappingExposure=1;const v=this;let T=!1,C=0,A=0,R=null,M=-1,S=null;const D=new Mt,$=new Mt;let I=null;const V=new Je(0);let q=0,Y=t.width,k=t.height,H=1,ae=null,le=null;const be=new Mt(0,0,Y,k),Ne=new Mt(0,0,Y,k);let $e=!1;const Z=new Ef;let ie=!1,ue=!1;const he=new St,Ue=new St,Fe=new W,Be=new Mt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function dt(){return R===null?H:1}let N=n;function Bt(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vc}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){const F="webgl2";if(N=Bt(F,w),N===null)throw Bt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Le,qe,Me,tt,Pe,P,E,G,L,B,O,J,te,se,De,ne,fe,ce,Ee,oe,ke,Ie,Qe,U;function pe(){Le=new ex(N),Le.init(),Ie=new Bb(N,Le),qe=new jv(N,Le,e,Ie),Me=new Fb(N,Le),qe.reverseDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),tt=new ix(N),Pe=new yb,P=new zb(N,Le,Me,Pe,qe,Ie,tt),E=new Yv(v),G=new Qv(v),L=new c_(N),Qe=new Wv(N,L),B=new tx(N,L,tt,Qe),O=new rx(N,B,L,tt),Ee=new ax(N,qe,P),ne=new Xv(Pe),J=new bb(v,E,G,Le,qe,Qe,ne),te=new jb(v,Pe),se=new Sb,De=new Rb(Le),ce=new $v(v,E,G,Me,O,f,l),fe=new Ub(v,O,qe),U=new Xb(N,tt,qe,Me),oe=new qv(N,Le,tt),ke=new nx(N,Le,tt),tt.programs=J.programs,v.capabilities=qe,v.extensions=Le,v.properties=Pe,v.renderLists=se,v.shadowMap=fe,v.state=Me,v.info=tt}pe();const K=new Wb(v,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=Le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(Y,k,!1))},this.getSize=function(w){return w.set(Y,k)},this.setSize=function(w,F,j=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,k=F,t.width=Math.floor(w*H),t.height=Math.floor(F*H),j===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Y*H,k*H).floor()},this.setDrawingBufferSize=function(w,F,j){Y=w,k=F,H=j,t.width=Math.floor(w*j),t.height=Math.floor(F*j),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(be)},this.setViewport=function(w,F,j,X){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,F,j,X),Me.viewport(D.copy(be).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ne)},this.setScissor=function(w,F,j,X){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,F,j,X),Me.scissor($.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){Me.setScissorTest($e=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(w=!0,F=!0,j=!0){let X=0;if(w){let z=!1;if(R!==null){const re=R.texture.format;z=re===jc||re===qc||re===Wc}if(z){const re=R.texture.type,_e=re===di||re===ca||re===zr||re===er||re===Gc||re===$c,Te=ce.getClearColor(),Ae=ce.getClearAlpha(),ze=Te.r,He=Te.g,we=Te.b;_e?(_[0]=ze,_[1]=He,_[2]=we,_[3]=Ae,N.clearBufferuiv(N.COLOR,0,_)):(m[0]=ze,m[1]=He,m[2]=we,m[3]=Ae,N.clearBufferiv(N.COLOR,0,m))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT),j&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),se.dispose(),De.dispose(),Pe.dispose(),E.dispose(),G.dispose(),O.dispose(),Qe.dispose(),U.dispose(),J.dispose(),K.dispose(),K.removeEventListener("sessionstart",tu),K.removeEventListener("sessionend",nu),Oi.stop()};function ee(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=tt.autoReset,F=fe.enabled,j=fe.autoUpdate,X=fe.needsUpdate,z=fe.type;pe(),tt.autoReset=w,fe.enabled=F,fe.autoUpdate=j,fe.needsUpdate=X,fe.type=z}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ve(w){const F=w.target;F.removeEventListener("dispose",Ve),xt(F)}function xt(w){Dt(w),Pe.remove(w)}function Dt(w){const F=Pe.get(w).programs;F!==void 0&&(F.forEach(function(j){J.releaseProgram(j)}),w.isShaderMaterial&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,j,X,z,re){F===null&&(F=ct);const _e=z.isMesh&&z.matrixWorld.determinant()<0,Te=qf(w,F,j,X,z);Me.setMaterial(X,_e);let Ae=j.index,ze=1;if(X.wireframe===!0){if(Ae=B.getWireframeAttribute(j),Ae===void 0)return;ze=2}const He=j.drawRange,we=j.attributes.position;let et=He.start*ze,ht=(He.start+He.count)*ze;re!==null&&(et=Math.max(et,re.start*ze),ht=Math.min(ht,(re.start+re.count)*ze)),Ae!==null?(et=Math.max(et,0),ht=Math.min(ht,Ae.count)):we!=null&&(et=Math.max(et,0),ht=Math.min(ht,we.count));const ft=ht-et;if(ft<0||ft===1/0)return;Qe.setup(z,X,Te,j,Ae);let kt,nt=oe;if(Ae!==null&&(kt=L.get(Ae),nt=ke,nt.setIndex(kt)),z.isMesh)X.wireframe===!0?(Me.setLineWidth(X.wireframeLinewidth*dt()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(z.isLine){let Ce=X.linewidth;Ce===void 0&&(Ce=1),Me.setLineWidth(Ce*dt()),z.isLineSegments?nt.setMode(N.LINES):z.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else z.isPoints?nt.setMode(N.POINTS):z.isSprite&&nt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)nt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ce=z._multiDrawStarts,Wn=z._multiDrawCounts,it=z._multiDrawCount,yn=Ae?L.get(Ae).bytesPerElement:1,fa=Pe.get(X).currentProgram.getUniforms();for(let Jt=0;Jt<it;Jt++)fa.setValue(N,"_gl_DrawID",Jt),nt.render(Ce[Jt]/yn,Wn[Jt])}else if(z.isInstancedMesh)nt.renderInstances(et,ft,z.count);else if(j.isInstancedBufferGeometry){const Ce=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Wn=Math.min(j.instanceCount,Ce);nt.renderInstances(et,ft,Wn)}else nt.render(et,ft)};function rt(w,F,j){w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,Jr(w,F,j),w.side=Ui,w.needsUpdate=!0,Jr(w,F,j),w.side=Nn):Jr(w,F,j)}this.compile=function(w,F,j=null){j===null&&(j=w),p=De.get(j),p.init(F),b.push(p),j.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==j&&w.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const re=z.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){const Te=re[_e];rt(Te,j,z),X.add(Te)}else rt(re,j,z),X.add(re)}),b.pop(),p=null,X},this.compileAsync=function(w,F,j=null){const X=this.compile(w,F,j);return new Promise(z=>{function re(){if(X.forEach(function(_e){Pe.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){z(w);return}setTimeout(re,10)}Le.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let bn=null;function $n(w){bn&&bn(w)}function tu(){Oi.stop()}function nu(){Oi.start()}const Oi=new Tf;Oi.setAnimationLoop($n),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){bn=w,K.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},K.addEventListener("sessionstart",tu),K.addEventListener("sessionend",nu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,R),p=De.get(w,b.length),p.init(F),b.push(p),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Ue),ue=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ue),g=se.get(w,y.length),g.init(),y.push(g),K.enabled===!0&&K.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&ho(re,F,-1/0,v.sortObjects)}ho(w,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ae,le),Xe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Xe&&ce.addToRenderList(g,w),this.info.render.frame++,ie===!0&&ne.beginShadows();const j=p.state.shadowsArray;fe.render(j,w,F),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const re=F.cameras;if(z.length>0)for(let _e=0,Te=re.length;_e<Te;_e++){const Ae=re[_e];au(X,z,w,Ae)}Xe&&ce.render(w);for(let _e=0,Te=re.length;_e<Te;_e++){const Ae=re[_e];iu(g,w,Ae,Ae.viewport)}}else z.length>0&&au(X,z,w,F),Xe&&ce.render(w),iu(g,w,F);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,F),Qe.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ie===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ho(w,F,j,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){X&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ue);const _e=O.update(w),Te=w.material;Te.visible&&g.push(w,_e,Te,j,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const _e=O.update(w),Te=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Be.copy(_e.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Ue)),Array.isArray(Te)){const Ae=_e.groups;for(let ze=0,He=Ae.length;ze<He;ze++){const we=Ae[ze],et=Te[we.materialIndex];et&&et.visible&&g.push(w,_e,et,j,Be.z,we)}}else Te.visible&&g.push(w,_e,Te,j,Be.z,null)}}const re=w.children;for(let _e=0,Te=re.length;_e<Te;_e++)ho(re[_e],F,j,X)}function iu(w,F,j,X){const z=w.opaque,re=w.transmissive,_e=w.transparent;p.setupLightsView(j),ie===!0&&ne.setGlobalState(v.clippingPlanes,j),X&&Me.viewport(D.copy(X)),z.length>0&&Kr(z,F,j),re.length>0&&Kr(re,F,j),_e.length>0&&Kr(_e,F,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function au(w,F,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ua(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Gr:di,minFilter:ea,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const re=p.state.transmissionRenderTarget[X.id],_e=X.viewport||D;re.setSize(_e.z,_e.w);const Te=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(V),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Xe&&ce.render(j);const Ae=v.toneMapping;v.toneMapping=Pi;const ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ie===!0&&ne.setGlobalState(v.clippingPlanes,X),Kr(w,j,X),P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re),Le.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let we=0,et=F.length;we<et;we++){const ht=F[we],ft=ht.object,kt=ht.geometry,nt=ht.material,Ce=ht.group;if(nt.side===Nn&&ft.layers.test(X.layers)){const Wn=nt.side;nt.side=Xt,nt.needsUpdate=!0,ru(ft,j,X,kt,nt,Ce),nt.side=Wn,nt.needsUpdate=!0,He=!0}}He===!0&&(P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re))}v.setRenderTarget(Te),v.setClearColor(V,q),ze!==void 0&&(X.viewport=ze),v.toneMapping=Ae}function Kr(w,F,j){const X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,re=w.length;z<re;z++){const _e=w[z],Te=_e.object,Ae=_e.geometry,ze=X===null?_e.material:X,He=_e.group;Te.layers.test(j.layers)&&ru(Te,F,j,Ae,ze,He)}}function ru(w,F,j,X,z,re){w.onBeforeRender(v,F,j,X,z,re),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,F,j,X,w,re),z.transparent===!0&&z.side===Nn&&z.forceSinglePass===!1?(z.side=Xt,z.needsUpdate=!0,v.renderBufferDirect(j,F,X,z,w,re),z.side=Ui,z.needsUpdate=!0,v.renderBufferDirect(j,F,X,z,w,re),z.side=Nn):v.renderBufferDirect(j,F,X,z,w,re),w.onAfterRender(v,F,j,X,z,re)}function Jr(w,F,j){F.isScene!==!0&&(F=ct);const X=Pe.get(w),z=p.state.lights,re=p.state.shadowsArray,_e=z.state.version,Te=J.getParameters(w,z.state,re,F,j),Ae=J.getProgramCacheKey(Te);let ze=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?G:E).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Ve),ze=new Map,X.programs=ze);let He=ze.get(Ae);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===_e)return ou(w,Te),He}else Te.uniforms=J.getUniforms(w),w.onBeforeCompile(Te,v),He=J.acquireProgram(Te,Ae),ze.set(Ae,He),X.uniforms=Te.uniforms;const we=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(we.clippingPlanes=ne.uniform),ou(w,Te),X.needsLights=Xf(w),X.lightsStateVersion=_e,X.needsLights&&(we.ambientLightColor.value=z.state.ambient,we.lightProbe.value=z.state.probe,we.directionalLights.value=z.state.directional,we.directionalLightShadows.value=z.state.directionalShadow,we.spotLights.value=z.state.spot,we.spotLightShadows.value=z.state.spotShadow,we.rectAreaLights.value=z.state.rectArea,we.ltc_1.value=z.state.rectAreaLTC1,we.ltc_2.value=z.state.rectAreaLTC2,we.pointLights.value=z.state.point,we.pointLightShadows.value=z.state.pointShadow,we.hemisphereLights.value=z.state.hemi,we.directionalShadowMap.value=z.state.directionalShadowMap,we.directionalShadowMatrix.value=z.state.directionalShadowMatrix,we.spotShadowMap.value=z.state.spotShadowMap,we.spotLightMatrix.value=z.state.spotLightMatrix,we.spotLightMap.value=z.state.spotLightMap,we.pointShadowMap.value=z.state.pointShadowMap,we.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function su(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Us.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function ou(w,F){const j=Pe.get(w);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function qf(w,F,j,X,z){F.isScene!==!0&&(F=ct),P.resetTextureUnits();const re=F.fog,_e=X.isMeshStandardMaterial?F.environment:null,Te=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ir,Ae=(X.isMeshStandardMaterial?G:E).get(X.envMap||_e),ze=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,He=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),we=!!j.morphAttributes.position,et=!!j.morphAttributes.normal,ht=!!j.morphAttributes.color;let ft=Pi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ft=v.toneMapping);const kt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,nt=kt!==void 0?kt.length:0,Ce=Pe.get(X),Wn=p.state.lights;if(ie===!0&&(ue===!0||w!==S)){const un=w===S&&X.id===M;ne.setState(X,w,un)}let it=!1;X.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Wn.state.version||Ce.outputColorSpace!==Te||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==Ae||X.fog===!0&&Ce.fog!==re||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==He||Ce.morphTargets!==we||Ce.morphNormals!==et||Ce.morphColors!==ht||Ce.toneMapping!==ft||Ce.morphTargetsCount!==nt)&&(it=!0):(it=!0,Ce.__version=X.version);let yn=Ce.currentProgram;it===!0&&(yn=Jr(X,F,z));let fa=!1,Jt=!1,or=!1;const pt=yn.getUniforms(),Pn=Ce.uniforms;if(Me.useProgram(yn.program)&&(fa=!0,Jt=!0,or=!0),X.id!==M&&(M=X.id,Jt=!0),fa||S!==w){Me.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),zg(he),Bg(he),pt.setValue(N,"projectionMatrix",he)):pt.setValue(N,"projectionMatrix",w.projectionMatrix),pt.setValue(N,"viewMatrix",w.matrixWorldInverse);const pi=pt.map.cameraPosition;pi!==void 0&&pi.setValue(N,Fe.setFromMatrixPosition(w.matrixWorld)),qe.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Jt=!0,or=!0)}if(z.isSkinnedMesh){pt.setOptional(N,z,"bindMatrix"),pt.setOptional(N,z,"bindMatrixInverse");const un=z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),pt.setValue(N,"boneTexture",un.boneTexture,P))}z.isBatchedMesh&&(pt.setOptional(N,z,"batchingTexture"),pt.setValue(N,"batchingTexture",z._matricesTexture,P),pt.setOptional(N,z,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",z._indirectTexture,P),pt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",z._colorsTexture,P));const lr=j.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&Ee.update(z,j,yn),(Jt||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,pt.setValue(N,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=Ae,Pn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),Jt&&(pt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&jf(Pn,or),re&&X.fog===!0&&te.refreshFogUniforms(Pn,re),te.refreshMaterialUniforms(Pn,X,H,k,p.state.transmissionRenderTarget[w.id]),Us.upload(N,su(Ce),Pn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Us.upload(N,su(Ce),Pn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(N,"center",z.center),pt.setValue(N,"modelViewMatrix",z.modelViewMatrix),pt.setValue(N,"normalMatrix",z.normalMatrix),pt.setValue(N,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const un=X.uniformsGroups;for(let pi=0,mi=un.length;pi<mi;pi++){const lu=un[pi];U.update(lu,yn),U.bind(lu,yn)}}return yn}function jf(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Xf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,j){Pe.get(w.texture).__webglTexture=F,Pe.get(w.depthTexture).__webglTexture=j;const X=Pe.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=j===void 0,X.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const j=Pe.get(w);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,j=0){R=w,C=F,A=j;let X=!0,z=null,re=!1,_e=!1;if(w){const Ae=Pe.get(w);if(Ae.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(Ae.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ae.__hasExternalTextures)P.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const we=w.depthTexture;if(Ae.__boundDepthTexture!==we){if(we!==null&&Pe.has(we)&&(w.width!==we.image.width||w.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(_e=!0);const He=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[F])?z=He[F][j]:z=He[F],re=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?z=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[j]:z=He,D.copy(w.viewport),$.copy(w.scissor),I=w.scissorTest}else D.copy(be).multiplyScalar(H).floor(),$.copy(Ne).multiplyScalar(H).floor(),I=$e;if(Me.bindFramebuffer(N.FRAMEBUFFER,z)&&X&&Me.drawBuffers(w,z),Me.viewport(D),Me.scissor($),Me.setScissorTest(I),re){const Ae=Pe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,j)}else if(_e){const Ae=Pe.get(w.texture),ze=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.__webglTexture,j||0,ze)}M=-1},this.readRenderTargetPixels=function(w,F,j,X,z,re,_e){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){Me.bindFramebuffer(N.FRAMEBUFFER,Te);try{const Ae=w.texture,ze=Ae.format,He=Ae.type;if(!qe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&j>=0&&j<=w.height-z&&N.readPixels(F,j,X,z,Ie.convert(ze),Ie.convert(He),re)}finally{const Ae=R!==null?Pe.get(R).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,F,j,X,z,re,_e){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){const Ae=w.texture,ze=Ae.format,He=Ae.type;if(!qe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&j>=0&&j<=w.height-z){Me.bindFramebuffer(N.FRAMEBUFFER,Te);const we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(F,j,X,z,Ie.convert(ze),Ie.convert(He),0);const et=R!==null?Pe.get(R).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,et);const ht=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Og(N,ht,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(we),N.deleteSync(ht),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,j=0){w.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-j),z=Math.floor(w.image.width*X),re=Math.floor(w.image.height*X),_e=F!==null?F.x:0,Te=F!==null?F.y:0;P.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,_e,Te,z,re),Me.unbindTexture()},this.copyTextureToTexture=function(w,F,j=null,X=null,z=0){w.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],z=arguments[3]||0,j=null);let re,_e,Te,Ae,ze,He,we,et,ht;const ft=w.isCompressedTexture?w.mipmaps[z]:w.image;j!==null?(re=j.max.x-j.min.x,_e=j.max.y-j.min.y,Te=j.isBox3?j.max.z-j.min.z:1,Ae=j.min.x,ze=j.min.y,He=j.isBox3?j.min.z:0):(re=ft.width,_e=ft.height,Te=ft.depth||1,Ae=0,ze=0,He=0),X!==null?(we=X.x,et=X.y,ht=X.z):(we=0,et=0,ht=0);const kt=Ie.convert(F.format),nt=Ie.convert(F.type);let Ce;F.isData3DTexture?(P.setTexture3D(F,0),Ce=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(P.setTexture2DArray(F,0),Ce=N.TEXTURE_2D_ARRAY):(P.setTexture2D(F,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const Wn=N.getParameter(N.UNPACK_ROW_LENGTH),it=N.getParameter(N.UNPACK_IMAGE_HEIGHT),yn=N.getParameter(N.UNPACK_SKIP_PIXELS),fa=N.getParameter(N.UNPACK_SKIP_ROWS),Jt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),N.pixelStorei(N.UNPACK_SKIP_ROWS,ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He);const or=w.isDataArrayTexture||w.isData3DTexture,pt=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Pn=Pe.get(w),lr=Pe.get(F),un=Pe.get(Pn.__renderTarget),pi=Pe.get(lr.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Te;mi++)or&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,z,He+mi),w.isDepthTexture?(pt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.get(F).__webglTexture,z,ht+mi),N.blitFramebuffer(Ae,ze,re,_e,we,et,re,_e,N.DEPTH_BUFFER_BIT,N.NEAREST)):pt?N.copyTexSubImage3D(Ce,z,we,et,ht+mi,Ae,ze,re,_e):N.copyTexSubImage2D(Ce,z,we,et,ht+mi,Ae,ze,re,_e);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pt?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ce,z,we,et,ht,re,_e,Te,kt,nt,ft.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,z,we,et,ht,re,_e,Te,kt,ft.data):N.texSubImage3D(Ce,z,we,et,ht,re,_e,Te,kt,nt,ft):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,we,et,re,_e,kt,nt,ft.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,we,et,ft.width,ft.height,kt,ft.data):N.texSubImage2D(N.TEXTURE_2D,z,we,et,re,_e,kt,nt,ft);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),N.pixelStorei(N.UNPACK_SKIP_PIXELS,yn),N.pixelStorei(N.UNPACK_SKIP_ROWS,fa),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt),z===0&&F.generateMipmaps&&N.generateMipmap(Ce),Me.unbindTexture()},this.copyTextureToTexture3D=function(w,F,j=null,X=null,z=0){return w.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],z=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,j,X,z)},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,Me.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Zb extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kb extends jr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rd=new St,pc=new mf,Ms=new oo,Ss=new W;class Jb extends Zt{constructor(e=new fi,t=new Kb){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(i),Ms.radius+=r,e.ray.intersectsSphere(Ms)===!1)return;Rd.copy(i).invert(),pc.copy(e.ray).applyMatrix4(Rd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let _=h,m=f;_<m;_++){const g=c.getX(_);Ss.fromBufferAttribute(d,g),Pd(Ss,g,l,i,e,t,this)}}else{const h=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let _=h,m=f;_<m;_++)Ss.fromBufferAttribute(d,_),Pd(Ss,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pd(a,e,t,n,i,r,s){const o=pc.distanceSqToPoint(a);if(o<t){const l=new W;pc.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Yc extends fi{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],s=[];o(i),c(n),u(),this.setAttribute("position",new Vn(r,3)),this.setAttribute("normal",new Vn(r.slice(),3)),this.setAttribute("uv",new Vn(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new W,v=new W,T=new W;for(let C=0;C<t.length;C+=3)f(t[C+0],b),f(t[C+1],v),f(t[C+2],T),l(b,v,T,y)}function l(y,b,v,T){const C=T+1,A=[];for(let R=0;R<=C;R++){A[R]=[];const M=y.clone().lerp(v,R/C),S=b.clone().lerp(v,R/C),D=C-R;for(let $=0;$<=D;$++)$===0&&R===C?A[R][$]=M:A[R][$]=M.clone().lerp(S,$/D)}for(let R=0;R<C;R++)for(let M=0;M<2*(C-R)-1;M++){const S=Math.floor(M/2);M%2===0?(h(A[R][S+1]),h(A[R+1][S]),h(A[R][S])):(h(A[R][S+1]),h(A[R+1][S+1]),h(A[R+1][S]))}}function c(y){const b=new W;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const y=new W;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;s.push(v,1-T)}_(),d()}function d(){for(let y=0;y<s.length;y+=6){const b=s[y+0],v=s[y+2],T=s[y+4],C=Math.max(b,v,T),A=Math.min(b,v,T);C>.9&&A<.1&&(b<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),T<.2&&(s[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,b){const v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function _(){const y=new W,b=new W,v=new W,T=new W,C=new at,A=new at,R=new at;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),C.set(s[S+0],s[S+1]),A.set(s[S+2],s[S+3]),R.set(s[S+4],s[S+5]),T.copy(y).add(b).add(v).divideScalar(3);const D=g(T);m(C,S+0,y,D),m(A,S+2,b,D),m(R,S+4,v,D)}}function m(y,b,v,T){T<0&&y.x===1&&(s[b]=y.x-1),v.x===0&&v.z===0&&(s[b]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.vertices,e.indices,e.radius,e.details)}}class Ks extends Yc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}class Qb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ld(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ld();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ld(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vc);const Zc=`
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
}`,Lf=`
uniform float uTiempo; uniform float uAmp;
float desplaza(vec3 p){
  float t = uTiempo;
  float n = snoise(p * 1.45 + vec3(t * 0.32, t * 0.27, -t * 0.21)) * 0.85;
  n += snoise(p * 2.7 + vec3(-t * 0.45, t * 0.38, t * 0.3)) * 0.15;
  return n * uAmp;
}
vec3 desplazado(vec3 p){ vec3 d = normalize(p); return d * (1.0 + desplaza(d)); }`,ey=`
${Zc}
${Lf}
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
}`,ty=`
${Zc}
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
}`,ny=`
${Zc}
${Lf}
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
}`,iy=`
uniform vec3 uPunto; uniform float uClaro;
varying float vFres; varying float vFrente;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.15, d) * (0.05 + vFres * 0.16) * mix(0.35, 1.0, vFrente);
  gl_FragColor = vec4(uPunto, a);
}`,ay=(()=>{try{const a=document.createElement("canvas");return!!(a.getContext("webgl2")||a.getContext("webgl"))}catch{return!1}})(),Dd={oscuro:{nucleo:"#2A1680",borde:"#6A3BF5",brillo:"#E7B6FF",punto:"#9C86FF"},claro:{nucleo:"#2B1785",borde:"#7448FF",brillo:"#F2BDFF",punto:"#A58FFF"}};class ry{canvas;renderer;escena=new Zb;camara=new gn(32,1,.1,20);grupo=new yr;piel;puntos;reloj=new Qb;raf=0;visible=!0;impulso=0;hablandoObj=0;hablandoAct=0;obs;obsModo;alVisibilidad=()=>this.bucle();constructor(e){this.canvas=document.createElement("canvas"),this.canvas.className="burbuja-gl",this.canvas.setAttribute("aria-hidden","true"),this.renderer=new Yb({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:"low-power",premultipliedAlpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0);const t=Math.round(e*1.5);this.renderer.setSize(t,t,!1),this.camara.position.set(0,0,4.6);const n={uTiempo:{value:0},uAmp:{value:.085}};this.piel=new Gn({vertexShader:ey,fragmentShader:ty,transparent:!0,depthWrite:!1,side:Nn,uniforms:{...n,uClaro:{value:0},uEnergia:{value:0},uPequeno:{value:e<90?1:0},uNucleo:{value:new Je},uBorde:{value:new Je},uBrillo:{value:new Je}}}),this.puntos=new Gn({vertexShader:ny,fragmentShader:iy,transparent:!0,depthWrite:!1,uniforms:{uTiempo:this.piel.uniforms.uTiempo,uAmp:this.piel.uniforms.uAmp,uTam:{value:Math.max(1.1,e/120)*this.renderer.getPixelRatio()},uPunto:{value:new Je},uClaro:this.piel.uniforms.uClaro}});const i=e>100?64:40;this.grupo.add(new zn(new Ks(1,i),this.piel)),e>=90&&this.grupo.add(new Jb(new Ks(1,e>120?34:24),this.puntos)),this.escena.add(this.grupo),this.aplicarModo(),this.obs=new IntersectionObserver(([r])=>{this.visible=r.isIntersecting,this.bucle()}),this.obs.observe(this.canvas),this.obsModo=new MutationObserver(()=>this.aplicarModo()),this.obsModo.observe(document.documentElement,{attributes:!0,attributeFilter:["data-modo"]}),document.addEventListener("visibilitychange",this.alVisibilidad),this.bucle()}aplicarModo(){const e=document.documentElement.dataset.modo!=="oscuro",t=e?Dd.claro:Dd.oscuro,n=this.piel.uniforms;n.uNucleo.value.set(t.nucleo),n.uBorde.value.set(t.borde),n.uBrillo.value.set(t.brillo),this.puntos.uniforms.uPunto.value.set(t.punto),n.uClaro.value=e?1:0;const i=e?oa:Al;this.piel.blending=i,this.puntos.blending=i,this.piel.needsUpdate=!0,this.puntos.needsUpdate=!0}bucle(){if(cancelAnimationFrame(this.raf),!this.visible||document.hidden)return;const e=()=>{const t=Math.min(this.reloj.getDelta(),.05),n=this.piel.uniforms;this.hablandoAct+=(this.hablandoObj-this.hablandoAct)*Math.min(1,t*4),this.impulso*=Math.pow(.02,t);const i=1+this.hablandoAct*.9+this.impulso*1.5;n.uTiempo.value+=t*i,n.uAmp.value=.085+this.hablandoAct*.045+this.impulso*.06,n.uEnergia.value=this.hablandoAct*.6+this.impulso,this.grupo.rotation.y+=t*.18,this.grupo.rotation.x=Math.sin(n.uTiempo.value*.21)*.25,this.renderer.render(this.escena,this.camara),this.raf=requestAnimationFrame(e)};this.reloj.getDelta(),this.raf=requestAnimationFrame(e)}latir(){this.impulso=Math.min(1,this.impulso+.55)}hablando(e){this.hablandoObj=e?1:0}destruir(){cancelAnimationFrame(this.raf),this.obs.disconnect(),this.obsModo.disconnect(),document.removeEventListener("visibilitychange",this.alVisibilidad),this.grupo.traverse(e=>{e.geometry?.dispose()}),this.piel.dispose(),this.puntos.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}}class sr{el;respiracion;nucleo;halo;burbuja=null;constructor(e=96,t=""){if(this.el=document.createElement("div"),this.el.className=`orbe ${t}`.trim(),this.el.style.setProperty("--tam",`${e}px`),this.el.setAttribute("aria-hidden","true"),this.el.innerHTML='<div class="orbe-halo"></div><div class="orbe-nucleo"><div class="orbe-remolino"></div><div class="orbe-brillo"></div></div>',this.nucleo=this.el.querySelector(".orbe-nucleo"),this.halo=this.el.querySelector(".orbe-halo"),ay&&!Ci())try{this.burbuja=new ry(e),this.el.classList.add("orbe-3d"),this.el.append(this.burbuja.canvas)}catch{this.burbuja=null}this.respirar()}get cuerpo(){return this.burbuja?this.burbuja.canvas:this.nucleo}respirar(){this.respiracion?.kill(),!Ci()&&(xe.set(this.cuerpo,{scale:1}),this.respiracion=xe.to(this.cuerpo,{scale:1.04,duration:2,ease:"sine.inOut",yoyo:!0,repeat:-1}))}latir(){this.burbuja?.latir(),!Ci()&&xe.fromTo(this.halo,{scale:1,opacity:.5},{scale:1.25,opacity:0,duration:.5,ease:"power2.out",overwrite:!0})}hablando(e){this.el.classList.toggle("hablando",e),this.burbuja?.hablando(e)}destruir(){this.respiracion?.kill(),xe.killTweensOf([this.nucleo,this.halo,this.el,this.cuerpo]),this.burbuja?.destruir(),this.el.remove()}}const Ns="http://www.w3.org/2000/svg";let Pa=null,sy=0;const oy=(()=>{const a=navigator.userAgent;return/Chrome\/|Chromium\/|Edg\//.test(a)&&!/Firefox\//.test(a)&&CSS.supports("backdrop-filter","url(#x)")})();function ly(){return Pa||(Pa=document.createElementNS(Ns,"svg"),Pa.setAttribute("aria-hidden","true"),Pa.style.cssText="position:absolute;width:0;height:0;overflow:hidden",document.body.appendChild(Pa)),Pa}function cy(a,e,t,n){const r=Math.max(8,Math.round(a*.5)),s=Math.max(8,Math.round(e*.5)),o=document.createElement("canvas");o.width=r,o.height=s;const l=o.getContext("2d"),c=l.createImageData(r,s),u=t*.5,d=n*.5;for(let h=0;h<s;h++)for(let f=0;f<r;f++){const _=Math.abs(f+.5-r/2)-(r/2-u),m=Math.abs(h+.5-s/2)-(s/2-u),p=-(Math.hypot(Math.max(_,0),Math.max(m,0))+Math.min(Math.max(_,m),0)-u);let y=0,b=0;if(p<d&&p>0){const T=1-p/d,C=T*T*T,A=r/2-(f+.5),R=s/2-(h+.5),M=Math.hypot(A,R)||1;y=A/M*C,b=R/M*C}const v=(h*r+f)*4;c.data[v]=128+y*127,c.data[v+1]=128+b*127,c.data[v+2]=128,c.data[v+3]=255}return l.putImageData(c,0,0),o.toDataURL()}function an(a,{refraccion:e=!0,escala:t=38,bisel:n=26}={}){if(a.classList.add("cristal"),window.matchMedia("(pointer: fine)").matches&&(a.addEventListener("pointermove",d=>{const h=a.getBoundingClientRect(),f=(d.clientX-h.left)/h.width*100,_=(d.clientY-h.top)/h.height*100;a.style.setProperty("--px",`${f.toFixed(1)}%`),a.style.setProperty("--py",`${_.toFixed(1)}%`),a.style.setProperty("--brillo-angulo",`${(120+(f-50)*.5).toFixed(0)}deg`)}),a.addEventListener("pointerleave",()=>{a.style.removeProperty("--px"),a.style.removeProperty("--py"),a.style.removeProperty("--brillo-angulo")})),!e||!oy)return;const i=`lg-${++sy}`,r=document.createElementNS(Ns,"filter");r.setAttribute("id",i),r.setAttribute("x","0"),r.setAttribute("y","0"),r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("color-interpolation-filters","sRGB");const s=document.createElementNS(Ns,"feImage");s.setAttribute("result","mapa"),s.setAttribute("preserveAspectRatio","none");const o=document.createElementNS(Ns,"feDisplacementMap");o.setAttribute("in","SourceGraphic"),o.setAttribute("in2","mapa"),o.setAttribute("scale",String(t)),o.setAttribute("xChannelSelector","R"),o.setAttribute("yChannelSelector","G"),r.append(s,o),ly().appendChild(r);const l=()=>{const d=a.getBoundingClientRect();if(d.width<4||d.height<4)return;const h=parseFloat(getComputedStyle(a).borderTopLeftRadius)||24;s.setAttribute("href",cy(d.width,d.height,Math.min(h,d.height/2,d.width/2),n)),s.setAttribute("width",String(d.width)),s.setAttribute("height",String(d.height)),a.style.setProperty("--refraccion",`url(#${i})`),a.classList.add("refraccion")},c=new ResizeObserver(()=>requestAnimationFrame(l));c.observe(a);const u=new MutationObserver(()=>{a.isConnected||(c.disconnect(),u.disconnect(),r.remove())});u.observe(document.body,{childList:!0,subtree:!0})}/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=(a,e,t=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",a);return Object.keys(e).forEach(i=>{n.setAttribute(i,String(e[i]))}),t.length&&t.forEach(i=>{const r=Df(...i);n.appendChild(r)}),n};var uy=([a,e,t])=>Df(a,e,t);/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=["svg",ye,[["path",{d:"M21 14h-5"}],["path",{d:"M16 16v-3.5a2.5 2.5 0 0 1 5 0V16"}],["path",{d:"M4.5 13h6"}],["path",{d:"m3 16 4.5-9 4.5 9"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=["svg",ye,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=["svg",ye,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=["svg",ye,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=["svg",ye,[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=["svg",ye,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=["svg",ye,[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=["svg",ye,[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=["svg",ye,[["path",{d:"M12 16v5"}],["path",{d:"M16 14v7"}],["path",{d:"M20 10v11"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18v3"}],["path",{d:"M8 14v7"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const by=["svg",ye,[["path",{d:"M20 6 9 17l-5-5"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=["svg",ye,[["path",{d:"m6 9 6 6 6-6"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=["svg",ye,[["path",{d:"m15 18-6-6 6-6"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=["svg",ye,[["path",{d:"m9 18 6-6-6-6"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ey=["svg",ye,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ty=["svg",ye,[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ay=["svg",ye,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=["svg",ye,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cy=["svg",ye,[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=["svg",ye,[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"}],["path",{d:"M22 21H7"}],["path",{d:"m5 11 9 9"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=["svg",ye,[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Id=["svg",ye,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=["svg",ye,[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=["svg",ye,[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=["svg",ye,[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=["svg",ye,[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}],["path",{d:"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"}],["path",{d:"m18 15-2-2"}],["path",{d:"m15 18-2-2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=["svg",ye,[["path",{d:"m9 11-6 6v3h9l3-3"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=["svg",ye,[["path",{d:"M16 10h2"}],["path",{d:"M16 14h2"}],["path",{d:"M6.17 15a3 3 0 0 1 5.66 0"}],["circle",{cx:"9",cy:"11",r:"2"}],["rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=["svg",ye,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=["svg",ye,[["line",{x1:"3",x2:"21",y1:"22",y2:"22"}],["line",{x1:"6",x2:"6",y1:"18",y2:"11"}],["line",{x1:"10",x2:"10",y1:"18",y2:"11"}],["line",{x1:"14",x2:"14",y1:"18",y2:"11"}],["line",{x1:"18",x2:"18",y1:"18",y2:"11"}],["polygon",{points:"12 2 20 7 4 7"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=["svg",ye,[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=["svg",ye,[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=["svg",ye,[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=["svg",ye,[["path",{d:"M6 18h8"}],["path",{d:"M3 22h18"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1"}],["path",{d:"M9 14h2"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=["svg",ye,[["path",{d:"M5 12h14"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $y=["svg",ye,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=["svg",ye,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=["svg",ye,[["path",{d:"m2 22 1-1h3l9-9"}],["path",{d:"M3 21v-3l9-9"}],["path",{d:"m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=["svg",ye,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=["svg",ye,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=["svg",ye,[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=["svg",ye,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=["svg",ye,[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"}],["path",{d:"M7 21h10"}],["path",{d:"M12 3v18"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=["svg",ye,[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=["svg",ye,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=["svg",ye,[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=["svg",ye,[["path",{d:"M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 6h1.9c1.5 0 2.9.9 3.6 2.2"}],["path",{d:"M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"}],["path",{d:"m18 14 4 4-4 4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=["svg",ye,[["polygon",{points:"5 4 15 12 5 20 5 4"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=["svg",ye,[["line",{x1:"2",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"22"}],["path",{d:"m20 16-4-4 4-4"}],["path",{d:"m4 8 4 4-4 4"}],["path",{d:"m16 4-4 4-4-4"}],["path",{d:"m8 20 4-4 4 4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=["svg",ye,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rM=["svg",ye,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=["svg",ye,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=["svg",ye,[["line",{x1:"10",x2:"14",y1:"2",y2:"2"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11"}],["circle",{cx:"12",cy:"14",r:"8"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=["svg",ye,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=["svg",ye,[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=["svg",ye,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=["svg",ye,[["path",{d:"M11.5 15H7a4 4 0 0 0-4 4v2"}],["path",{d:"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}],["circle",{cx:"10",cy:"7",r:"4"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=["svg",ye,[["circle",{cx:"12",cy:"8",r:"5"}],["path",{d:"M20 21a8 8 0 0 0-16 0"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=["svg",ye,[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["line",{x1:"17",x2:"22",y1:"8",y2:"13"}],["line",{x1:"22",x2:"17",y1:"8",y2:"13"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=["svg",ye,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=["svg",ye,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=["svg",ye,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=["svg",ye,[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]]];/**
 * @license lucide v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=["svg",ye,[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]]],xM={landmark:zy,eye:Id,"building-2":gy,scale:Ky,"id-card":Fy,"heart-handshake":Uy,"folder-open":Iy,monitor:$y,brain:my,timer:oM,chart:xy,calendar:_y,settings:eM,check:by,x:gM,"arrow-right":hy,volume:pM,"volume-off":mM,skip:nM,"chevron-down":yy,alert:cM,repeat:Yy,flame:Dy,snowflake:iM,shuffle:tM,layers:By,rewind:Zy,target:sM,more:Cy,square:rM,download:wy,upload:uM,microscope:Hy,trash:lM,sparkles:aM,mic:Vy,play:jy,pause:Wy,coffee:Ty,lock:ky,info:Oy,camera:vy,"user-pen":dM,"user-x":fM,usuario:hM,"chevron-left":My,"chevron-right":Sy,libro:fy,liston:py,subrayador:Ny,bandera:Ly,ojo:Id,"zoom-mas":_M,"zoom-menos":vM,texto:dy,"doble-pagina":Ay,pergamino:Jy,borrador:Ry,"enlace-externo":Py,buscar:Qy,menos:Gy,mas:Xy,ayuda:Ey,cuentagotas:qy};function je(a,e=""){const t=uy(xM[a]);return t.setAttribute("aria-hidden","true"),t.classList.add("lucide"),e&&t.classList.add(...e.split(" ")),t}const Se=(a,e="")=>je(a,e).outerHTML,Yr={A:"landmark",B:"eye",C:"building-2",D:"scale",E:"id-card",F:"heart-handshake",G:"folder-open",H:"monitor",P:"brain"};function x(a,e={},...t){const n=document.createElement(a);for(const[i,r]of Object.entries(e))r==null||r===!1||(i==="class"?n.className=String(r):i==="html"?n.innerHTML=String(r):i.startsWith("on")&&typeof r=="function"?n.addEventListener(i.slice(2).toLowerCase(),r):i==="style"&&typeof r=="object"?Object.assign(n.style,r):n.setAttribute(i,r===!0?"":String(r)));for(const i of t)i!=null&&i!==!1&&n.append(i);return n}const Q=a=>a.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),da="oposita:perfil";function Br(){window.dispatchEvent(new CustomEvent(da))}const Ud=a=>`${a.nombre.trim()[0]??""}${a.apellidos.trim()[0]??""}`.toUpperCase()||"?";function bM(a,e=360){return new Promise((t,n)=>{if(!a.type.startsWith("image/"))return n(new Error("El archivo no es una imagen."));const i=URL.createObjectURL(a),r=new Image;r.onload=()=>{const s=Math.min(r.naturalWidth,r.naturalHeight),o=document.createElement("canvas");o.width=o.height=e;const l=o.getContext("2d");l.imageSmoothingQuality="high",l.drawImage(r,(r.naturalWidth-s)/2,(r.naturalHeight-s)/2,s,s,0,0,e,e),URL.revokeObjectURL(i),t(o.toDataURL("image/jpeg",.86))},r.onerror=()=>{URL.revokeObjectURL(i),n(new Error("No se pudo leer la imagen."))},r.src=i})}function Kc(){return new Promise(a=>{const e=x("input",{type:"file",accept:"image/*",hidden:!0});document.body.append(e),e.addEventListener("change",async()=>{const t=e.files?.[0];if(e.remove(),!t)return a(!1);try{const n=await bM(t);if(!Os({...xn(),foto:n}))return Nd("La foto es demasiado grande para guardarla en el navegador."),a(!1);Br(),a(!0)}catch(n){Nd(n.message),a(!1)}}),e.addEventListener("cancel",()=>{e.remove(),a(!1)}),e.click()})}function Nd(a){console.warn(a)}class Zr{el;img;anillo;quitar;constructor(e=84,t=!0){const n=t?"button":"div";this.el=document.createElement(n),this.el.className=`avatar${t?" editable":""}`,this.el.style.setProperty("--tam",`${e}px`),t&&(this.el.setAttribute("type","button"),this.el.setAttribute("aria-label","Cambiar foto de perfil"),this.el.title="Cambiar foto de perfil"),this.el.innerHTML=`<span class="avatar-anillo" aria-hidden="true"></span><span class="avatar-img"></span>${t?`<span class="avatar-camara" aria-hidden="true">${Se("camera")}</span>`:""}`,this.img=this.el.querySelector(".avatar-img"),this.anillo=this.el.querySelector(".avatar-anillo"),this.pintar(),t&&this.el.addEventListener("click",()=>Kc());const i=()=>this.pintar();window.addEventListener(da,i),this.quitar=()=>window.removeEventListener(da,i)}pintar(e=xn()){this.img.innerHTML=e.foto?`<img src="${e.foto}" alt="Foto de ${Q(e.nombre)}">`:Ud(e)==="?"?`<span class="avatar-iniciales vacio">${Se("usuario")}</span>`:`<span class="avatar-iniciales">${Q(Ud(e))}</span>`,this.el.classList.toggle("sin-foto",!e.foto)}latir(){Ci()||xe.fromTo(this.anillo,{scale:1,opacity:.7},{scale:1.16,opacity:0,duration:.5,ease:"power2.out",overwrite:!0})}hablando(e){this.el.classList.toggle("hablando",e)}destruir(){this.quitar(),xe.killTweensOf(this.anillo),this.el.remove()}}function If(a){const e=x("section",{class:"escena registro","aria-label":"Bienvenida: crea tu perfil"}),t=x("form",{class:"registro-tarjeta",novalidate:!0}),n=new sr(72),i=new Zr(116),r=x("input",{type:"text",placeholder:"Tu nombre",autocomplete:"given-name",maxlength:"40","aria-label":"Nombre",required:!0}),s=x("input",{type:"text",placeholder:"Tus apellidos (opcional)",autocomplete:"family-name",maxlength:"60","aria-label":"Apellidos"}),o=xn();r.value=o.nombre,s.value=o.apellidos;const l=x("button",{class:"btn btn-secundario",type:"button",html:`${Se("camera")}<span>Elegir foto</span>`});l.addEventListener("click",()=>Kc());const c=x("button",{class:"btn btn-principal registro-empezar",type:"submit",disabled:!r.value.trim(),html:`Empezar ${Se("arrow-right")}`});t.append(x("div",{class:"registro-cabecera"},n.el,x("div",{},x("h1",{},"Te doy la bienvenida"),x("p",{class:"registro-texto"},"Antes de empezar, dime cómo te llamas y, si quieres, elige una foto de perfil. Así todo quedará personalizado para ti."))),x("div",{class:"registro-foto"},i.el,x("div",{class:"registro-foto-txt"},x("b",{},"Foto de perfil"),x("span",{},"Opcional. Puedes cambiarla cuando quieras desde Ajustes."),l)),x("label",{class:"registro-campo"},x("span",{},"Nombre"),r),x("label",{class:"registro-campo"},x("span",{},"Apellidos"),s),c,x("p",{class:"registro-nota"},"Tus datos y tu progreso solo se guardan en este navegador.")),e.append(t),a.append(e),an(t,{escala:34,bisel:26});const u=()=>{c.disabled=!r.value.trim(),i.pintar({...xn(),nombre:r.value,apellidos:s.value})};return r.addEventListener("input",u),s.addEventListener("input",u),t.addEventListener("submit",async d=>{d.preventDefault();const h=r.value.trim();if(!h){xe.fromTo(r,{x:0},{keyframes:{x:[0,-6,5,-3,0]},duration:.3}),r.focus();return}Os({...xn(),nombre:h,apellidos:s.value.trim()}),Br(),Re("objetivo",{volumen:.7}),await xe.to(t,{opacity:0,y:-14,scale:.98,filter:"blur(6px)",duration:me(.45),ease:"power2.in"}),ii((await to(async()=>{const{escenaArranque:f}=await Promise.resolve().then(()=>zM);return{escenaArranque:f}},void 0)).escenaArranque)}),xe.fromTo(t,{opacity:0,y:24,scale:.97},{opacity:1,y:0,scale:1,duration:me(.8),ease:"back.out(1.4)"}),xe.fromTo(n.el,{scale:.5,opacity:0},{scale:1,opacity:1,duration:me(1.1),ease:"elastic.out(1, 0.6)",delay:me(.15)}),setTimeout(()=>r.focus(),450),()=>{n.destruir(),i.destruir()}}const yM=Object.freeze(Object.defineProperty({__proto__:null,escenaRegistro:If},Symbol.toStringTag,{value:"Module"})),mr=[];function lt(a){return new Promise(e=>{const t=document.getElementById("capa-modal"),n=document.activeElement,i=x("div",{class:`ventana ${a.clase??""}`,role:"dialog","aria-modal":"true","aria-label":a.etiqueta??a.titulo??"Ventana"});a.ancho&&(i.style.width=`min(${a.ancho}px, 100%)`),a.titulo&&i.append(x("h2",{},a.titulo)),a.contenido&&i.append(a.contenido);const r=x("div",{class:"velo"},i);let s=!1;const o=c=>{s||(s=!0,mr.splice(mr.indexOf(i),1),document.removeEventListener("keydown",l,!0),xe.to(i,{y:12,scale:.97,opacity:0,duration:me(.22),ease:"power2.in"}),xe.to(r,{opacity:0,duration:me(.25),onComplete:()=>{r.remove(),n?.focus?.(),e(c)}}))};if(a.acciones?.length){const c=x("div",{class:"acciones"});for(const u of a.acciones){const d=x("button",{class:`btn btn-${u.tipo??"secundario"}`,type:"button"},u.icono??"",u.texto);d.addEventListener("click",()=>{Re("clic",{volumen:.6}),o(u.valor)}),c.append(d)}i.append(c)}const l=c=>{if(mr[mr.length-1]===i){if(c.key==="Enter"&&c.target?.tagName==="INPUT"&&c.target.type==="text"){c.preventDefault(),i.querySelector(".acciones .btn-principal")?.click();return}if(c.key==="Escape"&&a.cerrar!==void 0&&(c.stopPropagation(),o(a.cerrar)),c.key==="Tab"){const u=[...i.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(h=>!h.hasAttribute("disabled"));if(!u.length)return;const d=u.indexOf(document.activeElement);c.shiftKey&&d<=0?(c.preventDefault(),u[u.length-1].focus()):!c.shiftKey&&d===u.length-1&&(c.preventDefault(),u[0].focus())}c.stopPropagation()}};document.addEventListener("keydown",l,!0),r.addEventListener("pointerdown",c=>{c.target===r&&a.cerrar!==void 0&&o(a.cerrar)}),t.append(r),mr.push(i),an(i,{refraccion:!1}),xe.fromTo(r,{opacity:0},{opacity:1,duration:me(.3)}),xe.fromTo(i,{y:18,scale:.96,opacity:0},{y:0,scale:1,opacity:1,duration:me(.45),ease:"back.out(1.4)"}),a.alMontar?.(o),requestAnimationFrame(()=>{(i.querySelector(".acciones .btn-principal")??i.querySelector("button"))?.focus({preventScroll:!0}),i.scrollTop=0})})}const Uf=a=>/dynamically imported module|Failed to fetch|NetworkError|Load failed|error loading dynamically/i.test(String(a?.message??a));let el=!1;async function Nf(a){if(console.error(a),el||document.querySelector(".velo"))return;el=!0;const e=Uf(a);await lt({titulo:e?"Se ha perdido la conexión con la app":"Algo no ha funcionado",contenido:x("p",{class:"texto"},e?"El servidor de la app se ha cerrado o reiniciado. Vuelve a abrir la app con «Abrir la app.bat» y pulsa Recargar. Tu progreso está guardado.":`Detalle: ${String(a?.message??a)}. Si se repite, recarga la página (F5). Tu progreso está guardado.`),cerrar:!1,acciones:[{texto:"Cerrar",valor:!1},{texto:"Recargar",valor:!0,tipo:"principal"}]}).then(t=>{t&&location.reload()}),el=!1}const Yi=a=>async(...e)=>{try{await a(...e)}catch(t){Nf(t)}};function MM(){if(!location.port)return;let a=null;const e=async()=>{let t=!0;try{t=(await fetch("/api/voz/voces",{cache:"no-store"})).ok}catch{t=!1}!t&&!a?(a=x("div",{class:"banda-conexion",role:"alert"},x("span",{},"Se ha perdido la conexión con la app. Ábrela de nuevo con «Abrir la app.bat» y recarga."),x("button",{class:"btn btn-principal",type:"button",onclick:()=>location.reload()},"Recargar")),document.body.append(a)):t&&a&&(a.remove(),a=null)};setInterval(e,2e4),window.addEventListener("focus",e)}window.addEventListener("unhandledrejection",a=>{Uf(a.reason)&&Nf(a.reason)});let tl=null;function SM(){if(!tl){const a="/oposita/movil/",e=t=>fetch(`${a}datos/${t}`).then(n=>{if(!n.ok)throw new Error(`No se pudo cargar ${t}`);return n.json()});tl=Promise.all([e("preguntas.json"),e("temario.json"),e("oposiciones.json"),e("forense.json")]).then(([t,n,i,r])=>({preguntas:t,temario:n,oposiciones:i.oposiciones,forense:r,porId:new Map(t.map(s=>[s.id,s]))}))}return tl}const la=()=>xn().nombre.trim()||"opositor",$a=()=>{const a=xn();return`${a.nombre} ${a.apellidos}`.trim()||"Sin nombre"};function EM(a=new Date){const e=a.getHours();return e>=6&&e<14?`Buenos días, ${la()}`:e>=14&&e<21?`Buenas tardes, ${la()}`:`Buenas noches, ${la()}`}const Ia={primera:["Encantado, {n}. Soy tu asistente de estudio: te leeré las preguntas, te diré por qué aciertas o fallas y llevaré la cuenta. Tú pones las ganas.","Te doy la bienvenida. Seré tu compañero de repaso: preguntas reales del INAP, explicaciones con su artículo y cero excusas. Empezamos cuando quieras.","Hola, {n}. Me presento: soy quien te va a tomar la lección cada día. Prometo ser justo… y un poco pesado.","Primera vez por aquí. Te cuento cómo va: tú respondes, yo te explico, y entre los dos sacamos esa plaza.","Te doy la bienvenida a tu sala de estudio. Yo me encargo de las preguntas, las cuentas y los ánimos. Tú, de aprender."],menos12:["Te estás esforzando mucho, sigue así.","¿Otra vez por aquí? Así se hace. La constancia es la mitad del aprobado.","Dos sesiones en el mismo día. Empiezo a sospechar que vas en serio.","Vuelves pronto. Al temario ya le estás dando miedo tú a él.","Qué ritmo llevas. Si sigues así me vas a dejar sin preguntas.","Mismo día, misma garra. Me gusta."],entre12y36:["Buen momento para repasar. Vamos a ello.","Un día más, un paso más cerca de la plaza.","Ayer estudiaste, hoy también. Así se construye un aprobado.","Todo listo. Café en mano y a por unas cuantas preguntas.","Hoy toca seguir sumando. Yo me encargo de las preguntas difíciles."],entre36y72:["Llevas un par de días sin estudiar. Recuerda que tienes una meta que alcanzar.","Dos días sin vernos. No pasa nada, pero que no se convierta en costumbre.","Te he echado de menos. Y el temario también, aunque no lo diga.","Un pequeño parón está bien. Ahora toca retomar el hilo.","Volvemos tras un par de días. Vamos con calma, pero vamos."],mas72:["Empezaba a pensar que me habías cambiado por el sofá… Venga, que la plaza no se saca sola.","Cuánto tiempo. Ya estaba repasando yo solo para no aburrirme.","Has vuelto. El artículo 103 de la Constitución y yo te estábamos esperando.","Hacía días que no sabía de ti. Sin dramas: hoy recuperamos el ritmo.","Pensaba poner tu foto en un cartón de leche. Me alegro de verte, de verdad. A por ello."],tresFallos:["Respira. ¿Hacemos una pausa de un minuto o cambiamos de área?","Tres seguidas que se resisten. Pasa a cualquiera. ¿Paramos un minuto o cambiamos de tema?","Mal momento, no mala cabeza. ¿Una pausa corta o probamos con otra área?"]},Ua=a=>a[Math.floor(Math.random()*a.length)].replace(/{n}/g,la());function TM(a,e=Date.now()){if(a===null)return Ua(Ia.primera);const t=(e-a)/36e5;return t<12?Ua(Ia.menos12):t<36?Ua(Ia.entre12y36):t<72?Ua(Ia.entre36y72):Ua(Ia.mas72)}const AM=()=>Ua(Ia.tresFallos),Js=a=>String(a).padStart(2,"0"),kr=a=>`${Js(a.getDate())}/${Js(a.getMonth()+1)}/${a.getFullYear()}`,mc=a=>`${Js(a.getHours())}:${Js(a.getMinutes())}`;function wM(a,e=Date.now()){if(a===null)return null;const t=Math.round((e-a)/6e4);if(t<60)return t<=1?"Tu última sesión de estudio fue hace un momento":`Tu última sesión de estudio fue hace ${t} minutos`;const n=Math.round(t/60);return n<24?`Tu última sesión de estudio fue hace ${n===1?"una hora":`${n} horas`}`:`Tu última sesión de estudio fue el día ${kr(new Date(a))}`}function ta(a){const e=Math.round(a/6e4);if(e<60)return`${e} min`;const t=Math.floor(e/60),n=e%60;return n?`${t} h ${n} min`:`${t} h`}function CM(a){let e=a>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function RM(a){let e=`M${a[0][0].toFixed(1)},${a[0][1].toFixed(1)}`;for(let t=0;t<a.length-1;t++){const n=a[t-1]??a[t],i=a[t],r=a[t+1],s=a[t+2]??r,o=[i[0]+(r[0]-n[0])/6,i[1]+(r[1]-n[1])/6],l=[r[0]-(s[0]-i[0])/6,r[1]-(s[1]-i[1])/6];e+=` C${o[0].toFixed(1)},${o[1].toFixed(1)} ${l[0].toFixed(1)},${l[1].toFixed(1)} ${r[0].toFixed(1)},${r[1].toFixed(1)}`}return e}function PM(a,e="rgba(255,255,255,.28)",t=7){const n=CM(a),i=[];for(let r=0;r<7;r++){const s=[];let o=-60+n()*620,l=-60+r/7*760+n()*60,c=n()*Math.PI*2;for(let u=0;u<26;u++){const d=n()<.16,h=d?6:1;for(let f=0;f<h;f++){c+=d?Math.PI/3:(n()-.5)*1.3;const _=d?18+n()*6:45+n()*40;o+=Math.cos(c)*_,l+=Math.sin(c)*_,s.push([o,l])}o<-40&&(c=0),o>540&&(c=Math.PI),l<-40&&(c=Math.PI/2),l>740&&(c=-Math.PI/2)}i.push(`<path d="${RM(s)}"/>`)}return`<svg class="patron" viewBox="0 0 500 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round">${i.join("")}</g></svg>`}function LM(a,e,t="Modo oscuro"){const n=x("button",{class:"interruptor-dn",role:"switch","aria-checked":String(a),"aria-label":t});return n.innerHTML=`
    <span class="anillos"><i style="--s:3.1;--o:.10"></i><i style="--s:2.3;--o:.12"></i><i style="--s:1.6;--o:.16"></i></span>
    <span class="nube" style="width:30px;height:30px;right:-6px;bottom:-12px"></span>
    <span class="nube" style="width:22px;height:22px;right:14px;bottom:-10px"></span>
    <span class="nube" style="width:18px;height:18px;right:30px;bottom:-9px;opacity:.85"></span>
    <span class="nube" style="width:16px;height:16px;right:4px;bottom:8px;opacity:.9"></span>
    <span class="estrella" style="left:14px;top:9px"></span><span class="estrella" style="left:26px;top:24px;width:2px;height:2px"></span>
    <span class="estrella" style="left:40px;top:11px;width:2px;height:2px"></span><span class="estrella" style="left:20px;top:17px;width:2px;height:2px"></span>
    <span class="estrella" style="left:48px;top:27px"></span>
    <span class="astro"><span class="crater" style="left:8px;top:7px;width:8px;height:8px"></span><span class="crater" style="left:18px;top:17px;width:6px;height:6px"></span><span class="crater" style="left:19px;top:6px;width:4px;height:4px"></span></span>`,n.addEventListener("click",()=>{const i=n.getAttribute("aria-checked")!=="true";n.setAttribute("aria-checked",String(i)),e(i)}),n}function La(a,e,t){const n=x("button",{class:"interruptor",role:"switch","aria-checked":String(a),"aria-label":t});return n.addEventListener("click",()=>{const i=n.getAttribute("aria-checked")!=="true";n.setAttribute("aria-checked",String(i)),e(i)}),n}function Vr(a,e,t,n){const i=x("div",{class:"segmentos",role:"group","aria-label":n});for(const r of a){const s=x("button",{"aria-pressed":String(r.valor===e),type:"button"},r.texto);s.addEventListener("click",()=>{i.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed","false")),s.setAttribute("aria-pressed","true"),t(r.valor)}),i.append(s)}return i}const Fd=["kokoro-dora","kokoro-santa","kokoro-alex"],DM={"kokoro-dora":"Femenina · grave","kokoro-santa":"Masculina","kokoro-alex":"Masculina"},hn=(a,e,t)=>x("div",{class:"ajuste"},x("span",{},a,t?x("small",{},t):null),e);function Ff(){const a=Oe.ajustes,e=I=>Tp(I),t=x("div",{class:"paletas",role:"group","aria-label":"Tema de color"});[["lavanda","Lavanda","#8B7CF6"],["salvia","Salvia","#5FAF8C"],["arena","Arena","#C08A4E"]].forEach(([I,V,q])=>{const Y=x("button",{class:"paleta",type:"button","aria-pressed":String(a.paleta===I)},x("i"),V);Y.style.setProperty("--p",q),Y.addEventListener("click",()=>{t.querySelectorAll("button").forEach(k=>k.setAttribute("aria-pressed",String(k===Y))),e({paleta:I}),Re("clic",{volumen:.5})}),t.append(Y)});let n;const i=La(a.modo==="auto",I=>{e({modo:I?"auto":Ts(Oe.ajustes)}),n.setAttribute("aria-checked",String(Ts(Oe.ajustes)==="oscuro")),Re("clic",{volumen:.5})},"Automático según la hora");n=LM(Ts(a)==="oscuro",I=>{e({modo:I?"oscuro":"claro"}),i.setAttribute("aria-checked","false"),Re("clic",{volumen:.5,tono:I?.85:1.15})},"Modo oscuro");const r=Vr([{valor:"S",texto:"S"},{valor:"M",texto:"M"},{valor:"L",texto:"L"}],a.tamano,I=>e({tamano:I}),"Tamaño de letra");r.style.width="150px";const s=Kd(),o=()=>`Hola, ${la()}. Según el artículo 21 de la Ley 39/2015, el plazo máximo para resolver será de tres meses.`,l=x("div",{class:"voces-naturales",role:"radiogroup","aria-label":"Voz natural del asistente"}),c=x("select",{"aria-label":"Otras voces"}),u=I=>{const V=[...Fd.map(k=>I.find(H=>H.id===k)).filter(Boolean),...I.filter(k=>k.propia)],q=Oe.ajustes.voz_nombre,Y=q?.startsWith(Qn)?q.slice(Qn.length):q?null:V[0]?.id??null;l.replaceChildren(...V.map(k=>{const H=x("div",{class:"tarjeta-envoltura"}),ae=x("button",{class:"tarjeta-voz",type:"button",role:"radio","aria-checked":String(k.id===Y)},x("span",{class:"tv-icono"},je("mic")),x("span",{class:"tv-texto"},x("b",{},k.nombre),x("small",{},k.propia?"Tu voz":DM[k.id]??k.detalle)),x("span",{class:"tv-play","aria-hidden":"true"},je("play")));if(ae.addEventListener("click",async()=>{l.querySelectorAll(".tarjeta-voz").forEach(le=>le.setAttribute("aria-checked",String(le===ae))),c.value="",await e({voz_nombre:Qn+k.id}),ae.classList.add("sonando"),await si(o()),ae.classList.remove("sonando")}),H.append(ae),k.propia){const le=x("button",{class:"tv-quitar",type:"button","aria-label":`Quitar la voz ${k.nombre}`,title:"Quitar esta voz"},je("x"));le.addEventListener("click",async()=>{await lt({titulo:`¿Quitar la voz «${k.nombre}»?`,contenido:x("p",{class:"texto"},"Se borrará este modelo de voz del ordenador. Podrás volver a subirlo cuando quieras."),cerrar:!1,acciones:[{texto:"Cancelar",valor:!1},{texto:"Quitar",valor:!0,tipo:"principal"}]})&&(await gp(k.id).catch(()=>{}),Oe.ajustes.voz_nombre===Qn+k.id&&await e({voz_nombre:null}),u(await Sr()))}),H.append(le)}return H})),V.length||l.append(x("p",{class:"nota-ajuste"},"Las voces naturales funcionan cuando la app se abre con «Abrir la app.bat». Ahora se usan las voces del navegador.")),c.replaceChildren(x("option",{value:""},V.length?"Usar la voz natural elegida":"Elige una voz"));for(const k of I.filter(H=>!Fd.includes(H.id)))c.append(x("option",{value:Qn+k.id,selected:q===Qn+k.id},`${k.nombre} · ${k.detalle}`));for(const k of s)c.append(x("option",{value:k.name,selected:q===k.name},`${k.name.replace(/^Microsoft /,"").replace(/ - Spanish \(Spain\)| \(Spain\)/i,"")} · navegador`))};u([]),Mc().then(u);const d=x("input",{type:"file",accept:".bz2,.tbz2,.gz,.tgz,.tar,.zip",hidden:!0});x("button",{class:"btn btn-secundario boton-subir-voz",type:"button"},je("upload"),"Subir tu propio modelo de voz").addEventListener("click",()=>d.click()),d.addEventListener("change",async()=>{const I=d.files?.[0];if(d.value="",!I)return;const V=I.name.replace(/\.(tar\.bz2|tbz2|tar\.gz|tgz|tar|zip)$/i,"").replace(/^vits-(piper|mimic3|coqui)-/,"").replace(/^[a-z]{2}_[A-Z]{2}-/,"").replace(/-(x_low|low|medium|high)(-int8|-fp16)?$/,""),q=x("input",{type:"text",value:V.charAt(0).toUpperCase()+V.slice(1),maxlength:"24","aria-label":"Nombre de la voz"});if(!await lt({titulo:"Nombre de tu voz",cerrar:!1,alMontar:()=>setTimeout(()=>q.select(),80),contenido:x("div",{class:"perfil-form"},x("p",{class:"texto"},`Archivo: ${I.name} (${(I.size/1e6).toFixed(0)} MB)`),x("label",{},x("span",{},"Nombre"),q)),acciones:[{texto:"Cancelar",valor:!1},{texto:"Instalar voz",valor:!0,tipo:"principal"}]}))return;const k=new sr(72);let H=()=>{};lt({etiqueta:"Instalando voz",alMontar:ae=>{H=ae},contenido:x("div",{class:"ventana-asistente"},k.el,x("div",{},x("h2",{},"Instalando tu voz…"),x("p",{class:"texto"},"La estoy descomprimiendo y probando. Puede tardar unos segundos.")))}).finally(()=>k.destruir());try{const ae=await mp(I,q.value.trim()||V);H(!0),await e({voz_nombre:Qn+ae.id}),u(await Sr()),Re("objetivo",{volumen:.6}),await si(`Hola, ${la()}. Soy ${ae.nombre}, tu nueva voz. ¿Empezamos a estudiar?`)}catch(ae){H(!1),await lt({titulo:"No se pudo instalar la voz",contenido:x("p",{class:"texto"},`${ae.message} Recuerda que la app debe estar abierta con «Abrir la app.bat».`),cerrar:!0,acciones:[{texto:"Vale",valor:!0,tipo:"principal"}]})}}),c.addEventListener("change",()=>{c.value&&l.querySelectorAll(".tarjeta-voz").forEach(I=>I.setAttribute("aria-checked","false")),e({voz_nombre:c.value||null}).then(()=>Sr().then(u))});const f=x("input",{type:"range",min:"0.8",max:"1.4",step:"0.05",value:String(a.voz_velocidad),"aria-label":"Velocidad de la voz"});f.addEventListener("change",()=>e({voz_velocidad:Number(f.value)}));const _=x("button",{class:"btn btn-secundario",type:"button",style:{height:"38px",padding:"0 14px",fontSize:"13.5px"}},je("play"),"Probar");_.addEventListener("click",()=>si(o()));const m=x("input",{type:"range",min:"0",max:"1",step:"0.05",value:String(a.volumen),"aria-label":"Volumen"});m.addEventListener("input",()=>e({volumen:Number(m.value)})),m.addEventListener("change",()=>Re("acierto"));const g=I=>{const V=()=>I.style.setProperty("--v",`${(+I.value-+I.min)/(+I.max-+I.min)*100}%`);V(),I.addEventListener("input",V)};g(f),g(m);const p=x("button",{class:"btn btn-secundario",type:"button"},je("download"),"Exportar progreso");p.addEventListener("click",async()=>{const I=await ep(),V=URL.createObjectURL(I),q=x("a",{href:V,download:`progreso-oposita-${kr(new Date).replace(/\//g,"-")}.json`});document.body.append(q),q.click(),q.remove(),setTimeout(()=>URL.revokeObjectURL(V),2e3)});const y=x("input",{type:"file",accept:"application/json,.json",hidden:!0}),b=x("button",{class:"btn btn-secundario",type:"button"},je("upload"),"Importar");b.addEventListener("click",()=>y.click()),y.addEventListener("change",async()=>{const I=y.files?.[0];if(!(!I||!await lt({titulo:"¿Importar este progreso?",contenido:x("p",{class:"texto"},"Se sustituirá el progreso guardado en este navegador por el del archivo. No se puede deshacer."),cerrar:!1,acciones:[{texto:"Cancelar",valor:!1},{texto:"Importar",valor:!0,tipo:"principal"}]})))try{const q=await tp(await I.text());await lt({titulo:"Progreso importado",contenido:x("p",{class:"texto"},`${q.respuestas} respuestas y ${q.sesiones} sesiones.`),cerrar:!0,acciones:[{texto:"Vale",valor:!0,tipo:"principal"}]})}catch(q){await lt({titulo:"No se pudo importar",contenido:x("p",{class:"texto"},String(q.message)),cerrar:!0,acciones:[{texto:"Vale",valor:!0,tipo:"principal"}]})}});const v=x("button",{class:"btn btn-fantasma btn-peligro",type:"button"},je("trash"),"Reiniciar estadísticas");v.addEventListener("click",async()=>{await lt({titulo:"¿Reiniciar las estadísticas?",contenido:x("p",{class:"texto"},"Se borrarán todas tus respuestas, sesiones y el historial de repaso de este navegador. Los ajustes se mantienen. No se puede deshacer: si quieres, exporta antes tu progreso."),cerrar:!1,acciones:[{texto:"Cancelar",valor:!1},{texto:"Borrar todo",valor:!0,tipo:"principal"}]})&&await qd()});let T=()=>{};const C=new Zr(68),A=x("b",{class:"usuario-nombre"},$a()),R=()=>{A.textContent=$a()};window.addEventListener(da,R);const M=x("button",{class:"btn btn-secundario",type:"button"},je("user-pen"),"Personalizar datos del usuario");M.addEventListener("click",()=>{Re("clic",{volumen:.6}),IM()});const S=x("button",{class:"btn btn-fantasma btn-peligro",type:"button"},je("user-x"),"Borrar datos del usuario");S.addEventListener("click",async()=>{await lt({titulo:"¿Borrar los datos del usuario?",contenido:x("p",{class:"texto"},`Se borrarán el nombre, la foto y todo el progreso de ${$a()} (respuestas, sesiones y repaso) guardados en este navegador. Los ajustes de apariencia, voz y sonido se mantienen. No se puede deshacer.`),cerrar:!1,acciones:[{texto:"Cancelar",valor:!1},{texto:"Borrar datos",valor:!0,tipo:"principal"}]})&&(await np(),Br(),T(!0),ii((await to(async()=>{const{escenaRegistro:V}=await Promise.resolve().then(()=>yM);return{escenaRegistro:V}},void 0)).escenaRegistro))});const D=x("section",{class:"seccion-usuario"},x("h3",{},"Usuario"),x("div",{class:"usuario-ficha"},C.el,x("div",{},A,x("small",{},"Pulsa la foto para cambiarla"))),x("div",{class:"botones-datos"},M,S)),$=x("div",{class:"ajustes"},D,x("section",{},x("h3",{},"Apariencia"),hn("Tema",t),hn("Claro / oscuro",x("div",{class:"modo-fila"},n)),hn("Automático según la hora",i,"Cambia solo al amanecer y al anochecer (Madrid)"),hn("Tamaño de letra",r)),x("section",{},x("h3",{},"Voz"),hn("Leer enunciados y mensajes",La(a.voz,I=>e({voz:I}),"Voz")),hn("Otras voces",x("div",{class:"modo-fila"},c,_)),hn("Velocidad",f)),x("section",{},x("h3",{},"Sonido"),x("div",{class:"ajuste"},x("span",{class:"con-icono"},je(a.sonido?"volume":"volume-off"),"Sonido efectos",x("small",{},"Sonido al acertar, al fallar y al pasar cartas")),La(a.sonido,I=>{e({sonido:I}),$.querySelector(".con-icono svg")?.replaceWith(je(I?"volume":"volume-off")),I&&Re("acierto")},"Sonido efectos")),hn("Volumen",m)),x("section",{},x("h3",{},"Rendimiento y diseño"),hn("Reducir efectos",La(a.reducir_efectos,I=>e({reducir_efectos:I}),"Reducir efectos"),"Quita cristal, aurora y animaciones largas"),hn("Forzar diseño móvil",La(a.modo_movil,I=>e({modo_movil:I}),"Modo móvil"),"Se activa solo por debajo de 900 px"),hn("Mostrar preguntas anuladas",La(a.mostrar_anuladas,I=>e({mostrar_anuladas:I}),"Mostrar anuladas")),hn("Qué preguntas",Vr([{valor:"ambas",texto:"Todas"},{valor:"oficial",texto:"Oficiales"},{valor:"generada",texto:"Creadas por IA"}],a.filtro_origen,I=>e({filtro_origen:I}),"Origen de las preguntas"),"Se aplica al empezar la siguiente sesión o al cambiar de modo")),x("section",{},x("h3",{},"Datos"),x("div",{class:"botones-datos"},p,b,v,y),x("p",{class:"nota-ajuste"},"El progreso vive en este navegador. El PC y el móvil no se sincronizan solos: usa exportar e importar.")));return lt({titulo:"Ajustes",contenido:$,cerrar:!0,ancho:600,acciones:[{texto:"Listo",valor:!0,tipo:"principal"}],alMontar:I=>{T=I}}).finally(()=>{window.removeEventListener(da,R),C.destruir()})}async function IM(a=!1){const e=xn(),t=x("input",{type:"text",value:e.nombre,placeholder:"Nombre",autocomplete:"given-name",maxlength:"40","aria-label":"Nombre"}),n=x("input",{type:"text",value:e.apellidos,placeholder:"Apellidos",autocomplete:"family-name",maxlength:"60","aria-label":"Apellidos"}),i=new Zr(96),r=x("button",{class:"btn btn-secundario",type:"button"},je("camera"),"Cambiar foto");r.addEventListener("click",()=>Kc());const s=x("button",{class:"btn btn-fantasma",type:"button"},"Quitar foto");s.addEventListener("click",()=>{Os({...xn(),foto:null}),Br()});const o=x("div",{class:"perfil-form"},x("p",{class:"texto"},a?"Escribe tu nombre para que el asistente te salude y lleve tu progreso.":"Estos datos solo se guardan en este navegador."),x("div",{class:"perfil-foto"},i.el,x("div",{class:"botones-datos"},r,s)),x("label",{},x("span",{},"Nombre"),t),x("label",{},x("span",{},"Apellidos"),n)),l=await lt({titulo:a?"Nuevo usuario":"Datos del usuario",contenido:o,cerrar:!1,ancho:480,acciones:[{texto:"Cancelar",valor:!1},{texto:"Guardar",valor:!0,tipo:"principal"}],alMontar:()=>{setTimeout(()=>t.focus(),80)}});return i.destruir(),l?(Os({...xn(),nombre:t.value.trim(),apellidos:n.value.trim()}),Br(),!0):!1}const UM={lavanda:"#8B7CF6",salvia:"#6CC4A1",arena:"#C9A27A"},Of={"aux-c2":"landmark","adm-c1":"building-2"};function NM(a,e,t){const n=UM[a.color],i=()=>x("div",{class:"cara-atras",html:`${PM(t)}<span class="icono-baraja">${Se(Of[a.id]??"layers")}</span><span class="titulo-baraja">${Q(a.nombre)}</span><span class="sub-baraja">Subgrupo ${a.subgrupo}</span>`}),r=x("div",{class:`baraja ${e}${a.disponible?"":" bloqueada"}`,role:"button",tabindex:"0","aria-label":a.disponible?`Estudiar ${a.nombre}`:`${a.nombre}: próximamente`,"aria-disabled":String(!a.disponible)});r.style.setProperty("--color-baraja",n);const s=x("div",{class:"baraja-mano"});s.append(x("div",{class:"carta-atras"},i()),x("div",{class:"carta-atras"},i()));const o=x("div",{class:"carta-atras carta-superior"}),l=x("div",{class:"carta-giro"},i());return a.disponible&&l.append(FM(a)),o.append(l),s.append(o),r.append(s),!a.disponible&&a.etiqueta&&r.append(x("span",{class:"etiqueta-pronto"},a.etiqueta)),r}function FM(a){const e=Oe.datos.preguntas.filter(i=>i.estado==="vigente"&&i.origen==="oficial").length,t=new Set(Oe.datos.preguntas.filter(i=>i.examen).map(i=>`${i.examen.anio}-${i.examen.llamamiento}-${i.examen.proceso}`)).size,n=x("div",{class:"cara-frente"});return n.innerHTML=`
    <div class="frente-banda"><span>Oposición</span><span>${Q(a.subgrupo)} · Libre</span></div>
    <div class="frente-cuerpo">
      <div class="frente-icono">${Se(Of[a.id]??"layers")}</div>
      <h2 class="frente-titulo">${Q(a.nombre)}</h2>
      <p class="frente-sub">Cuerpo General Auxiliar de la Administración del Estado</p>
      <div class="frente-datos">
        <div><b>${e}</b><span>preguntas oficiales</span></div>
        <div><b>${t}</b><span>${t===1?"examen":"exámenes"} del INAP</span></div>
        <div><b>${a.ejercicio?.minutos??90}′</b><span>ejercicio único</span></div>
      </div>
      <div class="frente-pie"><span>Convocatoria ${a.anio_convocatoria??2027}</span><span>BOE ${Q(a.fecha_boe??"26/11/2026")}</span></div>
    </div>`,n}function Jc(a){const e=Oe.datos.oposiciones,t=x("section",{class:"escena barajas","aria-label":"Elige oposición"}),n=x("h1",{class:"barajas-titulo"},"¿Qué oposición estudiaremos hoy?",x("span",{class:"barajas-sub"},"Elige una baraja para empezar")),i=x("div",{class:"mesa"}),r=e.map((_,m)=>NM(_,m===0?"izquierda":"derecha",7+m*31));i.append(...r);const s=x("div",{class:"comenzamos"},x("p",{},"¿Comenzamos?"),x("div",{class:"fila"},x("button",{class:"btn btn-secundario",type:"button","data-r":"no"},"No"),x("button",{class:"btn btn-principal",type:"button","data-r":"si"},"Sí"))),o=x("div",{class:"barra-superior"}),l=x("button",{class:"boton-flotante",type:"button","aria-label":"Ajustes"},je("settings"));l.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),await Ff()})),o.append(l),t.append(n,i,s,o),a.append(t),an(l,{refraccion:!1});const c=window.matchMedia("(max-width: 520px)").matches;r.forEach((_,m)=>xe.set(_,{rotation:m===0?-5:5,x:c?(m===0?-.08:.08)*innerWidth:0})),xe.fromTo(n,{opacity:0,y:-10},{opacity:1,y:0,duration:me(.7)}),xe.fromTo(r,{opacity:0,y:60,scale:.92},{opacity:1,y:0,scale:1,duration:me(1.1),ease:"back.out(1.3)",stagger:.12,delay:me(.1)}),xe.fromTo(o,{opacity:0},{opacity:1,duration:.6,delay:.4});let u=null,d=!1;const h=_=>{const m=e[_],g=r[_];if(d)return;if(!m.disponible){Re("clic",{volumen:.5,tono:.8}),xe.fromTo(g,{x:"-=0"},{keyframes:{x:[0,-8,7,-4,0]},duration:.42,ease:"none"});return}d=!0;const p=r[1-_],y=g.querySelector(".carta-superior"),b=g.querySelector(".carta-giro"),v=g.querySelectorAll(".carta-atras:not(.carta-superior)"),T=g.getBoundingClientRect(),C=Number(xe.getProperty(g,"x")),A=Math.min(innerHeight*(innerWidth<900?.66:.7),720),R=Math.min(A/T.height,innerWidth*.9/T.width),M=innerWidth/2,S=innerHeight*(innerWidth<900?.42:.44),D=M-(T.left+T.width/2)+C,$=S-(T.top+T.height/2),I=_===0?1:-1,V=Ci();xe.set(y,{transformOrigin:"50% 50%"}),u=xe.timeline({paused:!0}),u.call(()=>Re("deslizar"),[],0).to(n,{opacity:0,y:-12,duration:me(.4)},0).to(p,{x:I*innerWidth*.75,rotation:I*24,opacity:0,duration:me(.75),ease:"power3.in"},0).to(g,{x:D,y:$,rotation:0,duration:me(.85),ease:"power3.inOut"},me(.2)).to(v,{rotation:0,opacity:0,duration:me(.45),ease:"power2.in"},me(.35)).to(y,{y:-28,scale:1.08,duration:me(.45),ease:"power2.out"},me(.95)).call(()=>Re("voltear"),[],me(1.3)).to(b,{rotationY:180,duration:me(V?.2:1.05),ease:"power3.inOut"},me(1.3)).to(y,{y:0,scale:R,duration:me(1.15),ease:"elastic.out(1, 0.78)"},me(1.38)).fromTo(s,{opacity:0,y:16},{opacity:1,y:0,duration:me(.5),onStart:()=>s.classList.add("activo"),onReverseComplete:()=>s.classList.remove("activo")},me(2.2)),u.eventCallback("onReverseComplete",()=>{d=!1,u=null,g.focus()}),u.eventCallback("onComplete",()=>s.querySelector('[data-r="si"]')?.focus()),u.play()};r.forEach((_,m)=>{_.addEventListener("click",()=>h(m)),_.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),h(m))}),_.addEventListener("pointerenter",()=>{!d&&e[m].disponible&&Re("clic",{volumen:.25,tono:1.25})})}),s.addEventListener("click",_=>{const m=_.target.closest("button")?.dataset.r;if(!(!m||!u))if(m==="no")Re("rebobinar"),s.classList.remove("activo"),u.timeScale(1.5).reverse();else{Re("clic",{volumen:.6}),s.classList.remove("activo");const g=t.querySelector(".baraja:not(.bloqueada) .carta-superior");xe.timeline({onComplete:async()=>ii((await to(async()=>{const{escenaEstudio:p}=await Promise.resolve().then(()=>b1);return{escenaEstudio:p}},void 0)).escenaEstudio)}).to(s,{opacity:0,y:10,duration:me(.25)},0).to(g,{scale:"+=0.06",opacity:0,filter:"blur(10px)",duration:me(.55),ease:"power2.in"},.05).call(()=>Re("carta",{volumen:.8}),[],.2)}});const f=_=>{!u||!s.classList.contains("activo")||((_.key==="Escape"||_.key.toLowerCase()==="n")&&(_.preventDefault(),s.querySelector('[data-r="no"]').click()),_.key.toLowerCase()==="s"&&(_.preventDefault(),s.querySelector('[data-r="si"]').click()))};return document.addEventListener("keydown",f),()=>{document.removeEventListener("keydown",f),u?.kill()}}const OM=Object.freeze(Object.defineProperty({__proto__:null,escenaBarajas:Jc},Symbol.toStringTag,{value:"Module"}));function zf(a){const e=x("section",{class:"escena arranque","aria-label":"Bienvenida"}),t=x("div",{class:"arranque-col"}),n=new sr(132);t.append(n.el),e.append(t),a.append(e);let i=!1,r=!1;const s=()=>{if(r)return;r=!0,Nt();const u=xe.timeline({onComplete:()=>ii(Jc)});u.to(t,{opacity:0,scale:.98,filter:"blur(6px)",duration:me(.4),ease:"power2.in"}),i||u.to(o,{opacity:1,duration:me(.6),ease:"power2.out"}).to(o,{opacity:0,filter:"blur(14px)",scale:1.04,duration:me(.9),ease:"power2.in"},`+=${me(1.3)}`)},o=x("p",{class:"arranque-pregunta","aria-live":"polite"},"¿Qué oposición estudiaremos hoy?");e.append(o);const l=x("button",{class:"btn btn-fantasma arranque-saltar",type:"button"},"Continuar");l.addEventListener("click",()=>{i=!0,s()}),e.append(l);const c=u=>{(u.key==="Enter"||u.key===" "||u.key==="Escape")&&(u.preventDefault(),i=!0,s())};return document.addEventListener("keydown",c),(async()=>{xe.fromTo(n.el,{scale:.4,opacity:0,filter:"blur(18px)"},{scale:1,opacity:1,filter:"blur(0px)",duration:me(1.4),ease:"elastic.out(1, 0.6)"}),xe.fromTo(l,{opacity:0},{opacity:1,delay:me(1.6),duration:.6});const u=await Qf();if(await es(900),r)return;const d=EM(),h=la(),[f]=d.split(h),_=x("h1",{class:"arranque-saludo",html:`${Q(f)}<span class="nombre">${Q(h)}</span>`}),m=wM(u),g=m?x("p",{class:"arranque-ultima"},m):null,p=TM(u),y=x("p",{class:"arranque-frase"},p),b=u?`${kr(new Date(u))} · ${mc(new Date(u))}`:"Primera sesión",v=x("dl",{class:"arranque-ficha"},new Zr(48,!1).el,x("div",{},x("dt",{},"Usuario"),x("dd",{},$a())),x("span",{class:"sep","aria-hidden":"true"}),x("div",{},x("dt",{},"Última sesión"),x("dd",{},b)));t.append(_,...g?[g]:[],y,v),an(v,{escala:24,bisel:18});const T=xe.timeline();T.fromTo(_,{y:18,opacity:0,filter:"blur(8px)"},{y:0,opacity:1,filter:"blur(0px)",duration:me(.9),ease:"power3.out"}),g&&T.fromTo(g,{y:10,opacity:0},{y:0,opacity:1,duration:me(.6)},`-=${me(.4)}`),T.fromTo(y,{y:10,opacity:0},{y:0,opacity:1,duration:me(.7)},`+=${me(.2)}`),T.fromTo(v,{y:16,opacity:0,scale:.97},{y:0,opacity:1,scale:1,duration:me(.8),ease:"back.out(1.6)"},`+=${me(.25)}`);const C=`${d}. ${m?m+". ":""}${p}`,A=performance.now();let R=!1;const M=si(C,{onInicio:()=>{R=!0,n.hablando(!0)},onPalabra:()=>n.latir(),onFin:()=>n.hablando(!1)});setTimeout(()=>{if(R||r||i||!Oe.ajustes.voz||!("speechSynthesis"in window))return;const S=x("button",{class:"boton-voz",type:"button",html:`${Se("volume")}<span>Escuchar saludo</span>`});an(S,{refraccion:!1}),S.addEventListener("click",()=>{S.remove(),si(C,{onInicio:()=>n.hablando(!0),onPalabra:()=>n.latir(),onFin:()=>{n.hablando(!1),setTimeout(s,900)}})}),t.append(S),xe.fromTo(S,{opacity:0,y:6},{opacity:1,y:0,duration:.4})},1400),await Promise.all([M,es(5200)]),R||await es(Math.max(0,9e3-(performance.now()-A))),await es(600),(!document.querySelector(".boton-voz")||R)&&s()})(),()=>{document.removeEventListener("keydown",c),n.destruir(),xe.killTweensOf([t,o,l,...t.children])}}const zM=Object.freeze(Object.defineProperty({__proto__:null,escenaArranque:zf},Symbol.toStringTag,{value:"Module"}));function BM(a,e=Math.random){const t=a.slice();for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1));[t[n],t[i]]=[t[i],t[n]]}return t}function kM(a,e,t=Math.random){return a.map(n=>({x:n,k:Math.pow(Math.max(t(),1e-12),1/Math.max(e(n),.01))})).sort((n,i)=>i.k-n.k).map(n=>n.x)}function VM(a,e=Math.random){const t=["a","b","c","d"];return a.no_barajar_opciones?t:BM(t,e)}const Qs=["a","b","c","d"],HM=24*3600*1e3;function GM(a,e,t,n,i=Date.now()){const r=a?{...a}:{id_pregunta:e,intervalo:0,facilidad:2.5,repeticiones:0,proxima_revision:i,dominada:!1},s=t==="si"?n<15e3?5:4:t==="blanco"?2:1;return s<3?(r.repeticiones=0,r.intervalo=0):(r.repeticiones+=1,r.intervalo=r.repeticiones===1?1:r.repeticiones===2?6:Math.round(r.intervalo*r.facilidad)),r.facilidad=Math.max(1.3,r.facilidad+(.1-(5-s)*(.08+(5-s)*.02))),r.proxima_revision=i+r.intervalo*HM,r.dominada=r.repeticiones>=3&&r.intervalo>=6,r}function Bf(a,e){return a.aciertos-a.fallos*e.penalizacion_error-(e.blanco_penaliza?a.blancos*e.penalizacion_error:0)}function $M(a,e){const t=a.aciertos+a.fallos+a.blancos;return t?Math.max(0,Bf(a,e))/t*10:0}const Bn=(a,e=2)=>a.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}).replace("-","−"),Qc=a=>Number.isInteger(a)?String(a).replace("-","−"):Bn(a,2);class Od{constructor(e,t,n,i,r,s=[]){this.banco=e,this.oposicion=t,this.modo=n,this.regla=i,this.ajustes=r,this.areas=s}id=`s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;inicio=Date.now();cola=[];oyentes=new Set;carta=null;estado={aciertos:0,fallos:0,blancos:0,rachaAciertos:0,rachaFallos:0,mejorRacha:0,netas:0,nota:0,vistas:0,total:0};objetivoMinutos=null;historial=[];al(e){return this.oyentes.add(e),()=>this.oyentes.delete(e)}avisar(){this.oyentes.forEach(e=>e())}filtrar(){return this.banco.filter(e=>(e.estado==="vigente"||this.ajustes.mostrar_anuladas&&e.estado==="anulada")&&e.correcta!==null&&(this.ajustes.filtro_origen==="ambas"||e.origen===this.ajustes.filtro_origen)&&(this.modo!=="areas"||!this.areas.length||this.areas.includes(e.area))&&(this.modo!=="clave"||e.area!=="P"&&(e.prevision==="casi_seguro"||e.origen==="generada")))}async preparar(){const e=Date.now();let t=[],n=new Map;const i=new Map,r=new Map(this.banco.map(d=>[d.id,d.grupo_duplicado??d.id])),s=d=>r.get(d)??d;try{t=await At.repeticion.toArray();const d=await At.respuestas.orderBy("fecha_hora").toArray();n=new Map(d.map(_=>[_.id_pregunta,_.correcta]));const h=[];for(let _=d.length-1;_>=0;_--){const m=d[_].id_sesion;m!==this.id&&!h.includes(m)&&h.push(m)}const f=new Map(h.map((_,m)=>[_,m]));for(const _ of d){const m=_.id_sesion===this.id?-1:f.get(_.id_sesion),g=s(_.id_pregunta),p=i.get(g);(p===void 0||m<p)&&i.set(g,m)}}catch{}const o=new Map(t.map(d=>[d.id_pregunta,d]));let l=this.filtrar();this.modo==="fallos"&&(l=l.filter(d=>n.get(d.id)==="no"&&!o.get(d.id)?.dominada));const c=d=>{const h=o.get(d.id),f=n.get(d.id)==="no"&&!h?.dominada,_=i.get(s(d.id));let m=h||n.has(d.id)||_!==void 0?1:1.5;if(f&&(m+=1),h&&h.proxima_revision<=e&&(m+=.5),h?.dominada&&(m*=.6),_!==void 0){const g=_<0?.02:_===0?.08:_===1?.25:_===2?.55:1;m*=this.modo==="fallos"?Math.max(g,.3):g}return m},u=new Set;this.cola=kM(l,c).filter(d=>!d.grupo_duplicado||!u.has(d.grupo_duplicado)&&!!u.add(d.grupo_duplicado)),this.estado.total=this.cola.length;try{await At.sesiones.put(this.registro())}catch{}}get quedan(){return this.cola.length}asomar(){return this.elegir()??void 0}elegida=null;areaPrevia=null;recientes(){const e=this.historial.slice(-4).map(n=>n.area),t=this.carta?.pregunta;return t&&this.historial[this.historial.length-1]?.id!==t.id&&e.push(t.area),e}elegir(){const e=this.carta?.pregunta.area??this.areaPrevia??this.historial[this.historial.length-1]?.area??null,t=this.cola.some(l=>l.area!==e);if(this.elegida&&this.cola.includes(this.elegida)&&(this.elegida.area!==e||!t))return this.elegida;if(this.elegida=null,!this.cola.length)return null;const n=new Map;for(const l of this.cola)n.set(l.area,(n.get(l.area)??0)+1);let i=[...n.keys()].filter(l=>l!==e);i.length||(i=[...n.keys()]);const r=this.cola.length,s=i.find(l=>n.get(l)*2>r);let o;if(s)o=s;else{const l=this.recientes(),c=h=>{const f=l.lastIndexOf(h),_=l.length-f,m=f>=0&&_<=2?.5:1;return n.get(h)*m},u=i.map(c);let d=Math.random()*u.reduce((h,f)=>h+f,0);o=i[i.length-1];for(let h=0;h<i.length;h++)if(d-=u[h],d<=0){o=i[h];break}}return this.elegida=this.cola.find(l=>l.area===o),this.elegida}siguiente(){const e=this.elegir();return this.elegida=null,e&&this.cola.splice(this.cola.indexOf(e),1),e?(this.carta={pregunta:e,orden:VM(e),inicio:performance.now(),respondida:!1,dada:null,resultado:null},this.avisar(),this.carta):(this.carta=null,this.avisar(),null)}async responder(e){const t=this.carta;if(!t||t.respondida)return t?.resultado??"blanco";const n=Math.round(performance.now()-t.inicio),i=e===null?"blanco":e===t.pregunta.correcta?"si":"no";t.respondida=!0,t.dada=e,t.resultado=i;const r=this.estado;r.vistas++,i==="si"?(r.aciertos++,r.rachaAciertos++,r.rachaFallos=0,r.mejorRacha=Math.max(r.mejorRacha,r.rachaAciertos)):i==="no"?(r.fallos++,r.rachaFallos++,r.rachaAciertos=0):r.blancos++,r.netas=Bf(r,this.regla),r.nota=$M(r,this.regla),this.historial.push({id:t.pregunta.id,area:t.pregunta.area,res:i,tiempoMs:n,nota:r.nota,netas:r.netas,t:Date.now()}),this.modo==="fallos"&&i!=="si"&&this.cola.splice(Math.min(this.cola.length,3+Math.floor(Math.random()*4)),0,t.pregunta),this.avisar();try{await At.respuestas.add({id_pregunta:t.pregunta.id,fecha_hora:Date.now(),respuesta_dada:e,correcta:i,tiempo_ms:n,id_sesion:this.id});const s=await At.repeticion.get(t.pregunta.id);await At.repeticion.put(GM(s,t.pregunta.id,i,n)),await At.sesiones.put(this.registro())}catch{}return i}registro(e=null){const t=this.estado;return{id:this.id,inicio:this.inicio,fin:e,oposicion:this.oposicion,modo:this.modo,objetivo_minutos:this.objetivoMinutos,aciertos:t.aciertos,fallos:t.fallos,blancos:t.blancos,netas:t.netas,nota:t.nota}}async terminar(){const e=this.registro(Date.now());let t=null;try{await At.sesiones.put(e),t=(await At.sesiones.orderBy("inicio").reverse().toArray()).find(i=>i.id!==this.id&&i.aciertos+i.fallos+i.blancos>0)??null}catch{}return{actual:e,anterior:t}}}const nl=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],WM=["L","M","X","J","V","S","D"],Jn=a=>`${a.getFullYear()}-${a.getMonth()}-${a.getDate()}`;function qM(a,e){const t=new Map;for(const i of e){const r=t.get(i.id_sesion)??[];r.push(i),t.set(i.id_sesion,r)}const n=new Map;for(const i of a){const r=t.get(i.id)??[];if(!r.length)continue;const s=r.map(_=>_.fecha_hora),o=Math.min(...s),l=Math.max(...s),c=Math.min(i.inicio,o),u=Math.max(l,i.fin&&i.fin-l<10*6e4?i.fin:l),d={inicio:c,fin:u,preguntas:r.length,aciertos:r.filter(_=>_.correcta==="si").length,fallos:r.filter(_=>_.correcta==="no").length,blancos:r.filter(_=>_.correcta==="blanco").length,nota:i.nota},h=Jn(new Date(c)),f=n.get(h)??[];f.push(d),n.set(h,f)}for(const i of n.values())i.sort((r,s)=>r.inicio-s.inicio);return n}async function jM(){const[a,e]=await Promise.all([At.sesiones.toArray(),At.respuestas.toArray()]),t=qM(a,e),n=new Date;let i=new Date(n.getFullYear(),n.getMonth(),1),r=t.has(Jn(n))?n:null;const s=x("div",{class:"cal"}),o=u=>(t.get(Jn(u))??[]).reduce((d,h)=>d+(h.fin-h.inicio),0)/6e4,l=u=>u<=0?0:u<15?1:u<30?2:u<60?3:4,c=()=>{const u=i.getFullYear(),d=i.getMonth(),h=new Date(u,d+1,0).getDate(),f=(new Date(u,d,1).getDay()+6)%7;let _=0,m=0,g=0;for(let T=1;T<=h;T++){const C=t.get(Jn(new Date(u,d,T)))??[];C.length&&m++;for(const A of C)_+=(A.fin-A.inicio)/6e4,g+=A.preguntas}const p=[];for(let T=0;T<f;T++)p.push('<span class="cal-vacia"></span>');for(let T=1;T<=h;T++){const C=new Date(u,d,T),A=o(C),R=l(A),M=Jn(C)===Jn(n),S=r&&Jn(C)===Jn(r);p.push(`<button type="button" class="cal-dia n${R}${M?" hoy":""}${S?" sel":""}" data-d="${T}" aria-label="${T} de ${nl[d]}: ${A>0?ta(A*6e4)+" de estudio":"sin estudio"}"${C>n?" disabled":""}>${T}</button>`)}const y=r?t.get(Jn(r))??[]:[],b=r?y.length?`<h3 class="cal-dia-titulo">${kr(r)} · ${ta(y.reduce((T,C)=>T+C.fin-C.inicio,0))}</h3><ul class="cal-sesiones">${y.map(T=>{const C=T.aciertos+T.fallos+T.blancos;return`<li><span class="cal-hora">${mc(new Date(T.inicio))}–${mc(new Date(T.fin))}</span><span>${ta(T.fin-T.inicio)}</span><span>${C} preguntas</span><span class="cal-ok">${T.aciertos} aciertos</span><span class="cal-nota">Nota <b>${Bn(T.nota,2)}</b></span></li>`}).join("")}</ul>`:`<p class="cal-ayuda">El ${kr(r)} no hay sesiones registradas.</p>`:'<p class="cal-ayuda">Pulsa un día para ver sus sesiones.</p>',v=u===n.getFullYear()&&d===n.getMonth();s.innerHTML=`
      <div class="cal-cabecera">
        <button type="button" class="btn-icono" data-nav="-1" aria-label="Mes anterior">${Se("chevron-left")}</button>
        <b>${nl[d].charAt(0).toUpperCase()+nl[d].slice(1)} ${u}</b>
        <button type="button" class="btn-icono" data-nav="1" aria-label="Mes siguiente"${v?" disabled":""}>${Se("chevron-right")}</button>
      </div>
      <div class="cal-resumen"><div><span>Días con estudio</span><b>${m}</b></div><div><span>Tiempo total</span><b>${_?ta(_*6e4):"0 min"}</b></div><div><span>Preguntas</span><b>${g}</b></div></div>
      <div class="cal-semana">${WM.map(T=>`<span>${T}</span>`).join("")}</div>
      <div class="cal-rejilla">${p.join("")}</div>
      <div class="cal-leyenda"><span>Menos</span>${[0,1,2,3,4].map(T=>`<i class="n${T}"></i>`).join("")}<span>Más</span></div>
      <div class="cal-detalle">${b}</div>`};return s.addEventListener("click",u=>{const d=u.target.closest("button");if(!(!d||d.disabled)){if(d.dataset.nav){i=new Date(i.getFullYear(),i.getMonth()+Number(d.dataset.nav),1),c();return}d.dataset.d&&(r=new Date(i.getFullYear(),i.getMonth(),Number(d.dataset.d)),c())}}),c(),lt({titulo:"Calendario de estudio",contenido:s,cerrar:!0,ancho:560,acciones:[{texto:"Cerrar",valor:!0,tipo:"principal"}]})}let kf=null;const XM=()=>kf??=fetch("/oposita/movil/datos/apuntes.json").then(a=>{if(!a.ok)throw new Error("No se pudieron cargar los apuntes");return a.json()});function Ze(a){return Q(a).replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g,(e,t,n,i)=>`<button type="button" class="ap-ref" data-ref="${t}|${n}">${i??`art. ${n}${t==="CE"?" CE":""}`}</button>`).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/==(.+?)==/g,"<mark>$1</mark>").replace(/\+\+(.+?)\+\+/g,'<span class="ap-clave">$1</span>')}function YM(a,e=[]){let t=Q(a);for(const n of e){const i=Q(n),r=t.indexOf(i);r>=0&&(t=t.slice(0,r)+`<mark>${i}</mark>`+t.slice(r+i.length))}return t}function ZM(a,e){switch(a.t){case"intro":return x("p",{class:"ap-intro",html:Ze(a.x)});case"p":return x("p",{class:"ap-p",html:Ze(a.x)});case"h":return x("h3",{class:"ap-h",html:`<span class="num">${++e.h}</span>${Ze(a.x)}`});case"consejo":return x("aside",{class:"ap-nota ap-consejo",html:`<span class="em">💡</span><div><b>Consejo</b>${Ze(a.x)}</div>`});case"ojo":return x("aside",{class:"ap-nota ap-ojo",html:`<span class="em">⚠️</span><div><b>Ojo, trampa de examen</b>${Ze(a.x)}</div>`});case"regla":return x("aside",{class:"ap-nota ap-regla",html:`<span class="em">🧠</span><div><b>Truco para recordarlo</b>${Ze(a.x)}</div>`});case"ejemplo":return x("aside",{class:"ap-nota ap-ejemplo",html:`<span class="em">🧩</span><div><b>${Q(a.titulo??"Ejemplo")}</b>${Ze(a.x)}</div>`});case"lista":return x("div",{class:"ap-bloque",html:`${a.titulo?`<h4>${Ze(a.titulo)}</h4>`:""}<ul class="ap-lista">${a.items.map(t=>`<li>${Ze(t)}</li>`).join("")}</ul>`});case"tabla":return x("div",{class:"ap-bloque",html:`${a.titulo?`<h4>${Ze(a.titulo)}</h4>`:""}<div class="ap-tabla-cont"><table class="ap-tabla"><thead><tr>${a.cab.map(t=>`<th>${Ze(t)}</th>`).join("")}</tr></thead><tbody>${a.filas.map(t=>`<tr>${t.map(n=>`<td>${Ze(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${a.nota?`<p class="ap-pie">${Ze(a.nota)}</p>`:""}`});case"cifras":return x("div",{class:"ap-bloque",html:`${a.titulo?`<h4>${Ze(a.titulo)}</h4>`:""}<div class="ap-cifras">${a.items.map(([n,i])=>`<div><b>${Ze(n)}</b><span>${Ze(i)}</span></div>`).join("")}</div>`});case"tarjetas":{const t=x("div",{class:"ap-bloque",html:`<h4>${Ze(a.titulo??"Tarjetas de repaso")} <small>toca para girar</small></h4>`}),n=x("div",{class:"ap-tarjetas"});for(const[i,r]of a.items){const s=x("button",{type:"button",class:"ap-tarjeta","aria-pressed":"false",html:`<span class="cara frente">${Ze(i)}</span><span class="cara dorso">${Ze(r)}</span>`});s.addEventListener("click",()=>{Re("voltear",{volumen:.35}),s.setAttribute("aria-pressed",String(s.getAttribute("aria-pressed")!=="true"))}),n.append(s)}return t.append(n),t}case"iconos":{const t=x("div",{class:"ap-bloque",html:`<h4>${Ze(a.titulo??"Toca cada icono")} <small>toca para desplegar</small></h4>`}),n=x("div",{class:"ap-iconos"}),i=x("div",{class:"ap-detalle",hidden:!0});return a.items.forEach((r,s)=>{const o=x("button",{type:"button",class:"ap-icono","aria-expanded":"false",html:`<span class="ic">${Q(r.ico)}</span><span>${Ze(r.t)}</span>`});o.addEventListener("click",()=>{const l=o.getAttribute("aria-expanded")==="true";if(n.querySelectorAll(".ap-icono").forEach(c=>c.setAttribute("aria-expanded","false")),l){i.hidden=!0;return}Re("clic",{volumen:.35,tono:1+s*.04}),o.setAttribute("aria-expanded","true"),i.innerHTML=`<b>${Q(r.ico)} ${Ze(r.t)}</b><p>${Ze(r.x)}</p>`,i.hidden=!1,xe.fromTo(i,{opacity:0,y:-6},{opacity:1,y:0,duration:me(.25)})}),n.append(o)}),t.append(n,i),t}case"pasos":{const t=x("div",{class:"ap-bloque",html:`<h4>${Ze(a.titulo??"Paso a paso")} <small>toca cada paso</small></h4>`}),n=x("ol",{class:"ap-pasos"}),i=x("div",{class:"ap-detalle",hidden:!0});return a.items.forEach((r,s)=>{const o=x("button",{type:"button","aria-expanded":"false",html:`<span class="n">${s+1}</span><span>${Ze(r.t)}</span>`});o.addEventListener("click",()=>{const l=o.getAttribute("aria-expanded")==="true";if(n.querySelectorAll("button").forEach(c=>c.setAttribute("aria-expanded","false")),l){i.hidden=!0;return}Re("clic",{volumen:.35,tono:1+s*.05}),o.setAttribute("aria-expanded","true"),i.innerHTML=`<b>${s+1}. ${Ze(r.t)}</b><p>${Ze(r.x)}</p>`,i.hidden=!1,xe.fromTo(i,{opacity:0,y:-6},{opacity:1,y:0,duration:me(.25)})}),n.append(x("li",{},o))}),t.append(n,i),t}case"mapa":{const t=x("div",{class:"ap-bloque ap-mapa"}),n=x("button",{type:"button",class:"ap-raiz","aria-expanded":"false",html:`${Ze(a.raiz)}<small>toca para desplegar el mapa</small>`}),i=x("div",{class:"ap-ramas",hidden:!0}),r=x("div",{class:"ap-detalle",hidden:!0});return a.ramas.forEach((s,o)=>{const l=x("button",{type:"button",class:"ap-rama","aria-expanded":"false",html:`<span class="ic">${Q(s.ico)}</span><span>${Ze(s.t)}</span>`});l.addEventListener("click",()=>{const c=l.getAttribute("aria-expanded")==="true";if(i.querySelectorAll(".ap-rama").forEach(u=>u.setAttribute("aria-expanded","false")),c){r.hidden=!0;return}Re("clic",{volumen:.35,tono:1+o*.05}),l.setAttribute("aria-expanded","true"),r.innerHTML=`<b>${Q(s.ico)} ${Ze(s.t)}</b>${s.x?`<p>${Ze(s.x)}</p>`:""}${s.hijos?.length?`<ul class="ap-hijos">${s.hijos.map(u=>`<li>${Ze(u)}</li>`).join("")}</ul>`:""}`,r.hidden=!1,xe.fromTo(r,{opacity:0,y:-6},{opacity:1,y:0,duration:me(.25)}),xe.fromTo(r.querySelectorAll(".ap-hijos li"),{opacity:0,x:-8},{opacity:1,x:0,stagger:.04,duration:me(.22)})}),i.append(l)}),n.addEventListener("click",()=>{const s=n.getAttribute("aria-expanded")!=="true";if(n.setAttribute("aria-expanded",String(s)),Re(s?"deslizar":"clic",{volumen:.4}),i.hidden=!s,!s){r.hidden=!0,i.querySelectorAll(".ap-rama").forEach(o=>o.setAttribute("aria-expanded","false"));return}xe.fromTo(i.children,{opacity:0,y:-14,scale:.9},{opacity:1,y:0,scale:1,stagger:.05,duration:me(.32),ease:"back.out(1.6)"})}),t.append(n,i,r),t}case"art":{const t=a.parrafos.length>4,n=x("div",{class:`ap-art${t?" plegado":""}`});if(n.innerHTML=`<header><span class="sello">§</span><b>Art. ${Q(a.a)} ${Q(a.n==="CE"?"CE":a.n)}</b><span class="norma">${Q(a.norma)}</span>${a.url?`<a href="${Q(a.url)}" target="_blank" rel="noopener" title="Abrir en el BOE">BOE ${Se("arrow-right")}</a>`:""}</header>
        <div class="txt">${a.parrafos.map(i=>`<p>${YM(i,a.marcas)}</p>`).join("")}</div>
        ${a.nota?`<p class="ap-art-nota">✍️ ${Ze(a.nota)}</p>`:""}`,t){const i=x("button",{type:"button",class:"ap-mas"},"Leer el artículo completo");i.addEventListener("click",()=>{n.classList.remove("plegado"),i.remove()}),n.querySelector(".txt").after(i)}return n}case"cayo":{const t=x("div",{class:"ap-bloque ap-cayo",html:"<h4>🎯 Así cayó en el examen <small>responde y comprueba</small></h4>"});for(const n of a.ids){const i=Oe.datos.porId.get(n);if(!i||!i.correcta)continue;const r=x("div",{class:"ap-preg"}),s=i.examen;r.innerHTML=`<span class="meta">Examen ${s.anio}${s.proceso==="estabilizacion"?" · estabilización":""}${s.llamamiento==="extraordinario"?" · extraordinario":""} · ${s.reserva?"reserva ":"n.º "}${s.numero}</span><p>${Q(i.enunciado)}</p>`;const o=x("div",{class:"ops"});Object.keys(i.opciones).forEach((l,c)=>{const u=x("button",{type:"button",html:`<span class="l">${Qs[c]}</span>${Q(i.opciones[l])}`});u.addEventListener("click",()=>{if(r.classList.contains("hecha"))return;r.classList.add("hecha");const d=l===i.correcta;Re(d?"acierto":"fallo",{volumen:.7}),o.querySelectorAll("button").forEach((h,f)=>{const _=Object.keys(i.opciones)[f];h.classList.add(_===i.correcta?"ok":_===l?"ko":"off")}),i.explicacion&&r.append(x("p",{class:"expl",html:`${d?"✅ ¡Bien!":"❌ Casi."} ${Q(i.explicacion.resumen)}`}))}),o.append(u)}),r.append(o),t.append(r)}return t}}}async function KM(a){Re("clic",{volumen:.5});let e;try{e=await XM()}catch{kf=null;return}const t=e.temas[String(a)],n=Oe.datos.temario.temas.find(d=>d.numero===a);if(!t||!n)return;const i=Oe.datos.temario.areas[n.area],r=getComputedStyle(document.documentElement).getPropertyValue(`--area-${n.area}`).trim()||i.color,s=JSON.stringify(t.bloques).split(/\s+/).length,o=t.minutos??Math.max(3,Math.round(s/170)),l=x("div",{class:"ap"});l.style.setProperty("--c",r),l.append(x("header",{class:"ap-cab",html:`<span class="ap-ico">${Se(Yr[n.area])}</span>
    <div><span class="ap-etq">Apuntes · Tema ${a} · ${Q(i.corto)}</span><h2>${Q(n.titulo.split(/\.\s/)[0])}</h2><p class="ap-lema">${Ze(t.lema)}</p></div>
    <span class="ap-min" title="Tiempo de lectura aproximado">⏱ ${o} min</span>`}));const c=x("div",{class:"ap-hoja"}),u={h:0};for(const d of t.bloques)c.append(ZM(d,u));c.append(x("p",{class:"ap-leyenda",html:'<mark>Subrayado</mark> = lo que cae · <span class="ap-clave">concepto clave</span> · <span class="ap-ref falso">art. 1</span> = toca para leer el artículo'})),l.append(c),l.addEventListener("click",d=>{const h=d.target.closest(".ap-ref[data-ref]");if(!h)return;const f=e.textos[h.dataset.ref];if(!f)return;if(!f.parrafos){f.url&&window.open(f.url,"_blank","noopener");return}Re("clic",{volumen:.5});const _=x("div",{class:"fz-articulo",html:`<p class="fz-sub">${Q(f.norma)}</p><div class="fz-texto">${f.parrafos.map(m=>`<p>${Q(m)}</p>`).join("")}</div><p class="fz-fuente">Texto: Código BOE-435 (consolidado a 20/05/2026). ${f.url?`<a class="fz-enlace" href="${Q(f.url)}" target="_blank" rel="noopener">Ver en el BOE ${Se("arrow-right")}</a>`:""}</p>`});lt({titulo:f.titulo,contenido:_,cerrar:!0,ancho:620,clase:"ventana-forense",acciones:[{texto:"Volver a los apuntes",valor:!0,tipo:"principal"}]})}),await lt({contenido:l,cerrar:!0,ancho:880,clase:"ventana-apuntes",etiqueta:`Apuntes del tema ${a}`,acciones:[{texto:"Cerrar apuntes",valor:!0,tipo:"principal"}]})}const uo={rojo:"Aún no lo controlas",amarillo:"Lo llevas a medias",verde:"Lo sueles acertar"},JM=8,QM=5;class e1{constructor(e){this.porId=e}porClave=new Map;lineas=[];clave(e){return this.porId.get(e)?.grupo_duplicado??e}async cargar(){this.porClave.clear(),this.lineas=[];try{for(const e of await At.respuestas.orderBy("fecha_hora").toArray())this.anotar(e.id_pregunta,e.correcta)}catch{}return this}anotar(e,t){const n=this.porId.get(e);if(!n)return;const i=this.clave(e);(this.porClave.get(i)??this.porClave.set(i,[]).get(i)).push(t),this.lineas.push({area:n.area,tema:n.tema,res:t})}luzPregunta(e){const t=(this.porClave.get(this.clave(e))??[]).slice(-3);if(!t.length)return"rojo";const n=t.filter(i=>i==="si").length;return t.at(-1)==="si"&&n>=2?"verde":n?"amarillo":"rojo"}balance(e,t){const n=this.lineas.filter(e).slice(-40),i=n.length,r=n.filter(l=>l.res==="si").length,s=i?r/i:0,o=i<t?i&&s>=.6?"amarillo":"rojo":s>=.75?"verde":s>=.5?"amarillo":"rojo";return{n:i,aciertos:r,tasa:s,luz:o}}area(e){return this.balance(t=>t.area===e,JM)}tema(e){return this.balance(t=>t.tema===e,QM)}get respuestas(){return this.lineas.length}}function li(a,e=uo[a]){return`<span class="semaforo luz-${a}" role="img" aria-label="Semáforo: ${e}" title="${e}"><i class="l-rojo"></i><i class="l-amarillo"></i><i class="l-verde"></i></span>`}const Ni=()=>Oe.datos.forense,ni=a=>a.toLocaleString("es-ES",{maximumFractionDigits:1}),eu=a=>`${Math.round(a*100)} %`,Wa=(a,e=!1)=>`<span class="prevision pv-${a}" title="Previsión para 2027: ${rl[a]}">${e?"":"<i></i>"}${rl[a]}</span>`,Vf=a=>`Art. ${a.art} ${a.norma==="Constitución Española"?"CE":a.norma}`,t1=(a,e)=>a?`<a class="fz-enlace" href="${Q(a)}" target="_blank" rel="noopener">${Q(e)} ${Se("arrow-right")}</a>`:"",eo=a=>{const e=Ni().articulos[a];return e?`<button type="button" class="fz-art" data-art="${Q(a)}" title="${e.texto?"Leer el artículo":"Abrir en el BOE"}"><b>${Q(Vf(e))}</b><span>${e.n}× · ${e.anios.join(", ")}</span></button>`:""};async function n1(a){const e=Ni().articulos[a];if(!e)return;if(!e.texto){e.url&&window.open(e.url,"_blank","noopener");return}Re("clic",{volumen:.5});const t=x("div",{class:"fz-articulo"}),n=e.texto.split(/\n+(?=\d+\.|\d+\.º|[a-zñ]\)\s)/).map(r=>`<p>${Q(r.replace(/\s*\n\s*/g," "))}</p>`).join(""),i=e.ids.map(r=>Oe.datos.porId.get(r)).filter(Boolean).map(r=>`<li><span class="fz-meta">${r.examen.anio} · ${r.examen.parte}.ª parte · ${r.examen.reserva?"reserva ":"n.º "}${r.examen.numero}</span>${Q(r.enunciado)}</li>`).join("");t.innerHTML=`<p class="fz-sub">${Q(e.apodo?`${e.norma} (${e.apodo})`:e.norma)} · ha caído <b>${e.n} ${e.n===1?"vez":"veces"}</b> (${e.anios.join(", ")})</p>
    <div class="fz-texto">${n}</div>
    <details class="fz-plegable"><summary>Las preguntas que ha generado ${Se("chevron-down")}</summary><ul class="fz-preguntas">${i}</ul></details>
    <p class="fz-fuente">Texto: Código BOE-435 (consolidado a 20/05/2026). ${t1(e.url,"Ver en el BOE")}</p>`,await lt({titulo:Vf(e),contenido:t,cerrar:!0,ancho:640,clase:"ventana-forense",acciones:[{texto:"Cerrar",valor:!0,tipo:"principal"}]})}function Hf(a){a.addEventListener("click",e=>{const t=e.target.closest("[data-apuntes]");if(t){e.preventDefault(),KM(Number(t.dataset.apuntes));return}const n=e.target.closest("[data-art]");n&&(e.preventDefault(),n1(n.dataset.art))})}function i1(a,e){const t=Ni().examenes,n=Math.max(1,...t.map(i=>a[i.clave]??0));return`<div class="fz-columnas" role="img" aria-label="Preguntas por examen">${t.map(i=>{const r=a[i.clave]??0;return`<div class="col${Ni().recientes.includes(i.clave)?" rec":""}" title="${Q(i.nombre)}: ${r}"><b>${r}</b><i style="height:${Math.max(3,r/n*64)}px;background:${e}"></i><span>${Q(i.nombre.replace(/ (libre|estab\.|extr\.)/g,o=>o===" extr."?"·x":o===" estab."?"·e":""))}</span></div>`}).join("")}</div>`}const gc=(a,e,t=!1)=>{const n=e.tema(a.numero);return`<details class="fz-tema"${t?" open":""}><summary>
      ${li(n.luz,`${uo[n.luz]}${n.n?` (${n.aciertos}/${n.n})`:""}`)}
      <span class="fz-tema-n">T${a.numero}</span><span class="fz-tema-t">${Q(a.titulo.split(/[.:]/)[0])}</span>${Wa(a.etiqueta)}${Se("chevron-down")}
    </summary>
    <div class="fz-tema-cuerpo">
      <p class="fz-datos"><b>${ni(a.mediaRec)}</b> preguntas de media en 2024–2026 (entre ${a.min} y ${a.max} en los exámenes libres) · ha salido en <b>${a.presencia} de 11</b> exámenes · ≈ <b>${ni(a.puntos)}</b> puntos</p>
      <h4>Revisa el temario de este tema</h4>
      <ul class="fz-epigrafes">${a.epigrafes.map(i=>`<li>${Q(i)}</li>`).join("")}</ul>
      ${a.articulos.length?`<h4>Artículos que más caen</h4><div class="fz-arts">${a.articulos.map(eo).join("")}</div>`:""}
      ${a.normas.length?`<h4>Normas de referencia</h4><ul class="fz-normas">${a.normas.map(i=>`<li>${i.url?`<a href="${Q(i.url)}" target="_blank" rel="noopener">${Q(i.norma)}</a>`:Q(i.norma)}${i.apodo?` <span>· ${Q(i.apodo)}</span>`:""} <em>${i.n} preg.</em></li>`).join("")}</ul>`:""}
      <button type="button" class="fz-apuntes" data-apuntes="${a.numero}" style="--c:var(--area-${a.area})" title="Resumen para repasar el tema">📒 APUNTES</button>
    </div></details>`};function a1(a,e){const t=Ni(),n=t.areas[a],i=Oe.datos.temario.areas[a],r=getComputedStyle(document.documentElement).getPropertyValue(`--area-${a}`).trim()||i.color,s=e.area(a),o=n.temas.map(u=>t.temas.find(d=>d.numero===u)).filter(Boolean),l=u=>`<table class="fz-tabla"><thead><tr><th></th>${t.recientes.map(d=>`<th>${Q(t.examenes.find(h=>h.clave===d).nombre)}</th>`).join("")}</tr></thead><tbody>${u.filter(d=>Object.values(d.porEx).some(Boolean)).map(d=>`<tr><td>${Q(d.nombre)}</td>${t.recientes.map(h=>`<td>${d.porEx[h]||"–"}</td>`).join("")}</tr>`).join("")}</tbody></table>`,c=x("div",{class:"fz"});return c.style.setProperty("--c",r),c.innerHTML=`
    <div class="fz-cabecera"><span class="fz-ico">${Se(Yr[a])}</span><div><h3>${Q(i.nombre)}</h3><p>${Q(n.descripcion)}</p></div></div>
    <div class="fz-kpis">
      <div><span>Previsión 2027</span>${Wa(n.etiqueta)}</div>
      <div><span>Preguntas por examen</span><b>${ni(n.mediaRec)}</b><small>media 2024–2026 · ${n.parte}.ª parte</small></div>
      <div><span>Peso en la nota</span><b>≈ ${ni(n.puntos)}</b><small>de 50 puntos de la ${n.parte}.ª parte</small></div>
      <div><span>Tu dominio</span>${li(s.luz)}<small>${s.n?`${eu(s.tasa)} en tus últimas ${s.n}`:"Aún sin respuestas"}</small></div>
    </div>
    <section class="fz-bloque"><h4>Su peso a lo largo del tiempo</h4>${i1(n.porEx,r)}<p class="fz-nota">Preguntas ordinarias por examen (sin reservas). ·e = estabilización, ·x = extraordinario.</p></section>
    ${n.consejos.length?`<section class="fz-bloque fz-claves"><h4>${Se("sparkles")} Lo que tienes que saber</h4><ul>${n.consejos.map(u=>`<li>${Q(u)}</li>`).join("")}</ul></section>`:""}
    ${n.articulos.length?`<section class="fz-bloque"><h4>Los artículos que más caen</h4><div class="fz-arts">${n.articulos.map(eo).join("")}</div><p class="fz-nota">Pulsa un artículo para leerlo aquí mismo.</p></section>`:""}
    ${n.programas?`<section class="fz-bloque"><h4>Preguntas por programa</h4>${l(n.programas)}</section>`:""}
    ${n.subtipos?`<section class="fz-bloque"><h4>Tipos de psicotécnico</h4>${l(n.subtipos)}</section>`:""}
    ${n.repetidas.length?`<section class="fz-bloque"><h4>Preguntas que se repiten tal cual</h4><ul class="fz-repes">${n.repetidas.map(u=>`<li><span class="fz-meta">${Q(u.examenes.join(" → "))}</span>${Q(u.enunciado)}${u.respuesta?`<b>✔ ${Q(u.respuesta)}</b>`:""}</li>`).join("")}</ul></section>`:""}
    ${o.length?`<section class="fz-bloque"><h4>Revisa el temario de esta área</h4><div class="fz-temas">${o.map((u,d)=>gc(u,e,d===0&&o.length===1)).join("")}</div></section>`:""}
    <p class="fz-nota">${Q(t.criterio)}</p>`,Hf(c),c}function r1(a,e){const t=Object.keys(Oe.datos.temario.areas),n=x("div"),i=x("div"),r=o=>{i.replaceChildren(a1(o,e)),i.closest(".ventana")?.scrollTo({top:0})},s=Vr(t.map(o=>({valor:o,texto:Oe.datos.temario.areas[o].corto})),a,o=>{Re("clic",{volumen:.4}),r(o)},"Área");return s.classList.add("fz-selector"),n.append(s,i),r(a),lt({titulo:"🤓 Nota forense del área",contenido:n,cerrar:!0,ancho:760,clase:"ventana-forense",alMontar:()=>requestAnimationFrame(()=>{const o=s.querySelector('[aria-pressed="true"]');o&&(s.scrollLeft=o.offsetLeft-s.clientWidth/2+o.offsetWidth/2)}),acciones:[{texto:"A estudiar",valor:!0,tipo:"principal"}]})}function Gf(a){return Ni().temas.map(e=>{const t=a.tema(e.numero),n=t.n<5?1:1-t.tasa;return{t:e,b:t,prioridad:e.puntos*(.25+n)}}).sort((e,t)=>t.prioridad-e.prioridad)}function s1(a){const e=Ni(),t=Oe.datos.temario,n=Object.keys(t.areas),i=Math.max(...n.map(u=>e.areas[u].puntos)),r={resumen:()=>{const u=[...e.temas].sort((h,f)=>f.puntos-h.puntos).slice(0,8),d=Gf(a).slice(0,5);return`
      <section class="fz-bloque"><h4>Dónde están los puntos (media 2024–2026)</h4>
        <div class="fz-barras">${[...n].sort((h,f)=>e.areas[f].puntos-e.areas[h].puntos).map(h=>`<div class="fz-barra" style="--c:var(--area-${h})">
          <span class="n">${Q(t.areas[h].corto)}</span><span class="b"><i style="width:${e.areas[h].puntos/i*100}%"></i></span><span class="v"><b>${ni(e.areas[h].puntos)}</b> pts · ${ni(e.areas[h].mediaRec)} preg.</span>${Wa(e.areas[h].etiqueta)}</div>`).join("")}</div>
        <p class="fz-nota">Puntos ≈ preguntas × valor de cada acierto (0,83 en la 1.ª parte, 1 en la 2.ª). Cada parte vale 50.</p></section>
      <section class="fz-bloque"><h4>${Se("target")} Qué estudiar ahora</h4><ol class="fz-prio">${d.map(({t:h,b:f})=>`<li>${li(f.luz)}<span><b>T${h.numero}</b> ${Q(h.titulo.split(/[.:]/)[0])}</span><em>≈ ${ni(h.puntos)} pts${f.n?` · ${eu(f.tasa)}`:""}</em></li>`).join("")}</ol>
        <p class="fz-nota">Ordenado por peso del tema en el examen y por lo que te falta para dominarlo según tus respuestas.</p></section>
      <section class="fz-bloque"><h4>Los temas que más pesan</h4><div class="fz-temas">${u.map(h=>gc(h,a)).join("")}</div></section>`},areas:()=>`<div class="fz-leyenda">${n.map(u=>{const d=e.areas[u],h=a.area(u);return`<article class="fz-tarjeta" style="--c:var(--area-${u})"><header><span class="fz-ico">${Se(Yr[u])}</span><b>${Q(t.areas[u].nombre)}</b>${li(h.luz)}</header>
        <p>${Q(d.descripcion)}</p>
        <p class="fz-datos">${Wa(d.etiqueta)} <span><b>${ni(d.mediaRec)}</b> preg./examen · ≈ <b>${ni(d.puntos)}</b> pts · ${d.parte}.ª parte</span></p>
        ${d.articulos.length?`<div class="fz-arts">${d.articulos.slice(0,4).map(eo).join("")}</div>`:""}
        <div class="fz-temas">${d.temas.map(f=>e.temas.find(_=>_.numero===f)).map(f=>gc(f,a)).join("")}</div></article>`}).join("")}</div>`,caen:()=>`
      <section class="fz-bloque"><h4>Los artículos fetiche del tribunal</h4><div class="fz-arts">${Object.entries(e.articulos).sort((u,d)=>d[1].n-u[1].n||d[1].anios.length-u[1].anios.length).slice(0,24).map(([u])=>eo(u)).join("")}</div><p class="fz-nota">Pulsa para leer el artículo dentro de la app.</p></section>
      <section class="fz-bloque"><h4>Preguntas que han caído tal cual en varios exámenes</h4><ul class="fz-repes">${e.repetidas.slice(0,18).map(u=>`<li style="--c:var(--area-${u.area})"><span class="fz-meta">${Q(u.examenes.join(" → "))}</span>${Q(u.enunciado)}${u.respuesta?`<b>✔ ${Q(u.respuesta)}</b>`:""}</li>`).join("")}</ul></section>`,practico:()=>`<section class="fz-bloque"><ul class="fz-practicos">${e.practicos.map(u=>`<li><b>${Q(u.t)}</b><span>${Q(u.d)}</span></li>`).join("")}</ul></section>
      <section class="fz-bloque"><h4>Cómo leer las etiquetas</h4><ul class="fz-leyenda-et">
        ${["casi_seguro","muy_probable","probable","posible"].map(u=>`<li>${Wa(u)}</li>`).join("")}</ul><p class="fz-nota">${Q(e.criterio)}</p>
        <ul class="fz-leyenda-et">${["rojo","amarillo","verde"].map(u=>`<li>${li(u)} ${uo[u]}</li>`).join("")}</ul><p class="fz-nota">El semáforo empieza en rojo y cambia con tus respuestas (últimas 40 del área o tema; mínimo 8 por área y 5 por tema).</p></section>`},s=x("div",{class:"fz"}),o=x("div"),l=u=>{o.innerHTML=r[u]()},c=Vr([{valor:"resumen",texto:"Resumen"},{valor:"areas",texto:"Leyenda"},{valor:"caen",texto:"Lo que más cae"},{valor:"practico",texto:"Datos útiles"}],"resumen",u=>{Re("clic",{volumen:.4}),l(u)},"Sección");return c.classList.add("fz-selector"),s.append(c,o),Hf(o),l("resumen"),lt({titulo:"Análisis forense · convocatoria 2027",contenido:s,cerrar:!0,ancho:780,clase:"ventana-forense",acciones:[{texto:"Cerrar",valor:!0,tipo:"principal"}]})}function o1(a){const e=Ni(),t=Oe.datos.temario;if(!a.respuestas)return'<p class="es-nada">Cuando respondas preguntas, aquí verás tus temas de mejor a peor.</p>';const n=e.temas.map(l=>({t:l,b:a.tema(l.numero)})).filter(l=>l.b.n>0).sort((l,c)=>c.b.tasa-l.b.tasa||c.b.n-l.b.n),i=Object.keys(t.areas).map(l=>({id:l,b:a.area(l)})).filter(l=>l.b.n>0).sort((l,c)=>c.b.tasa-l.b.tasa),r=e.temas.filter(l=>!a.tema(l.numero).n),s=(l,c,u)=>`<div class="pf-fila" style="--c:${u}">${li(c.luz)}<span class="pf-n">${l}</span><span class="es-area-barra"><i style="width:${Math.round(c.tasa*100)}%"></i></span><span class="es-area-dato"><b>${eu(c.tasa)}</b> · ${c.aciertos}/${c.n}</span></div>`,o=Gf(a).slice(0,3);return`
    <div class="pf-grupo"><h5>Áreas</h5>${i.map(({id:l,b:c})=>s(Q(t.areas[l].corto),c,`var(--area-${l})`)).join("")}</div>
    <div class="pf-grupo"><h5>Temas, de mejor a peor</h5>${n.map(({t:l,b:c})=>s(`<b>T${l.numero}</b> ${Q(l.titulo.split(/[.:]/)[0])}`,c,`var(--area-${l.area})`)).join("")}</div>
    ${r.length?`<p class="es-nada">Sin practicar todavía: ${r.map(l=>`T${l.numero}`).join(", ")}.</p>`:""}
    <p class="pf-consejo">${Se("target")}<span>Prioridad ahora: ${o.map(({t:l})=>`<b>T${l.numero}</b>`).join(", ")} (más peso en el examen y menos dominio).</span></p>`}function l1(a){const e=a.historial,t=520,n=190,i=30,r=12,s=14,o=26,l=t-i-r,c=n-s-o;if(e.length<1)return`<div class="es-vacia">${Se("chart")}<span>Responde alguna pregunta y aquí verás cómo evoluciona tu nota.</span></div>`;const u=e.length,d=b=>i+(u===1?l/2:b/(u-1)*l),h=b=>s+c-Math.max(0,Math.min(10,b))/10*c,f=e.map((b,v)=>[d(v),h(b.nota)]);let _=`M${f[0][0].toFixed(1)},${f[0][1].toFixed(1)}`;for(let b=0;b<f.length-1;b++){const v=f[b-1]??f[b],T=f[b],C=f[b+1],A=f[b+2]??C;_+=` C${(T[0]+(C[0]-v[0])/6).toFixed(1)},${(T[1]+(C[1]-v[1])/6).toFixed(1)} ${(C[0]-(A[0]-T[0])/6).toFixed(1)},${(C[1]-(A[1]-T[1])/6).toFixed(1)} ${C[0].toFixed(1)},${C[1].toFixed(1)}`}const m=`${_} L${f[f.length-1][0].toFixed(1)},${(s+c).toFixed(1)} L${f[0][0].toFixed(1)},${(s+c).toFixed(1)} Z`,g=[0,2.5,5,7.5,10].map(b=>`<line x1="${i}" x2="${t-r}" y1="${h(b)}" y2="${h(b)}" class="${b===5?"aprobado":"linea"}"/><text x="${i-8}" y="${h(b)+4}" class="eje" text-anchor="end">${b===2.5||b===7.5?"":b}</text>`).join(""),p=[...new Set([0,Math.floor((u-1)/2),u-1])].map(b=>`<text x="${d(b)}" y="${n-6}" class="eje" text-anchor="middle">${b+1}</text>`).join(""),y=e.map((b,v)=>`<circle cx="${d(v).toFixed(1)}" cy="${h(b.nota).toFixed(1)}" r="${u>60?2.4:4}" class="p-${b.res}"><title>Pregunta ${v+1}: ${b.res==="si"?"acierto":b.res==="no"?"fallo":"en blanco"} · nota ${Bn(b.nota,2)}</title></circle>`).join("");return`<svg class="es-grafica" viewBox="0 0 ${t} ${n}" role="img" aria-label="Evolución de la nota en la sesión">
    <defs><linearGradient id="es-relleno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--primario)" stop-opacity=".32"/><stop offset="1" stop-color="var(--primario)" stop-opacity="0"/></linearGradient></defs>
    ${g}<text x="${t-r}" y="${h(5)-5}" class="eje aprob" text-anchor="end">aprobado</text>
    <path d="${m}" fill="url(#es-relleno)"/><path d="${_}" class="curva"/>${y}${p}
  </svg>`}function c1(a,e,t,n){const i=a.estado,r=a.historial,s=i.aciertos+i.fallos+i.blancos,o=v=>s?Math.round(v/s*100):0,l=Date.now()-a.inicio,c=r.map(v=>v.tiempoMs),u=c.length?c.reduce((v,T)=>v+T,0)/c.length/1e3:0,d=r.slice(-10),h=r.slice(-20,-10),f=v=>v.length?v.filter(T=>T.res==="si").length/v.length:0,_=h.length>=5?f(d)-f(h):null,m=_===null?"Necesitas unas 15 respuestas para ver la tendencia":Math.abs(_)<.05?"Estable en las últimas 10":_>0?`Mejorando: +${Math.round(_*100)} % de aciertos en las últimas 10`:`Bajando: ${Math.round(_*100)} % de aciertos en las últimas 10`,g=_===null?"neutra":Math.abs(_)<.05?"igual":_>0?"mejor":"peor",p=new Map;for(const v of r){const T=p.get(v.area)??{si:0,no:0,blanco:0};T[v.res]++,p.set(v.area,T)}const y=[...p.entries()].sort((v,T)=>T[1].si+T[1].no+T[1].blanco-(v[1].si+v[1].no+v[1].blanco)).map(([v,T])=>{const C=T.si+T.no+T.blanco,A=Math.round(T.si/C*100);return`<div class="es-area" style="--c: var(--area-${v})"><span class="es-area-ico">${Se(Yr[v])}</span><span class="es-area-nombre">${Q(e.areas[v].corto)}</span>
      <span class="es-area-barra"><i style="width:${A}%"></i></span><span class="es-area-dato"><b>${A} %</b> · ${T.si}/${C}</span></div>`}).join(""),b=x("div",{class:"es"});return b.innerHTML=`
    <div class="es-cabecera">
      <div class="es-nota"><span class="etiqueta">Nota /10</span><b>${s?Bn(i.nota,2):"–"}</b><span>${Qc(Math.round(i.netas*100)/100)} ${Math.abs(i.netas)===1?"neta":"netas"}</span></div>
      <div class="es-kpis">
        <div><span>Tiempo</span><b>${ta(l)}</b></div>
        <div><span>Preguntas</span><b>${s}</b></div>
        <div><span>Ritmo</span><b>${u?`${Math.round(u)} s`:"–"}</b><small>por pregunta</small></div>
        <div><span>Mejor racha</span><b>${i.mejorRacha}</b><small>aciertos seguidos</small></div>
      </div>
    </div>
    <section class="es-bloque"><h3>Evolución de la nota ${t?"":'<span class="en-vivo">en directo</span>'}</h3>${l1(a)}
      <p class="es-tendencia ${g}">${Q(m)}</p></section>
    <section class="es-bloque"><h3>Resultados</h3>
      <div class="es-reparto" role="img" aria-label="Aciertos ${o(i.aciertos)} %, fallos ${o(i.fallos)} %, en blanco ${o(i.blancos)} %">
        <i class="r-si" style="flex:${i.aciertos||0}"></i><i class="r-no" style="flex:${i.fallos||0}"></i><i class="r-blanco" style="flex:${i.blancos||0}"></i>${s?"":'<i class="r-vacio" style="flex:1"></i>'}
      </div>
      <div class="es-leyenda"><span><i class="r-si"></i>Aciertos <b>${i.aciertos}</b> (${o(i.aciertos)} %)</span><span><i class="r-no"></i>Fallos <b>${i.fallos}</b> (${o(i.fallos)} %)</span><span><i class="r-blanco"></i>En blanco <b>${i.blancos}</b> (${o(i.blancos)} %)</span></div>
    </section>
    <section class="es-bloque"><h3>Por área en esta sesión</h3>${y||'<p class="es-nada">Todavía no hay respuestas.</p>'}</section>
    ${n?`<section class="es-bloque"><h3>${Se("usuario")} Tu perfil · todas tus respuestas</h3>${o1(n)}</section>`:""}`,b}function zd(a,e,t=!1,n){const i=x("div"),r=()=>i.replaceChildren(c1(a,e,t,n));r();const s=a.al(r),o=window.setInterval(r,3e4);return lt({titulo:t?"Estadísticas de la sesión":"Tu sesión, ahora mismo",contenido:i,cerrar:!0,ancho:640,acciones:[{texto:t?"Cerrar":"Seguir estudiando",valor:!0,tipo:"principal"}]}).finally(()=>{s(),clearInterval(o)})}let u1=null;const d1=()=>u1??=fetch("/oposita/movil/datos/manual.json").then(a=>{if(!a.ok)throw new Error("No se pudo cargar el temario");return a.json()}),$f="oposita.temario.",gr=(a,e)=>{try{const t=localStorage.getItem($f+a);return t?JSON.parse(t):e}catch{return e}},Tn=(a,e)=>{try{localStorage.setItem($f+a,JSON.stringify(e))}catch{}},Bd={vista:"continua",zoom:1,fs:17,ia:!0,color:"#FFE066"},kd=[["Amarillo","#FFE066"],["Verde","#A8E6A1"],["Rosa","#FFB3D1"],["Azul","#A8D8FF"],["Naranja","#FFC48C"],["Lila","#D4C4FF"]],h1=["casi_seguro","muy_probable","probable","posible"],Da=a=>`<span class="prevision pv-${a}"><i></i>${rl[a]}</span>`,Es=a=>a.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");let Fs=!1;async function f1(){if(Fs)return;Fs=!0,Nt(),Re("deslizar",{volumen:.5});const a=x("div",{class:"tm-capa",role:"dialog","aria-modal":"true","aria-label":"Mi Temario"}),e=x("div",{class:"tm-marco"});a.append(e),document.body.append(a),an(e,{refraccion:!1}),e.append(x("div",{class:"tm-cargando",html:`<span class="tm-libro-anim">${Se("libro")}</span><span>Abriendo tu temario…</span>`})),xe.fromTo(a,{opacity:0},{opacity:1,duration:me(.25)}),xe.fromTo(e,{scale:.97,y:14},{scale:1,y:0,duration:me(.45),ease:"back.out(1.3)"});let t;try{t=await d1()}catch(n){throw e.querySelector(".tm-cargando").innerHTML="<span>No se pudo abrir el temario. Vuelve a intentarlo.</span>",setTimeout(()=>{a.remove(),Fs=!1},1800),n}e.replaceChildren(),new p1(a,e,t)}class p1{constructor(e,t,n){this.capa=e,this.marco=t,this.m=n,this.sec=new Map(n.secciones.map(r=>[r.s,r])),n.paginas.forEach((r,s)=>{this.porNum.set(String(r.n),s),r.tema&&!this.inicioTema.has(r.tema)&&this.inicioTema.set(r.tema,s),r.s&&!this.inicioSec.has(r.s)&&this.inicioSec.set(r.s,s)}),this.montar();const i=this.liston!==null&&this.porNum.has(String(this.liston))?this.porNum.get(String(this.liston)):0;this.pintar(i),this.liston!==null&&i&&this.aviso(`Seguimos por tu listón: pág. ${this.liston}`)}prefs={...Bd,...gr("prefs",{})};subs=gr("subrayados",{});marcadores=gr("marcadores",[]);liston=gr("liston",null);leidas=new Set(gr("leidas",[]));modo="leer";actual=0;sec;porNum=new Map;inicioTema=new Map;inicioSec=new Map;lector;cuerpo;rail;numIn;totalEl;infoEl;progreso;pop=null;popBtn=null;cajon=null;obs=null;obsVista=null;temporizadorLeida=0;botones={};montar(){const e=(d,h,f,_)=>{const m=x("button",{class:"tm-herr",type:"button",title:f,"aria-label":f,"data-h":d},je(h));return m.addEventListener("click",()=>{Re("clic",{volumen:.5}),_()}),this.botones[d]=m,m},t=x("header",{class:"tm-cab"}),n=x("div",{class:"tm-titulo",html:`<span class="tm-logo">${Se("libro")}</span><div><b>Mi Temario</b><small>Código BOE-435 · ${Q(this.m.edicion)}</small></div>`}),i=x("div",{class:"tm-nav"}),r=x("button",{class:"tm-flecha",type:"button","aria-label":"Página anterior",title:"Anterior (←)"},je("chevron-left")),s=x("button",{class:"tm-flecha",type:"button","aria-label":"Página siguiente",title:"Siguiente (→)"},je("chevron-right"));r.addEventListener("click",()=>this.paso(-1)),s.addEventListener("click",()=>this.paso(1)),this.numIn=x("input",{class:"tm-num",type:"text",inputmode:"numeric","aria-label":"Ir a la página",title:"Escribe una página y pulsa Intro"}),this.numIn.addEventListener("keydown",d=>{d.key==="Enter"&&(this.irANumero(this.numIn.value.trim()),this.numIn.blur())}),this.numIn.addEventListener("focus",()=>this.numIn.select()),this.totalEl=x("span",{class:"tm-total"}),i.append(r,x("span",{class:"tm-pag-lbl"},"pág."),this.numIn,this.totalEl,s),this.infoEl=x("div",{class:"tm-info"});const o=x("button",{class:"tm-cerrar",type:"button","aria-label":"Cerrar Mi Temario",title:"Cerrar (Esc)"},je("x"));o.addEventListener("click",()=>this.cerrar()),t.append(n,i,this.infoEl,o),this.rail=x("nav",{class:"tm-rail","aria-label":"Herramientas del temario"}),this.rail.append(e("indice","info","Índice",()=>this.abrirIndice()),e("buscar","buscar","Buscar en el temario (Ctrl+F)",()=>this.abrirBuscar()),x("span",{class:"tm-sep"}),e("subrayador","subrayador","Subrayador",()=>this.popSubrayador()),e("bandera","bandera","Marcadores de página",()=>this.popMarcadores()),e("liston","liston","Listón: abrir aquí la próxima vez",()=>this.ponerListon()),x("span",{class:"tm-sep"}),e("ojo","ojo","Modo de lectura: libro o continuo",()=>this.popVista()),e("lupa","zoom-mas","Lupa: acercar o alejar",()=>this.popLupa()),e("texto","texto","Tamaño del texto",()=>this.popTexto()),x("span",{class:"tm-sep"}),e("ayuda","ayuda","Leyenda y atajos",()=>this.popAyuda())),this.lector=x("main",{class:"tm-lector",tabindex:"-1"}),this.progreso=x("div",{class:"tm-progreso",html:"<i></i><span></span>"});const l=x("div",{class:"tm-centro"},this.lector,this.progreso);this.marco.append(t,x("div",{class:"tm-cuerpo-marco"},this.rail,l)),this.lector.addEventListener("click",d=>this.alClic(d)),this.lector.addEventListener("mouseup",()=>this.alSoltar()),this.lector.addEventListener("touchend",()=>setTimeout(()=>this.alSoltar(),30)),window.addEventListener("keydown",this.teclas,!0),window.addEventListener("resize",this.alRedimensionar),this.capa.addEventListener("pointerdown",d=>{const h=d.target;this.pop&&!this.pop.contains(h)&&!this.popBtn?.contains(h)&&this.cerrarPop()});let c=0,u=0;this.lector.addEventListener("touchstart",d=>{c=d.touches[0].clientX,u=d.touches[0].clientY},{passive:!0}),this.lector.addEventListener("touchend",d=>{if(this.prefs.vista!=="libro"||this.modo!=="leer")return;const h=d.changedTouches[0].clientX-c,f=d.changedTouches[0].clientY-u;Math.abs(h)>70&&Math.abs(h)>Math.abs(f)*1.6&&this.paso(h<0?1:-1)},{passive:!0}),this.capa.addEventListener("wheel",this.rueda,{passive:!1}),this.aplicarPrefs()}rueda=e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),this.prefs.zoom=Math.round(Math.min(2,Math.max(.6,this.prefs.zoom+(e.deltaY<0?.1:-.1)))*10)/10,clearTimeout(this.tmoRueda),this.aplicarPrefs(),this.tmoRueda=window.setTimeout(()=>{this.prefs.vista==="continua"&&this.pintar(this.actual)},350))};tmoRueda=0;aplicarPrefs(){this.marco.style.setProperty("--tm-zoom",String(this.prefs.zoom)),this.marco.style.setProperty("--tm-fs",`${this.prefs.fs}px`),this.marco.dataset.vista=this.prefs.vista,this.marco.dataset.ia=this.prefs.ia?"si":"no",this.marco.dataset.modo=this.modo,this.marco.style.setProperty("--tm-color",this.prefs.color),this.botones.subrayador?.classList.toggle("activo",this.modo!=="leer"),this.botones.ojo?.replaceChildren(je(this.prefs.vista==="libro"?"doble-pagina":"pergamino")),Tn("prefs",this.prefs)}dobles(){return this.prefs.vista==="libro"&&this.lector.clientWidth>=880}pintar(e,t){this.obs?.disconnect(),this.obsVista?.disconnect(),this.lector.replaceChildren();const n=this.m.paginas;if(this.prefs.vista==="libro"){const i=this.dobles(),r=i?e-e%2:e,s=x("div",{class:`tm-pliego${i?" doble":""}`});for(const o of i?[r,r+1]:[r])o<n.length?s.append(this.hoja(o,!0)):s.append(x("div",{class:"tm-hoja tm-hoja-vacia",html:"<span>Fin del temario</span>"}));this.lector.append(s),this.actual=Math.min(r,n.length-1),this.actualizarCab(),this.marcarLeida(r),i&&this.marcarLeida(r+1)}else{const i=document.createDocumentFragment();n.forEach((o,l)=>{const c=o.par.reduce((d,h)=>d+h.t.length+60,0),u=x("article",{class:"tm-hoja tm-hueco","data-i":String(l)});u.style.minHeight=`${Math.max(240,c*.44*(this.prefs.fs/17)*this.prefs.zoom)}px`,i.append(u)}),this.lector.append(i),this.obs=new IntersectionObserver(o=>{for(const l of o)if(l.isIntersecting){const c=l.target;if(c.classList.contains("tm-hueco")){const u=c.getBoundingClientRect().bottom<=this.lector.getBoundingClientRect().top+4,d=c.offsetHeight,h=this.hoja(Number(c.dataset.i),!1);c.replaceWith(h),u&&(this.lector.scrollTop+=h.offsetHeight-d),this.obs.observe(h),this.obsVista.observe(h)}}},{root:this.lector,rootMargin:"1600px 0px"}),this.obsVista=new IntersectionObserver(o=>{if(!o.filter(h=>h.isIntersecting).map(h=>Number(h.target.dataset.i)).length)return;const c=this.lector.getBoundingClientRect().top;let u=this.actual,d=1/0;for(const h of this.lector.querySelectorAll(".tm-hoja:not(.tm-hueco)")){const f=h.getBoundingClientRect();if(f.bottom<c+80||f.top>c+this.lector.clientHeight)continue;const _=Math.abs(f.top-c);if(f.top<=c+120&&f.bottom>c+120){u=Number(h.dataset.i),d=-1;break}_<d&&(d=_,u=Number(h.dataset.i))}u!==this.actual&&(this.actual=u,this.actualizarCab(),this.marcarLeida(u))},{root:this.lector,threshold:[0,.25,.5,.75,1]}),this.lector.querySelectorAll(".tm-hueco").forEach(o=>this.obs.observe(o)),this.actual=e,this.actualizarCab(),this.marcarLeida(e);const r=this.lector.querySelector(`.tm-hoja[data-i="${e}"]`),s=this.hoja(e,!1);r.replaceWith(s),this.obs.observe(s),this.obsVista.observe(s),requestAnimationFrame(()=>{s.scrollIntoView({block:"start"}),t&&this.enfocar(e,t)});return}t&&requestAnimationFrame(()=>this.enfocar(e,t))}enfocar(e,t){const n=this.lector.querySelector(`.tm-hoja[data-i="${e}"]`);if(!n)return;const i=t.q!==void 0?n.querySelector(`[data-pid="${this.pid(e,t.q)}"]`)?.closest(".tm-par"):null;i&&(i.scrollIntoView({block:"center",behavior:"smooth"}),i.classList.remove("tm-destello"),i.offsetWidth,i.classList.add("tm-destello"))}pid=(e,t)=>`${this.m.paginas[e].n}:${t}`;hoja(e,t){const n=this.m.paginas[e],i=this.sec.get(n.s),r=x("article",{class:`tm-hoja pvb-${n.pv}`,"data-i":String(e),"data-n":String(n.n)}),s=n.tema?this.m.temas.find(c=>c.n===n.tema):null,o=i?`§ ${i.s} · ${i.titulo}`:n.virtual?"Tema no incluido en el Código":"Programa oficial";r.append(x("header",{class:"tm-hoja-cab",html:`<span class="tm-hoja-n">pág. ${Q(String(n.n))}</span><span class="tm-hoja-sec" title="${Q(o)}">${Q(o)}</span>${n.nov?`<button type="button" class="tm-chip-nov" data-info="nov-pag">${Se("sparkles")}Novedad</button>`:""}${Da(n.pv)}`})),String(this.liston)===String(n.n)&&r.append(x("span",{class:"tm-cinta",title:"Tu listón está en esta página","aria-label":"Listón"})),this.marcadores.some(c=>String(c)===String(n.n))&&r.append(x("span",{class:"tm-bandera-mini",title:"Página con marcador",html:Se("bandera")})),s&&this.inicioTema.get(s.n)===e&&r.append(x("div",{class:"tm-tema",html:`<span class="tm-tema-n" style="--c:var(--area-${s.area})">Tema ${s.n}</span><b>${Q(s.titulo)}</b>${Da(s.pv)}`})),i&&this.inicioSec.get(i.s)===e&&r.append(x("div",{class:"tm-seccion",html:`<div><small>${Q(i.grupo??"")}</small><b>§ ${i.s}. ${Q(i.titulo)}</b>${i.parcial?"<em>Inclusión parcial: el Código solo recoge los artículos del temario</em>":""}${i.modif?`<span>Última modificación: ${Q(i.modif)}</span>`:""}</div>${i.url?`<a href="${Q(i.url)}" target="_blank" rel="noopener" class="tm-boe" title="Abrir el texto consolidado completo en el BOE">BOE ${Se("enlace-externo")}</a>`:""}`}));for(const c of n.avisos??[]){const u=x("button",{type:"button",class:"tm-aviso-pag",html:`${Se("alert")}<span><b>Manual insuficiente</b> · ${Q(c.norma)}${c.items.length?` (art. ${c.items.map(d=>Q(d.a)).join(", ")})`:""}</span>`});u.addEventListener("click",d=>{d.stopPropagation(),this.popAviso(u,c,!0)}),r.append(u)}const l=x("div",{class:"tm-texto"});return n.par.forEach((c,u)=>l.append(this.parrafo(e,u,c))),r.append(l),t&&r.classList.add("tm-hoja-libro"),r}parrafo(e,t,n){const i=this.pid(e,t);if(n.k==="elip"){const l=x("div",{class:"tm-par tm-elip",html:"<span>· · ·</span><small>texto omitido en el Código</small>"});if(n.av){const c=x("button",{type:"button",class:"tm-aviso",title:"Este apartado del manual es insuficiente","aria-label":"Aviso: manual insuficiente",html:Se("alert")});c.addEventListener("click",u=>{u.stopPropagation(),this.popAviso(c,n.av,!1)}),l.append(c)}return l}const r=n.k==="h"?"h3":"p",s=x(r,{class:`tm-par ${n.k==="h"?`tm-h tm-h${n.n??3}`:n.k==="nota"?"tm-nota":"tm-p"}${n.nov?" tm-nov":""}`});if(n.f){const l=n.f.n>=2||n.f.anios.length>=2,c=x("button",{type:"button",class:`tm-fet ${l?"fuego":"diana"}`,title:l?`Artículo fetiche: ${n.f.n} preguntas`:`Ha caído en ${n.f.anios.join(", ")}`,html:`${Se(l?"flame":"target")}<span>${n.f.n}</span>`});c.addEventListener("click",u=>{u.stopPropagation(),this.popFetiche(c,e,n)}),s.append(c)}n.nov&&s.append(x("button",{type:"button",class:"tm-nov-ic","data-info":"nov",title:"Texto nuevo o modificado en la edición del 30/11/2026",html:Se("sparkles")}));const o=x("span",{class:"tm-t","data-pid":i});return o.innerHTML=this.marcado(n,i),s.append(o),s}marcado(e,t){const n=e.t,i=(this.subs[t]??[]).map((c,u)=>[c,u]).filter(([c])=>n.slice(c[0],c[0]+8)===c[3]),r=e.ia??[];if(!i.length&&!r.length)return Q(n);const s=new Set([0,n.length]);for(const c of[...i.map(([u])=>u),...r])s.add(Math.max(0,c[0])),s.add(Math.min(n.length,c[1]));const o=[...s].sort((c,u)=>c-u);let l="";for(let c=0;c<o.length-1;c++){const u=o[c],d=o[c+1];if(u>=d)continue;const h=Q(n.slice(u,d)),f=i.filter(([m])=>m[0]<=u&&m[1]>=d).at(-1),_=r.findIndex(m=>m[0]<=u&&m[1]>=d);f?l+=`<mark class="tm-sub${_>=0?" con-ia":""}" data-u="${f[1]}" ${_>=0?`data-ia="${_}"`:""} style="--c:${f[0][2]}">${h}</mark>`:_>=0?l+=`<mark class="tm-ia" data-ia="${_}">${h}</mark>`:l+=h}return l}repintarPar(e){const[t,n]=e.split(":"),i=this.porNum.get(t);if(i===void 0)return;const r=this.m.paginas[i].par[Number(n)];this.lector.querySelectorAll(`.tm-t[data-pid="${CSS.escape(e)}"]`).forEach(s=>{s.innerHTML=this.marcado(r,e)})}actualizarCab(){const e=this.m.paginas,t=e[this.actual];document.activeElement!==this.numIn&&(this.numIn.value=String(t.n)),this.totalEl.textContent=`de ${e.filter(r=>!r.virtual).length}`;const n=t.tema?this.m.temas.find(r=>r.n===t.tema):null;this.infoEl.innerHTML=n?`<span class="tm-info-tema" style="--c:var(--area-${n.area})">T${n.n}</span>${Da(t.pv)}`:"";const i=Math.round((this.actual+1)/e.length*100);this.progreso.firstElementChild.style.width=`${i}%`,this.progreso.querySelector("span").textContent=`${i} % del temario · ${this.leidas.size} páginas leídas`,this.botones.liston?.classList.toggle("activo",String(this.liston)===String(t.n))}paso(e){const t=this.m.paginas.length;if(this.prefs.vista==="libro"){const n=this.dobles()?2:1,i=this.dobles()?this.actual-this.actual%2:this.actual,r=Math.max(0,Math.min(t-1,i+e*n));if(r===i)return;const s=this.lector.firstElementChild;Re("voltear",{volumen:.3}),xe.to(s,{x:-e*40,opacity:0,duration:me(.16),ease:"power2.in",onComplete:()=>{this.pintar(r),xe.fromTo(this.lector.firstElementChild,{x:e*40,opacity:0},{x:0,opacity:1,duration:me(.28)})}})}else{const n=Math.max(0,Math.min(t-1,this.actual+e));this.irA(n)}}irA(e,t){if(this.prefs.vista==="continua"){const n=this.lector.querySelector(`.tm-hoja[data-i="${e}"]`);if(n&&!n.classList.contains("tm-hueco")){n.scrollIntoView({block:"start",behavior:Math.abs(e-this.actual)<4?"smooth":"auto"}),this.actual=e,this.actualizarCab(),t&&setTimeout(()=>this.enfocar(e,t),60);return}}this.pintar(e,t)}irANumero(e){if(!e)return;if(this.porNum.has(e))return this.irA(this.porNum.get(e));const t=Number(e);if(!Number.isFinite(t))return this.aviso("Escribe un número de página");const n=this.m.paginas,i=n.findIndex(r=>typeof r.n=="number"&&r.n>=t);if(i<0)return this.aviso(`El temario acaba en la pág. ${n.at(-1).n}`);this.aviso(`La pág. ${t} era relleno y se ha quitado: te llevo a la ${n[i].n}`),this.irA(i)}marcarLeida(e){clearTimeout(this.temporizadorLeida);const t=this.m.paginas[e];t&&(this.temporizadorLeida=window.setTimeout(()=>{this.leidas.has(String(t.n))||(this.leidas.add(String(t.n)),Tn("leidas",[...this.leidas]),this.actualizarCab())},4e3))}alSoltar(){if(this.modo!=="subrayar")return;const e=window.getSelection();if(!e||e.isCollapsed||!e.rangeCount)return;const t=e.getRangeAt(0),n=[...this.lector.querySelectorAll(".tm-t")].filter(r=>t.intersectsNode(r));let i=0;for(const r of n){const s=(r.textContent??"").length,o=r.contains(t.startContainer)?this.offset(r,t.startContainer,t.startOffset):0,l=r.contains(t.endContainer)?this.offset(r,t.endContainer,t.endOffset):s;l-o>0&&(this.anadirSub(r.dataset.pid,o,l),i++)}e.removeAllRanges(),i&&(Re("clic",{volumen:.35}),this.ultimoArrastre=Date.now())}offset(e,t,n){if(t.nodeType!==Node.TEXT_NODE){let o=0;for(let l=0;l<n&&l<t.childNodes.length;l++)o+=(t.childNodes[l].textContent??"").length;return t===e?o:this.offset(e,t.firstChild??t,0)+o}const i=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let r=0,s;for(;s=i.nextNode();){if(s===t)return r+n;r+=(s.textContent??"").length}return r}anadirSub(e,t,n){const[i,r]=e.split(":"),s=this.porNum.get(i);if(s===void 0)return;const o=this.m.paginas[s].par[Number(r)].t;for(;t<n&&/\s/.test(o[t]);)t++;for(;n>t&&/\s/.test(o[n-1]);)n--;if(n-t<1)return;const l=(this.subs[e]??[]).filter(c=>c[1]<=t||c[0]>=n||!(c[0]>=t&&c[1]<=n));l.push([t,n,this.prefs.color,o.slice(t,t+8)]),this.subs[e]=l,Tn("subrayados",this.subs),this.repintarPar(e)}subrayarFrase(e,t){const n=document;let i=null,r=0;if(n.caretPositionFromPoint){const u=n.caretPositionFromPoint(e.clientX,e.clientY);u&&(i=u.offsetNode,r=u.offset)}else if(document.caretRangeFromPoint){const u=document.caretRangeFromPoint(e.clientX,e.clientY);u&&(i=u.startContainer,r=u.startOffset)}if(!i||!t.contains(i))return;const s=this.offset(t,i,r),o=t.textContent??"";let l=s,c=s;for(;l>0&&!/[.;:]\s$/.test(o.slice(Math.max(0,l-2),l));)l--;for(;c<o.length&&!/[.;:]/.test(o[c]);)c++;this.anadirSub(t.dataset.pid,l,Math.min(o.length,c+1)),Re("clic",{volumen:.35})}ultimoArrastre=0;alClic(e){if(Date.now()-this.ultimoArrastre<400)return;const t=e.target,n=t.closest("[data-info]");if(n){e.stopPropagation(),this.popInfo(n,n.dataset.info);return}const i=t.closest("mark.tm-sub"),r=t.closest(".tm-t");if(this.modo==="borrar"){if(i&&r){const o=r.dataset.pid,l=Number(i.dataset.u);this.subs[o]=(this.subs[o]??[]).filter((c,u)=>u!==l),this.subs[o].length||delete this.subs[o],Tn("subrayados",this.subs),this.repintarPar(o),Re("clic",{volumen:.35})}return}if(i&&r&&window.getSelection()?.isCollapsed){e.stopPropagation(),this.popSub(i,r.dataset.pid,Number(i.dataset.u));return}if(this.modo==="subrayar"){r&&window.getSelection()?.isCollapsed&&this.subrayarFrase(e,r);return}const s=t.closest("mark[data-ia]");if(s&&r&&this.prefs.ia){const[o,l]=r.dataset.pid.split(":"),u=this.m.paginas[this.porNum.get(o)].par[Number(l)].ia?.[Number(s.dataset.ia)];u&&this.popIA(s,u)}}abrirPop(e,t,n,i=""){const r=this.popBtn===e&&this.pop;if(this.cerrarPop(),r)return n;const s=x("div",{class:`tm-pop ${i}`,role:"dialog","aria-label":t});s.append(x("div",{class:"tm-pop-tit"},t),n),this.capa.append(s),an(s,{refraccion:!1});const o=e.getBoundingClientRect();if(window.innerWidth<700)s.classList.add("tm-pop-movil");else{const c=!!e.closest(".tm-rail");let u=c?o.right+12:o.left,d=c?o.top-6:o.bottom+8;const h=s.offsetWidth,f=s.offsetHeight;u=Math.min(u,window.innerWidth-h-12),d=Math.min(d,window.innerHeight-f-12),s.style.left=`${Math.max(12,u)}px`,s.style.top=`${Math.max(12,d)}px`}return xe.fromTo(s,{opacity:0,scale:.96,y:6},{opacity:1,scale:1,y:0,duration:me(.22),ease:"back.out(1.6)"}),this.pop=s,this.popBtn=e,e.classList.add("abierto"),s}cerrarPop(){if(!this.pop)return;const e=this.pop;this.pop=null,this.popBtn?.classList.remove("abierto"),this.popBtn=null,xe.to(e,{opacity:0,scale:.97,duration:me(.14),onComplete:()=>e.remove()})}popSub(e,t,n){const i=x("button",{type:"button",class:"tm-sub-borrar"},je("trash"),"Borrar");i.addEventListener("click",()=>{this.subs[t]=(this.subs[t]??[]).filter((s,o)=>o!==n),this.subs[t].length||delete this.subs[t],Tn("subrayados",this.subs),this.cerrarPop(),this.repintarPar(t),Re("clic",{volumen:.35})});const r=x("div",{class:"tm-colores tm-colores-mini"});for(const[s,o]of kd){const l=x("button",{type:"button",class:"tm-color",title:s,"aria-label":`Cambiar a ${s.toLowerCase()}`,"aria-pressed":String(this.subs[t]?.[n]?.[2]===o)});l.style.setProperty("--c",o),l.addEventListener("click",()=>{const c=this.subs[t]?.[n];c&&(c[2]=o,Tn("subrayados",this.subs),this.cerrarPop(),this.repintarPar(t))}),r.append(l)}this.abrirPop(e,"Subrayado",x("div",{class:"tm-sub-mini"},i,r),"tm-pop-mini")}popSubrayador(){const e=this.botones.subrayador;if(this.modo!=="leer"){this.cerrarPop(),this.modo="leer",this.aplicarPrefs(),this.aviso("Subrayador desactivado");return}const t=x("div",{class:"tm-sub-pop"}),n=x("div",{class:"tm-colores"}),i=()=>n.querySelectorAll("[data-c]").forEach(p=>p.setAttribute("aria-pressed",String(this.modo==="subrayar"&&p.dataset.c===this.prefs.color)));for(const[p,y]of kd){const b=x("button",{type:"button",class:"tm-color","data-c":y,title:p,"aria-label":`Subrayar en ${p.toLowerCase()}`});b.style.setProperty("--c",y),b.addEventListener("click",()=>{this.prefs.color=y,this.modo="subrayar",this.aplicarPrefs(),i(),d()}),n.append(b)}const r=x("label",{class:"tm-color tm-color-propio",title:"Elige tu color",html:Se("cuentagotas")}),s=x("input",{type:"color",value:this.prefs.color,"aria-label":"Color personalizado"}),o=x("input",{type:"text",class:"tm-hex",value:this.prefs.color.toUpperCase(),maxlength:"7","aria-label":"Código de color",spellcheck:"false"}),l=p=>{/^#[0-9a-f]{6}$/i.test(p)&&(this.prefs.color=p,this.modo="subrayar",s.value=p,o.value=p.toUpperCase(),r.style.setProperty("--c",p),this.aplicarPrefs(),i(),d())};s.addEventListener("input",()=>l(s.value)),o.addEventListener("change",()=>l(o.value.startsWith("#")?o.value:`#${o.value}`)),r.append(s),r.style.setProperty("--c",this.prefs.color),n.append(r);const c=x("div",{class:"tm-modos"}),u=(p,y,b)=>{const v=x("button",{type:"button","data-m":p},je(y),b);return v.addEventListener("click",()=>{this.modo=p,this.aplicarPrefs(),i(),d()}),v};c.append(u("leer","ojo","Solo leer"),u("subrayar","subrayador","Subrayar"),u("borrar","borrador","Borrar"));const d=()=>c.querySelectorAll("[data-m]").forEach(p=>p.setAttribute("aria-pressed",String(p.dataset.m===this.modo))),h=x("label",{class:"tm-check"}),f=x("input",{type:"checkbox"});f.checked=this.prefs.ia,f.addEventListener("change",()=>{this.prefs.ia=f.checked,this.aplicarPrefs()}),h.append(f,x("span",{html:'Ver el <mark class="tm-ia demo">subrayado de Oposita</mark> (lo que más cae)'}));const _=Object.values(this.subs).reduce((p,y)=>p+y.length,0),m=x("button",{type:"button",class:"tm-link-peligro"},`Borrar mis ${_} subrayados`);let g=!1;m.addEventListener("click",()=>{if(!g){g=!0,m.textContent="Pulsa otra vez para confirmar";return}const p=Object.keys(this.subs);this.subs={},Tn("subrayados",this.subs),p.forEach(y=>this.repintarPar(y)),this.cerrarPop(),this.aviso("Subrayados borrados")}),t.append(n,x("div",{class:"tm-hex-fila"},x("span",{},"Código"),o),c,x("p",{class:"tm-ayuda",html:"Arrastra sobre el texto para subrayar, o <b>haz clic en una línea</b> para subrayar la frase entera. Pulsa un subrayado para borrarlo. <b>Vuelve a pulsar el botón del subrayador para desactivarlo.</b>"}),h,_?m:""),this.modo==="leer"&&(this.modo="subrayar",this.aplicarPrefs(),this.aviso("Subrayador activado · vuelve a pulsarlo para desactivarlo")),i(),d(),this.abrirPop(e,"Subrayador",t,"tm-pop-sub")}popMarcadores(){const e=this.botones.bandera;if(this.pop&&this.popBtn===e){this.cerrarPop();return}const t=x("div",{class:"tm-marc"}),n=x("div",{class:"tm-marc-lista"}),i=()=>{n.replaceChildren(),this.marcadores.length||n.append(x("p",{class:"tm-ayuda"},"Aún no tienes páginas marcadas."));for(const l of this.marcadores){const c=this.porNum.get(String(l)),u=c!==void 0?this.m.paginas[c]:null,d=u?.tema?`T${u.tema}`:"",h=x("div",{class:"tm-marc-chip"}),f=x("button",{type:"button",class:"tm-marc-ir",title:`Ir a la pág. ${l}`,html:`${Se("bandera")}<b>${Q(String(l))}</b><small>${d}</small>`});f.addEventListener("click",()=>{c!==void 0&&(this.cerrarPop(),this.irA(c))});const _=x("button",{type:"button",class:"tm-marc-x","aria-label":`Quitar marcador de la pág. ${l}`,html:Se("x")});_.addEventListener("click",()=>{this.marcadores=this.marcadores.filter(m=>String(m)!==String(l)),Tn("marcadores",this.marcadores),i(),this.refrescarMarcas()}),h.append(f,_),n.append(h)}},r=x("input",{type:"text",inputmode:"numeric",class:"tm-input",placeholder:`Nº de página (ahora ${this.m.paginas[this.actual].n})`,"aria-label":"Número de página"}),s=x("button",{type:"button",class:"btn btn-principal tm-btn"},"Guardar marcador"),o=()=>{const l=r.value.trim()||String(this.m.paginas[this.actual].n);if(!this.porNum.has(l)){this.aviso(`La pág. ${l} no está en tu temario`);return}this.marcadores.some(c=>String(c)===l)||(this.marcadores.push(/^\d+$/.test(l)?Number(l):l),this.marcadores.sort((c,u)=>(this.porNum.get(String(c))??0)-(this.porNum.get(String(u))??0)),Tn("marcadores",this.marcadores)),r.value="",i(),this.refrescarMarcas(),Re("clic",{volumen:.4})};s.addEventListener("click",o),r.addEventListener("keydown",l=>{l.key==="Enter"&&(l.preventDefault(),o())}),i(),t.append(x("p",{class:"tm-ayuda"},`${this.marcadores.length?"Pulsa un número para ir a esa página.":""}`),n,x("div",{class:"tm-marc-nuevo"},r,s),x("p",{class:"tm-ayuda"},"Si lo dejas vacío, se marca la página que estás viendo.")),this.abrirPop(e,"Páginas marcadas",t,"tm-pop-marc"),setTimeout(()=>r.focus(),60)}refrescarMarcas(){this.lector.querySelectorAll(".tm-hoja[data-n]").forEach(e=>{e.querySelector(".tm-bandera-mini")?.remove(),e.querySelector(".tm-cinta")?.remove();const t=e.dataset.n;String(this.liston)===t&&e.append(x("span",{class:"tm-cinta",title:"Tu listón está en esta página"})),this.marcadores.some(n=>String(n)===t)&&e.append(x("span",{class:"tm-bandera-mini",html:Se("bandera")}))})}ponerListon(){const e=this.m.paginas[this.actual].n;String(this.liston)===String(e)?(this.liston=null,Tn("liston",null),this.aviso("Listón quitado")):(this.liston=e,Tn("liston",e),this.aviso(`Listón en la pág. ${e}: abrirás aquí la próxima vez`),Re("voltear",{volumen:.35})),this.refrescarMarcas(),this.actualizarCab()}popVista(){const e=this.botones.ojo;if(this.pop&&this.popBtn===e){this.cerrarPop();return}const t=x("div",{class:"tm-opciones"}),n=(i,r,s,o)=>{const l=x("button",{type:"button",class:"tm-opcion","aria-pressed":String(this.prefs.vista===i),html:`${Se(r)}<span><b>${s}</b><small>${o}</small></span>`});return l.addEventListener("click",()=>{const c=this.actual;this.prefs.vista=i,this.aplicarPrefs(),this.cerrarPop(),this.pintar(c)}),l};t.append(n("libro","doble-pagina","Libro","Dos páginas en horizontal; pasa con las flechas"),n("continua","pergamino","Lectura continua","Una columna; avanza con la rueda del ratón")),this.abrirPop(e,"Modo de lectura",t)}control(e,t,n,i,r,s,o){if(this.pop&&this.popBtn===t){this.cerrarPop();return}const l=x("b",{class:"tm-val"},n()),c=x("button",{type:"button",class:"tm-pas","aria-label":"Menos"},je("menos")),u=x("button",{type:"button",class:"tm-pas","aria-label":"Más"},je("mas")),d=x("button",{type:"button",class:"tm-link"},"Restablecer");c.addEventListener("click",()=>{i(),l.textContent=n()}),u.addEventListener("click",()=>{r(),l.textContent=n()}),d.addEventListener("click",()=>{s(),l.textContent=n()}),this.abrirPop(t,e,x("div",{class:"tm-control"},x("div",{class:"tm-pasos"},c,l,u),x("p",{class:"tm-ayuda"},o),d))}reajustar(){const e=this.actual;this.aplicarPrefs(),this.prefs.vista==="continua"&&this.pintar(e)}popLupa(){const e=t=>{this.prefs.zoom=Math.round(Math.min(2,Math.max(.6,this.prefs.zoom+t))*10)/10,this.reajustar()};this.control("Lupa",this.botones.lupa,()=>`${Math.round(this.prefs.zoom*100)} %`,()=>e(-.1),()=>e(.1),()=>{this.prefs.zoom=1,this.reajustar()},"Acerca o aleja la página entera (también Ctrl + rueda del ratón).")}popTexto(){const e=t=>{this.prefs.fs=Math.min(28,Math.max(12,this.prefs.fs+t)),this.reajustar()};this.control("Tamaño del texto",this.botones.texto,()=>`${this.prefs.fs} px`,()=>e(-1),()=>e(1),()=>{this.prefs.fs=Bd.fs,this.reajustar()},"Solo cambia la letra; la página se adapta.")}popAyuda(){const e=this.botones.ayuda;if(this.pop&&this.popBtn===e){this.cerrarPop();return}const t=x("div",{class:"tm-leyenda",html:`
      <ul>
        <li>${h1.map(Da).join(" ")}<span>Prioridad de la página según el análisis forense de los exámenes. ${Q(this.m.criterio)}</span></li>
        <li><span class="tm-fet fuego demo">${Se("flame")}<span>5</span></span><span><b>Artículo fetiche</b>: ha caído 2 o más veces (el número son las preguntas). Púlsalo para ver los años.</span></li>
        <li><span class="tm-fet diana demo">${Se("target")}<span>1</span></span><span>Artículo que ya ha caído una vez.</span></li>
        <li><mark class="tm-ia demo">Subrayado de Oposita</mark><span>Lo que contesta preguntas de examen o es clave en los apuntes. Púlsalo para ver por qué.</span></li>
        <li><span class="tm-aviso demo">${Se("alert")}</span><span><b>Manual insuficiente</b>: el Código omite algo que ha caído. Te da el enlace a la ley completa.</span></li>
        <li><span class="tm-nov-ic demo">${Se("sparkles")}</span><span><b>Novedad</b> de la edición del 30/11/2026 respecto a la anterior.</span></li>
        <li><span class="tm-cinta demo"></span><span><b>Listón</b>: la próxima vez abrirás en esa página.</span></li>
      </ul>
      <p class="tm-ayuda"><b>Atajos:</b> ← → páginas · Ctrl+F buscar · I índice · S subrayador · B marcadores · L listón · Esc cerrar.</p>
      <p class="tm-ayuda">Se han quitado la portada, los índices, los preámbulos y exposiciones de motivos, las fórmulas de promulgación y firma, las «redacciones anteriores» y los anexos: solo queda lo que sirve para contestar el test. La numeración es la del Código del BOE.</p>`});this.abrirPop(e,"Leyenda",t,"tm-pop-ancho")}popInfo(e,t){const n=t==="nov-pag"?"Esta página tiene texto nuevo o modificado en la edición del Código actualizada a 30 de noviembre de 2026. Los párrafos cambiados llevan el icono ✨.":"Párrafo nuevo o modificado en la edición del 30/11/2026. Si estudiaste la versión anterior, repásalo.";this.abrirPop(e,"Novedad",x("p",{class:"tm-ayuda"},n))}popFetiche(e,t,n){const i=this.sec.get(this.m.paginas[t].s),r=Oe.datos.preguntas.filter(o=>o.origen==="oficial"&&o.explicacion?.fuente&&i?.norma&&String(o.explicacion.fuente.articulo??"").match(/^(\d+(?: bis| ter)?)/)?.[1]===n.a&&o.explicacion.fuente.norma.startsWith(i.norma==="Constitución Española"?"Constituci":i.norma)).slice(0,4),s=x("div",{class:"tm-fet-pop",html:`
      <p>${Da(n.f.pv)} <b>${n.f.n} ${n.f.n===1?"pregunta":"preguntas"}</b> en ${n.f.anios.join(", ")}</p>
      ${r.length?`<ul>${r.map(o=>`<li><small>${o.examen?.anio??""}</small>${Q(o.enunciado.length>160?o.enunciado.slice(0,160)+"…":o.enunciado)}<b>✔ ${Q(o.opciones[o.correcta])}</b></li>`).join("")}</ul>`:""}
      ${i?.url?`<a class="tm-enlace" href="${Q(i.url)}#a${Q((n.a??"").replace(" ",""))}" target="_blank" rel="noopener">Ver el art. ${Q(n.a??"")} en el BOE ${Se("enlace-externo")}</a>`:""}`});this.abrirPop(e,n.f.n>=2?"Artículo fetiche":"Ya ha caído",s,"tm-pop-ancho")}popIA(e,t){const n=t[3].map(r=>Oe.datos.porId.get(r)).filter(Boolean),i=x("div",{class:"tm-fet-pop",html:`<p class="tm-ayuda">Subrayado por Oposita: <b>${Q(t[2])}</b>.</p>
      ${n.length?`<ul>${n.map(r=>`<li><small>${r.examen?.anio??""}</small>${Q(r.enunciado.length>180?r.enunciado.slice(0,180)+"…":r.enunciado)}<b>✔ ${Q(r.opciones[r.correcta])}</b></li>`).join("")}</ul>`:""}`});this.abrirPop(e,"Por qué está subrayado",i,"tm-pop-ancho")}popAviso(e,t,n){const i=t.items.map(s=>`<li><span>Art. ${Q(s.a)} <small>(cayó en ${s.anios.join(", ")})</small></span>${s.url?`<a class="tm-enlace" href="${Q(s.url)}" target="_blank" rel="noopener">Leer ${Se("enlace-externo")}</a>`:""}</li>`).join(""),r=x("div",{class:"tm-aviso-pop",html:`
      <p><b>Este apartado del manual es insuficiente.</b> ${n?`El Código no incluye <b>${Q(t.norma)}</b>, y ha caído en el examen.`:`El Código omite aquí artículos de <b>${Q(t.norma)}</b> que han caído en el examen.`} Te aconsejo mirarlo en la ley.</p>
      ${i?`<ul>${i}</ul>`:""}
      ${t.sinArticulo?`<p class="tm-ayuda">Además, ${t.sinArticulo.n} ${t.sinArticulo.n===1?"pregunta":"preguntas"} sobre esta norma sin artículo concreto (${t.sinArticulo.anios.join(", ")}).</p>`:""}
      ${t.url?`<a class="btn btn-principal tm-btn" href="${Q(t.url)}" target="_blank" rel="noopener">Abrir la norma completa ${Se("enlace-externo")}</a>`:""}`});this.abrirPop(e,"⚠ Revisa la ley",r,"tm-pop-ancho tm-pop-aviso")}abrirCajon(e,t){if(this.cerrarPop(),this.cajon&&this.cajon.dataset.id===e){this.cerrarCajon();return}this.cerrarCajon(!0);const n=x("aside",{class:"tm-cajon","data-id":e});t(n);const i=x("button",{type:"button",class:"tm-cajon-x","aria-label":"Cerrar"},je("x"));i.addEventListener("click",()=>this.cerrarCajon()),n.append(i),this.marco.querySelector(".tm-cuerpo-marco").append(n),an(n,{refraccion:!1}),xe.fromTo(n,{x:-24,opacity:0},{x:0,opacity:1,duration:me(.28)}),this.cajon=n,this.marco.classList.add("con-cajon"),this.botones[e].classList.add("abierto")}cerrarCajon(e=!1){if(!this.cajon)return;const t=this.cajon;this.cajon=null,this.marco.classList.remove("con-cajon"),Object.values(this.botones).forEach(n=>{(n.dataset.h==="indice"||n.dataset.h==="buscar")&&n.classList.remove("abierto")}),e?t.remove():xe.to(t,{x:-20,opacity:0,duration:me(.16),onComplete:()=>t.remove()})}abrirIndice(){this.abrirCajon("indice",e=>{const t=x("input",{type:"search",class:"tm-input",placeholder:"Filtrar: «art. 55», «recursos»…","aria-label":"Filtrar el índice"}),n=x("label",{class:"tm-check"}),i=x("input",{type:"checkbox"});n.append(i,x("span",{},"Solo artículos que han caído"));const r=x("div",{class:"tm-arbol"});e.append(x("div",{class:"tm-cajon-cab",html:`<b>Índice</b><small>${this.m.temas.length} temas jurídicos · pulsa para ir</small>`}),t,n,r);const s=this.m.paginas,o=()=>{const c=Es(t.value.trim().replace(/^art(ículo|\.)?\s*/i,"artículo ")),u=i.checked;r.replaceChildren();for(const d of this.m.temas){const h=x("details",{class:"tm-ind-tema"}),f=this.inicioTema.get(d.n);h.append(x("summary",{html:`<span class="tm-ind-n" style="--c:var(--area-${d.area})">${d.romano}</span><span class="tm-ind-t">${Q(d.titulo.split(/[.:]/)[0])}</span>${Da(d.pv)}`}));const _=x("div",{class:"tm-ind-cont"});f!==void 0&&_.append(this.entrada("Ir al inicio del tema",f,void 0,"tm-ind-ir"));let m=!1;const g=d.secciones.length?d.secciones:[];for(const p of g){const y=this.sec.get(p),b=this.inicioSec.get(p);if(b===void 0)continue;const v=x("div",{class:"tm-ind-sec"}),T=this.entrada(`§ ${y.s} ${y.titulo}${y.grupo?` · ${y.grupo.replace(/^[A-Z]\)\s*/,"")}`:""}`,b,void 0,"tm-ind-sec-cab");v.append(T);let C=0;for(let A=b;A<s.length&&s[A].s===p;A++)s[A].par.forEach((R,M)=>{R.k==="h"&&(u&&!R.f||c&&!Es(R.t).includes(c)||(v.append(this.entrada(R.t,A,M,`tm-ind-h n${R.n??3}`,R)),C++))});(C||!c&&!u)&&(_.append(v),m=!0)}!d.secciones.length&&f!==void 0&&(m=!0),!(!m&&(c||u))&&(h.append(_),(c||u||s[this.actual].tema===d.n)&&(h.open=!0),r.append(h))}r.childElementCount||r.append(x("p",{class:"tm-ayuda"},"Nada coincide con el filtro."))};let l=0;t.addEventListener("input",()=>{clearTimeout(l),l=window.setTimeout(o,180)}),i.addEventListener("change",o),o(),setTimeout(()=>r.querySelector("details[open]")?.scrollIntoView({block:"start"}),50)})}entrada(e,t,n,i,r){const s=this.m.paginas[t],o=x("button",{type:"button",class:`tm-ind ${i}`,html:`${r?.f?`<span class="tm-ind-fet ${r.f.n>=2?"fuego":""}">${Se(r.f.n>=2?"flame":"target")}</span>`:""}${r?.nov?`<span class="tm-ind-nov">${Se("sparkles")}</span>`:""}<span class="tm-ind-txt">${Q(e)}</span><small>${Q(String(s.n))}${this.leidas.has(String(s.n))?" ✓":""}</small>`});return o.addEventListener("click",()=>{Re("clic",{volumen:.4}),window.innerWidth<1100&&this.cerrarCajon(),this.irA(t,n!==void 0?{q:n}:void 0)}),o}indiceTexto=null;abrirBuscar(){this.abrirCajon("buscar",e=>{const t=x("input",{type:"search",class:"tm-input",placeholder:"Busca una palabra o frase…","aria-label":"Buscar en el temario"}),n=x("div",{class:"tm-resultados"});e.append(x("div",{class:"tm-cajon-cab",html:"<b>Buscar</b><small>En todo el temario, sin tildes ni mayúsculas</small>"}),t,n),this.indiceTexto??=this.m.paginas.flatMap((s,o)=>s.par.map((l,c)=>({pi:o,qi:c,t:Es(l.t)})));let i=0;const r=()=>{const s=Es(t.value.trim());if(n.replaceChildren(),s.length<3){n.append(x("p",{class:"tm-ayuda"},"Escribe al menos 3 letras."));return}const o=this.indiceTexto.filter(l=>l.t.includes(s));n.append(x("p",{class:"tm-ayuda"},`${o.length} ${o.length===1?"resultado":"resultados"}${o.length>150?" (se muestran 150)":""}`));for(const l of o.slice(0,150)){const c=this.m.paginas[l.pi],u=c.par[l.qi],d=l.t.indexOf(s),h=Math.max(0,d-50),f=`${h?"…":""}${Q(u.t.slice(h,d))}<mark>${Q(u.t.slice(d,d+s.length))}</mark>${Q(u.t.slice(d+s.length,d+s.length+70))}…`,_=x("button",{type:"button",class:"tm-res",html:`<small>pág. ${Q(String(c.n))} · § ${c.s}</small><span>${f}</span>`});_.addEventListener("click",()=>{window.innerWidth<1100&&this.cerrarCajon(),this.irA(l.pi,{q:l.qi})}),n.append(_)}};t.addEventListener("input",()=>{clearTimeout(i),i=window.setTimeout(r,220)}),setTimeout(()=>t.focus(),50)})}aviso(e){this.marco.querySelector(".tm-toast")?.remove();const t=x("div",{class:"tm-toast",role:"status"},e);this.marco.append(t),xe.fromTo(t,{y:12,opacity:0},{y:0,opacity:1,duration:me(.25)}),xe.to(t,{opacity:0,y:8,delay:2.4,duration:me(.3),onComplete:()=>t.remove()})}alRedimensionar=()=>{if(this.prefs.vista!=="libro")return;this.lector.querySelector(".tm-pliego")?.classList.contains("doble")!==this.dobles()&&this.pintar(this.actual)};teclas=e=>{const t=e.target,n=/INPUT|TEXTAREA|SELECT/.test(t?.tagName??"");if(e.key==="Escape"){if(e.preventDefault(),e.stopPropagation(),this.pop)return this.cerrarPop();if(this.cajon)return this.cerrarCajon();if(this.modo!=="leer"){this.modo="leer",this.aplicarPrefs();return}return this.cerrar()}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="f"){e.preventDefault(),e.stopPropagation(),this.abrirBuscar();return}if(n||(e.stopPropagation(),e.ctrlKey||e.metaKey||e.altKey))return;const i=e.key;i==="ArrowRight"||i==="PageDown"&&this.prefs.vista==="libro"?(e.preventDefault(),this.paso(1)):i==="ArrowLeft"||i==="PageUp"&&this.prefs.vista==="libro"?(e.preventDefault(),this.paso(-1)):i.toLowerCase()==="i"?this.abrirIndice():i.toLowerCase()==="s"?this.popSubrayador():i.toLowerCase()==="b"?this.popMarcadores():i.toLowerCase()==="l"?this.ponerListon():i==="+"?(this.prefs.fs=Math.min(28,this.prefs.fs+1),this.reajustar()):i==="-"&&(this.prefs.fs=Math.max(12,this.prefs.fs-1),this.reajustar())};cerrar(){window.removeEventListener("keydown",this.teclas,!0),window.removeEventListener("resize",this.alRedimensionar),this.obs?.disconnect(),this.obsVista?.disconnect(),clearTimeout(this.temporizadorLeida),Re("deslizar",{volumen:.35}),xe.to(this.marco,{scale:.97,y:10,duration:me(.2),ease:"power2.in"}),xe.to(this.capa,{opacity:0,duration:me(.22),onComplete:()=>{this.capa.remove(),Fs=!1}})}}const m1=[15,30,45,60,90,120,180,240],il=a=>a<60?`${a} min`:a%60?`${Math.floor(a/60)} h ${a%60}`:`${a/60} h`;async function g1(a){let e=a??60;const t=x("div",{class:"objetivo"}),n=x("div",{class:"objetivo-valor","aria-live":"polite"},il(e)),i=x("div",{class:"objetivo-rejilla",role:"radiogroup","aria-label":"Duración"});for(const o of m1){const l=x("button",{type:"button",role:"radio","aria-checked":String(o===e)},il(o));l.addEventListener("click",()=>{e=o,n.textContent=il(o),Re("clic",{volumen:.5,tono:1.1}),i.querySelectorAll("button").forEach(c=>c.setAttribute("aria-checked",String(c===l))),xe.fromTo(n,{scale:.94},{scale:1,duration:.3,ease:"back.out(2)"})}),i.append(l)}t.append(x("p",{class:"texto"},"Elige tu objetivo de hoy. Te avisaré cuando lo cumplas."),n,i);const r=[...a?[{texto:"Quitar objetivo",valor:"quitar",tipo:"fantasma"}]:[],{texto:"Cancelar",valor:"cancelar",tipo:"secundario"},{texto:"Empezar",valor:"ok",tipo:"principal"}],s=await lt({titulo:"¿Cuánto tiempo le dedicarás hoy al estudio?",contenido:t,cerrar:"cancelar",acciones:r});return s==="ok"?e:s==="quitar"?null:void 0}function _1(a){const e=new sr(64),t=`Has completado tu objetivo de estudiar durante ${ta(a*6e4)}. Puedes dejarlo y descansar, te lo mereces, o podemos seguir dándole duro. Tú decides.`;return si(t,{onInicio:()=>e.hablando(!0),onPalabra:()=>e.latir(),onFin:()=>e.hablando(!1)}),lt({contenido:x("div",{class:"ventana-asistente"},e.el,x("div",{},x("h2",{},"¡Objetivo cumplido!"),x("p",{class:"texto"},t))),cerrar:"seguir",etiqueta:"Objetivo cumplido",acciones:[{texto:"Seguir",valor:"seguir",tipo:"secundario"},{texto:"Descansar",valor:"descansar",tipo:"principal"}]}).finally(Nt)}function v1(a){const e=new sr(120),t=x("div",{class:"pausa-num"},String(a)),n=x("p",{class:"pausa-fase"},"Inspira…"),i=x("div",{class:"pausa"},e.el,n,t);let r=a,s=0;const o=xe.timeline({repeat:-1}).to(e.el,{scale:1.18,duration:4,ease:"sine.inOut",onStart:()=>{n.textContent="Inspira…"}}).to(e.el,{scale:.92,duration:4,ease:"sine.inOut",onStart:()=>{n.textContent="Suelta el aire…"}});return lt({contenido:i,cerrar:void 0,etiqueta:"Pausa",acciones:[{texto:"Volver ya",valor:void 0,tipo:"secundario"}],alMontar:l=>{s=window.setInterval(()=>{r--,t.textContent=String(r),r<=0&&(clearInterval(s),Re("objetivo",{volumen:.6}),l(void 0))},1e3)}}).finally(()=>{clearInterval(s),o.kill(),e.destruir()})}function Vd(a,e){return lt({contenido:x("div",{class:"proximamente"},x("span",{class:"pildora-fase"},je("sparkles"),"Fase 3"),x("h2",{},a),x("p",{class:"texto"},e)),cerrar:!0,etiqueta:a,acciones:[{texto:"Entendido",valor:!0,tipo:"principal"}]})}async function Hd(a,e){let t=[...e];const n=x("div",{class:"lista-areas"});for(const r of Object.keys(a.areas)){const s=a.areas[r],o=x("button",{type:"button",class:"fila-area","aria-pressed":String(t.includes(r))},x("span",{class:"punto"}),x("span",{},s.nombre),x("span",{class:"tic"},je("check")));o.style.setProperty("--c",`var(--area-${r})`),o.addEventListener("click",()=>{t=t.includes(r)?t.filter(l=>l!==r):[...t,r],o.setAttribute("aria-pressed",String(t.includes(r)))}),n.append(o)}return await lt({titulo:"Elige las áreas",contenido:n,cerrar:!1,acciones:[{texto:"Cancelar",valor:!1,tipo:"secundario"},{texto:"Estudiar",valor:!0,tipo:"principal"}]})?t:null}function x1(a,e){const t=a.aciertos+a.fallos+a.blancos,n=(a.fin??Date.now())-a.inicio;let i=x("div",{class:"comparacion neutra"},"Es tu primera sesión registrada: la próxima vez podrás compararla.");if(e){const o=a.nota-e.nota,l=Math.abs(o)<.05?"igual":o>0?"mejor":"peor",c=l==="igual"?"=":l==="mejor"?"↑":"↓",u=l==="igual"?"Igual que la sesión anterior":l==="mejor"?`Mejor que la sesión anterior (+${Bn(o,2)})`:`Peor que la sesión anterior (${Bn(o,2)})`;i=x("div",{class:`comparacion ${l}`},x("span",{class:"flecha"},c),x("span",{},`${u} · antes ${Bn(e.nota,2)}`))}const r=(o,l,c="")=>x("div",{class:`dato ${c}`},x("span",{},o),x("b",{},l)),s=x("div",{class:"fin-sesion"},x("div",{class:"fin-nota"},x("span",{class:"etiqueta"},"Nota /10"),x("b",{},t?Bn(a.nota,2):"–"),x("span",{class:"netas"},`${Qc(Math.round(a.netas*100)/100)} netas`)),x("div",{class:"fin-datos"},r("Tiempo de estudio",ta(n)),r("Preguntas",String(t)),r("Aciertos",String(a.aciertos),"ok"),r("Fallos",String(a.fallos),"ko"),r("Sin responder",String(a.blancos))),i);return lt({titulo:"Fin de la sesión",contenido:s,cerrar:"cerrar",ancho:560,acciones:[{texto:"Estadísticas",valor:"estadisticas",tipo:"secundario"},{texto:"Cerrar",valor:"cerrar",tipo:"principal"}]})}const al=[{valor:"libre",texto:"Libre"},{valor:"areas",texto:"Por área"},{valor:"fallos",texto:"Fallos"},{valor:"clave",texto:"Clave"},{valor:"simulacro",texto:"Simulacro"}];function Gd(a){const[e,t,n]=[1,3,5].map(r=>{const s=parseInt(a.trim().slice(r,r+2),16)/255;return s<=.03928?s/12.92:((s+.055)/1.055)**2.4});return .2126*e+.7152*t+.0722*n>.36?"#1E1B2E":"#FFFFFF"}const $d=(a,e)=>Qs[a.indexOf(e)];function Wf(a){const e=Oe.datos.oposiciones.find(L=>L.id===Oe.oposicion),t={penalizacion_error:e.puntuacion?.penalizacion_error??1/3,blanco_penaliza:e.puntuacion?.blanco_penaliza??!1};let n=new Od(Oe.datos.preguntas,e.id,"libre",t,Oe.ajustes);const i=Oe.datos.temario,r=new e1(Oe.datos.porId),s=x("section",{class:"escena estudio","aria-label":"Estudio"}),o=x("aside",{class:"panel","aria-label":"Panel de estudio"}),l=x("div",{class:"lado-carta"});s.append(o,l),a.append(s),an(o,{escala:44,bisel:30});const c=new Zr(84),u=x("b",{class:"nombre-usuario"},$a()),d=x("button",{class:"boton-temario",type:"button",title:"Mi Temario: el Código BOE-435 interactivo (T)","aria-label":"Abrir Mi Temario"},x("span",{class:"ic"},je("libro")),"Mi Temario");d.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await f1()})),o.append(x("header",{class:"panel-cabecera"},c.el,x("div",{class:"datos"},x("span",{class:"etiqueta"},"Usuario"),u,x("span",{class:"linea",html:`Oposición: <b>${Q(e.nombre)}</b>`})),d));const h=()=>{u.textContent=$a()};window.addEventListener(da,h);const f=x("div",{class:"modos"}),_=x("div",{class:"chips-area",hidden:!0});let m=[];const g=x("button",{class:"chip-nerd",type:"button",title:"Nota forense del área: qué cae, su peso y el temario","aria-label":"Nota forense del área"},"🤓");g.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await r1(m.at(-1)??n.carta?.pregunta.area??"A",r)}));const p=()=>{_.replaceChildren(...Object.keys(i.areas).map(L=>{const B=r.area(L).luz,O=x("button",{class:"chip-area",type:"button","aria-pressed":String(m.includes(L)),title:`${i.areas[L].nombre} · ${uo[B]}`},x("span",{class:"punto"}),i.areas[L].corto,x("span",{class:"chip-luz",html:li(B)}));return O.style.setProperty("--c",`var(--area-${L})`),O.addEventListener("click",async()=>{m=m.includes(L)?m.filter(J=>J!==L):[...m,L],O.setAttribute("aria-pressed",String(m.includes(L))),await N("areas")}),O}),g)},y=Vr(al,"libre",async L=>{if(L==="simulacro"){await Vd("Simulacro oficial","El simulacro de 60 + 50 preguntas con cuenta atrás de 110 minutos (convocatoria 2027) llega en la siguiente fase."),b(n.modo);return}_.hidden=L!=="areas",L==="areas"&&!m.length&&p(),await N(L)},"Modo de estudio"),b=L=>y.querySelectorAll("button").forEach((B,O)=>B.setAttribute("aria-pressed",String(al[O].valor===L)));f.append(y,_),p(),o.append(f);const v='<svg class="anillo-nota" viewBox="0 0 52 52" aria-hidden="true"><circle class="fondo" cx="26" cy="26" r="22"/><circle class="valor" cx="26" cy="26" r="22" stroke-dasharray="138.2" stroke-dashoffset="138.2"/></svg>',T=x("div",{class:"marcador",role:"group","aria-label":"Marcador"});T.innerHTML=`
    <div class="marca acierto"><div class="etq"><span class="punto"></span>Aciertos</div><div class="val" data-m="aciertos">0</div></div>
    <div class="marca fallo"><div class="etq"><span class="punto"></span>Fallos</div><div class="val" data-m="fallos">0</div></div>
    <div class="marca blanco"><div class="etq"><span class="punto"></span>En blanco</div><div class="val" data-m="blancos">0</div></div>
    <div class="marca grande"><div><div class="etq">Netas</div><div class="val" data-m="netas">0</div></div></div>
    <div class="marca grande"><div><div class="etq">Nota /10</div><div class="val" data-m="nota">–</div></div>${v}</div>
    <div class="marca racha" data-r="a" style="grid-column: span 3"><div class="etq">${Se("flame")}Racha de aciertos</div><div class="val" data-m="rachaAciertos">0</div></div>
    <div class="marca racha" data-r="f" style="grid-column: span 3"><div class="etq">${Se("snowflake")}Racha de fallos</div><div class="val" data-m="rachaFallos">0</div></div>`,o.append(T);const C=x("div",{class:"herramientas",role:"toolbar","aria-label":"Herramientas"}),A=x("button",{class:"herramienta",type:"button","aria-label":"Objetivo de tiempo",title:"Objetivo de tiempo"},je("timer")),R=x("button",{class:"herramienta",type:"button","aria-label":"Estadísticas de la sesión",title:"Estadísticas de la sesión"},je("chart")),M=x("button",{class:"herramienta",type:"button","aria-label":"Calendario",title:"Calendario"},je("calendar")),S=x("button",{class:"herramienta",type:"button","aria-label":"Ajustes",title:"Ajustes"},je("settings")),D=x("button",{class:"herramienta",type:"button","aria-label":"Análisis forense",title:"Análisis forense: lo que más cae y cuánto pesa"},je("microscope"));C.append(A,R,D,M,S),o.append(C);const $=x("section",{class:"feedback","aria-live":"polite","aria-label":"Explicación"});o.append($);const I=x("button",{class:"btn btn-principal fin-estudio",type:"button"},"Fin de estudio");o.append(I);const V=x("div",{class:"movil-barra"}),q=x("button",{class:"boton-detener",type:"button","aria-label":"Terminar sesión"},x("span")),Y=x("div",{class:"movil-estado","aria-live":"polite"}),k=x("button",{class:"boton-menu",type:"button","aria-label":"Menú","aria-haspopup":"true"},je("more"));V.append(q,Y,k),s.append(V),an(Y,{refraccion:!1}),an(k,{refraccion:!1});const H=()=>T.querySelector(".anillo-nota .valor");let ae={...n.estado};const le=()=>{const L=n.estado;for(const O of T.querySelectorAll("[data-m]")){const J=O.dataset.m,te=J==="nota"?L.vistas?Bn(L.nota,2):"–":J==="netas"?Qc(Math.round(L.netas*100)/100):String(L[J]);O.textContent!==te&&(O.textContent=te,L[J]!==ae[J]&&(O.classList.remove("sube"),O.offsetWidth,O.classList.add("sube")))}T.querySelector('[data-r="a"]').classList.toggle("on-a",L.rachaAciertos>=3),T.querySelector('[data-r="f"]').classList.toggle("on-f",L.rachaFallos>=2);const B=H();B.style.strokeDashoffset=String(138.2*(1-Math.min(1,L.nota/10))),B.style.stroke=L.nota>=5?"var(--acierto)":L.vistas?"var(--fallo)":"var(--primario)",Y.innerHTML=`<span class="p"><i style="background:var(--acierto)"></i>${L.aciertos}</span><span class="p"><i style="background:var(--fallo)"></i>${L.fallos}</span><span class="p">Nota ${L.vistas?Bn(L.nota,1):"–"}</span>`,ae={...L}},be=()=>{$.replaceChildren(x("div",{class:"fb-vacio",html:`${Se("sparkles")}<span>Responde para ver la explicación.<br>Teclas <span class="kbd">1</span>–<span class="kbd">4</span> o <span class="kbd">A</span>–<span class="kbd">D</span>, <span class="kbd">S</span> para saltar.</span>`}))};function Ne(L,B,O,J){const te=x("div"),se=J==="si"?"Correcto":J==="no"?"Incorrecto":"En blanco",De=J==="si"?"ok":J==="no"?"ko":"blanco",ne=J==="si"?'<svg class="check-dibujo" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>':Se(J==="no"?"x":"skip");te.append(x("div",{class:`fb-titulo ${De}`,html:`<span class="sello">${ne}</span>${se}`}));const fe=$d(B,L.correcta);if(J!=="si"&&te.append(x("p",{class:"fb-correcta",html:`Respuesta correcta: <b>${fe}) ${Q(L.opciones[L.correcta])}</b>`})),L.explicacion){te.append(x("p",{class:"fb-resumen"},L.explicacion.resumen));const ce=L.explicacion.fuente;if(ce.norma&&ce.norma!=="—"){const oe=ce.articulo&&ce.articulo!=="—"?/^\d/.test(ce.articulo)?`, art. ${ce.articulo}`:`, ${ce.articulo}`:"",ke=L.tipo==="juridica"?"scale":L.tipo==="ofimatica"?"monitor":L.tipo==="psicotecnica"?"brain":"folder-open";te.append(x("div",{class:"cita",html:`${Se(ke)}<span>${Q(ce.norma)}${Q(oe)}</span>${ce.referencia_boe?`<span class="boe">· ${Q(ce.referencia_boe)}</span>`:""}`}))}const Ee=Object.entries(L.explicacion.por_que_no);if(Ee.length){const oe=x("details",{class:"porque"});oe.append(x("summary",{html:`¿Por qué no las otras?${Se("chevron-down")}`}));const ke=x("ul");Ee.map(([Ie,Qe])=>[$d(B,Ie),Qe,Ie]).sort((Ie,Qe)=>Ie[0].localeCompare(Qe[0])).forEach(([Ie,Qe,U])=>ke.append(x("li",{html:`<span class="l">${Ie}</span><span>${Q(Qe)}${U===O?' <i style="color:var(--texto-suave)">(tu respuesta)</i>':""}</span>`}))),oe.append(ke),J==="no"&&(oe.open=!0),te.append(oe)}}if(L.aviso_vigencia&&te.append(x("div",{class:"aviso-vigencia",html:`${Se("alert")}<span>${Q(L.aviso_vigencia)}</span>`})),L.grupo_duplicado){const ce=[...new Set(Oe.datos.preguntas.filter(Ee=>Ee.grupo_duplicado===L.grupo_duplicado&&Ee.examen).map(Ee=>Ee.examen.anio))].sort();ce.length>1&&te.append(x("p",{class:"ha-caido"},`Ha caído en: ${ce.join(" · ")}`))}return te}let $e=null,Z=null,ie=null,ue=null;const he=L=>L.origen==="generada"?"Creada por IA":`Examen ${L.examen.anio}${L.examen.proceso==="estabilizacion"?" · estabilización":""}${L.examen.llamamiento==="extraordinario"?" · extraordinario":""}${L.plantilla==="provisional"?" · plantilla provisional":""}`;function Ue(){const L=n.carta;if(!L){const oe=x("article",{class:"carta"});return oe.style.setProperty("--c","var(--primario)"),oe.append(x("div",{class:"carta-vacia"},x("h2",{},n.modo==="fallos"?"No hay fallos pendientes":n.modo==="clave"?"Has repasado todas las imprescindibles":"Has visto todas las preguntas"),x("p",{},n.modo==="fallos"?"Buen trabajo: no queda ninguna fallada sin dominar. Cambia a «Libre» para seguir.":"No quedan preguntas en esta selección. Cambia de modo o de área, o termina la sesión."))),oe}const B=L.pregunta,O=i.areas[B.area],J=x("article",{class:"carta","aria-label":`Pregunta de ${O.nombre}`}),te=getComputedStyle(document.documentElement).getPropertyValue(`--area-${B.area}`).trim()||O.color;J.style.setProperty("--c",`var(--area-${B.area})`),J.style.setProperty("--c-tinta",Gd(te));const se=r.luzPregunta(B.id),De=B.origen==="generada"?`<span class="distintivo-ia" title="Pregunta nueva redactada por IA con el estilo del tribunal">${Se("sparkles")}Creada por IA</span>`:`<span class="origen">${Q(he(B))}</span>`;J.append(x("header",{class:"carta-pestana",html:`${li(se)}<span class="ico">${Se(Yr[B.area])}</span><span class="area">${Q(O.nombre)}</span><span class="pestana-dcha">${De}${Wa(B.prevision)}</span>`}));const ne=x("div",{class:"carta-cuerpo"});if(B.contexto&&ne.append(x("p",{class:"carta-contexto"},B.contexto)),B.requiere_imagen){const oe=x("figure",{class:"carta-imagen",title:"Ampliar"},x("img",{src:"/oposita/movil/"+B.requiere_imagen,alt:`Tabla ${B.contexto??""}`,loading:"eager"}));oe.addEventListener("click",()=>lt({contenido:x("img",{src:"/oposita/movil/"+B.requiere_imagen,alt:"",style:{width:"100%",borderRadius:"12px",background:"#fff"}}),ancho:1100,cerrar:!0,acciones:[{texto:"Cerrar",valor:!0,tipo:"principal"}],etiqueta:"Tabla ampliada"})),ne.append(oe)}ne.append(x("h2",{class:"enunciado",id:"enunciado"},B.enunciado));const fe=x("ol",{class:"opciones","aria-labelledby":"enunciado"});L.orden.forEach((oe,ke)=>{const Ie=x("button",{class:"opcion",type:"button","data-orig":oe,"data-vis":Qs[ke]},x("span",{class:"letra"},`${Qs[ke]}`),x("span",{class:"txt"},B.opciones[oe]),x("span",{class:"marca-res"}));Ie.addEventListener("click",()=>Be(oe)),fe.append(x("li",{},Ie))}),ne.append(fe),J.append(ne);const ce=x("footer",{class:"carta-pie"}),Ee=B.examen;return ce.append(x("span",{class:"info"},Ee?`${Ee.parte}.ª parte · ${Ee.reserva?"reserva ":"n.º "}${Ee.numero}${n.estado.total?` · ${n.estado.vistas+1} de ${n.estado.total}`:""}`:`Pregunta nueva para 2027${n.estado.total?` · ${n.estado.vistas+1} de ${n.estado.total}`:""}`)),ie=x("button",{class:"btn btn-fantasma",type:"button",html:'Saltar <span class="kbd">S</span>'}),ie.addEventListener("click",()=>Be(null)),Z=x("button",{class:"btn btn-principal btn-siguiente",type:"button",hidden:!0,html:`Siguiente ${Se("arrow-right")}`}),Z.addEventListener("click",()=>ct()),ce.append(x("div",{class:"acciones-carta"},ie,Z)),J.append(ce),J}async function Fe(L=!0){Nt();const B=Ue(),O=$e;$e=B,O&&(await xe.to(O,{x:-40,opacity:0,rotation:-1.5,duration:me(.2),ease:"power2.in"}),O.remove()),l.append(B);const J=B.querySelector(".carta-cuerpo");if(J){const se=()=>J.classList.toggle("desborda",J.scrollHeight-J.clientHeight-J.scrollTop>4);J.addEventListener("scroll",se,{passive:!0}),new ResizeObserver(se).observe(J),J.querySelector("img")?.addEventListener("load",se)}L&&xe.fromTo(B,{x:46,opacity:0,rotation:1.5,scale:.985},{x:0,opacity:1,rotation:0,scale:1,duration:me(.36),ease:"power3.out"}),be(),dt();const te=n.carta?.pregunta;te&&(Re("carta",{volumen:.45}),si(te.enunciado,{onInicio:()=>c.hablando(!0),onPalabra:()=>c.latir(),onFin:()=>c.hablando(!1)}).then(()=>{const se=n.asomar();se&&xp(se.enunciado)}))}async function Be(L){const B=n.carta;if(!B||B.respondida||!$e)return;Nt(),c.hablando(!1);const O=await n.responder(L);r.anotar(B.pregunta.id,O);const J=$e.querySelector(".carta-pestana .semaforo"),te=r.luzPregunta(B.pregunta.id);J&&!J.classList.contains(`luz-${te}`)&&(J.outerHTML=li(te),$e.querySelector(".carta-pestana .semaforo")?.classList.add("cambia")),p();const se=[...$e.querySelectorAll(".opcion")];se.forEach(ce=>ce.disabled=!0);const De=se.find(ce=>ce.dataset.orig===B.pregunta.correcta),ne=L?se.find(ce=>ce.dataset.orig===L):null;De.classList.add("es-correcta"),De.querySelector(".marca-res").innerHTML='<svg class="check-dibujo" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--acierto-tinta)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',se.filter(ce=>ce!==De&&ce!==ne).forEach(ce=>ce.classList.add("apagada")),O==="si"?(Re("acierto",{volumen:1.3}),Ci()||xe.fromTo(De,{scale:1},{keyframes:{scale:[1,1.025,1]},duration:.36,ease:"power2.out"})):O==="no"&&ne?(Re("fallo",{volumen:1.2}),ne.classList.add("elegida-mal"),ne.querySelector(".marca-res").innerHTML=Se("x"),ne.querySelector(".marca-res svg").style.cssText="font-size:20px;color:var(--fallo-tinta)",Ci()||xe.fromTo(ne,{x:0},{keyframes:{x:[0,-7,6,-4,3,0]},duration:.34,ease:"none"})):Re("clic",{volumen:.5}),ie.hidden=!0,Z.hidden=!1,xe.fromTo(Z,{opacity:0,x:-6},{opacity:1,x:0,duration:me(.25)});const fe=Ne(B.pregunta,B.orden,L,O);jd(Oe.ajustes)?Xe(fe):($.replaceChildren(fe),xe.fromTo(fe,{opacity:0,y:8},{opacity:1,y:0,duration:me(.3)})),O==="no"&&n.estado.rachaFallos===3&&setTimeout(()=>Bt(),700)}async function ct(){!n.carta?.respondida&&n.carta||(n.siguiente(),await Fe())}function Xe(L){dt(),ue=x("div",{class:"hoja",role:"dialog","aria-label":"Explicación"},x("div",{class:"asa","aria-hidden":"true"}),L);const B=x("button",{class:"btn btn-principal",type:"button",html:`Siguiente ${Se("arrow-right")}`});B.addEventListener("click",()=>ct()),ue.append(x("div",{class:"acciones-hoja"},B)),document.getElementById("capa-modal").append(ue),an(ue,{refraccion:!1}),xe.fromTo(ue,{yPercent:100},{yPercent:0,duration:me(.38),ease:"power3.out"});let O=0,J=0,te=!1;ue.addEventListener("pointerdown",De=>{ue.scrollTop>0||(te=!0,O=De.clientY,J=0,ue.setPointerCapture(De.pointerId))}),ue.addEventListener("pointermove",De=>{te&&(J=Math.max(0,De.clientY-O),xe.set(ue,{y:J}))});const se=()=>{if(te)if(te=!1,J>90){const De=ue;ue=null,xe.to(De,{y:"+="+innerHeight,duration:.3,onComplete:()=>De?.remove()})}else xe.to(ue,{y:0,duration:.25})};ue.addEventListener("pointerup",se),ue.addEventListener("pointercancel",se)}function dt(){if(!ue)return;const L=ue;ue=null,xe.to(L,{yPercent:100,duration:me(.25),ease:"power2.in",onComplete:()=>L.remove()})}async function N(L){const B=n.estado,O=n.objetivoMinutos,J=new Od(Oe.datos.preguntas,e.id,L,t,Oe.ajustes,m);J.estado={...B},J.objetivoMinutos=O,J.historial=n.historial,J.areaPrevia=n.carta?.pregunta.area??null,Object.assign(J,{id:n.id,inicio:n.inicio}),n=J,E(),E=n.al(le),await n.preparar(),n.estado.total=n.estado.vistas+n.quedan,n.siguiente(),b(L),await Fe()}async function Bt(){const L=await lt({clase:"ventana-asistente-cont",etiqueta:"Mensaje del asistente",cerrar:"seguir",ancho:600,contenido:(()=>{const B=new sr(64),O=AM();return si(O,{onInicio:()=>B.hablando(!0),onPalabra:()=>B.latir(),onFin:()=>B.hablando(!1)}),x("div",{class:"ventana-asistente"},B.el,x("div",{},x("h2",{},"Tres seguidas"),x("p",{class:"texto"},O)))})(),acciones:[{texto:"Seguir",valor:"seguir",tipo:"fantasma"},{texto:"Cambiar de área",valor:"area",tipo:"secundario"},{texto:"Pausa 1 min",valor:"pausa",tipo:"principal",icono:je("coffee")}]});if(Nt(),L==="pausa"&&await v1(60),L==="area"){const B=n.carta?.pregunta.area,O=await Hd(i,m.length?m:Object.keys(i.areas).filter(J=>J!==B));O?.length&&(m=O,p(),_.hidden=!1,await N("areas"))}}let Le=null;const qe=()=>{if(A.querySelector(".progreso")?.remove(),A.querySelector(".tiempo")?.remove(),!Le)return;const L=Math.max(0,Le.fin-Date.now()),B=Le.minutos*6e4,O=A.clientWidth-6,J=A.clientHeight-6,te=2*(O+J-52)+2*Math.PI*13;A.insertAdjacentHTML("beforeend",`<svg class="progreso" viewBox="0 0 ${O} ${J}" aria-hidden="true"><rect x="1.25" y="1.25" width="${O-2.5}" height="${J-2.5}" rx="13" stroke-dasharray="${te}" stroke-dashoffset="${te*(L/B)}"/></svg><span class="tiempo">${Math.ceil(L/6e4)}′</span>`)};A.addEventListener("click",async()=>{Re("clic",{volumen:.6});const L=await g1(Le?.minutos??null);if(L!==void 0){if(Le&&clearInterval(Le.id),L===null){Le=null,n.objetivoMinutos=null,qe();return}n.objetivoMinutos=L,Le={minutos:L,fin:Date.now()+L*6e4,id:0},Le.id=window.setInterval(async()=>{if(qe(),Le&&Date.now()>=Le.fin){clearInterval(Le.id);const B=Le.minutos;Le=null,qe(),Re("objetivo"),await _1(B)==="descansar"&&Pe()}},1e3),qe()}}),R.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await zd(n,i,!1,r)})),D.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await s1(r)})),M.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await jM()})),S.addEventListener("click",Yi(async()=>{Re("clic",{volumen:.6}),Nt(),await Ff()}));let Me=null;const tt=()=>{if(!Me)return;const L=Me;Me=null,xe.to(L,{opacity:0,y:-6,scale:.97,duration:.18,onComplete:()=>L.remove()})};k.addEventListener("click",()=>{if(Me)return tt();Re("clic",{volumen:.6}),Me=x("div",{class:"menu-flotante",role:"menu"});const L=(B,O,J)=>{const te=x("button",{role:"menuitem",type:"button"},je(B),O);return te.addEventListener("click",()=>{tt(),J()}),te};Me.append(L("libro","Mi Temario",()=>d.click()),L("layers","Modo de estudio",async()=>{const B=await lt({titulo:"Modo de estudio",cerrar:null,acciones:al.map(O=>({texto:O.texto,valor:O.valor,tipo:O.valor===n.modo?"principal":"secundario"}))});if(B==="simulacro")return void Vd("Simulacro oficial","Llega en la siguiente fase.");if(B==="areas"){const O=await Hd(i,m);O?.length&&(m=O,p(),await N("areas"))}else B&&await N(B)}),L("microscope","Análisis forense",()=>D.click()),L("sparkles","🤓 Nota del área",()=>g.click()),L("timer","Objetivo de tiempo",()=>A.click()),L("chart","Estadísticas",()=>R.click()),L("calendar","Calendario",()=>M.click()),L("settings","Ajustes",()=>S.click())),document.getElementById("capa-modal").append(Me),an(Me,{refraccion:!1}),xe.fromTo(Me,{opacity:0,y:-8,scale:.96,transformOrigin:"100% 0%"},{opacity:1,y:0,scale:1,duration:.24,ease:"back.out(1.6)"})}),document.addEventListener("pointerdown",L=>{Me&&!Me.contains(L.target)&&!k.contains(L.target)&&tt()});async function Pe(){Nt(),dt(),tt(),Le&&clearInterval(Le.id);const{actual:L,anterior:B}=await n.terminar();await x1(L,B)==="estadisticas"&&await zd(n,i,!0,r),ii((await to(async()=>{const{escenaBarajas:J}=await Promise.resolve().then(()=>OM);return{escenaBarajas:J}},void 0)).escenaBarajas)}I.addEventListener("click",()=>{Re("clic",{volumen:.6}),Pe()}),q.addEventListener("click",()=>{Re("clic",{volumen:.6}),Pe()});const P=L=>{if(document.querySelector(".velo")||L.ctrlKey||L.metaKey||L.altKey)return;const B=L.target;if(B&&/INPUT|SELECT|TEXTAREA/.test(B.tagName))return;const O=n.carta,J=L.key.toLowerCase();if(O&&!O.respondida){const te=["1","2","3","4"].indexOf(J)>=0?["1","2","3","4"].indexOf(J):["a","b","c","d"].indexOf(J);if(te>=0){L.preventDefault(),Be(O.orden[te]);return}if(J==="s"){L.preventDefault(),Be(null);return}}else if(O&&(J==="enter"||J===" ")){if(B?.tagName==="BUTTON"&&B!==Z&&!B.classList.contains("opcion"))return;L.preventDefault(),ct();return}if(J==="t"){L.preventDefault(),d.click();return}J==="v"&&O&&(L.preventDefault(),si(O.pregunta.enunciado,{onInicio:()=>c.hablando(!0),onPalabra:()=>c.latir(),onFin:()=>c.hablando(!1)}))};document.addEventListener("keydown",P);let E=n.al(le);const G=Ep(()=>{if($e&&n.carta){const L=n.carta.pregunta,B=getComputedStyle(document.documentElement).getPropertyValue(`--area-${L.area}`).trim();$e.style.setProperty("--c-tinta",Gd(B))}});return le(),be(),(async()=>{await r.cargar(),p(),await n.preparar(),n.siguiente();const L=xe.timeline();L.fromTo(o,{x:-40,opacity:0},{x:0,opacity:1,duration:me(.7),ease:"power3.out"},0),L.fromTo([...o.children],{y:10,opacity:0},{y:0,opacity:1,duration:me(.5),stagger:.05},me(.15)),L.fromTo(V,{y:-20,opacity:0},{y:0,opacity:1,duration:me(.5)},me(.2)),await Fe(!1),xe.fromTo($e,{scale:.94,opacity:0,y:20},{scale:1,opacity:1,y:0,duration:me(.7),ease:"back.out(1.4)",delay:me(.1)})})(),()=>{Nt(),dt(),tt(),c.destruir(),E(),G(),window.removeEventListener(da,h),Le&&clearInterval(Le.id),document.removeEventListener("keydown",P)}}const b1=Object.freeze(Object.defineProperty({__proto__:null,escenaEstudio:Wf},Symbol.toStringTag,{value:"Module"}));async function y1(){Oe.ajustes=await Wd();const a=new URLSearchParams(location.search);a.get("modo")&&(Oe.ajustes.modo=a.get("modo")),a.get("paleta")&&(Oe.ajustes.paleta=a.get("paleta")),a.get("movil")&&(Oe.ajustes.modo_movil=a.get("movil")==="1"),a.get("efectos")==="reducidos"&&(Oe.ajustes.reducir_efectos=!0),a.get("voz")==="0"&&(Oe.ajustes.voz=!1),th(Oe.ajustes),window.matchMedia("(max-width: 899px)").addEventListener("change",()=>xc(Oe.ajustes)),dp(),MM();const[e]=await Promise.all([SM(),Sp()]);Oe.datos=e;const t=a.get("escena");Jf()?ii(t==="barajas"?Jc:t==="estudio"?Wf:zf):ii(If)}y1().catch(a=>{console.error(a),document.getElementById("app").innerHTML=`<div class="error-carga"><h1>No se ha podido cargar la app</h1><p>${String(a?.message??a)}</p></div>`});
