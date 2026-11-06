// Idioma da home: PT padrão; EN por ?lang=en ou pelo seletor. Memória em localStorage['cl-lang'].
// Um idioma por vez na tela. Termos fixos sem tradução: Camilo Letter, Dark Ornamental, Dark Letter, freehand, guest spot.

const DICT = {
  pt: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: tatuagem freehand em Dark Ornamental e Dark Letter. Guest spots na Alemanha, Bélgica, Holanda e Espanha. Peça seu orçamento.',
    skip: 'Pular para o conteúdo',
    'nav.aria': 'Navegação principal',
    'nav.home': 'Camilo Letter, voltar ao início',
    'nav.datas': 'Datas',
    'nav.sessoes': 'Sessões',
    'nav.portfolio': 'Portfólio',
    'nav.shop': 'Shop',
    'nav.cta': 'Orçamento',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Menu do site',
    'lang.aria': 'Idioma',
    'lang.pt': 'Português',
    'lang.en': 'Inglês',
    'cta.main': 'Peça seu orçamento',
    'cta.fixa': 'Orçamento',
    'hero.text': 'Freehand direto no corpo, em Dark Ornamental e Dark Letter. Nesta temporada, em guest spots pela Europa.',
    'hero.alt': 'Tatuagem Dark Ornamental no pescoço e no peito, em preto e branco',
    'hero.next': 'Próxima parada',
    'hero.vbClasse': 's.',
    'hero.vbDef': 'Letras góticas em preto sólido, desenhadas à mão livre direto no corpo e encaixadas na anatomia.',
    'hero.all': 'Ver todas as datas ↓',
    'hero.countries': 'Alemanha · Bélgica · Holanda · Espanha',
    'datas.over': 'Próximas datas',
    'datas.title': 'Agenda',
    'datas.text': 'O orçamento é feito pelo formulário, e a data é combinada depois da aprovação.',
    'datas.list': 'Datas da temporada',
    'datas.tag': 'Próxima parada',
    'datas.done': 'Encerrado',
    'datas.from': 'A partir de',
    'datas.to': 'a',
    'datas.brazil': 'Brasil',
    'datas.brazilText': 'Agenda reabre pelo formulário',
    'datas.brazilLink': 'Pedir orçamento →',
    'datas.note': 'Vagas limitadas.',
    'datas.insta': '{h} no Instagram (abre em nova aba)',
    'orc.kicker': 'Próximo passo',
    'orc.title': 'Orçamento',
    'orc.text': 'Você me conta a ideia pelo formulário: o que quer tatuar, em que parte do corpo, o tamanho aproximado e as referências.',
    'orc.quem1': 'Seu passo', 'orc.quem2': 'Minha resposta', 'orc.quem3': 'Reserva da data', 'orc.quem4': 'Sessão',
    'orc.p2t': 'Eu leio o pedido e respondo com o valor, o tempo de sessão e as datas possíveis.',
    'orc.p4t': 'Com o sinal confirmado, a data fica marcada. Os últimos detalhes a gente alinha antes da sessão, e o desenho nasce na pele, à mão livre.',
    'orc.sub': 'Resposta pelo WhatsApp.',
    'selo.conf': 'A CONFIRMAR',
    'orc.p1': 'Formulário', 'orc.p2': 'Resposta', 'orc.p3': 'Sinal', 'orc.p4': 'Data',
    'orc.p3t': 'Para garantir a data, um sinal. Valor e forma de pagamento: [A CARREGAR].',
    'orc.passos': 'Como funciona o orçamento',
    'selo.ex': 'EXEMPLO',
    'loader': 'Carregando',
    'orc.cta': 'Peça seu orçamento →',
    'foot.aria': 'Links do rodapé',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Orçamento',
    'foot.priv': 'Privacidade',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
  },
  en: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: freehand tattoos in Dark Ornamental and Dark Letter. Guest spots in Germany, Belgium, the Netherlands and Spain. Get a quote.',
    skip: 'Skip to content',
    'nav.aria': 'Main navigation',
    'nav.home': 'Camilo Letter, back to top',
    'nav.datas': 'Dates',
    'nav.sessoes': 'Sessions',
    'nav.portfolio': 'Portfolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Quote',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Site menu',
    'lang.aria': 'Language',
    'lang.pt': 'Portuguese',
    'lang.en': 'English',
    'cta.main': 'Get a quote',
    'cta.fixa': 'Get a quote',
    'hero.text': 'Freehand drawn straight onto the body, in Dark Ornamental and Dark Letter. This season, on guest spots across Europe.',
    'hero.alt': 'Dark Ornamental tattoo on the neck and chest, in black and white',
    'hero.next': 'Next stop',
    'hero.vbClasse': 'n.',
    'hero.vbDef': 'Gothic letters in solid black, drawn freehand straight onto the body and fitted to the anatomy.',
    'hero.all': 'See all dates ↓',
    'hero.countries': 'Germany · Belgium · Netherlands · Spain',
    'datas.over': 'Upcoming dates',
    'datas.title': 'Dates',
    'datas.text': 'Quotes are handled through the form, and the date is set once approved.',
    'datas.list': 'Season dates',
    'datas.tag': 'Next stop',
    'datas.done': 'Done',
    'datas.from': 'From',
    'datas.to': 'to',
    'datas.brazil': 'Brazil',
    'datas.brazilText': 'Quote requests reopen through the form',
    'datas.brazilLink': 'Request a quote →',
    'datas.note': 'Limited spots.',
    'datas.insta': '{h} on Instagram (opens in a new tab)',
    'orc.kicker': 'Next step',
    'orc.title': 'Quote',
    'orc.text': 'Tell me the idea through the form: what you want tattooed, where on the body, the approximate size and your references.',
    'orc.quem1': 'Your step', 'orc.quem2': 'My reply', 'orc.quem3': 'Booking the date', 'orc.quem4': 'Session',
    'orc.p2t': 'I read your request and reply with the price, the session length and the available dates.',
    'orc.p4t': 'Once the deposit is confirmed, your date is set. We align the last details before the session, and the design is born on the skin, freehand.',
    'orc.sub': 'You’ll get a reply on WhatsApp.',
    'selo.conf': 'TO CONFIRM',
    'orc.p1': 'Form', 'orc.p2': 'Reply', 'orc.p3': 'Deposit', 'orc.p4': 'Date',
    'orc.p3t': 'A deposit secures your date. Amount and payment method: [TO LOAD].',
    'orc.passos': 'How the quote works',
    'selo.ex': 'EXAMPLE',
    'loader': 'Loading',
    'orc.cta': 'Get a quote →',
    'foot.aria': 'Footer links',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Quote',
    'foot.priv': 'Privacy',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  },
};

