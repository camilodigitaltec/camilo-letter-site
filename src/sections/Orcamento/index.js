import './orcamento.css';
import { orn } from '../../lib/ornaments.js';
import { ctaHref } from '../../lib/i18n.js';
import { reveal } from '../../lib/smooth.js';
import { iniciarGuia } from '../../lib/guia.js';
import { parallax } from '../_fatiaE/cyber.js';
import { gsap, reducedMotion, isDesktop, ScrollTrigger } from '../../lib/smooth.js';

// 4 passos I–IV (âncoras #orc-passo-N da estrela-guia). III sem texto do Camilo: selo EXEMPLO (A-SUBSTITUIR.md, orc-passo-3).
// 04/11 (Camilo): cada passo com quem age (kicker), título e um texto só, claro; os cards chegam um a um e se
// empilham conforme o scroll (sticky + GSAP em initPilha).
const PASSOS = [
  ['I', 'orc.p1', 'orc.quem1', '<span data-i18n="orc.text"></span>'],
  ['II', 'orc.p2', 'orc.quem2', '<span data-i18n="orc.p2t"></span> <span data-i18n="orc.sub"></span> <span class="ph ph--inline orc__conf" data-i18n="selo.conf"></span>'],
  ['III', 'orc.p3', 'orc.quem3', '<span data-i18n="orc.p3t"></span> <span class="ex-seal" data-exemplo="orc-passo-3" data-i18n="selo.ex"></span>'],
  ['IV', 'orc.p4', 'orc.quem4', '<span data-i18n="orc.p4t"></span>'],
];

// Bloco CTA (DESIGN §5.4). O formulário é linkado em /orcamento/?lang= (iframe barrado pela CSP).
export function mount() {
  const el = document.createElement('section');
  el.className = 'orc';
  el.id = 'orcamento';
  el.dataset.section = 'orcamento';
  el.setAttribute('aria-labelledby', 'orc-h2');
  el.innerHTML = `
    <div class="container">
      <img class="e-obj orc__garra" data-flutua src="/img/cyber/garra-vermelha.webp" width="1800" height="1005" alt="" aria-hidden="true" loading="lazy" decoding="async" data-depth=".15">
      <div class="orc__card on-void">
        <img class="orc__arch" src="/img/arco-gotico-branco-660.webp" width="660" height="1140" alt="" aria-hidden="true" loading="lazy" decoding="async">
        <span class="orc__rule" aria-hidden="true"></span>
        <span class="orc__x orc__x--l" aria-hidden="true">${orn('cross')}</span>
        <span class="orc__x orc__x--r" aria-hidden="true">${orn('cross')}</span>
        <div class="orc__in" data-reveal>
          <p class="kicker orc__kicker" data-reveal-item>${orn('star')}<span data-i18n="orc.kicker"></span>${orn('star')}</p>
          <h2 id="orc-h2" class="gothic h2 e-h2 orc__h2" data-reveal-item><span data-i18n="orc.title"></span></h2>
          <ol class="orc__passos" data-i18n-aria="orc.passos">
            ${PASSOS.map(([n, k, q, txt], i) => `<li class="orc__passo" id="orc-passo-${i + 1}" style="--i:${i}" data-pilha>
              <span class="orc__num chrome-text" aria-hidden="true">${n}</span>
              <div><p class="cap orc__quem" data-i18n="${q}"></p><h3 class="cap orc__pt"><span class="sr-only">${n}. </span><span data-i18n="${k}"></span></h3><p class="orc__ptxt">${txt}</p></div>
              <span class="orc__idx cap" aria-hidden="true">${String(i + 1).padStart(2, '0')} / 04</span>
            </li>`).join('')}
          </ol>
          <span class="orc__fil" aria-hidden="true" data-reveal-item><svg viewBox="0 0 820 40" focusable="false"><use href="#o-filete-cruz-orbita"/></svg></span>
          <a class="cl-button orc__cta" data-cta href="${ctaHref()}" data-reveal-item><span class="cl-button__icon">${orn('star')}</span><span class="cl-button__text" data-i18n="orc.cta"></span></a>
        </div>
      </div>
    </div>`;
  return el;
}

