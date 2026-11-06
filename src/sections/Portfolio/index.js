import './portfolio.css';
import dados from '../../data/portfolio.json';
import { orn } from '../../lib/ornaments.js';
import { getLang, onLang } from '../../lib/i18n.js';
import { gsap, ScrollTrigger, reducedMotion, reveal, lenis } from '../../lib/smooth.js';
import { TXT, ESTILO } from './textos.js';
import { borrar } from '../../lib/borrar.js';
import { parallax } from '../_fatiaE/cyber.js';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';

// Portfólio filtrável · DESIGN §5.7. Filtros combinam (E); um ativo por grupo; contagem facetada por opção.
// Cartões ficam montados (as imagens não recarregam); o filtro só alterna `hidden` + fade curto (transform/opacity).

const PECAS = dados.pecas;
const TOTAL = PECAS.length;
const CORPOS = dados._leia.corpo;
const ESTILOS = dados._leia.estilo;
const FAIXAS = ['1', '2-3', '4-5', '6+'];
const GRUPOS = [
  { key: 'sessoes', label: 'gSessoes', all: 'todas', opts: FAIXAS },
  { key: 'corpo', label: 'gCorpo', all: 'todos', opts: CORPOS },
  { key: 'estilo', label: 'gEstilo', all: 'todos', opts: ESTILOS },
];

const tx = () => TXT[getLang()] || TXT.pt;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// sessoes: null = [A CARREGAR]; número (1, 3, 7...) ou faixa já escrita ("2-3").
function faixa(s) {
  if (s === null || s === undefined || s === '') return null;
  if (FAIXAS.includes(String(s))) return String(s);
  const n = Number(s);
  if (!Number.isFinite(n) || n < 1) return null;
  return n === 1 ? '1' : n <= 3 ? '2-3' : n <= 5 ? '4-5' : '6+';
}
const valor = (p, key) => (key === 'sessoes' ? faixa(p.sessoes) : p[key]);

const estado = { sessoes: null, corpo: null, estilo: null };
const casa = (p, f, ignorar) => GRUPOS.every((g) => g.key === ignorar || f[g.key] === null || valor(p, g.key) === f[g.key]);
const visiveis = () => PECAS.filter((p) => casa(p, estado));
const contar = (key, opt) => PECAS.filter((p) => casa(p, estado, key) && (opt === null || valor(p, key) === opt)).length;

const rotulo = (key, opt) => {
  const T = tx();
  if (opt === null) return T[GRUPOS.find((g) => g.key === key).all];
  if (key === 'corpo') return T.corpo[opt] || opt;
  if (key === 'estilo') return ESTILO[opt] || opt;
  return T.sessoes[opt] || opt;
};

const BUSSOLA = `<span class="orn pf__compass" aria-hidden="true"><svg viewBox="-50 -50 100 100" fill="none" focusable="false"><path d="M0-48 5-5 48 0 5 5 0 48-5 5-48 0-5-5Z" fill="currentColor"/><circle r="13" stroke="currentColor" stroke-width="4"/></svg></span>`;
const ARABESCO = `<svg class="pf__arab" viewBox="190 95 710 250" fill="none" aria-hidden="true" focusable="false"><path d="M229.7,273.9 C196.8,197.7 249.6,115.5 302.4,150.7 C343.5,180.1 302.4,221.1 273.1,197.7 M229.7,273.9 C208.5,309.1 255.5,332.6 314.1,312.1 M850.3,209.4 C889.1,156.6 842.1,97.9 783.5,130.2 C748.3,153.7 783.5,191.8 806.9,168.3 M850.3,209.4 C883.2,262.2 853.9,323.8 801.1,332.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="273.1" cy="197.7" r="4.4" fill="currentColor"/><circle cx="314.1" cy="312.1" r="4.4" fill="currentColor"/><circle cx="806.9" cy="168.3" r="4.4" fill="currentColor"/><circle cx="801.1" cy="332.6" r="4.4" fill="currentColor"/></svg>`;

