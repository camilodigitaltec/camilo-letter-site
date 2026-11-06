/* /orcamento v2 (06/11/2026). Formulário de uma página, PT/EN (o i18n do site só tem PT/EN).
   Ativo se CL_CONFIG.FORM_ATIVO === true OU (FORM_ATIVO_PREVIA === true e host de prévia: localhost/127.0.0.1/*.vercel.app).
   Envio: POST JSON para CL_CONFIG.WEBHOOK_URL. Sem URL válida ou com ?teste=1 = MODO DEMONSTRAÇÃO (nada sai do navegador).
   Payload: EKKO/dev/20261106-camilo-letter-hub-form-trafego-1/payload-form.md */
(function () {
  'use strict';
  var C = window.CL_CONFIG || {};
  var q = new URLSearchParams(location.search);
  var TESTE = q.get('teste') === '1';
  var PREVIA = /^(localhost|127\.0\.0\.1)$|\.vercel\.app$/.test(location.hostname);
  var ATIVO = C.FORM_ATIVO === true || (C.FORM_ATIVO_PREVIA === true && PREVIA) || TESTE;
  var URL_OK = typeof C.WEBHOOK_URL === 'string' && /^https:\/\//.test(C.WEBHOOK_URL);
  var DEMO = TESTE || !URL_OK;
  /* Em produção/prévia ativa sem URL https válida e fora de ?teste=1: nunca simular sucesso; formulário fica oculto. */
  if (ATIVO && !TESTE && !URL_OK) ATIVO = false;

  /* Cópia de src/data/datas.json (06/11). Atualizar junto quando a agenda mudar. */
  var DATAS = [
    { id: 'alemanha', pt: 'Frankenberg · Alemanha', en: 'Frankenberg · Germany', estudio: 'schwarzmaler_tattoo', inicio: '2026-10-29', fim: '2026-11-05' },
    { id: 'belgica', pt: 'Bruxelas · Bélgica', en: 'Brussels · Belgium', estudio: 'n13supply', inicio: '2026-11-06', fim: '2026-11-17' },
    { id: 'holanda', pt: 'Amsterdã · Holanda', en: 'Amsterdam · Netherlands', estudio: 'thefoxdenamsterdam', inicio: '2026-11-18', fim: '2026-11-23' },
    { id: 'espanha', pt: 'Barcelona · Espanha', en: 'Barcelona · Spain', estudio: 'bhorn.tattoo', inicio: '2026-11-24', fim: '' }
  ];
  var PARTES = [['pescoco', 'Pescoço', 'Neck'], ['braco', 'Braço', 'Arm'], ['antebraco', 'Antebraço', 'Forearm'], ['mao', 'Mão', 'Hand'],
    ['peito', 'Peito', 'Chest'], ['costas', 'Costas', 'Back'], ['costela', 'Costela', 'Ribs'], ['barriga', 'Barriga', 'Stomach'],
    ['coxa', 'Coxa', 'Thigh'], ['canela', 'Canela', 'Shin'], ['panturrilha', 'Panturrilha', 'Calf'], ['rosto_cabeca', 'Rosto / cabeça', 'Face / head'], ['outras', 'Outra área', 'Other area']];
  var TAMANHOS = [['p', 'Pequena · palma da mão', 'Small · palm-sized'], ['m', 'Média · parte da área', 'Medium · part of the area'], ['g', 'Grande · área inteira', 'Large · whole area'], ['nao_sei', 'Não sei', 'Not sure']];
  var ESTILOS = [['dark_ornamental', 'Dark Ornamental', 'Dark Ornamental'], ['dark_letter', 'Dark Letter', 'Dark Letter'], ['ambos', 'Os dois', 'Both']];

  var T = {
    pt: { voltar: '← Camilo Letter', kicker: 'Peça seu orçamento', bloco1: 'Quem é você', bloco2: 'O guest spot', bloco3: 'A tattoo', bloco4: 'Enviar', intro: 'Conte a ideia, escolha a cidade do guest spot e eu respondo com o orçamento.',
      offTitulo: 'Em preparação', offTexto: 'O formulário de orçamento volta em breve. Enquanto isso, fale comigo pelo Instagram.',
      nome: 'Nome', contato: 'Instagram ou e-mail', contatoDica: 'É por aqui que eu respondo.', contatoPh: '@seu.perfil · voce@email.com', cidade: 'Cidade do guest spot', parte: 'Parte do corpo',
      tamanho: 'Tamanho aproximado', estilo: 'Estilo', refs: 'Referências', opcional: '(opcional)', refsDica: 'Link de Pinterest, Drive ou post do Instagram.',
      mensagem: 'Sua ideia', consent: 'Autorizo o uso destes dados só para responder ao meu orçamento.', privacidade: 'Privacidade',
      enviar: 'Enviar pedido', enviando: 'Enviando…', obrigado: 'Pedido recebido', obrigadoTexto: 'Obrigado. Eu respondo pelo contato que você deixou.',
      escolha: 'Escolha…', encerrada: 'encerrado', aPartir: 'a partir de', naoSei: 'Ainda não sei a cidade',
      erObrig: 'Preencha este campo.', erContato: 'Use @perfil do Instagram ou um e-mail válido.', erEscolha: 'Escolha uma opção.', erUrl: 'Cole um link completo, começando com https://',
      erMsg: 'Conte a ideia em pelo menos 10 caracteres.', erConsent: 'Marque a autorização para enviar.', erEnvio: 'Não consegui enviar agora. Tente de novo ou fale pelo Instagram @camilo.letter.',
      erResumo: function (n) { return n + (n > 1 ? ' campos precisam de ajuste.' : ' campo precisa de ajuste.'); },
      faixa: 'MODO DEMONSTRAÇÃO · lead TESTE · nada é enviado', idioma: 'Idioma', meses: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'] },
    en: { voltar: '← Camilo Letter', kicker: 'Request a quote', bloco1: 'Who you are', bloco2: 'The guest spot', bloco3: 'The tattoo', bloco4: 'Send', intro: 'Tell me the idea, pick the guest spot city and I will reply with a quote.',
      offTitulo: 'Coming soon', offTexto: 'The quote form will be back soon. In the meantime, reach me on Instagram.',
      nome: 'Name', contato: 'Instagram or email', contatoDica: 'This is where I will reply.', contatoPh: '@your.handle · you@email.com', cidade: 'Guest spot city', parte: 'Body part',
      tamanho: 'Approximate size', estilo: 'Style', refs: 'References', opcional: '(optional)', refsDica: 'Pinterest, Drive or Instagram post link.',
      mensagem: 'Your idea', consent: 'I allow this data to be used only to reply to my quote.', privacidade: 'Privacy',
      enviar: 'Send request', enviando: 'Sending…', obrigado: 'Request received', obrigadoTexto: 'Thank you. I will reply through the contact you left.',
      escolha: 'Choose…', encerrada: 'closed', aPartir: 'from', naoSei: 'Not sure about the city yet',
      erObrig: 'Please fill in this field.', erContato: 'Use an Instagram @handle or a valid email.', erEscolha: 'Please choose an option.', erUrl: 'Paste a full link starting with https://',
      erMsg: 'Describe the idea in at least 10 characters.', erConsent: 'Tick the consent box to send.', erEnvio: 'Could not send right now. Try again or message @camilo.letter on Instagram.',
      erResumo: function (n) { return n + (n > 1 ? ' fields need attention.' : ' field needs attention.'); },
      faixa: 'DEMO MODE · TEST lead · nothing is sent', idioma: 'Language', meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] }
  };

  var $ = function (s) { return document.querySelector(s); };
  var lang = q.get('lang') === 'en' ? 'en' : (q.get('lang') === 'pt' ? 'pt' : (localStorage.getItem('cl-lang') === 'en' ? 'en' : 'pt'));
  var hoje = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

  function data(d) { var p = d.split('-'); return +p[2] + ' ' + T[lang].meses[+p[1] - 1]; }
  function faixaDatas(d) { return d.fim ? data(d.inicio) + ' – ' + data(d.fim) : T[lang].aPartir + ' ' + data(d.inicio); }

  function preencherSelect(sel, itens, valor) {
    sel.innerHTML = '';
    var o = new Option(T[lang].escolha, ''); sel.add(o);
    itens.forEach(function (it) { var op = new Option(it.t, it.v); if (it.dis) op.disabled = true; sel.add(op); });
    sel.value = valor || '';
  }
  function preencherOps(box, nome, itens) {
    var atual = (box.querySelector('input:checked') || {}).value;
    box.innerHTML = itens.map(function (it) {
      return '<label class="op"><input type="radio" name="' + nome + '" value="' + it[0] + '"' + (it[0] === atual ? ' checked' : '') + '><span>' + (lang === 'en' ? it[2] : it[1]) + '</span></label>';
    }).join('');
  }

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title = (lang === 'en' ? 'Quote' : 'Orçamento') + ' · Camilo Letter';
    document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (typeof t[k] === 'string') el.textContent = t[k]; });
    document.querySelectorAll('[data-ph]').forEach(function (el) { var k = el.getAttribute('data-ph'); if (typeof t[k] === 'string') el.placeholder = t[k]; });
    $('#voltar').href = '/?lang=' + lang;
    $('#idioma').setAttribute('aria-label', t.idioma);
    document.querySelectorAll('#idioma button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var cid = DATAS.map(function (d) {
      var enc = d.fim && hoje > d.fim;
      return { v: d.id, t: (lang === 'en' ? d.en : d.pt) + ' · ' + faixaDatas(d) + (enc ? ' (' + t.encerrada + ')' : ''), dis: enc };
    });
    cid.push({ v: 'nao_sei', t: t.naoSei });
    preencherSelect($('#f-cidade'), cid, $('#f-cidade').value);
    preencherSelect($('#f-parte'), PARTES.map(function (p) { return { v: p[0], t: lang === 'en' ? p[2] : p[1] }; }), $('#f-parte').value);
    preencherOps($('#ops-tamanho'), 'tamanho', TAMANHOS);
    preencherOps($('#ops-estilo'), 'estilo', ESTILOS);
    var f = $('#faixa'); if (DEMO && ATIVO) { f.hidden = false; f.textContent = t.faixa; } else f.hidden = true;
  }

  function marcar(el, cartao, erroEl, msg) {
    if (el) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (cartao) { if (msg) cartao.setAttribute('data-invalido', ''); else cartao.removeAttribute('data-invalido'); }
    erroEl.textContent = msg || '';
  }
  function radio(nome) { return (document.querySelector('input[name="' + nome + '"]:checked') || {}).value || ''; }

  function validar() {
    var t = T[lang], inval = [];
    function campo(sel, eSel, msg) { var el = $(sel); marcar(el, el.closest('.cartao'), $(eSel), msg); if (msg) inval.push(el); }
    var nome = $('#f-nome').value.trim(), contato = $('#f-contato').value.trim(), refs = $('#f-refs').value.trim(), msg = $('#f-msg').value.trim();
    campo('#f-nome', '#e-nome', nome.length < 2 ? t.erObrig : '');
    var ehEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contato), ehInsta = /^@?[A-Za-z0-9._]{2,30}$/.test(contato);
    campo('#f-contato', '#e-contato', !contato ? t.erObrig : (!ehEmail && !ehInsta ? t.erContato : ''));
    campo('#f-cidade', '#e-cidade', $('#f-cidade').value ? '' : t.erEscolha);
    campo('#f-parte', '#e-parte', $('#f-parte').value ? '' : t.erEscolha);
    ['tamanho', 'estilo'].forEach(function (n) {
      var g = $('#g-' + n), ok = !!radio(n);
      marcar(null, g, $('#e-' + n), ok ? '' : t.erEscolha);
      g.querySelectorAll('input').forEach(function (i) { i.setAttribute('aria-invalid', ok ? 'false' : 'true'); });
      if (!ok) inval.push(g.querySelector('input'));
    });
    campo('#f-refs', '#e-refs', refs && !/^https?:\/\/\S+\.\S+/.test(refs) ? t.erUrl : '');
    campo('#f-msg', '#e-msg', msg.length < 10 ? (msg ? t.erMsg : t.erObrig) : '');
    var c = $('#f-consent'); marcar(c, c.closest('.cartao'), $('#e-consent'), c.checked ? '' : t.erConsent); if (!c.checked) inval.push(c);
    return { inval: inval, contato: contato, ehEmail: ehEmail };
  }

  function payload(v) {
    var d = DATAS.filter(function (x) { return x.id === $('#f-cidade').value; })[0];
    var c = v.contato;
    return {
      versao: 'cl-form-2', origem: 'site-orcamento', teste: TESTE || DEMO, enviado_em: new Date().toISOString(), idioma: lang,
      nome: $('#f-nome').value.trim(),
      contato: { tipo: v.ehEmail ? 'email' : 'instagram', valor: v.ehEmail ? c.toLowerCase() : '@' + c.replace(/^@/, '') },
      guest_spot: d ? { id: d.id, cidade: d.pt.split(' · ')[0], cidade_en: d.en.split(' · ')[0], estudio: d.estudio, inicio: d.inicio, fim: d.fim || null }
                    : { id: 'nao_sei', cidade: null, cidade_en: null, estudio: null, inicio: null, fim: null },
      parte_corpo: $('#f-parte').value, tamanho: radio('tamanho'), estilo: radio('estilo'),
      referencias_url: $('#f-refs').value.trim() || null, mensagem: $('#f-msg').value.trim(),
      consentimento: { aceito: true, versao: C.CONSENTIMENTO_VERSAO || null },
      utm: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].reduce(function (o, k) { var x = q.get(k); if (x) o[k.slice(4)] = x; return o; }, {}),
      pagina: location.pathname, user_agent: navigator.userAgent.slice(0, 200)
    };
  }

  function concluir(p) {
    $('#form').hidden = true; $('.cab .intro').hidden = true; $('#fim').hidden = false;
    if (DEMO) { var b = $('#payload-box'); b.hidden = false; b.textContent = JSON.stringify(p, null, 2); }
    $('#h-fim').focus(); window.scrollTo(0, 0);
  }

  function enviar(ev) {
    ev.preventDefault();
    var t = T[lang]; $('#e-envio').textContent = '';
    if ($('#f-hp').value) return; // robô
    var v = validar();
    if (v.inval.length) { $('#anuncio').textContent = t.erResumo(v.inval.length); v.inval[0].focus(); return; }
    var p = payload(v);
    if (DEMO) { concluir(p); return; }
    var btn = $('#enviar'); btn.disabled = true; btn.querySelector('.cl-button__text').textContent = t.enviando;
    fetch(C.WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); concluir(p); })
      .catch(function () { $('#e-envio').textContent = t.erEnvio; })
      .then(function () { btn.disabled = false; btn.querySelector('.cl-button__text').textContent = t.enviar; });
  }

  document.querySelectorAll('#idioma button').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; try { localStorage.setItem('cl-lang', lang); } catch (e) {} render(); });
  });
  if (ATIVO) { $('#aviso-off').hidden = true; $('#form').hidden = false; $('#form').addEventListener('submit', enviar); }
  render();
})();
