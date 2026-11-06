import './nav.css';
import { orn } from '../../lib/ornaments.js';
import { getLang, setLang, onLang, ctaHref } from '../../lib/i18n.js';
import { reducedMotion, lenis } from '../../lib/smooth.js';

// Menu do celular (< 1024): disclosure com as mesmas âncoras + Orçamento.
// Fecha com Esc, toque fora, escolha de âncora, saída do foco e ao virar desktop. Lenis parado enquanto aberto.
function initMenu(el) {
  const btn = el.querySelector('.nav__menu');
  const painel = el.querySelector('#nav-painel');
  const veu = document.querySelector('.nav__veu');
  if (!btn || !painel) return;
  painel.querySelectorAll('[data-alvo]').forEach((li) => { li.hidden = !document.getElementById(li.dataset.alvo); });
  const html = document.documentElement;
  const aberto = () => btn.getAttribute('aria-expanded') === 'true';

  const abrir = () => {
    btn.setAttribute('aria-expanded', 'true');
    painel.hidden = false;
    if (veu) veu.hidden = false;
    html.classList.add('menu-aberto');
    lenis?.stop();
    painel.querySelector('a')?.focus();
  };
  const fechar = ({ foco = true } = {}) => {
    if (!aberto()) return;
    btn.setAttribute('aria-expanded', 'false');
    painel.hidden = true;
    if (veu) veu.hidden = true;
    html.classList.remove('menu-aberto');
    lenis?.start();
    if (foco) btn.focus();
  };

  btn.addEventListener('click', () => (aberto() ? fechar() : abrir()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aberto()) { e.preventDefault(); fechar(); } });
  // Toque fora (véu ou qualquer ponto fora do header)
  // (click, não pointerdown: o foco devolvido ao botão não é roubado pelo mousedown no véu)
  document.addEventListener('click', (e) => { if (aberto() && !el.contains(e.target)) fechar(); });
  // Âncora: fecha antes do clique chegar ao handler do smooth.js (navigateTo), que leva o foco à seção.
  painel.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) fechar({ foco: false }); });
  // Tab para fora do menu fecha sem roubar o foco
  el.addEventListener('focusout', (e) => { if (aberto() && e.relatedTarget && !el.contains(e.relatedTarget)) fechar({ foco: false }); });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) fechar({ foco: false }); });
}

// Âncoras do nav na ordem do DESIGN.md. Link cujo alvo ainda não existe (fatia futura) fica oculto.
const LINKS = [
  ['datas', 'nav.datas'],
  ['sessoes', 'nav.sessoes'],
  ['portfolio', 'nav.portfolio'],
  ['shop', 'nav.shop', '/shop/'], // página própria (fatia do Shop); fora do scroll-spy
];

