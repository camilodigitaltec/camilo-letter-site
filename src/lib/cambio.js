// Câmbio do Shop (lógica do shopsagaz). Preço-base sempre em BRL; USD/EUR são referência.
// Fonte: Frankfurter (BCE). Cache em localStorage com carimbo de tempo (12 h). Nunca taxa inventada:
// sem resposta válida da API e sem cache utilizável, quem chama recebe erro e volta para BRL.

const URLS = [
  'https://api.frankfurter.dev/v1/latest?base=BRL&symbols=USD,EUR',
  'https://api.frankfurter.app/latest?from=BRL&to=USD,EUR', // fallback
];
const K_TAXAS = 'cl-cambio';
const K_MOEDA = 'cl-moeda';
export const TTL_MS = 12 * 60 * 60 * 1000;          // cache "fresco": não chama a API
const VELHO_MAX_MS = 7 * 24 * 60 * 60 * 1000;       // cache vencido só serve se a API falhar (data aparece na nota)
const TIMEOUT_MS = 5000;
export const MOEDAS = ['BRL', 'USD', 'EUR'];

const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* modo privado: segue sem memória */ } },
};

export const moedaSalva = () => { const m = ls.get(K_MOEDA); return MOEDAS.includes(m) ? m : 'BRL'; };
export const salvarMoeda = (m) => { if (MOEDAS.includes(m)) ls.set(K_MOEDA, m); };

const taxaOk = (n) => typeof n === 'number' && Number.isFinite(n) && n > 0;
function validar(j) {
  if (!j || !j.rates || !taxaOk(j.rates.USD) || !taxaOk(j.rates.EUR) || typeof j.date !== 'string') return null;
  if (j.base && j.base !== 'BRL') return null;
  return { rates: { USD: j.rates.USD, EUR: j.rates.EUR }, date: j.date };
}

// Cache: { ts, rates, date }. Retorna também a idade para decidir fresco/vencido.
export function lerCache() {
  let c = null;
  try { c = JSON.parse(ls.get(K_TAXAS) || 'null'); } catch { c = null; }
  const v = c && typeof c.ts === 'number' ? validar(c) : null;
  if (!v) return null;
  return { ...v, ts: c.ts, idade: Date.now() - c.ts, fonte: 'cache' };
}

async function buscar(url) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, { signal: ac.signal, headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const v = validar(await r.json());
    if (!v) throw new Error('resposta sem taxas USD/EUR válidas');
    return v;
  } catch (e) {
    throw new Error(e.name === 'AbortError' ? `tempo esgotado (${TIMEOUT_MS / 1000} s)` : e.message);
  } finally {
    clearTimeout(timer);
  }
}

let emCurso = null;
// Taxas BRL→USD/EUR: cache fresco (0 request) → API (2 URLs) → cache vencido (≤ 7 dias) → erro.
export function obterTaxas({ forcar = false } = {}) {
  const c = lerCache();
  if (!forcar && c && c.idade < TTL_MS) return Promise.resolve(c);
  if (emCurso) return emCurso;
  emCurso = (async () => {
    const motivos = [];
    for (const url of URLS) {
      try {
        const v = await buscar(url);
        const ts = Date.now();
        ls.set(K_TAXAS, JSON.stringify({ ts, ...v }));
        return { ...v, ts, idade: 0, fonte: 'api' };
      } catch (e) {
        motivos.push(`${new URL(url).host}: ${e.message}`);
      }
    }
    if (c && c.idade < VELHO_MAX_MS) {
      console.warn(`[cambio] API indisponível (${motivos.join('; ')}); usando cache de ${c.date}.`);
      return { ...c, fonte: 'cache-vencido' };
    }
    console.warn(`[cambio] câmbio indisponível, preços em BRL. Motivo: ${motivos.join('; ')}`);
    throw new Error(motivos.join('; '));
  })().finally(() => { emCurso = null; });
  return emCurso;
}

const LOCALE = { pt: 'pt-BR', en: 'en-GB', de: 'de-DE', es: 'es-ES', nl: 'nl-NL', fr: 'fr-BE' };

// Valor em BRL convertido e formatado. Acima de 100 sem centavos. Convertido leva "≈".
export function formatarPreco(brl, moeda, taxas, lang = 'pt') {
  const loc = LOCALE[lang] || LOCALE.pt;
  const conv = moeda === 'BRL' ? brl : brl * taxas.rates[moeda];
  const dig = conv >= 100 ? 0 : 2;
  const txt = new Intl.NumberFormat(loc, {
    style: 'currency', currency: moeda, minimumFractionDigits: dig, maximumFractionDigits: dig,
  }).format(dig === 0 ? Math.round(conv) : conv);
  return moeda === 'BRL' ? txt : `≈ ${txt}`;
}

// Data da cotação (AAAA-MM-DD da API) no idioma da tela, sem deslocamento de fuso.
export function formatarData(iso, lang = 'pt') {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(LOCALE[lang] || LOCALE.pt, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}
