// Cartão de produto compartilhado (página /shop/ e ShopTeaser da home).
// Técnica emprestada do Shop Schwarzmaler (grade, textura, sombra em 2 camadas, hover que levanta); identidade do Camilo.
import { seal } from '../../lib/ornaments.js';
import { getLang } from '../../lib/i18n.js';
import DATA from '../../data/shop.json';

export const PRODUTOS = DATA.produtos || [];
export const CATS = ['prints', 'telas', 'quadros', 'roupas'];
const RECORTES = ['asa', 'lamina', 'espiral', 'estrela'];
export const TEM_PRECO = PRODUTOS.some((p) => typeof p.preco_brl === 'number');

export const TXC = {
  pt: { ex: 'EXEMPLO', soon: 'EM BREVE', aConf: 'Preço a confirmar', ver: 'Ver peça',
    cats: { tudo: 'Tudo', prints: 'Prints', telas: 'Telas', quadros: 'Quadros', roupas: 'Roupas' } },
  en: { ex: 'EXAMPLE', soon: 'SOON', aConf: 'Price to be confirmed', ver: 'View piece',
    cats: { tudo: 'All', prints: 'Prints', telas: 'Canvases', quadros: 'Framed', roupas: 'Apparel' } },
};
export const txc = () => TXC[getLang()] || TXC.pt;
export const nome = (p) => (getLang() === 'en' ? p.nome_en : p.nome_pt) || '[A CARREGAR]';

// Texto do cartão é preenchido por renderCards() (troca de idioma sem remontar).
export function cartao(p, { botao = true } = {}) {
  const rec = RECORTES[Math.max(0, PRODUTOS.indexOf(p)) % RECORTES.length];
  const midia = p.imagem
    ? `<img class="pcard__img" src="${p.imagem}" width="800" height="1000" loading="lazy" decoding="async" alt="">`
    : `<div class="pcard__vazio">${seal('CAMILO LETTER · FREEHAND · ', 'pcard__mark')}<span class="pcard__soon" data-c="soon"></span></div>`;
  const preco = typeof p.preco_brl === 'number'
    ? `<span data-brl="${p.preco_brl}"></span>` : '<span data-c="aConf"></span>';
  return `
    <li class="pcard" data-cat="${p.categoria}" data-id="${p.id}">
      <article class="pcard__in" aria-labelledby="pc-n-${p.id}">
        <div class="pcard__pic">${midia}
          <img class="pcard__orn" src="/img/cyber/${rec}.webp" width="120" height="120" loading="lazy" decoding="async" alt="">
          ${p.marca ? `<span class="pcard__marca" lang="la">${p.marca.toUpperCase()}</span>` : ''}
          ${p.exemplo ? `<span class="ex-seal" data-exemplo="shop-${p.id}" data-c="ex"></span>` : ''}
        </div>
        <div class="pcard__body">
          <p class="cap pcard__cat" data-c-cat="${p.categoria}"></p>
          <h3 class="pcard__name" id="pc-n-${p.id}" data-c-nome></h3>
          <p class="pcard__price">${preco}</p>
          ${botao ? `<button type="button" class="pcard__open" data-open="${p.id}"><span data-c="ver"></span><span class="sr-only" data-c-nome></span></button>` : ''}
        </div>
      </article>
    </li>`;
}

export function renderCards(root) {
  const t = txc();
  root.querySelectorAll('[data-c]').forEach((n) => { n.textContent = t[n.dataset.c]; });
  root.querySelectorAll('[data-c-cat]').forEach((n) => { n.textContent = t.cats[n.dataset.cCat]; });
  root.querySelectorAll('.pcard').forEach((li) => {
    const p = PRODUTOS.find((x) => x.id === li.dataset.id);
    li.querySelectorAll('[data-c-nome]').forEach((n) => { n.textContent = (n.classList.contains('sr-only') ? ': ' : '') + nome(p); });
  });
}
