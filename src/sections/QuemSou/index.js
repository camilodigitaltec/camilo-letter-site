import './quemsou.css';
import { orn, seal } from '../../lib/ornaments.js';
import { getLang, onLang } from '../../lib/i18n.js';
import { gsap, ScrollTrigger, reducedMotion, reveal } from '../../lib/smooth.js';
import { borrar } from '../../lib/borrar.js';
import { parallax } from '../_fatiaE/cyber.js';
import { laminas } from '../../lib/laminas.js';

// Quem sou · DESIGN §5.5. Textos desta seção ficam aqui (não no dicionário geral, para não colidir com outras fatias).
// Fatos: apresentação do Workshop (pdf_p2_0.jpeg), passados para a 1ª pessoa. A CONFIRMAR em A-SUBSTITUIR.md.
const TX = {
  pt: {
    kicker: 'Dark Ornamental × Dark Letter',
    title: 'Quem sou', tA: 'Quem', tB: 'sou',
    p1: 'Sou tatuador freehand: desenho direto no corpo, sem decalque, entre o Dark Ornamental e o Dark Letter.',
    p2: 'Nesta temporada estou em guest spot pela Europa: Alemanha, Bélgica, Holanda e Espanha. Anos de carreira, países e estúdios:',
    conf: '[A CARREGAR]',
    ex: 'EXEMPLO',
    ph: 'História e processo nas palavras do Camilo',
    alt: 'Retrato de Camilo Letter em duotone vermelho',
    vb: 'desenho feito à mão livre, direto na pele, sem decalque.',
  },
  en: {
    kicker: 'Dark Ornamental × Dark Letter',
    title: 'About me', tA: 'About', tB: 'me',
    p1: 'I am a freehand tattoo artist: I draw straight onto the body, with no stencil, between Dark Ornamental and Dark Letter.',
    p2: 'This season I am on a guest spot tour across Europe: Germany, Belgium, the Netherlands and Spain. Years in the craft, countries and studios:',
    conf: '[A CARREGAR]',
    ex: 'EXAMPLE',
    ph: "Story and process in Camilo's own words",
    alt: 'Portrait of Camilo Letter in red duotone',
    vb: 'drawing done by hand, straight onto the skin, with no stencil.',
  },
};

export function mount() {
  const el = document.createElement('section');
  el.className = 'qs has-ex';
  el.id = 'quem-sou';
  el.dataset.section = 'quem-sou';
  el.setAttribute('aria-labelledby', 'qs-h2');
  el.innerHTML = `
    <span class="ex-seal" data-exemplo="quem-sou" data-qs="ex"></span>
    <div class="qs__in container">
      <figure class="qs__fig" data-reveal>
        <div class="qs__frame">
          <div class="qs__pic" data-qs-pic>
            <img class="qs__img" src="/img/story-retrato.webp" srcset="/img/story-retrato-600.webp 600w, /img/story-retrato.webp 1080w" sizes="(min-width:1024px) 48vh, 100vw" width="1080" height="1920" loading="lazy" decoding="async" alt="" data-qs="alt">
          </div>
          <span class="qs__st qs__st--l" aria-hidden="true">${orn('star')}</span>
          <span class="qs__st qs__st--r" aria-hidden="true">${orn('star')}</span>
        </div>
        ${seal('CAMILO LETTER · FREEHAND · DARK ORNAMENTAL · ', 'qs__seal')}
      </figure>
      <img class="e-obj qs__espinho" src="/img/cyber/espinhos-2k.webp" width="1600" height="918" alt="" aria-hidden="true" loading="lazy" decoding="async" data-depth=".12">
      <div class="qs__txt">
        <img class="qs__arch" src="/img/arco-gotico-branco-660.webp" width="660" height="1140" alt="" aria-hidden="true" loading="lazy" decoding="async">
        <div class="qs__body" data-reveal>
          <p class="verbete qs__vb" data-reveal-item><b>Freehand</b><i>/ˈfriː.hænd/</i> s. · <span data-qs="vb"></span></p>
          <p class="kicker" data-reveal-item>${orn('star')}<span data-qs="kicker"></span>${orn('star')}</p>
          <h2 id="qs-h2" class="gothic h2 e-h2 qs__h2" data-reveal-item><span data-qs="title"></span></h2>
          <p class="qs__p" data-reveal-item><span class="dropcap" aria-hidden="true" data-qs-cap></span><span aria-hidden="true" data-qs-rest></span><span class="sr-only" data-qs="p1"></span></p>
          <p class="qs__p" data-reveal-item><span data-qs="p2"></span> <span class="ph ph--inline" data-qs="conf"></span></p>
          <p class="qs__ph" data-reveal-item><span class="ph">[A CARREGAR]</span><span class="qs__phx" data-qs="ph"></span></p>
        </div>
      </div>
    </div>`;
  return el;
}

function render(el) {
  const tx = TX[getLang()] || TX.pt;
  el.querySelectorAll('[data-qs]').forEach((n) => {
    const k = n.dataset.qs;
    if (k === 'alt') n.setAttribute('alt', tx.alt);
    else if (k === 'kicker' && tx[k].includes(' × ')) {
      // r2c 06/11: quebra equilibrada no "×" (texto igual, só dois blocos sem quebra interna)
      const [a, b] = tx[k].split(' × ');
      n.innerHTML = '';
      const s1 = document.createElement('span'); s1.className = 'nw'; s1.textContent = a + ' ×';
      const s2 = document.createElement('span'); s2.className = 'nw'; s2.textContent = b;
      n.append(s1, ' ', s2);
    } else n.textContent = tx[k];
  });
  el.querySelector('[data-qs-cap]').textContent = tx.p1[0];
  el.querySelector('[data-qs-rest]').textContent = tx.p1.slice(1);
}

export function init(el) {
  render(el);
  onLang(() => { render(el); ScrollTrigger.refresh(); });
  reveal(el);
  borrar(el.querySelector('.qs__h2'));
  parallax(el);
  if (reducedMotion) return;
  // Fatia I: espinho flutua (±12 px, 8 s, yoyo); soma com o parallax (yPercent).
  gsap.fromTo(el.querySelector('.qs__espinho'), { y: -12 }, { y: 12, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  desfazer(el);
  // Selo: scrub leve −14° → −9° (DESIGN §6); nada gira mais de 15°.
  const selo = el.querySelector('.qs__seal');
  gsap.fromTo(selo, { rotation: -14 }, {
    rotation: -9, ease: 'none',
    scrollTrigger: { trigger: el.querySelector('.qs__fig'), start: 'top 85%', end: 'bottom 40%', scrub: true },
  });
  // Arco: deriva vertical sutil só no desktop.
  gsap.matchMedia().add('(min-width: 1024px)', () => {
    gsap.fromTo(el.querySelector('.qs__arch'), { y: -30 }, {
      y: 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

// Retrato se desfazendo: efeito em src/lib/laminas.js.
function desfazer(el) {
  const pic = el.querySelector('[data-qs-pic]');
  laminas(pic, { src: '/img/story-retrato.webp', img: pic.querySelector('.qs__img'),
    scrollTrigger: { trigger: el, start: 'center center', endTrigger: '#sessoes', end: 'top 30%' } });
}