function termos(alvo, partes, sep) {
  alvo.replaceChildren();
  partes.forEach((t, i) => {
    if (i) alvo.append(sep);
    const sp = document.createElement('span');
    sp.className = 'pf__nw';
    sp.textContent = t;
    alvo.append(sp);
  });
}

export function mount() {
  const el = document.createElement('section');
  el.className = 'pf';
  el.id = 'portfolio';
  el.dataset.section = 'portfolio';
  el.setAttribute('aria-labelledby', 'pf-h2');

  const grupos = GRUPOS.map((g) => `
    <div class="pf__grupo" role="group" aria-labelledby="pf-g-${g.key}">
      <p class="pf__glabel" id="pf-g-${g.key}" data-pf-glabel="${g.key}"></p>
      <div class="pf__chips">
        ${[null, ...g.opts].map((o) => `<button type="button" class="pf__chip" data-g="${g.key}" data-o="${o ?? ''}" aria-pressed="${o === null}"><span class="pf__chip-t"></span><span class="pf__chip-n" aria-hidden="true"></span></button>`).join('')}
      </div>
    </div>`).join('');

  const cards = PECAS.map((p) => `
    <li class="pf__item" data-id="${esc(p.id)}">
      <button type="button" class="pf__card" data-open="${esc(p.id)}">
        <span class="pf__mat"><img src="${esc(p.src600)}" srcset="${esc(p.src600)} 600w, ${esc(p.src)} 1200w" sizes="(min-width:1024px) 366px, 46vw" width="600" height="750" loading="lazy" decoding="async" alt=""></span>
      </button>
      <p class="cap pf__cap1"></p>
      <p class="pf__cap2"></p>
      <i class="pf__fil" aria-hidden="true"></i>
    </li>`).join('');

  el.innerHTML = `
    <span class="vazada pf__vz" aria-hidden="true">PORTFÓLIO</span>
    <div class="pf__in container">
      <header class="pf__head" data-reveal>
        <img class="e-obj pf__tri" data-flutua src="/img/cyber/tridente.webp" width="386" height="884" alt="" aria-hidden="true" loading="lazy" decoding="async" data-depth=".08">
        <div class="pf__title">${BUSSOLA}<h2 id="pf-h2" class="gothic h2 e-h2 pf__h2"><span data-pf="title"></span></h2>${BUSSOLA}</div>
        <p class="cap pf__total" data-pf="total"></p>
      </header>
      <div class="pf__filtros" role="group" data-pf-aria="filtros" data-reveal>${grupos}</div>
      <div class="pf__status">
        <p class="pf__mostrando" aria-live="polite" aria-atomic="true" data-pf="mostrando"></p>
        <button type="button" class="tlink pf__limpar" data-pf="limpar" data-limpar hidden></button>
      </div>
      <ul class="pf__grid" data-pf-aria="lista">${cards}</ul>
      <div class="pf__vazio" data-vazio hidden>
        ${orn('star', 'pf__vazio-orn')}
        <p class="pf__vazio-t" data-vazio-t></p>
        <p class="pf__vazio-sub cap" data-vazio-sub hidden></p>
        <button type="button" class="tlink" data-pf="limpar" data-limpar-vazio></button>
      </div>
    </div>
    <dialog class="pf__dlg" data-dlg>
      <div class="pf__dlg-in">
        <button type="button" class="pf__dlg-x" data-fechar><span aria-hidden="true">×</span><span class="sr-only" data-pf="fechar"></span></button>
        <img class="pf__dlg-img" alt="" width="1200" height="1500" decoding="async" data-dlg-img>
        <p class="cap pf__dlg-cap" data-dlg-cap></p>
      </div>
    </dialog>`;
  return el;
}

