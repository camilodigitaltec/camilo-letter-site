// Fatia E (repaginação v2): parallax dos recortes Cyber marcados com data-depth (0.08–0.2). Só transform (y).
// Movimento reduzido: nada se move. Se a fatia D publicar um helper equivalente em lib/editorial.js, trocar por ele.
import { gsap, reducedMotion } from '../../lib/smooth.js';
import './editorial-local.css';

export function parallax(root) {
  if (reducedMotion) return;
  root.querySelectorAll('[data-depth]').forEach((n) => {
    const d = parseFloat(n.dataset.depth) || 0.12;
    gsap.fromTo(n, { yPercent: d * 100 }, {
      yPercent: -d * 100, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}
