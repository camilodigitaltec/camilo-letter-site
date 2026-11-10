import './temetnosce.css';
import { orn } from '../../lib/ornaments.js';
import { getLang, onLang, txOf } from '../../lib/i18n.js';
import { reveal, ScrollTrigger } from '../../lib/smooth.js';
import DATA from '../../data/shop.json';

// Temet Nosce · Etapa 2 (DESIGN etapa2 §3). Texto só do que existe: "Marca de roupa streetwear. Posicionamento premium,
// drops exclusivos" (Obsidian Vault/Temet Nosce/Temet Nosce.md). Data do drop e link da marca = [A CARREGAR].
const TX = {
  pt: {
    ex: 'EXEMPLO', kicker: 'Marca de roupa', title: 'Temet Nosce',
    p: 'Streetwear com posicionamento premium, em drops exclusivos.',
    drop: 'Próximo drop:', cta: 'Conhecer a marca', ph: 'Imagem da Temet Nosce',
  },
  en: {
    ex: 'EXAMPLE', kicker: 'Clothing brand', title: 'Temet Nosce',
    p: 'Streetwear with a premium positioning, released in exclusive drops.',
    drop: 'Next drop:', cta: 'Discover the brand', ph: 'Temet Nosce image',
  },
  de: {
    ex: 'BEISPIEL', kicker: 'Modemarke', title: 'Temet Nosce',
    p: 'Streetwear mit Premium-Anspruch, in exklusiven Drops.',
    drop: 'Nächster Drop:', cta: 'Die Marke entdecken', ph: 'Bild von Temet Nosce',
  },
  es: {
    ex: 'EJEMPLO', kicker: 'Marca de ropa', title: 'Temet Nosce',
    p: 'Streetwear con posicionamiento premium, en drops exclusivos.',
    drop: 'Próximo drop:', cta: 'Conocer la marca', ph: 'Imagen de Temet Nosce',
  },
  nl: {
    ex: 'VOORBEELD', kicker: 'Kledingmerk', title: 'Temet Nosce',
    p: 'Streetwear met een premium positionering, in exclusieve drops.',
    drop: 'Volgende drop:', cta: 'Ontdek het merk', ph: 'Beeld van Temet Nosce',
  },
  fr: {
    ex: 'EXEMPLE', kicker: 'Marque de vêtements', title: 'Temet Nosce',
    p: 'Du streetwear au positionnement premium, en drops exclusifs.',
    drop: 'Prochain drop :', cta: 'Découvrir la marque', ph: 'Image de Temet Nosce',
  },
};
const PH = '<span class="tn__ph">[A CARREGAR]</span>';

export function mount() {
  const el = document.createElement('section');
  el.className = 'tn has-ex';
  el.id = 'temet-nosce';
  el.dataset.section = 'temet-nosce';
  el.setAttribute('aria-labelledby', 'tn-h2');
  const img = DATA.temetNosce && DATA.temetNosce.imagem;
  el.innerHTML = `
    <span class="ex-seal" data-exemplo="temet-nosce" data-tn="ex"></span>
    <div class="container tn__in">
      <div class="tn__media" data-reveal>
        <span class="tn__orn" data-placeholder="flow-05" aria-hidden="true"><svg viewBox="-50 -50 100 100" focusable="false"><defs><linearGradient id="tn-chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--cl-chrome-hi)"/><stop offset=".38" style="stop-color:var(--cl-chrome-lo)"/><stop offset=".52" style="stop-color:var(--cl-chrome-hi)"/><stop offset=".7" style="stop-color:var(--cl-chrome-mid)"/><stop offset="1" style="stop-color:var(--cl-chrome-lo)"/></linearGradient></defs><path d="M0-48C3-14 14-3 48 0 14 3 3 14 0 48-3 14-14 3-48 0-14-3-3-14 0-48Z" fill="url(#tn-chrome)"/></svg></span>
        <div class="tn__pic">
          ${img
            ? `<img class="tn__img" src="${img}" width="1392" height="870" loading="lazy" decoding="async" alt="">`
            : `<div class="tn__vazio"><img class="tn__arch" src="/img/arco-gotico-branco-660.webp" width="660" height="1140" alt="" aria-hidden="true" loading="lazy" decoding="async">${PH}<span class="sr-only" data-tn="ph"></span></div>`}
        </div>
      </div>
      <div class="tn__txt" data-reveal>
        <p class="kicker" data-reveal-item>${orn('star')}<span data-tn="kicker"></span>${orn('star')}</p>
        <h2 id="tn-h2" class="gothic tn__h2" data-reveal-item><span data-tn="title"></span></h2>
        <p class="tn__p" data-reveal-item data-tn="p"></p>
        <p class="tn__drop" data-reveal-item><span data-tn="drop"></span> ${PH}</p>
        <a class="cl-button tn__cta" href="#temet-nosce" data-reveal-item><span class="cl-button__icon">${orn('star')}</span><span class="cl-button__text" data-tn="cta"></span></a>
      </div>
    </div>`;
  return el;
}

function render(el) {
  const tx = txOf(TX);
  el.querySelectorAll('[data-tn]').forEach((n) => { n.textContent = tx[n.dataset.tn]; });
}

export function init(el) {
  render(el);
  onLang(() => { render(el); ScrollTrigger.refresh(); });
  reveal(el);
}