function textos(el) {
  const T = tx();
  const en = getLang() === 'en';
  el.querySelectorAll('[data-pf]').forEach((n) => {
    const k = n.dataset.pf;
    if (k === 'total') n.textContent = T.total(TOTAL);
    else if (typeof T[k] === 'string') n.textContent = T[k];
  });
  el.querySelectorAll('[data-pf-aria]').forEach((n) => n.setAttribute('aria-label', T[n.dataset.pfAria]));
  el.querySelectorAll('[data-pf-glabel]').forEach((n) => { n.textContent = T[GRUPOS.find((g) => g.key === n.dataset.pfGlabel).label]; });
  el.querySelector('[data-dlg]').setAttribute('aria-label', T.dialog);
  PECAS.forEach((p) => {
    const li = el.querySelector(`.pf__item[data-id="${p.id}"]`);
    const alt = en ? p.alt_en : p.alt_pt;
    li.querySelector('img').alt = alt;
    li.querySelector('.pf__card').setAttribute('aria-label', T.ampliar(alt));
    // Termos inteiros (sem quebra no meio): cada termo em span nowrap; a linha só quebra entre termos.
    termos(li.querySelector('.pf__cap1'), [T.corpo[p.corpo] || p.corpo, ESTILO[p.estilo] || p.estilo], ' · ');
    const f = faixa(p.sessoes);
    const c2 = f === null ? T.sessoesNull : T.sessoesN(f);
    const k = c2.indexOf(': ');
    termos(li.querySelector('.pf__cap2'), k < 0 ? [c2] : [c2.slice(0, k + 1), c2.slice(k + 2)], ' ');
  });
}

function chips(el) {
  const T = tx();
  el.querySelectorAll('.pf__chip').forEach((b) => {
    const key = b.dataset.g;
    const opt = b.dataset.o === '' ? null : b.dataset.o;
    const n = contar(key, opt);
    const r = rotulo(key, opt);
    b.querySelector('.pf__chip-t').textContent = r;
    b.querySelector('.pf__chip-n').textContent = String(n);
    b.setAttribute('aria-label', T.chipAria(r, n));
    b.setAttribute('aria-pressed', String(estado[key] === opt));
    b.classList.toggle('is-zero', n === 0);
  });
}

function status(el, lista) {
  const T = tx();
  const ativo = GRUPOS.some((g) => estado[g.key] !== null);
  el.querySelector('[data-pf="mostrando"]').textContent = T.mostrando(lista.length, TOTAL);
  el.querySelector('[data-limpar]').hidden = !ativo;
  const vazio = el.querySelector('[data-vazio]');
  vazio.hidden = lista.length > 0;
  el.querySelector('.pf__grid').hidden = lista.length === 0;
  if (!lista.length) {
    // Sessões ativo e nenhuma peça com nº registrado = a frase de registro em andamento (verdade enquanto [A CARREGAR]).
    const semRegistro = estado.sessoes !== null && PECAS.every((p) => faixa(p.sessoes) === null);
    el.querySelector('[data-vazio-t]').textContent = semRegistro ? T.vazioSessoes : T.vazio;
    const sub = el.querySelector('[data-vazio-sub]');
    sub.hidden = !semRegistro;
    sub.textContent = T.vazioSessoesSub;
  }
}

function aplicar(el, animar) {
  const lista = visiveis();
  const ids = new Set(lista.map((p) => p.id));
  const itens = [...el.querySelectorAll('.pf__item')];
  chips(el);
  const trocar = () => {
    itens.forEach((li) => { li.hidden = !ids.has(li.dataset.id); });
    status(el, lista);
    ScrollTrigger.refresh();
  };
  if (!animar || reducedMotion) { trocar(); return; }
  const antes = itens.filter((li) => !li.hidden);
  gsap.killTweensOf(itens);
  // Contagem atualiza na hora; os cartões saem (120 ms) e entram (240 ms, stagger 30 ms, máx. 12).
  el.querySelector('[data-pf="mostrando"]').textContent = tx().mostrando(lista.length, TOTAL);
  const entrar = () => {
    trocar();
    const novos = itens.filter((li) => !li.hidden);
    if (!novos.length) return;
    gsap.fromTo(novos, { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: 0.24, ease: 'power2.out',
      stagger: (i) => Math.min(i, 11) * 0.03, clearProps: 'transform',
    });
  };
  if (!antes.length) { entrar(); return; }
  gsap.to(antes, { opacity: 0, duration: 0.12, ease: 'power1.out', onComplete: entrar });
}

