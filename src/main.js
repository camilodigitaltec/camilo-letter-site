import './styles/tokens.css';
import './styles/theme-dark.css'; // repaginação 03/11: tema "Chrome Gothic" (design/REPAGINACAO-2026-11-03.md)
import './styles/base.css';
import { ScrollTrigger } from './lib/smooth.js';
import { apply } from './lib/i18n.js';
import { mountSprite } from './lib/ornaments.js';
import { montarEspiral } from './lib/espiral.js'; // fatia L
import { montarCtaFixa } from './lib/ctaFixa.js'; // 04/11: ORÇAMENTO fixo (vidro)

import * as Loader from './sections/Loader/index.js'; // fatia A: loader (montado antes de tudo)
import * as Nav from './sections/Nav/index.js';
import * as Hero from './sections/Hero/index.js';
import * as Datas from './sections/Datas/index.js';
import * as Orcamento from './sections/Orcamento/index.js';
import * as Rodape from './sections/Rodape/index.js';
// Fatias seguintes (F2/F3/F4) importam aqui, na mesma ordem do DESIGN.md:
import * as QuemSou from './sections/QuemSou/index.js';        // F2 · #quem-sou
import * as Sessoes from './sections/Sessoes/index.js';        // F2 · #sessoes
import * as Portfolio from './sections/Portfolio/index.js';    // F3 · #portfolio
import * as ShopTeaser from './sections/ShopTeaser/index.js'; // fatia C: teaser; página em /shop/
import { divisor } from './sections/Divisor/index.js'; // 04/11: divisores com vídeo (anel e logo)
import './styles/escala.css'; // 06/11: varredura de escala (pedido 20261106-camilo-letter-site-1)
import './styles/mobile-r2.css'; // 06/11: rodada 2 mobile, itens 1-9 (pedido 20261106-camilo-letter-site-1)
const DivisorAnel = divisor({ id: 'divisor-anel', cls: 'divisor--anel', video: '/video/anel-neon.webm', mp4: '/video/anel-neon.mp4', poster: '/img/anel-neon-poster.webp', w: 1080, h: 608 });
// 04/11 12h (revisão do Camilo): a logo girando passa a ser o arquivo novo "Metallic liquid chrome sculpture (NOVO)" (New wave).
const DivisorLogo = divisor({ id: 'divisor-logo', cls: 'divisor--logo', video: '/video/logo-liquida.webm', mp4: '/video/logo-liquida.mp4', poster: '/img/logo-liquida-poster.webp', w: 1280, h: 720 });
// v2 (fatia E, 03/11): Temet Nosce saiu da home; produtos Temet ficam no /shop/ (categoria Roupas). Pasta mantida.

Loader.iniciar();
const app = document.getElementById('app');
const main = document.createElement('main');
main.id = 'conteudo';
main.tabIndex = -1;

// Ordem das seções (DESIGN §4/§11): nav, hero, datas, orçamento, quem sou, sessões, portfólio, shop, rodapé.
const SECOES_MAIN = [
  Hero,
  Datas,
  DivisorAnel,  // 04/11: anel "Dark Lettering" entre Agenda e Orçamento
  Orcamento,
  QuemSou,      // F2
  Sessoes,      // F2
  DivisorLogo,  // 04/11: logo chrome girando antes do Portfólio
  Portfolio,    // F3
  ShopTeaser,   // fatia C (era Shop)
];

mountSprite();
const nav = Nav.mount();
app.append(nav.el);
const montadas = SECOES_MAIN.map((S) => { const el = S.mount(); main.append(el); return [S, el]; });
app.append(main);
const rodape = Rodape.mount();
app.append(rodape);
nav.extra.forEach((x) => document.body.append(x));

apply();
montadas.forEach(([S, el]) => S.init(el));
Rodape.init(rodape);
montarEspiral(); // fatia L: após o rodapé montado (fade)
montarCtaFixa(); // 04/11
// 04/11 (Camilo: "a página está muito lisa"): grão fixo por cima de tudo, bem leve. Tile de 512 px, sem blend/filter.
const grao = document.createElement('div'); grao.className = 'grao-pagina'; grao.setAttribute('aria-hidden', 'true'); document.body.append(grao);
Nav.init(nav.el); // por último: depende das âncoras e do rodapé já montados

document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
