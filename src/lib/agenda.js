import datas from '../data/datas.json';

// Hoje no fuso Europe/Berlin, como "AAAA-MM-DD". ?hoje=AAAA-MM-DD força a data (só em localhost, para QA).
export function hoje() {
  const q = new URLSearchParams(location.search).get('hoje');
  if (q && /^\d{4}-\d{2}-\d{2}$/.test(q) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return q;
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

const temFim = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d.fim);

// Cada parada com {encerrada, proxima}. Encerrada = hoje passou do fim. Barcelona sem fim nunca encerra.
export function agenda() {
  const h = hoje();
  const lista = datas.map((d) => ({ ...d, encerrada: temFim(d) && h > d.fim, proxima: false }));
  const prox = lista.find((d) => !d.encerrada);
  if (prox) prox.proxima = true;
  return lista;
}

export const proxima = () => agenda().find((d) => d.proxima) || null;
