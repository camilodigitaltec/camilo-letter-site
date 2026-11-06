// Imagem se desfazendo em N lâminas diagonais (ref "FOTO SE DESFAZENDO - EFFECT.jpg"), extraído de QuemSou (fatia G).
// Cada lâmina é um <div> com a imagem inteira de fundo e overflow:hidden; o wrapper gira 45° e cada lâmina contragira
// a imagem, então em repouso a foto aparece inteira. Scrub ligado ao scroll; rolar para cima recompõe.
// Uso: laminas(caixa, { src, img, scrollTrigger }). A caixa deve ter a MESMA proporção da imagem (fundo 100% 100%).
// Movimento reduzido: não monta nada (a <img> original fica visível, parada).
import './laminas.css';
import { gsap, reducedMotion } from './smooth.js';

export function laminas(pic, { src, img, n = 12, scrollTrigger }) {
  if (reducedMotion || !pic) return null;
  const wrap = document.createElement('div');
  wrap.className = 'lam';
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = '<div class="lam__sh"><div class="lam__shi"></div></div>'.repeat(n);
  pic.append(wrap);
  const lam = [...wrap.children];
  lam.forEach((l) => { l.firstElementChild.style.backgroundImage = `url(${src})`; });
  const medir = () => {
    const W = pic.clientWidth, H = pic.clientHeight;
    const D = Math.ceil(Math.hypot(W, H)) + 2;
    const s = D / n;
    Object.assign(wrap.style, { width: `${D}px`, height: `${D}px`, left: `${(W - D) / 2}px`, top: `${(H - D) / 2}px` });
    lam.forEach((l, i) => {
      Object.assign(l.style, { left: `${i * s}px`, width: `${Math.ceil(s) + 1}px`, height: `${D}px` });
      Object.assign(l.firstElementChild.style, { width: `${W}px`, height: `${H}px`, left: `${(D - W) / 2 - i * s}px`, top: `${(D - H) / 2}px`, transformOrigin: `${W / 2}px ${H / 2}px` });
    });
  };
  medir();
  new ResizeObserver(medir).observe(pic);
  img?.classList.add('lam-src');
  pic.classList.add('is-laminas');
  // Direção própria por lâmina (determinística, sem aleatório entre recargas).
  const tl = gsap.timeline({ scrollTrigger: { scrub: 0.6, invalidateOnRefresh: true, ...scrollTrigger } });
  lam.forEach((l, i) => {
    const lado = i % 2 ? 1 : -1;
    const k = (i - (n - 1) / 2) / ((n - 1) / 2);
    tl.to(l, { x: k * 140 + lado * 30, y: lado * (180 + (i % 3) * 70), rotation: lado * (6 + (i % 4) * 4), opacity: 0, ease: 'power1.in', duration: 1 }, Math.abs(k) * 0.35);
  });
  return tl;
}
