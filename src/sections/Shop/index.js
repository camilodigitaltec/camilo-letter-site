import './shop.css';
import { orn } from '../../lib/ornaments.js';
import { getLang, onLang, ctaHref } from '../../lib/i18n.js';
import { reveal, ScrollTrigger, lenis } from '../../lib/smooth.js';
import { MOEDAS, moedaSalva, salvarMoeda, lerCache, obterTaxas, formatarPreco, formatarData, TTL_MS } from '../../lib/cambio.js';
import { PRODUTOS, CATS, TEM_PRECO, cartao, renderCards, txc, nome } from './cards.js';

// Shop como PÁGINA (/shop/) · repaginação 03/11 §4.1. Chips de categoria, grade 4/2/1, diálogo do produto.
// Seletor de moeda só existe quando houver preco_brl numérico (hoje nenhum). Sem checkout: pedido pelo formulário.
const TX = {
  pt: {
    kicker: 'Camilo Letter', title: 'Shop', intro: 'Prints, telas, quadros e roupas. Em breve.',
    filtro: 'Filtrar por categoria', gridAria: 'Peças do shop', vazio: 'Nenhuma peça nesta categoria ainda.',
    contagem: '{n} peças', tam: 'Tamanho / variante', desc: 'Descrição', fechar: 'Fechar',
    descTxt: '[A CARREGAR] Descrição da peça.', pedir: 'Pedir pelo formulário',
    pedirNota: 'Ainda sem compra on-line: o pedido é feito pelo formulário, e a resposta vem pelo WhatsApp.',
    moeda: 'Moeda', nomes: { BRL: 'Real', USD: 'Dólar americano', EUR: 'Euro' },
    loading: 'Atualizando câmbio…', erro: 'Câmbio indisponível agora. Preços em reais (BRL).',
    ref: 'Câmbio de referência: {d}.', refVelho: 'Câmbio de referência: {d} (última cotação salva).',
  },
  en: {
    kicker: 'Camilo Letter', title: 'Shop', intro: 'Prints, canvases, framed art and apparel. Coming soon.',
    filtro: 'Filter by category', gridAria: 'Shop pieces', vazio: 'No pieces in this category yet.',
    contagem: '{n} pieces', tam: 'Size / variant', desc: 'Description', fechar: 'Close',
    descTxt: '[A CARREGAR] Piece description.', pedir: 'Ask through the form',
    pedirNota: 'No online checkout yet: orders go through the form and the reply comes on WhatsApp.',
    moeda: 'Currency', nomes: { BRL: 'Brazilian real', USD: 'US dollar', EUR: 'Euro' },
    loading: 'Updating exchange rate…', erro: 'Exchange rate unavailable. Prices in BRL.',
    ref: 'Reference rate: {d}.', refVelho: 'Reference rate: {d} (last saved rate).',
  },
};
const tx = () => TX[getLang()] || TX.pt;
const FILTROS = ['tudo', ...CATS];

