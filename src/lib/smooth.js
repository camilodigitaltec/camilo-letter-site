import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

// Rolagem suave (DESIGN §6). Com movimento reduzido fica a rolagem nativa. Toque nativo no celular.
export const lenis = reducedMotion ? null : new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const navOffset = () => (isDesktop() ? -72 : -60);

export function navigateTo(hash) {
  const el = hash === '#topo' || hash === '#' ? document.body : document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el === document.body ? 0 : el, { offset: navOffset() });
  else if (el === document.body) window.scrollTo(0, 0);
  else window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + navOffset());
}

// Links internos (#ancora) passam pela rolagem com desconto do nav fixo.
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute('href');
  const el = hash.length < 2 ? null : document.querySelector(hash);
  if (hash.length >= 2 && !el) return;
  e.preventDefault();
  navigateTo(hash.length < 2 ? '#topo' : hash);
  history.replaceState(null, '', location.pathname + location.search + (hash.length < 2 ? '' : hash));
  if (el) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
});

// Revelação padrão: [data-reveal] sobe 24 px e aparece uma vez (filhos [data-reveal-item] em stagger de 60 ms, máx. 8).
export function reveal(root) {
  const alvos = root.querySelectorAll('[data-reveal]');
  if (reducedMotion) return;
  alvos.forEach((el) => {
    const itens = [...el.querySelectorAll('[data-reveal-item]')];
    const anim = itens.length ? itens : [el];
    gsap.set(anim, { opacity: 0, y: 24 });
    ScrollTrigger.create({
      trigger: el, start: 'top 80%', once: true,
      onEnter: () => gsap.to(anim, {
        opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
        stagger: (i) => Math.min(i, 7) * 0.06, clearProps: 'transform,willChange',
      }),
    });
  });
}

export { gsap, ScrollTrigger };