export function mount() {
  const el = document.createElement('header');
  el.className = 'nav';
  el.dataset.section = 'nav';
  el.innerHTML = `
    <div class="nav__in">
      <a class="nav__brand" href="#" data-i18n-aria="nav.home">
        <b>Camilo Letter</b><span>Dark Ornamental × Dark Letter</span>
      </a>
      <nav class="nav__links" data-i18n-aria="nav.aria">
        <ul>${LINKS.map(([id, k, url]) => `<li${url ? '' : ` data-alvo="${id}"`}><a href="${url || `#${id}`}" data-i18n="${k}"></a></li>`).join('')}</ul>
      </nav>
      <div class="nav__r">
        <div class="lang" role="group" data-i18n-aria="lang.aria">
          <button type="button" data-lang="pt" data-i18n-aria="lang.pt">PT</button>
          <button type="button" data-lang="en" data-i18n-aria="lang.en">EN</button>
        </div>
        <a class="cl-button cl-button--s nav__cta" data-cta href="${ctaHref()}">
          <span class="cl-button__icon"></span><span class="cl-button__text" data-i18n="nav.cta"></span>
        </a>
        <button type="button" class="nav__menu" aria-expanded="false" aria-controls="nav-painel" data-i18n-aria="nav.menu">
          <span class="nav__menu-l" aria-hidden="true"></span><span class="nav__menu-l" aria-hidden="true"></span><span class="nav__menu-l" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <span class="nav__rule" aria-hidden="true"></span>
    <div class="nav__painel" id="nav-painel" hidden>
      <nav data-i18n-aria="nav.menuAria">
        <ul class="nav__plist">${LINKS.map(([id, k, url]) => `<li${url ? '' : ` data-alvo="${id}"`}><a href="${url || `#${id}`}">${orn('star')}<span data-i18n="${k}"></span></a></li>`).join('')}</ul>
        <span class="nav__pfilete" aria-hidden="true">${orn('filete-estrela')}</span>
        <a class="cl-button nav__pcta" data-cta href="${ctaHref()}">
          <span class="cl-button__icon"></span><span class="cl-button__text" data-i18n="nav.cta"></span>
        </a>
      </nav>
    </div>`;
  const veu = document.createElement('div');
  veu.className = 'nav__veu';
  veu.setAttribute('aria-hidden', 'true');
  veu.hidden = true;

  // Botão fixo do celular (< 1024)
  const fixo = document.createElement('a');
  fixo.className = 'cl-button cta-fixo';
  fixo.dataset.cta = '';
  fixo.href = ctaHref();
  fixo.setAttribute('aria-hidden', 'true');
  fixo.tabIndex = -1;
  fixo.innerHTML = `<span class="cl-button__icon"></span><span class="cl-button__text" data-i18n="cta.main"></span>`;
  return { el, extra: [fixo, veu] };
}

export function init(el) {
  // Seletor PT/EN
  const botoes = el.querySelectorAll('[data-lang]');
  const marcar = () => botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  botoes.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  marcar();
  onLang(marcar);

  // Links sem alvo ficam ocultos até a fatia existir
  el.querySelectorAll('[data-alvo]').forEach((li) => { li.hidden = !document.getElementById(li.dataset.alvo); });

  // Filete embaixo após 8 px de rolagem
  const onScroll = () => el.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Ativo = seção visível. Hero (#topo) em vista = nenhum link ativo.
  const links = [...el.querySelectorAll('.nav__links a[href^="#"]')];
  const secoes = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  const hero = document.getElementById('topo');
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => {
        if (e.target !== hero && a.getAttribute('href') === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((s) => io.observe(s));
  if (hero) io.observe(hero);
  // Seções sem link (Quem sou, Orçamento, rodapé): ao entrar no centro, nenhum link fica ativo.
  [document.getElementById('quem-sou'), document.getElementById('orcamento'), document.querySelector('[data-section="rodape"]')]
    .filter((s) => s && !secoes.includes(s)).forEach((s) => io.observe(s));

  initMenu(el);

  // Botão fixo: aparece quando o CTA do hero sai; some sobre o bloco Orçamento e o rodapé
  const fixo = document.querySelector('.cta-fixo');
  const heroCta = document.querySelector('[data-hero-cta]');
  const cobre = [document.getElementById('orcamento'), document.querySelector('[data-section="rodape"]')].filter(Boolean);
  if (!fixo) return;
  // Medido na rolagem (1 leitura por quadro): IntersectionObserver perde saltos grandes (ex.: voltar ao topo).
  let pendente = false; let ultimo = null;
  const atualizar = () => {
    pendente = false;
    const vh = window.innerHeight;
    const heroFora = heroCta ? heroCta.getBoundingClientRect().bottom < 0 : window.scrollY > vh;
    const sobre = cobre.some((c) => { const r = c.getBoundingClientRect(); return r.top < vh && r.bottom > 0; });
    const ver = heroFora && !sobre;
    if (ver === ultimo) return;
    ultimo = ver;
    fixo.classList.toggle('is-on', ver);
    fixo.setAttribute('aria-hidden', String(!ver));
    fixo.tabIndex = ver ? 0 : -1;
  };
  const agendar = () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } };
  window.addEventListener('scroll', agendar, { passive: true });
  window.addEventListener('resize', agendar);
  atualizar();
  if (reducedMotion) fixo.classList.add('is-static');
}
