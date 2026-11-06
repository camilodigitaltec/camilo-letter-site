// 04/11 (Camilo, voz): botão fixo de ORÇAMENTO no canto inferior direito (desktop), caps, cartão de vidro. É o objetivo
// principal da página. Aparece depois de rolar 120 px; some no rodapé. No celular já existe a barra fixa de CTA.
import './ctaFixa.css';
import { t, onLang, ctaHref } from './i18n.js';
import { gsap, ScrollTrigger, reducedMotion } from './smooth.js';

export function montarCtaFixa() {
  const a = document.createElement('a');
  a.className = 'cta-fixa';
  a.setAttribute('data-cta', '');
  a.innerHTML = '<span class="cta-fixa__t"></span><span class="cta-fixa__ic" aria-hidden="true">→</span>';
  const txt = a.querySelector('.cta-fixa__t');
  const aplicar = () => { txt.textContent = t('cta.fixa'); a.href = ctaHref(); };
  aplicar(); onLang(aplicar);
  document.body.append(a);
  const rod = document.querySelector('footer');
  const mostrar = () => {
    const y = window.scrollY;
    const r = rod ? rod.getBoundingClientRect() : null;
    const noRodape = r ? r.top < window.innerHeight - 120 : false;
    a.classList.toggle('is-on', y > 120 && !noRodape);
  };
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: mostrar, onRefresh: mostrar });
  mostrar();
  if (!reducedMotion) gsap.fromTo(a.querySelector('.cta-fixa__ic'), { x: 0 }, { x: 4, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  return a;
}