export function mount() {
  const el = document.createElement('section');
  el.className = 'shop';
  el.id = 'shop';
  el.dataset.section = 'shop';
  el.setAttribute('aria-labelledby', 'shop-h1');
  el.innerHTML = `
    <span class="shop__word vazada" aria-hidden="true">SHOP</span>
    <div class="container">
      <header class="shop__head" data-reveal>
        <div>
          <p class="kicker" data-reveal-item>${orn('star')}<span data-s="kicker"></span>${orn('star')}</p>
          <h1 id="shop-h1" class="gothic shop__h1" data-reveal-item><span data-s="title"></span></h1>
          <p class="shop__lead" data-reveal-item data-s="intro"></p>
        </div>
        ${TEM_PRECO ? `<div class="shop__cur">
          <p class="shop__lbl" id="sh-lbl" aria-hidden="true" data-s="moeda"></p>
          <div class="shop__seg" role="radiogroup" aria-labelledby="sh-lbl" data-seg>
            <span class="shop__ind" aria-hidden="true"></span>
            ${MOEDAS.map((m) => `<button type="button" role="radio" class="shop__opt" data-moeda="${m}" aria-checked="false" tabindex="-1"><span aria-hidden="true">${m}</span><span class="sr-only" data-s-moeda="${m}"></span></button>`).join('')}
          </div>
          <p class="shop__st" role="status" aria-live="polite" data-st></p>
        </div>` : ''}
      </header>
      <div class="shop__chips" role="group" data-s-aria="filtro">
        ${FILTROS.map((f) => `<button type="button" class="shop__chip cap" data-f="${f}" aria-pressed="${f === 'tudo'}"><span data-s-cat="${f}"></span></button>`).join('')}
        <p class="shop__count" role="status" aria-live="polite" data-count></p>
      </div>
      <ul class="shop__grid" data-s-aria="gridAria">${PRODUTOS.map((p) => cartao(p)).join('')}</ul>
      <p class="shop__empty" data-empty hidden data-s="vazio"></p>
      ${TEM_PRECO ? '<p class="shop__nota" data-ref></p>' : ''}
    </div>
    <dialog class="pdlg" aria-labelledby="pdlg-n">
      <div class="pdlg__in">
        <button type="button" class="pdlg__x" data-x><span aria-hidden="true">×</span><span class="sr-only" data-s="fechar"></span></button>
        <div class="pdlg__pic" data-dpic></div>
        <div class="pdlg__body">
          <p class="cap pdlg__cat" data-dcat></p>
          <h2 class="pdlg__name" id="pdlg-n" data-dnome></h2>
          <p class="pdlg__price" data-dpreco></p>
          <dl class="pdlg__dl">
            <dt class="cap" data-s="desc"></dt><dd data-s="descTxt"></dd>
            <dt class="cap" data-s="tam"></dt><dd data-dtam></dd>
          </dl>
          <a class="cl-button pdlg__cta" data-dcta href="${ctaHref()}"><span class="cl-button__icon">${orn('star')}</span><span class="cl-button__text" data-s="pedir"></span></a>
          <p class="pdlg__nota" data-s="pedirNota"></p>
        </div>
      </div>
    </dialog>`;
  return el;
}

const S = { moeda: 'BRL', taxas: null, estado: 'ok', filtro: 'tudo', atual: null };

function precoTxt(p) {
  if (typeof p.preco_brl !== 'number') return txc().aConf;
  return S.estado === 'loading' ? '…' : formatarPreco(p.preco_brl, S.moeda, S.taxas, getLang());
}

function preencher(el, p) {
  const d = el.querySelector('.pdlg');
  d.querySelector('[data-dpic]').innerHTML = (p.imagem
    ? `<img src="${p.imagem}" width="800" height="1000" alt="">`
    : `<div class="pcard__vazio"><span class="pcard__soon">${txc().soon}</span></div>`)
    + (p.exemplo ? `<span class="ex-seal">${txc().ex}</span>` : '')
    + (p.marca ? `<span class="pcard__marca">${p.marca.toUpperCase()}</span>` : '');
  d.querySelector('[data-dcat]').textContent = txc().cats[p.categoria];
  d.querySelector('[data-dnome]').textContent = nome(p);
  d.querySelector('[data-dpreco]').textContent = precoTxt(p);
  d.querySelector('[data-dtam]').textContent = p.tamanho || '[A CARREGAR]';
  d.querySelector('[data-dcta]').href = ctaHref();
}

