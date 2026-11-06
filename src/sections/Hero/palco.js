// Palco 3D do hero (04/11, Camilo: "a head está 2D muito plana; palco 3D como no site da EKKO").
// Modelo do site oficial EKKO (Hero/index.js: MAX_RY, MAX_RX, INERTIA): o hero ganha perspective e cada camada recebe
// uma profundidade (translateZ) e inclina com o mouse — rotateY ±MAX_RY, rotateX ±MAX_RX — com inércia (lerp). As camadas
// mais perto (lua) viram mais que as de trás (textura). No scroll, um dolly leve afasta tudo. Só transform (GSAP compõe
// x/y/rotation/z no mesmo elemento sem brigar com as outras animações). Reduzido ou sem mouse: palco parado.
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/smooth.js';

const MAX_RY = 7;   // graus com o mouse na borda lateral
const MAX_RX = 4.5; // graus com o mouse na borda superior/inferior
const INERTIA = 0.07;

export function iniciarPalco(el) {
  const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // 04/11 10h (Camilo): só a lua acompanha o mouse. Emblema e infos ficam fora do palco (emblema só flutua; infos param
  // para o texto ficar legível).
  const camadas = [
    { el: el.querySelector('.hero__lamina'), z: 110, k: 1.35, par: 18 },
  ].filter((c) => c.el);
  // 04/11 11h30: perspective por elemento (não no .hero): perspective no ancestral prende position:fixed (espiral).
  camadas.forEach((c) => gsap.set(c.el, { z: c.z, transformPerspective: 1200 }));
  el.classList.add('hero--palco');
  if (reducedMotion || !fino) return;

  const alvo = { rx: 0, ry: 0 }; const cur = { rx: 0, ry: 0, dolly: 0 };
  window.addEventListener('pointermove', (e) => {
    const nx = e.clientX / window.innerWidth - 0.5; const ny = e.clientY / window.innerHeight - 0.5;
    alvo.ry = nx * 2 * MAX_RY; alvo.rx = -ny * 2 * MAX_RX;
  }, { passive: true });
  window.addEventListener('pointerleave', () => { alvo.rx = 0; alvo.ry = 0; });
  // dolly: enquanto o hero sai da tela, as camadas afastam (até −140 px) e a inclinação vai a zero
  gsap.to(cur, { dolly: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  let ativo = true;
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { ativo = s.isActive; } });
  gsap.ticker.add(() => {
    if (!ativo) return;
    cur.rx += (alvo.rx - cur.rx) * INERTIA; cur.ry += (alvo.ry - cur.ry) * INERTIA;
    const f = 1 - cur.dolly;
    camadas.forEach((c) => gsap.set(c.el, {
      rotationX: cur.rx * c.k * f, rotationY: cur.ry * c.k * f,
      x: cur.ry / MAX_RY * c.par, z: c.z - cur.dolly * 140,
    }));
  });
}
