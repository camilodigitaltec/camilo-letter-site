// Entrada da página /shop/ (2ª entrada do Vite). Nav em modo página: "← Início" + seletor de idioma (6); Shop completo; Rodapé.
import './styles/tokens.css';
import './styles/theme-dark.css';
import './styles/base.css';
import './sections/Nav/nav.css';
import { ScrollTrigger } from './lib/smooth.js';
import { apply, getLang, onLang, langSwitcherHTML, initLangSwitcher } from './lib/i18n.js';
import { mountSprite } from './lib/ornaments.js';
import * as Shop from './sections/Shop/index.js';
import * as Rodape from './sections/Rodape/index.js';
import './styles/escala.css'; // 06/11: varredura de escala (pedido 20261106-camilo-letter-site-1)

const META = {
  pt: { title: 'Shop · Camilo Letter', desc: 'Shop do Camilo Letter: prints, telas, quadros e roupas.', voltar: '← Início', voltarAria: 'Voltar ao início do site' },
  en: { title: 'Shop · Camilo Letter', desc: 'Camilo Letter shop: prints, canvases, framed art and apparel.', voltar: '← Home', voltarAria: 'Back to the home page' },
  de: { title: 'Shop · Camilo Letter', desc: 'Shop von Camilo Letter: Prints, Leinwände, gerahmte Bilder und Kleidung.', voltar: '← Start', voltarAria: 'Zurück zur Startseite' },
  es: { title: 'Shop · Camilo Letter', desc: 'Shop de Camilo Letter: prints, lienzos, cuadros y ropa.', voltar: '← Inicio', voltarAria: 'Volver al inicio del sitio' },
  nl: { title: 'Shop · Camilo Letter', desc: 'Shop van Camilo Letter: prints, doeken, ingelijste werken en kleding.', voltar: '← Home', voltarAria: 'Terug naar de homepage' },
  fr: { title: 'Shop · Camilo Letter', desc: 'Shop de Camilo Letter : prints, toiles, tableaux et vêtements.', voltar: '← Accueil', voltarAria: 'Retour à l’accueil du site' },
};

function navPagina() {
  const el = document.createElement('header');
  el.className = 'nav nav--pagina';
  el.dataset.section = 'nav';
  el.innerHTML = `
    <div class="nav__in">
      <a class="nav__brand" data-voltar href="/"><b data-m="voltar"></b><span>Camilo Letter</span></a>
      <div class="nav__r">
        ${langSwitcherHTML('lang-lista-shop')}
      </div>
    </div>
    <span class="nav__rule" aria-hidden="true"></span>`;
  return el;
}

function aplicarMeta(nav) {
  const m = META[getLang()] || META.en;
  document.title = m.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', m.desc);
  nav.querySelector('[data-m="voltar"]').textContent = m.voltar;
  const a = nav.querySelector('[data-voltar]');
  a.href = `/?lang=${getLang()}`;
  a.setAttribute('aria-label', m.voltarAria);
}

mountSprite();
const app = document.getElementById('app');
const nav = navPagina();
const main = document.createElement('main');
main.id = 'conteudo';
main.tabIndex = -1;
const shop = Shop.mount();
main.append(shop);
const rodape = Rodape.mount();
app.append(nav, main, rodape);

apply(); // textos comuns (nav/rodapé) e lang do <html>; depois o título próprio da página
aplicarMeta(nav);
initLangSwitcher(nav);
onLang(() => aplicarMeta(nav));
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
Shop.init(shop);
Rodape.init(rodape);

document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