function aplicarFiltro(el, f, hash = true) {
  if (!FILTROS.includes(f)) f = 'tudo';
  S.filtro = f;
  el.querySelectorAll('.shop__chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === f)));
  let n = 0;
  el.querySelectorAll('.pcard').forEach((li) => { const on = f === 'tudo' || li.dataset.cat === f; li.hidden = !on; if (on) n++; });
  el.querySelector('[data-empty]').hidden = n > 0;
  el.querySelector('[data-count]').textContent = tx().contagem.replace('{n}', n);
  if (hash) history.replaceState(history.state, '', location.pathname + location.search + (f === 'tudo' ? '' : `#${f}`));
  ScrollTrigger.refresh();
}

function renderTextos(el) {
  const t = tx(); const c = txc();
  el.querySelectorAll('[data-s]').forEach((n) => { n.textContent = t[n.dataset.s]; });
  el.querySelectorAll('[data-s-aria]').forEach((n) => n.setAttribute('aria-label', t[n.dataset.sAria]));
  el.querySelectorAll('[data-s-cat]').forEach((n) => { n.textContent = c.cats[n.dataset.sCat]; });
  el.querySelectorAll('[data-s-moeda]').forEach((n) => { n.textContent = t.nomes[n.dataset.sMoeda]; });
  renderCards(el);
  aplicarFiltro(el, S.filtro, false);
  if (S.atual) preencher(el, S.atual);
}

function renderPrecos(el) {
  if (!TEM_PRECO) return;
  const t = tx(); const lang = getLang();
  const seg = el.querySelector('[data-seg]'); const st = el.querySelector('[data-st]');
  el.querySelectorAll('.shop__opt').forEach((b, i) => {
    const on = b.dataset.moeda === S.moeda;
    b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
    if (on) seg.style.setProperty('--i', i);
  });
  el.querySelectorAll('[data-brl]').forEach((p) => { p.textContent = S.estado === 'loading' ? '…' : formatarPreco(+p.dataset.brl, S.moeda, S.taxas, lang); });
  st.textContent = S.estado === 'loading' ? t.loading : S.estado === 'erro' ? t.erro : '';
  el.querySelector('[data-ref]').textContent = S.taxas && S.moeda !== 'BRL'
    ? (S.taxas.idade > TTL_MS ? t.refVelho : t.ref).replace('{d}', formatarData(S.taxas.date, lang)) : '';
  if (S.atual) preencher(el, S.atual);
}

async function escolher(el, m) {
  if (m === 'BRL') { S.moeda = 'BRL'; S.estado = 'ok'; salvarMoeda('BRL'); renderPrecos(el); return; }
  S.moeda = m; S.estado = 'loading'; renderPrecos(el);
  try { S.taxas = await obterTaxas(); S.estado = 'ok'; salvarMoeda(m); }
  catch { S.moeda = 'BRL'; S.estado = 'erro'; salvarMoeda('BRL'); }
  renderPrecos(el);
}

export function init(el) {
  const c = lerCache(); if (c) S.taxas = c;
  const h = location.hash.slice(1);
  if (FILTROS.includes(h)) S.filtro = h;
  renderTextos(el); renderPrecos(el);
  if (TEM_PRECO) {
    const m0 = moedaSalva(); if (m0 !== 'BRL') escolher(el, m0);
    el.querySelector('[data-seg]').addEventListener('click', (e) => { const b = e.target.closest('.shop__opt'); if (b) escolher(el, b.dataset.moeda); });
  }
  el.querySelector('.shop__chips').addEventListener('click', (e) => { const b = e.target.closest('.shop__chip'); if (b) aplicarFiltro(el, b.dataset.f); });

  const dlg = el.querySelector('.pdlg');
  let origem = null;
  el.querySelector('.shop__grid').addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]'); if (!b) return;
    const p = PRODUTOS.find((x) => x.id === b.dataset.open); if (!p) return;
    origem = b; S.atual = p; preencher(el, p);
    dlg.showModal(); lenis?.stop();
    dlg.querySelector('[data-x]').focus();
  });
  dlg.querySelector('[data-x]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clique no fundo
  dlg.addEventListener('close', () => { S.atual = null; lenis?.start(); origem?.focus(); }); // Esc: fechamento nativo

  onLang(() => { renderTextos(el); renderPrecos(el); });
  reveal(el);
}
