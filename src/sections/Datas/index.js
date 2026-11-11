import './datas.css';
import { orn } from '../../lib/ornaments.js';
import { t, getLang, onLang, ctaHref, dateRange, pick } from '../../lib/i18n.js';
import { agenda } from '../../lib/agenda.js';
import { gsap, ScrollTrigger, reducedMotion, reveal, isDesktop } from '../../lib/smooth.js';

import { borrar } from '../../lib/borrar.js';
import { parallax } from '../_fatiaE/cyber.js';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';

// 04/11 (Camilo, voz): a Agenda PARA na tela (pin) com a escultura girando à esquerda; só a coluna dos países sobe,
// até a lista acabar, e aí a página segue. Sem canvas/quadrado (o placeholder flow-04 saiu). O vídeo do espinho
// já começa cortado aos 2 s (arquivo re-encodado), por causa do piscar do início.

// 11/11 (Camilo): contagem regressiva da abertura da agenda do Brasil na linha 05. Mesma data de assets/config.js (BRASIL_ABRE_EM).
const BRASIL_ABRE_EM = Date.parse('2026-11-12T12:00:00-03:00');
const p2 = (n) => String(n).padStart(2, '0');
function cdBrasil() {
  const falta = BRASIL_ABRE_EM - Date.now();
  const s = Math.floor(falta / 1000);
  const rot = falta > 0 ? t('datas.brazilAbre') : t('datas.brazilText');
  const num = falta > 0 ? `${Math.floor(s / 86400)}d ${p2(Math.floor((s % 86400) / 3600))}h ${p2(Math.floor((s % 3600) / 60))}m ${p2(s % 60)}s` : '';
  document.querySelectorAll('[data-br-cd]').forEach((e) => {
    let a = e.querySelector('[data-br-l]'); let b = e.querySelector('[data-br-n]');
    if (!a || !b) { e.innerHTML = '<span data-br-l></span><span class="row__cd" data-br-n></span>'; a = e.firstChild; b = e.lastChild; }
    if (a.textContent !== rot) a.textContent = rot;
    if (b.textContent !== num) b.textContent = num;
  });
}
if (BRASIL_ABRE_EM > Date.now()) setInterval(cdBrasil, 1000);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function mount() {
  const el = document.createElement('section');
  el.className = 'datas';
  el.id = 'datas';
  el.dataset.section = 'datas';
  el.setAttribute('aria-labelledby', 'datas-h2');
  el.innerHTML = `
    <span class="vazada datas__vz" aria-hidden="true">AGENDA</span>
    <div class="container datas__top">
      <div class="datas__l" data-reveal>
        <p class="cap datas__over">${orn('star')}<span data-i18n="datas.over"></span>${orn('star')}</p>
        <h2 id="datas-h2" class="gothic h2 e-h2 datas__h2"><span data-i18n="datas.title"></span></h2>
        <p class="datas__txt" data-i18n="datas.text"></p>
        <a class="cl-button datas__cta" data-cta href="${ctaHref()}"><span class="cl-button__icon">${orn('star')}</span><span class="cl-button__text" data-i18n="cta.main"></span></a>
      </div>
    </div>
      <div class="datas__in" data-pin>
        <img class="datas__obj--escultura" src="/img/cyber/teia-neogotica.webp" width="736" height="1308" alt="" aria-hidden="true" decoding="async">
        <span class="datas__sombra" aria-hidden="true"></span>
        <div class="datas__scene">
          ${videoTag('datas__esp', '/video/espinhoV-giro.webm', '/img/espinhoV-giro-poster.webp', { w: 406, h: 720 })}
        </div>
        <div class="datas__r" data-janela>
          <div class="datas__rolo" data-rolo>
            <span class="rule2" aria-hidden="true"></span>
            <ol class="dl" data-i18n-aria="datas.list" data-dl></ol>
            <span class="rule2" aria-hidden="true"></span>
            <p class="datas__note" data-i18n="datas.note"></p>
          </div>
        </div>
      </div>`;
  return el;
}

