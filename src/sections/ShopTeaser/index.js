import '../Shop/shop.css';
import './teaser.css';
import { orn } from '../../lib/ornaments.js';
import { getLang, onLang, txOf } from '../../lib/i18n.js';
import { reveal, gsap, reducedMotion } from '../../lib/smooth.js';
import { parallax } from '../_fatiaE/cyber.js';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';
import { PRODUTOS, CATS, cartao, renderCards } from '../Shop/cards.js';

// ShopTeaser da home (§4.1): 4 peças em linha deslocada (1 por categoria), "SHOP" vazado atrás, botão para /shop/.
// id="shop" mantido para a âncora "Shop" do Nav continuar funcionando.
const TX = {
  pt: { kicker: 'Shop', intro: 'Prints, telas, quadros e roupas.', nota: 'Peças em preparação. O pedido é feito pelo formulário.', cta: 'Ver o shop' },
  en: { kicker: 'Shop', intro: 'Prints, canvases, framed art and apparel.', nota: 'Pieces in preparation. Orders go through the form.', cta: 'Visit the shop' },
  de: { kicker: 'Shop', intro: 'Prints, Leinwände, gerahmte Bilder und Kleidung.', nota: 'Artikel in Vorbereitung. Bestellungen laufen über das Formular.', cta: 'Zum Shop' },
  es: { kicker: 'Shop', intro: 'Prints, lienzos, cuadros y ropa.', nota: 'Piezas en preparación. El pedido se hace por el formulario.', cta: 'Ver el shop' },
  nl: { kicker: 'Shop', intro: 'Prints, doeken, ingelijste werken en kleding.', nota: 'Items in voorbereiding. Bestellen gaat via het formulier.', cta: 'Naar de shop' },
  fr: { kicker: 'Shop', intro: 'Prints, toiles, tableaux et vêtements.', nota: 'Pièces en préparation. La commande passe par le formulaire.', cta: 'Voir le shop' },
};
const PECAS = CATS.map((c) => PRODUTOS.find((p) => p.categoria === c)).filter(Boolean).slice(0, 4);
const href = () => `/shop/?lang=${getLang()}`;

export function mount() {
  const el = document.createElement('section');
  el.className = 'steaser';
  el.id = 'shop';
  el.dataset.section = 'shop';
  el.setAttribute('aria-labelledby', 'steaser-h2');
  el.innerHTML = `
    <span class="steaser__word vazada" aria-hidden="true">SHOP</span>
    <img class="steaser__brutal" data-flutua src="/img/cyber/brutal.webp" alt="" aria-hidden="true" loading="lazy" decoding="async">
    ${videoTag('e-obj steaser__espinho', '/video/espinhoV-giro.webm', '/img/espinhoV-giro-poster.webp', { depth: '.15', w: 406, h: 720 })}
    <div class="container steaser__in">
      <header class="steaser__head" data-reveal>
        <p class="kicker" data-reveal-item>${orn('star')}<span data-t="kicker"></span>${orn('star')}</p>
        <h2 id="steaser-h2" class="gothic h2 e-h2 steaser__h2" data-reveal-item><span>Shop</span></h2>
        <p class="steaser__lead" data-reveal-item data-t="intro"></p>
        <p class="steaser__nota" data-reveal-item data-t="nota"></p>
        <a class="cl-button steaser__cta" data-shop-href href="${href()}"><span class="cl-button__icon">${orn('star')}</span><span class="cl-button__text" data-t="cta"></span></a>
      </header>
      <ul class="steaser__row" data-reveal>${PECAS.map((p) => cartao(p, { botao: false }).replace('class="pcard"', 'class="pcard" data-reveal-item')).join('')}</ul>
    </div>`;
  return el;
}

function render(el) {
  const t = txOf(TX);
  el.querySelectorAll('[data-t]').forEach((n) => { n.textContent = t[n.dataset.t]; });
  el.querySelector('[data-shop-href]').href = href();
  renderCards(el);
}

export function init(el) {
  // Fatia J: flutuação leve do objeto chrome (y ±12px, yoyo ~7 s, só transform). Parada em movimento reduzido.
  if (!reducedMotion) el.querySelectorAll('[data-flutua]').forEach((n) => gsap.fromTo(n, { y: -12 }, { y: 12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true }));

  render(el);
  onLang(() => render(el));
  reveal(el);
  parallax(el); // espinho em V (data-depth .15)
  el.querySelectorAll('video').forEach(videoFundo);
  if (!reducedMotion) { // parallax .15 do brutal (só transform)
    gsap.fromTo(el.querySelector('.steaser__brutal'), { yPercent: -7.5 }, { yPercent: 7.5, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
}