// Pilha: cada card entra de baixo (y 80 -> 0, opacity, leve rotação) ao chegar na tela e, quando o próximo card sobe por
// cima (sticky), o anterior recua (scale .94, escurece). Só transform/opacity. Movimento reduzido: nada anima.
let pilhaTl = null;
function initPilha(el) {
  const cards = [...el.querySelectorAll('[data-pilha]')];
  if (reducedMotion || !cards.length) return;
  if (isDesktop()) return pinPilha(el, cards);
  // 06/11 rodada 2 mobile: sem pin/sticky; cada card entra só por opacidade (uma vez), empilhado estático.
  cards.forEach((c) => {
    gsap.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out',
      scrollTrigger: { trigger: c, start: 'top 90%', once: true } });
  });
}

// 04/11 01h30 (Camilo, voz): no desktop o Orçamento fica PRESO como a Agenda. Título, kicker, CTA e garra param;
// só os cards passam pela janela (.orc__passos), um por cima do outro, conforme o scroll. Card 1 já está no lugar;
// cada seguinte sobe de baixo (y = altura da janela + 60) e o anterior recua (scale .94, escurece). Só transform/opacity.
function pinPilha(el, cards) {
  pilhaTl?.scrollTrigger?.kill(); pilhaTl?.kill(); pilhaTl = null;
  el.classList.add('is-pin');
  const janela = el.querySelector('.orc__passos');
  const alt = () => janela.clientHeight;
  // 06/11 item 9: janela com a altura da pilha (card mais alto + degraus), sem vão até o CTA
  const medir = () => { const h = Math.max(...cards.map((c) => c.offsetHeight)); el.style.setProperty('--pilha-h', `${h + (cards.length - 1) * 28 + 4}px`); };
  medir(); window.addEventListener('resize', medir); document.fonts?.ready.then(() => { medir(); ScrollTrigger.refresh(); });
  // r2c 06/11: base do card i dentro da janela (degrau 28 px + altura + 4 da sombra/borda)
  const baseCard = (i) => i * 28 + cards[i].offsetHeight + 4;
  const pilhaH = () => Math.max(...cards.map((c, i) => baseCard(i)));
  gsap.set(janela, { height: () => baseCard(0) });
  // fontes/resize mudam a altura do card 1: reajusta a janela enquanto a pilha está no início
  ScrollTrigger.addEventListener('refresh', () => { if (pilhaTl && pilhaTl.progress() < 0.01) gsap.set(janela, { height: baseCard(0) }); });
  pilhaTl = gsap.timeline({
    scrollTrigger: {
      trigger: el, pin: true, pinSpacing: true, scrub: 0.4, anticipatePin: 1, invalidateOnRefresh: true,
      start: 'top top+=72px',
      end: () => '+=' + Math.round(window.innerHeight * 0.75 * (cards.length - 1) + window.innerHeight * 0.3),
    },
  });
  cards.forEach((c, i) => {
    if (i === 0) return;
    const at = 0.06 + (i - 1) * 0.3;
    pilhaTl.fromTo(c, { y: () => baseCard(i - 1) - i * 28, rotateX: -10, opacity: 1, transformOrigin: '50% 0' }, // opaco: cobre o anterior sem texto vazando
      { y: 0, rotateX: 0, opacity: 1, ease: 'power2.out', duration: 0.24 }, at);
    // o anterior recua e ESCURECE por um véu (--dim no ::after), não por opacity: com opacity o texto do card de baixo vazava
    pilhaTl.to(cards[i - 1], { scale: 0.94, '--dim': 0.62, transformOrigin: '50% 0', ease: 'none', duration: 0.24 }, at);
    // r2c 06/11: a janela cresce até a base do card que chega; o botão (logo abaixo) acompanha, folga <= 24 px
    pilhaTl.to(janela, { height: () => baseCard(i), ease: 'power2.out', duration: 0.24 }, at);
  });
}

export function init(el) {
  reveal(el); initPilha(el); iniciarGuia(el); parallax(el);
  let desk = isDesktop();
  window.addEventListener('resize', () => { if (isDesktop() !== desk) { desk = isDesktop(); location.reload(); } });
  // 03/11 (Camilo): a garra chrome volta ao Orçamento, igual ao print aprovado (v2-g), só com flutuação leve.
  if (!reducedMotion) el.querySelectorAll('[data-flutua]').forEach((n) => gsap.fromTo(n, { y: -10 }, { y: 10, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true }));
}
