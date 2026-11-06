// Hero v2 "Pôster Chrome" · design/REPAGINACAO-v2-2026-11-03.md §3 (COVENANT + SINNER).
// Fatia I (03/11): hero clean, sem foto. Pilha vertical: título 19vw > anel neon 72vw (protagonista) > colunas abaixo do anel.
// Espiral (esq.) e lâmina (dir.) flutuam. Parallax por data-depth (GSAP, scrub). Sem filter/blend/mask.
import './hero.css';
import { t, getLang, onLang, ctaHref, dateRange } from '../../lib/i18n.js';
import { proxima } from '../../lib/agenda.js';
import { gsap, reducedMotion, isDesktop } from '../../lib/smooth.js';
import { cantos } from '../../lib/editorial.js';
import { iniciarPalco } from './palco.js'; // 04/11: palco 3D (mouse + dolly)

const linhas = '<span class="hero__ln">Camilo</span> <span class="hero__ln">Letter</span>';

export function mount() {
  const el = document.createElement('section');
  el.className = 'hero';
  el.id = 'topo';
  el.dataset.section = 'hero';
  el.setAttribute('aria-labelledby', 'hero-h1');
  el.innerHTML = `
    <h1 id="hero-h1" class="hero__h1 hero__h1--emblema">
      <span class="sr-only">Camilo Letter</span>
      <span class="hero__luz" aria-hidden="true"></span>
      <img class="hero__emblema" src="/img/emblema-camilo-letter.webp" srcset="/img/emblema-camilo-letter-700.webp 700w, /img/emblema-camilo-letter.webp 1400w" sizes="(min-width:1024px) min(78vw, 1100px), 100vw" width="1400" height="711" alt="" decoding="async" fetchpriority="high" data-emblema>
    </h1>
    <div class="hero__lamina" data-depth=".2" aria-hidden="true"><span class="hero__lua"><img data-flutua src="/img/cyber/lamina.webp" width="385" height="420" alt="" decoding="async"></span></div>

    <div class="hero__info">
      <p class="hero__nome gothic" aria-hidden="true">Camilo Letter</p>
      <p class="hero__sub"><span>Dark Ornamental</span><span class="hero__sub-x" aria-hidden="true">×</span><span>Dark Letter</span><span class="hero__sub-g"><span class="hero__sub-dot" aria-hidden="true"></span><span>Freehand</span></span><span class="hero__sub-g"><span class="hero__sub-dot" aria-hidden="true"></span><span>Guest Europe</span></span></p>
      <div class="hero__card">
        <div class="hero__card-txt">
          <p class="hero__kicker"><span class="hero__plus" aria-hidden="true">+</span><span data-i18n="hero.next"></span></p>
          <p class="hero__dc"><span class="hero__d" data-hero-d></span></p>
          <p class="hero__c" data-hero-c></p>
          <p class="hero__st" data-hero-st></p>
        </div>
        <div class="hero__card-act">
          <a class="cl-button hero__cta" data-cta data-hero-cta href="${ctaHref()}"><span class="cl-button__icon"></span><span class="cl-button__text" data-i18n="cta.main"></span></a>
          <a class="tlink seta-linha hero__all" href="#datas" data-i18n="hero.all"></a>
        </div>
      </div>
    </div>`;
  cantos(el);
  return el;
}

function render(el) {
  const p = proxima();
  const en = getLang() === 'en';
  if (p) {
    el.querySelector('[data-hero-d]').innerHTML = dateRange(p.inicio, p.fim);
    el.querySelector('[data-hero-c]').textContent = `${en ? p.cidade_en : p.cidade_pt} · ${en ? p.pais_en : p.pais_pt}`;
    const st = el.querySelector('[data-hero-st]');
    if (st) st.innerHTML = p.estudio ? `<b>@</b>${String(p.estudio).replace(/[&<>"']/g, '')}` : '';
  }
}

// Título ocupa a largura: parte do clamp do CSS e reduz até caber (96% da largura), nunca aumenta além do teto.
function ajustarTitulo(el) {
  const h1 = el.querySelector('.hero__h1');
  const fill = h1.querySelector('.hero__t');
  if (!fill) return; // 04/11: título virou o emblema (imagem); o tamanho é por CSS
  h1.style.fontSize = '';
  const base = parseFloat(getComputedStyle(h1).fontSize);
  const alvo = el.clientWidth * 0.96;
  const largura = Math.max(...[...fill.querySelectorAll('.hero__ln')].map((s) => s.getBoundingClientRect().width), isDesktop() ? fill.getBoundingClientRect().width : 0);
  if (largura > 0) h1.style.fontSize = `${Math.min(base * (alvo / largura), isDesktop() ? 300 : base)}px`;
}

export function init(el) {
  render(el);
  onLang(() => render(el));

  // 04/11: o anel "Dark Lettering" saiu do hero (poluía); virou o divisor entre Agenda e Orçamento (sections/Divisor).

  iniciarPalco(el); // 04/11: profundidade (perspective + camadas + mouse)
  const fit = () => ajustarTitulo(el);
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(fit);
  let rz;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(fit, 120); });

  if (reducedMotion) return;
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  tl.from(el.querySelector('.hero__h1'), { opacity: 0, y: 40, duration: 0.9 }, 0)
    .from(el.querySelectorAll('.hero__lamina'), { opacity: 0, duration: 1 }, 0.1)
    .from(el.querySelectorAll('.hero__info'), { opacity: 0, y: 16, duration: 0.6 }, 0.5);
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(() => tl.play());

  // 04/11 (Camilo): emblema cyberpunk no lugar do "Camilo Letter", com motion leve: flutua ±7 px em 8 s, respira
  // (scale 1 → 1.015) e inclina 0,6° em 11 s, tudo yoyo e só transform. Reduzido: parado.
  // 04/11 10h (Camilo, voz): "a imagem central fica sem o mouse; só flutuando, como a garra do Orçamento". Mesma
  // flutuação da garra (±10 px, 7 s, yoyo). Sem respirar, sem inclinar, fora do palco 3D (palco.js só inclina a lua).
  const emb = el.querySelector('[data-emblema]');
  if (emb) gsap.fromTo(emb, { y: -10 }, { y: 10, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });

  // Flutuação contínua da lâmina (±12 px, 6–8 s, yoyo); parallax fica no invólucro.
  el.querySelectorAll('[data-flutua]').forEach((img, i) => {
    gsap.fromTo(img, { y: -12 }, { y: 12, duration: i ? 6.4 : 7.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });

  // Parallax por data-depth (deslocamento proporcional à rolagem do hero)
  el.querySelectorAll('[data-depth]').forEach((obj) => {
    const d = parseFloat(obj.dataset.depth) || 0;
    gsap.to(obj, { y: () => el.offsetHeight * d, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
}

// Anel neon (vídeo VP9 com alpha, gira para a esquerda: a face da frente lê da esquerda para a direita).
// Na frente da foto (o vídeo não separa frente/trás). Pausa fora da tela; movimento reduzido = poster parado.
function anelVideo(v) {
  if (reducedMotion) { v.removeAttribute('autoplay'); v.preload = 'none'; v.pause(); return; }
  const tocar = () => { const p = v.play(); if (p) p.catch(() => {}); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) tocar(); else v.pause(); }, { threshold: 0 }).observe(v);
}