const KEY = 'cl-lang';
const ouvintes = new Set();

function inicial() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'pt' || q === 'en') { guardar(q); return q; }
  try { const m = localStorage.getItem(KEY); if (m === 'pt' || m === 'en') return m; } catch { /* sem storage */ }
  return 'pt';
}
function guardar(l) { try { localStorage.setItem(KEY, l); } catch { /* sem storage */ } }

let lang = inicial();

export const getLang = () => lang;
export const t = (k, vars) => {
  let s = DICT[lang][k] ?? DICT.pt[k] ?? k;
  if (vars && typeof s === 'string') for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
  return s;
};
export const ctaHref = () => `/orcamento/?lang=${lang}`;
export const onLang = (fn) => { ouvintes.add(fn); return () => ouvintes.delete(fn); };

// Aplica textos estáticos marcados no DOM: data-i18n (texto), data-i18n-aria (aria-label), data-i18n-alt, data-cta (href).
export function apply(root = document) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.desc'));
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', t(el.dataset.i18nAlt)));
  root.querySelectorAll('[data-cta]').forEach((el) => el.setAttribute('href', ctaHref()));
}

export function setLang(l) {
  if (l !== 'pt' && l !== 'en' || l === lang) return;
  lang = l;
  guardar(l);
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  apply();
  ouvintes.forEach((fn) => fn(lang));
}

// "29 OUT – 05 NOV": o traço é desenhado (span.cl-dash aria-hidden) e o leitor de tela ouve "a"/"to".
export function dateRange(inicio, fim) {
  const m = DICT[lang].months;
  const [, mi, di] = inicio.split('-');
  const dash = `<span class="cl-dash" aria-hidden="true"></span><span class="sr-only"> ${t('datas.to')} </span>`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fim)) return `${t('datas.from')} ${di} ${m[+mi - 1]}`;
  const [, mf, df] = fim.split('-');
  return mi === mf ? `${di}${dash}${df} ${m[+mf - 1]}` : `${di} ${m[+mi - 1]}${dash}${df} ${m[+mf - 1]}`;
}