function dialogo(el) {
  const dlg = el.querySelector('[data-dlg]');
  const img = dlg.querySelector('[data-dlg-img]');
  const cap = dlg.querySelector('[data-dlg-cap]');
  let origem = null;
  el.querySelector('.pf__grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (!b || typeof dlg.showModal !== 'function') return;
    const p = PECAS.find((x) => x.id === b.dataset.open);
    const li = b.closest('.pf__item');
    origem = b;
    img.src = p.src;
    img.alt = getLang() === 'en' ? p.alt_en : p.alt_pt;
    cap.textContent = `${li.querySelector('.pf__cap1').textContent} · ${li.querySelector('.pf__cap2').textContent}`;
    lenis?.stop();
    dlg.showModal();
    dlg.querySelector('[data-fechar]').focus();
    if (!reducedMotion) gsap.fromTo(dlg.querySelector('.pf__dlg-in'), { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform' });
  });
  dlg.querySelector('[data-fechar]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clique no fundo
  dlg.addEventListener('close', () => { lenis?.start(); origem?.focus({ preventScroll: true }); origem = null; });
}

// 04/11: a escultura acompanha a tela enquanto a seção rola (emula sticky, que o overflow hidden do .pf impede):
// y vai de 0 até (altura da seção − altura do vídeo − folga), em scrub, só transform. Reduzido: fica parada no topo.
function seguirEscultura(el) {
  const esc = el.querySelector('.pf__esc');
  if (!esc || reducedMotion) return;
  gsap.fromTo(esc, { y: 0 }, {
    y: () => Math.max(0, el.offsetHeight - esc.offsetHeight - window.innerHeight * 0.28), ease: 'none',
    scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
  });
}

export function init(el) {
  // Fatia J: flutuação leve do objeto chrome (y ±12px, yoyo ~7 s, só transform). Parada em movimento reduzido.
  if (!reducedMotion) el.querySelectorAll('[data-flutua]').forEach((n) => gsap.fromTo(n, { y: -12 }, { y: 12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true }));

  // 04/11 02h: a escultura chrome saiu de trás das fotos (poluía); virou o divisor antes do Portfólio (sections/Divisor).
  textos(el);
  aplicar(el, false);

  el.querySelector('.pf__filtros').addEventListener('click', (e) => {
    const b = e.target.closest('.pf__chip');
    if (!b) return;
    const opt = b.dataset.o === '' ? null : b.dataset.o;
    if (estado[b.dataset.g] === opt) return;
    estado[b.dataset.g] = opt;
    aplicar(el, true);
  });
  const limpar = (e) => {
    GRUPOS.forEach((g) => { estado[g.key] = null; });
    const doVazio = e.currentTarget.hasAttribute('data-limpar-vazio');
    const veioDoLimpar = e.currentTarget.hasAttribute('data-limpar');
    aplicar(el, true);
    // O botão some depois de limpar: o foco vai para o primeiro chip (TODAS), sem se perder.
    if (doVazio || veioDoLimpar) el.querySelector('.pf__chip').focus({ preventScroll: true });
  };
  el.querySelectorAll('[data-limpar], [data-limpar-vazio]').forEach((b) => b.addEventListener('click', limpar));

  dialogo(el);
  onLang(() => { textos(el); chips(el); status(el, visiveis()); });

  reveal(el);
  borrar(el.querySelector('.pf__h2'));
  parallax(el);
  if (reducedMotion) return;
  const grid = el.querySelector('.pf__grid');
  const itens = [...grid.querySelectorAll('.pf__item')];
  gsap.set(itens, { opacity: 0, y: 24 });
  ScrollTrigger.create({
    trigger: grid, start: 'top 80%', once: true,
    onEnter: () => gsap.to(itens.filter((li) => !li.hidden), {
      opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
      stagger: (i) => Math.min(i, 7) * 0.06, clearProps: 'transform',
    }),
  });
}