function render(el) {
  const linhas = agenda().map((d, i) => {
    const h = esc(d.estudio);
    const tag = d.proxima
      ? `<span class="cap tag">${orn('orbit')}<span>✦ ${esc(t('datas.tag'))}</span></span>`
      : d.encerrada ? `<span class="cap tag tag--done">${esc(t('datas.done'))}</span>` : '';
    return `<li class="row${d.encerrada ? ' is-done' : ''}${d.proxima ? ' is-next' : ''}">
      <i class="row__rule" aria-hidden="true"></i>
      <div class="row__a"><p class="cap row__k"><span class="row__n">${String(i + 1).padStart(2, '0')}</span>${tag}</p><p class="gothic row__p${pick(d, 'pais').length > 11 ? ' is-longo' : ''}"><span class="row__pt">${esc(pick(d, 'pais'))}</span><span class="row__psh" aria-hidden="true">${esc(pick(d, 'pais'))}</span></p><p class="row__dt">${dateRange(d.inicio, d.fim)}</p></div>
      <div class="row__m"><p class="cap row__city">${esc(pick(d, 'cidade'))}<span class="row__cp"> · ${esc(pick(d, 'pais'))}</span></p><a class="row__st" href="https://instagram.com/${h}" target="_blank" rel="noopener" aria-label="${esc(t('datas.insta', { h: '@' + d.estudio }))}"><b>@</b>${h}</a></div>
    </li>`;
  }).join('');
  const brasil = `<li class="row row--br">
      <div class="row__a"><p class="cap row__k"><span class="row__n">05</span></p><p class="gothic row__p"><span class="row__pt">${esc(t('datas.brazil'))}</span><span class="row__psh" aria-hidden="true">${esc(t('datas.brazil'))}</span></p></div>
      <div class="row__mid"><p class="cap row__city" data-br-cd>${esc(t('datas.brazilText'))}</p><a class="tlink" data-cta-br href="${ctaHref()}&destino=brasil">${esc(t('datas.brazilLink'))}</a></div>
    </li>`;
  el.querySelector('[data-dl]').innerHTML = linhas + brasil;
  cdBrasil();
}

// Desktop: a dupla escultura + lista fica presa na tela e só o rolo da lista sobe (scrub), com cada linha entrando em
// stagger; a página destrava quando o rolo chega ao fim. Celular / movimento reduzido: fluxo normal, sem pin.
let pinTl = null;
function pinAgenda(el) {
  pinTl?.scrollTrigger?.kill(); pinTl?.kill(); pinTl = null;
  const alvo = el.querySelector('[data-pin]');
  const janela = el.querySelector('[data-janela]');
  const rolo = el.querySelector('[data-rolo]');
  const rows = [...rolo.querySelectorAll('.row')];
  gsap.set([rolo, ...rows.flatMap((r) => [...r.querySelectorAll(':scope > div')]), ...rows.map((r) => r.querySelector('.row__rule')).filter(Boolean)], { clearProps: 'all' });
  if (reducedMotion || !isDesktop()) { el.classList.remove('is-pin'); return; }
  el.classList.add('is-pin');
  const curso = () => Math.max(0, rolo.scrollHeight - janela.clientHeight);
  pinTl = gsap.timeline({
    scrollTrigger: {
      trigger: alvo, pin: true, pinSpacing: true, scrub: 0.4, anticipatePin: 1, invalidateOnRefresh: true,
      start: 'top top+=88px', // abaixo do nav fixo (72 px)
      end: () => '+=' + Math.round(curso() + window.innerHeight * 0.35),
    },
  });
  const total = rows.length;
  rows.forEach((r, i) => {
    if (i === 0) return; // 1ª linha sempre visível (antes e durante o pin); as outras entram conforme o rolo sobe
    const regra = r.querySelector('.row__rule');
    const at = 0.04 + ((i - 1) / Math.max(1, total - 1)) * 0.62;
    if (regra) pinTl.fromTo(regra, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.18 }, at);
    pinTl.fromTo(r.querySelectorAll(':scope > div'), { opacity: 0, y: 32 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.22 }, at);
  });
  pinTl.fromTo(rolo, { y: 0 }, { y: () => -curso(), ease: 'none', duration: 1 }, 0);
}

export function init(el) {
  render(el);
  onLang(() => { render(el); pinAgenda(el); ScrollTrigger.refresh(); });
  reveal(el);
  borrar(el.querySelector('.datas__h2'));
  parallax(el);
  // Fatia I: morcego chrome flutua (±12 px, 7 s, yoyo); parallax usa yPercent, então os dois somam.
  if (!reducedMotion) gsap.fromTo(el.querySelector('[data-flutua]'), { y: -12 }, { y: 12, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  // 05/11 (Camilo): "RESERVA-11 deve ficar estático na área designada" — a teia não flutua mais (o flutuar de ±9 px de
  // 15h50 saiu daqui); ela só entra e sai com o fade, travada no meio da tela.
  pinAgenda(el);
  let desk = isDesktop();
  window.addEventListener('resize', () => { if (isDesktop() !== desk) { desk = isDesktop(); pinAgenda(el); ScrollTrigger.refresh(); } });
  // Fatia M: escultura em V de espinhos girando (vídeo alpha); a única foto do site fica no Quem sou.
  videoFundo(el.querySelector('.datas__esp'));
}
