/* Camilo Letter - form.js - maquina de telas do /orcamento (JS puro, sem framework).
   Modo demonstracao: sem WEBHOOK_URL real nada sai do navegador. Contrato do payload: payload.js (BLUEPRINT 2 + 6). */
(function () {
  "use strict";
  var CFG = window.CL_CONFIG || {};
  var I = window.CL_I18N, TT = I.T, AREAS = I.AREAS, ZD = I.D, VISTAS = I.VISTAS;
  var EST = window.CL_ESTIMATIVA, PAY = window.CL_PAYLOAD, UP = window.CL_UPLOAD;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svgIcon(id, cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    if (cls) s.setAttribute("class", cls);
    s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#" + id); s.appendChild(u); return s;
  }
  function isPh(v) { return !v || String(v).indexOf("[A CARREGAR]") >= 0; }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }

  // ---------- Ambiente ----------
  var params = new URLSearchParams(location.search);
  var host = location.hostname;
  var LOCAL = PAY.hostLocal(host);
  var webhook = CFG.WEBHOOK_URL;
  if (LOCAL && params.get("webhook")) {
    try { var wu = new URL(params.get("webhook")); if (/^https?:$/.test(wu.protocol)) webhook = wu.href; } catch (e) { /* ignora */ }
  }
  var DEMO = isPh(webhook);
  var STORAGE_OK = !isPh(CFG.SUPABASE_URL) && !isPh(CFG.SUPABASE_ANON_KEY);
  var MOSTRA_EST = !!(EST.mostrarEstimativaAoCliente || (LOCAL && params.get("estimativa") === "1"));
  var TESTE1 = params.get("teste") === "1";
  var T0 = Date.now();
  var REDUZ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Estado ----------
  var S = {
    lang: "pt", step: 0, editando: false,
    nome: "", ddi: "+55", ddiTocado: false, num: "", whatsapp: "", conf: "", confirmado: false,
    email: "", parte: "", tipo: "", ideia: "", refs: [], local: [], pais: "", cidade: "",
    sel: {}, vista: "frente", listaModo: false, tamanho: "", consent: false,
    leadId: PAY.uuid4(), burned: { referencias: {}, local: {} },
    enviando: false, enviado: false, erros: {}, ultimo: null
  };
  var UPL = {
    refs: { pasta: "referencias", step: 8 },
    local: { pasta: "local", step: 9 }
  };
  var fila = Promise.resolve();

  var qlang = (params.get("lang") || "").toLowerCase();
  if (qlang === "pt" || qlang === "en") S.lang = qlang;
  else S.lang = /^pt/i.test(navigator.language || "") ? "pt" : "en";
  S.ddi = S.lang === "pt" ? "+55" : "+49";

  // ---------- Flag FORM_ATIVO (config.js) ----------
  // false: mostra so o aviso estatico "em preparacao" (idioma atual), form fica oculto e nada e iniciado/enviado.
  if (CFG.FORM_ATIVO !== true) {
    var mostraAviso = function () {
      document.documentElement.lang = TT[S.lang].htmlLang;
      document.title = TT[S.lang].titulo;
      $$("[data-aviso]").forEach(function (b) { b.hidden = b.getAttribute("data-aviso") !== S.lang; });
      $$("#idioma button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === S.lang)); });
    };
    $("#idioma").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-lang]") : null;
      if (b) { S.lang = b.getAttribute("data-lang"); mostraAviso(); }
    });
    mostraAviso();
    return;
  }
  $("#aviso-off").hidden = true;
  $("#form").hidden = false;

  function t(k) { var v = TT[S.lang][k]; return v == null ? k : v; }
  function sec(n) { return $('.passo[data-step="' + n + '"]'); }

  // ---------- Teste / faixa ----------
  function nomeAtual() { var f = $("#f-nome"); return f ? f.value : S.nome; }
  function ehTeste() { return PAY.ehTeste(nomeAtual(), TESTE1, host); }
  function renderFaixa() {
    var teste = ehTeste(), mostra = DEMO || teste, fim = S.step === 13;
    var f = $("#faixa");
    f.hidden = !mostra;
    $("#tela").classList.toggle("tem-faixa", mostra);
    if (mostra) f.textContent = DEMO ? t(fim ? "faixaDemoFim" : "faixaDemo") : t(fim ? "faixaTesteFim" : "faixaTeste");
  }

  // ---------- Idioma ----------
  function aplicarTextos() {
    var L = TT[S.lang];
    document.documentElement.lang = L.htmlLang;
    document.title = L.titulo;
    $$("[data-i18n]").forEach(function (e) { e.textContent = L[e.getAttribute("data-i18n")]; });
    $$("[data-i18n-ph]").forEach(function (e) { e.setAttribute("placeholder", L[e.getAttribute("data-i18n-ph")]); });
    $$("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", L[e.getAttribute("data-i18n-aria")]); });
    $$("#idioma button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === S.lang)); });
    $("#idioma").setAttribute("aria-label", L.idiomaAria);
    $("#progresso").setAttribute("aria-label", L.progAria);
    $("#consent-txt").textContent = L.consent;
    var cl = $("#consent-link"); cl.textContent = L.consentLink; cl.href = "/privacidade/?lang=" + S.lang;
  }
  function renderKickers() {
    $$(".passo").forEach(function (s) {
      var n = parseInt(s.getAttribute("data-step"), 10);
      var k = $("[data-kicker]", s);
      if (!k) return;
      var tipo = k.getAttribute("data-kicker");
      k.textContent = pad2(n) + " / 12 · " + (tipo === "obrig" ? t("kObrig") : tipo === "opc" ? t("kOpc") : t("kRev"));
    });
  }
  function renderOla() {
    var primeiro = (S.nome || nomeAtual()).trim().split(/\s+/)[0] || "";
    $("#ola").textContent = fmt(t("ola"), { nome: primeiro });
  }
  function foneBonito() {
    var w = S.whatsapp || "";
    if (S.ddi && S.ddi !== "outro" && w.indexOf(S.ddi) === 0) return S.ddi + " " + w.slice(S.ddi.length);
    return w;
  }

  // ---------- Erros ----------
  function renderErro(n) {
    var box = $("#e-" + n); if (!box) return;
    box.textContent = "";
    var e = S.erros[n];
    if (!e) return;
    var p = el("p", "erro"); var i = el("i", null, "!"); i.setAttribute("aria-hidden", "true");
    p.appendChild(i); p.appendChild(el("span", null, fmt(t(e.key), e.vars)));
    box.appendChild(p);
  }
  function setErro(n, key, vars, campo) {
    S.erros[n] = { key: key, vars: vars };
    renderErro(n);
    if (campo) { campo.setAttribute("aria-invalid", "true"); campo.focus(); }
  }
  function limparErro(n) {
    delete S.erros[n]; renderErro(n);
    $$("[aria-invalid]", sec(n) || document).forEach(function (c) { c.removeAttribute("aria-invalid"); });
  }

  // ---------- Opcoes (radiogroup) ----------
  function montarRadio(id, itens, get, set, onSet) {
    var g = $("#" + id); g.textContent = "";
    var atual = get();
    itens.forEach(function (it, i) {
      var b = el("button", "opcao"); b.type = "button"; b.setAttribute("role", "radio");
      b.setAttribute("data-valor", it[0]);
      b.setAttribute("aria-checked", String(atual === it[0]));
      b.tabIndex = (atual === it[0] || (!atual && i === 0)) ? 0 : -1;
      b.appendChild(el("span", "tecla", String.fromCharCode(65 + i)));
      b.appendChild(document.createTextNode(it[1]));
      b.appendChild(svgIcon("estrela", "ok"));
      b.addEventListener("click", function () {
        set(it[0]);
        $$(".opcao", g).forEach(function (o) { var on = o === b; o.setAttribute("aria-checked", String(on)); o.tabIndex = on ? 0 : -1; });
        limparErro(S.step);
        if (onSet) onSet(it[0]);
      });
      g.appendChild(b);
    });
  }
  function renderRadios() {
    montarRadio("g-conf", [["sim", t("sim")], ["nao", t("nao")]], function () { return S.conf; }, function (v) { S.conf = v; }, function (v) {
      if (v === "nao") { S.conf = ""; S.confirmado = false; ir(2, -1); }
    });
    montarRadio("g-parte", t("partes"), function () { return S.parte; }, function (v) { S.parte = v; });
    montarRadio("g-tipo", t("tipos"), function () { return S.tipo; }, function (v) { S.tipo = v; });
    montarRadio("g-pais", t("paises"), function () { return S.pais; }, function (v) { S.pais = v; mostrarCidade(); });
    mostrarCidade();
  }
  function mostrarCidade() { $("#campo-cidade").hidden = S.pais !== "OUTRO"; }

  // ---------- DDI ----------
  function renderDdi() {
    var s = $("#f-ddi"); var atual = S.ddi; s.textContent = "";
    [["+49", "+49"], ["+32", "+32"], ["+31", "+31"], ["+34", "+34"], ["+55", "+55"], ["outro", "+ ···"]].forEach(function (o) {
      var op = el("option", null, o[0] === "outro" ? t("ddiOutro") : o[1]); op.value = o[0]; s.appendChild(op);
    });
    s.value = atual;
  }
  function parseFone() {
    var raw = $("#f-num").value.trim(), ddi = $("#f-ddi").value;
    if (!raw) return { erro: "e2" };
    var digits = raw.replace(/\D/g, "");
    var full;
    if (raw.charAt(0) === "+") full = "+" + digits;
    else if (digits.indexOf("00") === 0) full = "+" + digits.replace(/^00/, "");
    else {
      if (ddi === "outro") return { erro: "e2f" };
      full = ddi + digits.replace(/^0+/, "");
    }
    return /^\+[1-9]\d{7,14}$/.test(full) ? { full: full } : { erro: "e2f" };
  }

  // ---------- Acoes (voltar / avancar) ----------
  function renderAcoes() {
    $$("[data-acoes]").forEach(function (box) {
      var n = parseInt(box.closest(".passo").getAttribute("data-step"), 10);
      box.textContent = "";
      var v = el("button", "voltar"); v.type = "button"; v.setAttribute("data-act", "voltar");
      var seta = el("span", null, "←"); seta.setAttribute("aria-hidden", "true");
      v.appendChild(seta); v.appendChild(document.createTextNode(" " + t("voltar")));
      var b = el("button", "cl-button"); b.type = "button"; b.setAttribute("data-act", n === 12 ? "enviar" : "avancar");
      var ic = el("span", "cl-button__icon"); ic.appendChild(svgIcon("estrela"));
      var rot = n === 12 ? (S.enviando ? t("enviando") : t("enviar")) : (S.editando && n !== 2 ? t("voltarRevisao") : t("avancar"));
      b.appendChild(ic); b.appendChild(el("span", "cl-button__text", rot));
      if (S.enviando && n === 12) b.setAttribute("aria-busy", "true");
      box.appendChild(v); box.appendChild(b);
      if (n !== 11 && n !== 12) box.appendChild(el("span", "dica", n === 7 ? t("dicaCtrl") : t("dica")));
    });
  }

  // ---------- Navegacao ----------
  var finalizarTransicao = null;
  // Historico: cada tela vira uma entrada (mesma URL, state {cl:1, step}). popstate restaura a tela correspondente;
  // os campos continuam preenchidos porque a pagina nao recarrega e o estado fica em memoria.
  function registraHistorico(n, primeira, pop) {
    if (pop || !window.history || !history.pushState) return;
    try {
      if (primeira) history.replaceState({ cl: 1, step: n }, "", location.href);
      else history.pushState({ cl: 1, step: n }, "", location.href);
    } catch (e) { /* ignora */ }
  }
  var travaNav = false, travaTimer = null; // duplo clique: ignora Continuar/Voltar ate a tela nova renderizar
  function ir(n, dir, pop) {
    if (finalizarTransicao) finalizarTransicao();
    var velha = $('.passo:not([hidden])');
    var nova = sec(n);
    var primeira = !velha;
    S.step = n;
    registraHistorico(n, primeira, pop);
    if (n === 12) S.editando = false;
    renderAcoes(); // rotulo do botao depende de S.editando ("Voltar a revisao" x "Avancar")
    travaNav = true; clearTimeout(travaTimer); travaTimer = setTimeout(function () { travaNav = false; }, 450);
    preparar(n);
    var feito = false;
    function entra() {
      nova.hidden = false;
      travaNav = false; clearTimeout(travaTimer);
      if (n === 11) ajustaRoving();
      renderFaixa();
      window.scrollTo(0, 0);
      if (!REDUZ && nova.animate && !primeira) {
        nova.animate([{ opacity: 0, transform: "translateY(" + (12 * dir) + "px)" }, { opacity: 1, transform: "none" }], { duration: 200, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
      if (!primeira) foco(n);
    }
    function tudo() {
      if (feito) return; feito = true; finalizarTransicao = null;
      if (velha && velha !== nova) velha.hidden = true;
      entra();
    }
    if (velha && velha !== nova && !REDUZ && velha.animate) {
      var a = velha.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(" + (-8 * dir) + "px)" }], { duration: 100, easing: "ease-in", fill: "forwards" });
      finalizarTransicao = function () { a.cancel(); tudo(); };
      a.onfinish = function () { a.cancel(); tudo(); };
    } else tudo();
  }
  function foco(n) {
    var s = sec(n), alvo = null;
    if (n === 1) alvo = $("#f-nome");
    else if (n === 2) alvo = $("#f-num");
    else if (n === 4) alvo = $("#f-email");
    else if (n === 7) alvo = $("#f-ideia");
    if (!alvo) alvo = $(".pergunta, .gotico", s);
    if (alvo) alvo.focus({ preventScroll: true });
  }
  function preparar(n) {
    var prog = $("#progresso");
    var conta = n >= 1 && n <= 12;
    prog.hidden = !conta;
    if (conta) {
      prog.setAttribute("aria-valuenow", String(n));
      $("#progresso-barra").style.transform = "scaleX(" + (n / 12) + ")";
      $("#anuncio").textContent = fmt(t("anuncio"), { n: n });
    }
    if (n === 2) renderOla();
    if (n === 3) { $("#fone-conf").textContent = foneBonito(); S.conf = ""; renderRadios(); }
    if (n === 8) atualizarUpload("refs");
    if (n === 9) atualizarUpload("local");
    if (n === 11) atualizarMapa();
    if (n === 12) { montarRevisao(); $("#f-consent").checked = S.consent; }
    if (n === 13) montarFinal();
    limparErro(n);
  }
  function proximo(n) {
    if (S.editando && n !== 2) { ir(12, 1); return; }
    ir(n + 1, 1);
  }
  function voltar() {
    var n = S.step;
    if (n <= 0 || n === 13 || travaNav) return;
    if (S.editando && n !== 3) { S.editando = false; ir(12, -1); return; }
    ir(n - 1, -1);
  }

  // ---------- Validacao ----------
  var RE_EMAIL = /^[^\s@<>",;:()\[\]\\]+@[^\s@<>",;:()\[\]\\]+\.[^\s@<>",;:()\[\]\\]{2,}$/;
  function validar(n) {
    switch (n) {
      case 1:
        if (!$("#f-nome").value.trim()) return { key: "e1", campo: $("#f-nome") };
        S.nome = $("#f-nome").value.trim(); return {};
      case 2:
        var r = parseFone();
        if (r.erro) return { key: r.erro, campo: $("#f-num") };
        S.whatsapp = r.full; S.ddi = $("#f-ddi").value; S.num = $("#f-num").value; S.confirmado = false; return {};
      case 3:
        if (S.conf !== "sim") return { key: "erroObrig", campo: $("#g-conf .opcao") };
        S.confirmado = true; return {};
      case 4:
        var em = $("#f-email").value.trim();
        if (!em) return { key: "e4", campo: $("#f-email") };
        if (em.length > 254 || !RE_EMAIL.test(em)) return { key: "e4f", campo: $("#f-email") };
        S.email = em; return {};
      case 5: if (!S.parte) return { key: "erroObrig", campo: $("#g-parte .opcao") }; return {};
      case 6: if (!S.tipo) return { key: "erroObrig", campo: $("#g-tipo .opcao") }; return {};
      case 7:
        var id = $("#f-ideia").value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
        if (!id) return { key: "e7", campo: $("#f-ideia") };
        S.ideia = id; return {};
      case 11:
        if (Object.keys(S.sel).length && !S.tamanho) return { key: "erTamanho", campo: $("#g-tamanho .tam") };
        return {};
      case 12:
        if (!$("#f-consent").checked) return { key: "consentErro", campo: $("#f-consent") };
        return {};
      default: return {};
    }
  }
  function avancar() {
    if (S.enviando || travaNav) return;
    var n = S.step;
    var r = validar(n);
    if (r.key) { setErro(n, r.key, null, r.campo); return; }
    limparErro(n);
    if (n === 10) { S.cidade = $("#f-cidade").value.trim(); }
    if (n === 8 || n === 9) {
      var btn = $('.passo[data-step="' + n + '"] [data-act="avancar"]');
      if (btn) btn.setAttribute("aria-busy", "true");
      fila.then(function () {
        if (btn) btn.removeAttribute("aria-busy");
        if (S.step === n) proximo(n);
      });
      return;
    }
    proximo(n);
  }

  // ---------- Upload ----------
  function itensEmUso(pasta, exceto) {
    var kind = pasta === "referencias" ? "refs" : "local";
    return S[kind].filter(function (i) { return i !== exceto && i.slot; }).map(function (i) { return i.slot; });
  }
  function slotLivre(pasta, item) {
    var uso = itensEmUso(pasta, item);
    for (var n = 1; n <= 4; n++) if (!S.burned[pasta][n] && uso.indexOf(n) < 0) return n;
    return 0;
  }
  function subir(kind, item, tent) {
    tent = tent || 0;
    var pasta = UPL[kind].pasta;
    var n = slotLivre(pasta, item);
    if (!n) {
      if (tent > 0) return Promise.resolve(false);
      return rotacionar().then(function () { return subir(kind, item, 1); });
    }
    item.slot = n; item.path = UP.caminho(S.leadId, pasta, n);
    var real = !DEMO && STORAGE_OK;
    if (real) S.burned[pasta][n] = true; // anon so faz INSERT: slot ja usado nao volta
    if (!real) { item.status = "pronta"; return Promise.resolve(true); }
    return UP.enviar(item.blob, item.path, CFG).then(function (r) {
      if (r.ok) { item.status = "pronta"; return true; }
      if (r.conflito && tent < 4) return subir(kind, item, tent + 1);
      return false;
    });
  }
  // Slots esgotados (so anon INSERT): novo lead_id e reenvio das imagens que continuam na lista.
  function rotacionar() {
    S.leadId = PAY.uuid4();
    S.burned = { referencias: {}, local: {} };
    var todos = [];
    ["refs", "local"].forEach(function (k) { S[k].forEach(function (i) { if (i.blob && i.status === "pronta") { i.slot = null; i.path = null; todos.push([k, i]); } }); });
    return todos.reduce(function (p, par) {
      return p.then(function () { return subir(par[0], par[1], 1).then(function (ok) { if (!ok) par[1].status = "erro"; }); });
    }, Promise.resolve());
  }
  function removerItem(kind, item, mantemErro) {
    var arr = S[kind], i = arr.indexOf(item);
    if (i >= 0) arr.splice(i, 1);
    if (item.objUrl) URL.revokeObjectURL(item.objUrl);
    return i;
  }
  function erroUp(kind, key, vars) { setErro(UPL[kind].step, key, vars); }
  function addArquivos(kind, files) {
    var arr = S[kind];
    Array.prototype.slice.call(files).forEach(function (f) {
      if (arr.length >= 4) { erroUp(kind, "cheio"); return; }
      if (!UP.tipoOk(f)) { erroUp(kind, "erTipo", { arquivo: f.name }); return; }
      if (f.size > UP.MAX_BRUTO) { erroUp(kind, "erTam", { arquivo: f.name }); return; }
      var item = { name: f.name, status: "enviando", blob: null, objUrl: null, slot: null, path: null };
      arr.push(item);
      limparErro(UPL[kind].step);
      fila = fila.then(function () {
        return UP.preparar(f).then(function (r) {
          if (arr.indexOf(item) < 0) return; // removida enquanto preparava
          item.blob = r.blob; item.objUrl = URL.createObjectURL(r.blob);
          atualizarUpload(kind);
          return subir(kind, item, 0).then(function (ok) {
            if (arr.indexOf(item) < 0) return;
            if (!ok) { removerItem(kind, item); erroUp(kind, "erEnvio", { arquivo: item.name }); }
          });
        }, function () {
          if (arr.indexOf(item) >= 0) removerItem(kind, item);
          erroUp(kind, "erLer", { arquivo: f.name });
        });
      }).then(function () { atualizarUpload(kind); }, function () { removerItem(kind, item); erroUp(kind, "erEnvio", { arquivo: f.name }); atualizarUpload(kind); });
    });
    atualizarUpload(kind);
  }
  function montarUpload(kind) {
    var box = $('[data-upload="' + kind + '"]');
    var id = "arq-" + kind;
    var lab = el("label", "drop"); lab.setAttribute("for", id);
    var inp = el("input"); inp.type = "file"; inp.id = id; inp.multiple = true;
    inp.accept = "image/jpeg,image/png,image/webp,image/heic,image/heif";
    lab.appendChild(inp); lab.appendChild(svgIcon("estrela"));
    lab.appendChild(el("strong", "so-cel")); lab.appendChild(el("strong", "so-desk"));
    lab.appendChild(el("small", "regra")); lab.appendChild(el("small", "heic"));
    var topo = el("div", "thumbs-topo"); topo.appendChild(el("span", "suas")); topo.appendChild(el("span", "cont"));
    var grade = el("div", "thumbs");
    box.appendChild(lab); box.appendChild(topo); box.appendChild(grade);
    inp.addEventListener("change", function () { addArquivos(kind, inp.files); inp.value = ""; });
    lab.addEventListener("click", function (e) { if (S[kind].length >= 4) { e.preventDefault(); erroUp(kind, "cheio"); } });
    ["dragenter", "dragover"].forEach(function (ev) { lab.addEventListener(ev, function (e) { e.preventDefault(); lab.classList.add("drop--arrasta"); }); });
    ["dragleave", "drop"].forEach(function (ev) { lab.addEventListener(ev, function (e) { e.preventDefault(); lab.classList.remove("drop--arrasta"); }); });
    lab.addEventListener("drop", function (e) { if (e.dataTransfer && e.dataTransfer.files) addArquivos(kind, e.dataTransfer.files); });
  }
  function atualizarUpload(kind) {
    var box = $('[data-upload="' + kind + '"]'), arr = S[kind];
    var lab = $(".drop", box), cheio = arr.length >= 4;
    lab.classList.toggle("drop--cheio", cheio);
    $("input", lab).disabled = false;
    $(".so-cel", lab).textContent = cheio ? t("cheio") : t("upCel");
    $(".so-desk", lab).textContent = cheio ? t("cheio") : t("upDesk");
    $(".regra", lab).textContent = t("upRegra");
    $(".heic", lab).textContent = t("upHeic");
    $(".suas", box).textContent = t("suas");
    $(".cont", box).textContent = arr.length + " " + t("de") + " 4";
    var grade = $(".thumbs", box); grade.textContent = "";
    for (var i = 0; i < 4; i++) {
      var it = arr[i];
      if (!it) { grade.appendChild(el("div", "thumb thumb--vazio")); continue; }
      var th = el("div", "thumb" + (it.status === "enviando" ? " thumb--carregando" : ""));
      var im = el("div", "img");
      if (it.objUrl) { var img = el("img"); img.src = it.objUrl; img.alt = fmt(t("imgAlt"), { n: i + 1 }); im.appendChild(img); }
      th.appendChild(im);
      if (it.status === "enviando") {
        th.appendChild(el("span", "estado", t("enviandoImg")));
        var bar = el("span", "barra"); bar.appendChild(el("span")); th.appendChild(bar);
      }
      var rem = el("button", "rem", "×"); rem.type = "button";
      rem.setAttribute("aria-label", fmt(t("remover"), { n: i + 1 }));
      (function (item, idx) {
        rem.addEventListener("click", function () {
          removerItem(kind, item); limparErro(UPL[kind].step); atualizarUpload(kind);
          var bs = $$(".thumb .rem", box);
          var alvo = bs[Math.min(idx, bs.length - 1)] || $("input", $(".drop", box)) && $(".drop", box);
          if (bs.length) bs[Math.min(idx, bs.length - 1)].focus(); else $("input", $(".drop", box)).focus();
        });
      })(it, i);
      th.appendChild(rem);
      grade.appendChild(th);
    }
  }

  // ---------- Mapa do corpo ----------
  function areaInfo(id) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return AREAS[i]; return null; }
  function areaNome(id) { var a = areaInfo(id); return a ? a[S.lang] : id; }
  function ladoNome(l) { return l === "d" ? t("lDir") : t("lEsq"); }
  function vistaDe(id) {
    var f = VISTAS.frente.central.concat(VISTAS.frente.laterais).indexOf(id) >= 0;
    var c = VISTAS.costas.central.concat(VISTAS.costas.laterais).indexOf(id) >= 0;
    return f && c ? "ambas" : (f ? "frente" : "costas");
  }
  var NS = "http://www.w3.org/2000/svg";
  function zona(id, lado) {
    var p = document.createElementNS(NS, "path");
    p.setAttribute("class", "zona"); p.setAttribute("d", ZD[id]);
    p.setAttribute("data-area", id); p.setAttribute("data-lado", lado);
    p.setAttribute("tabindex", "-1"); p.setAttribute("role", "checkbox"); p.setAttribute("aria-checked", "false");
    p.addEventListener("click", function () { zonaAtiva = p; alternar(id, lado); ajustaRoving(); });
    p.addEventListener("focus", function () { zonaAtiva = p; ajustaRoving(); });
    p.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.stopPropagation(); zonaAtiva = p; alternar(id, lado); return; }
      var k = e.key;
      if (k === "ArrowRight" || k === "ArrowDown" || k === "ArrowLeft" || k === "ArrowUp" || k === "Home" || k === "End") {
        var vis = zonasVisiveis(); if (!vis.length) return;
        var i = vis.indexOf(p), ni;
        if (k === "Home") ni = 0; else if (k === "End") ni = vis.length - 1;
        else if (k === "ArrowRight" || k === "ArrowDown") ni = (i + 1) % vis.length;
        else ni = (i - 1 + vis.length) % vis.length;
        e.preventDefault(); e.stopPropagation();
        zonaAtiva = vis[ni]; ajustaRoving(); vis[ni].focus();
      }
    });
    return p;
  }
  // Roving tabindex: so UMA area (a ativa) fica no Tab; setas movem entre as areas visiveis (vista atual).
  var zonaAtiva = null;
  function zonasVisiveis() { return $$(".zona").filter(function (z) { return z.getClientRects().length > 0; }); }
  function ajustaRoving() {
    var vis = zonasVisiveis();
    if (!zonaAtiva || vis.indexOf(zonaAtiva) < 0) zonaAtiva = vis[0] || null;
    $$(".zona").forEach(function (z) { z.setAttribute("tabindex", z === zonaAtiva ? "0" : "-1"); });
  }
  function montarFiguras() {
    var cont = $("#figuras");
    ["frente", "costas"].forEach(function (v) {
      var V = VISTAS[v];
      var fig = el("figure", "figura figura--" + v);
      fig.appendChild(el("div", "titulo-vista"));
      var svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "30 8 180 508"); svg.setAttribute("fill", "none"); svg.setAttribute("class", "corpo"); svg.setAttribute("role", "group");
      var head = document.createElementNS(NS, "ellipse");
      head.setAttribute("class", "fixo"); head.setAttribute("cx", "120"); head.setAttribute("cy", "40"); head.setAttribute("rx", "19"); head.setAttribute("ry", "25");
      svg.appendChild(head);
      svg.appendChild(zona(V.central[0], ""));
      ["d", "e"].forEach(function (lado) {
        var g = document.createElementNS(NS, "g");
        if (lado !== V.sem) g.setAttribute("transform", "translate(240 0) scale(-1 1)");
        V.laterais.forEach(function (id) { g.appendChild(zona(id, lado)); });
        svg.appendChild(g);
      });
      if (v === "frente") {
        var um = document.createElementNS(NS, "circle");
        um.setAttribute("class", "fixo"); um.setAttribute("cx", "120"); um.setAttribute("cy", "236"); um.setAttribute("r", "1.6"); svg.appendChild(um);
      }
      fig.appendChild(svg);
      var lados = el("div", "lados"); lados.setAttribute("aria-hidden", "true");
      lados.appendChild(el("span")); lados.appendChild(el("span"));
      fig.appendChild(lados);
      cont.appendChild(fig);
    });
  }
  function montarLista() {
    var L = $("#lista"); L.textContent = "";
    AREAS.forEach(function (a) {
      var linha = el("div", "lista-linha");
      linha.appendChild(el("span", "lista-nome", a[S.lang]));
      var cx = el("div", "lista-caixas");
      (a.lados ? ["d", "e"] : [""]).forEach(function (lado) {
        var lb = el("label", "lcx");
        var inp = el("input"); inp.type = "checkbox"; inp.setAttribute("data-area", a.id); inp.setAttribute("data-lado", lado);
        inp.setAttribute("aria-label", lado ? a[S.lang] + ", " + ladoNome(lado) : a[S.lang]);
        inp.checked = !!S.sel[a.id + "|" + lado];
        inp.addEventListener("change", function () { alternar(a.id, lado, inp); });
        var box = el("span", "cx"); box.appendChild(svgIcon("estrela"));
        lb.appendChild(inp); lb.appendChild(box); lb.appendChild(document.createTextNode(lado ? ladoNome(lado) : a[S.lang]));
        cx.appendChild(lb);
      });
      linha.appendChild(cx); L.appendChild(linha);
    });
  }
  function alternar(id, lado, inp) {
    var k = id + "|" + lado;
    if (S.sel[k]) delete S.sel[k];
    else {
      if (Object.keys(S.sel).length >= 12) { setErro(11, "erMax"); if (inp) inp.checked = false; return; }
      S.sel[k] = true;
    }
    limparErro(11);
    atualizarMapa();
  }
  function selecionadas() {
    var out = [];
    AREAS.forEach(function (a) {
      (a.lados ? ["d", "e"] : [""]).forEach(function (l) { if (S.sel[a.id + "|" + l]) out.push({ area: a.id, lado: l, vista: vistaDe(a.id) }); });
    });
    return out;
  }
  function ladosTexto(a) {
    if (!a.lados) return "";
    var d = S.sel[a.id + "|d"], e = S.sel[a.id + "|e"];
    return d && e ? t("lAmbos") : (d ? t("lDir") : t("lEsq"));
  }
  function resumoAreas() {
    var out = [];
    AREAS.forEach(function (a) {
      var tem = a.lados ? (S.sel[a.id + "|d"] || S.sel[a.id + "|e"]) : S.sel[a.id + "|"];
      if (tem) out.push(a[S.lang] + (a.lados ? " · " + ladosTexto(a) : ""));
    });
    return out;
  }
  function tamanhoInfo() { var r = null; t("tamanhos").forEach(function (x) { if (x[0] === S.tamanho) r = x; }); return r; }
  function atualizarMapa() {
    // zonas e figuras
    $$(".zona").forEach(function (z) {
      var a = z.getAttribute("data-area"), l = z.getAttribute("data-lado");
      z.setAttribute("aria-checked", String(!!S.sel[a + "|" + l]));
      z.setAttribute("aria-label", l ? areaNome(a) + ", " + ladoNome(l) : areaNome(a));
    });
    $$("#figuras .figura").forEach(function (f, i) {
      var v = i === 0 ? "frente" : "costas";
      $(".titulo-vista", f).textContent = v === "frente" ? t("abaFrente") : t("abaCostas");
      $("svg", f).setAttribute("aria-label", v === "frente" ? t("corpoFrente") : t("corpoCostas"));
      var sp = $$(".lados span", f);
      var dir = t("ladoD"), esq = t("ladoE");
      sp[0].textContent = v === "frente" ? dir : esq; sp[1].textContent = v === "frente" ? esq : dir;
    });
    $("#figuras").setAttribute("data-vista", S.vista);
    $("#aba-frente").textContent = t("abaFrente"); $("#aba-costas").textContent = t("abaCostas");
    $("#aba-frente").setAttribute("aria-selected", String(S.vista === "frente"));
    $("#aba-costas").setAttribute("aria-selected", String(S.vista === "costas"));
    $("#aba-frente").tabIndex = S.vista === "frente" ? 0 : -1;
    $("#aba-costas").tabIndex = S.vista === "costas" ? 0 : -1;
    $("#figuras").setAttribute("role", "tabpanel");
    $("#figuras").setAttribute("aria-labelledby", S.vista === "frente" ? "aba-frente" : "aba-costas");
    $(".p-figuras").classList.toggle("modo-lista", S.listaModo);
    ajustaRoving();
    $("#btn-lista").textContent = S.listaModo ? t("verCorpo") : t("verLista");
    $("#btn-lista").setAttribute("aria-pressed", String(S.listaModo));
    $$("#lista input").forEach(function (i) { i.checked = !!S.sel[i.getAttribute("data-area") + "|" + i.getAttribute("data-lado")]; });
    // chips
    var chips = $("#chips"); chips.textContent = "";
    var algum = false;
    AREAS.forEach(function (a) {
      var tem = a.lados ? (S.sel[a.id + "|d"] || S.sel[a.id + "|e"]) : S.sel[a.id + "|"];
      if (!tem) return; algum = true;
      var c = el("span", "chip", a[S.lang] + (a.lados ? " · " + ladosTexto(a) : ""));
      var x = el("button", "x", "×"); x.type = "button"; x.setAttribute("aria-label", fmt(t("tirar"), { area: a[S.lang] }));
      x.addEventListener("click", function () {
        delete S.sel[a.id + "|d"]; delete S.sel[a.id + "|e"]; delete S.sel[a.id + "|"];
        limparErro(11); atualizarMapa();
      });
      c.appendChild(x); chips.appendChild(c);
    });
    if (!algum) chips.appendChild(el("p", "chips-vazio", t("nenhumaArea")));
    // tamanho
    var g = $("#g-tamanho");
    var focoTam = document.activeElement && g.contains(document.activeElement) ? document.activeElement.getAttribute("data-valor") : null;
    g.textContent = "";
    t("tamanhos").forEach(function (x) {
      var b = el("button", "tam"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("data-valor", x[0]);
      b.setAttribute("aria-checked", String(S.tamanho === x[0]));
      b.tabIndex = (S.tamanho === x[0] || (!S.tamanho && x[0] === "p")) ? 0 : -1;
      b.appendChild(el("b", null, x[1])); b.appendChild(el("span", null, x[2]));
      b.addEventListener("click", function () { S.tamanho = x[0]; limparErro(11); atualizarMapa(); });
      g.appendChild(b);
    });
    if (focoTam) { var bf = $('[data-valor="' + focoTam + '"]', g); if (bf) bf.focus(); }
    var ti = tamanhoInfo();
    $("#tam-dica").textContent = ti ? ti[2] + ": " + ti[3].charAt(0).toLowerCase() + ti[3].slice(1) + "." : "";
    // estimativa (interna)
    var eb = $("#estimativa"); eb.hidden = !MOSTRA_EST;
    if (MOSTRA_EST) {
      var m = montarMapaPayload(), est = m ? EST.calcular(m.tamanho, m.lados) : null, n;
      if (!est) n = t("aConfirmar"); else n = est.sessoes_min === est.sessoes_max ? String(est.sessoes_min) : est.sessoes_min + "–" + est.sessoes_max;
      $("#estimativa-txt").textContent = fmt(t("estimativa"), { n: n });
    }
  }
  function montarMapaPayload() { return PAY.montarMapa(selecionadas(), S.vista, S.tamanho || null); }

  // ---------- Revisao ----------
  function valorLabel(lista, v) { var r = ""; lista.forEach(function (x) { if (x[0] === v) r = x[1]; }); return r; }
  function montarRevisao() {
    var dl = $("#revisao"); dl.textContent = "";
    var R = TT[S.lang].rotulos;
    function linha(chave, step, conteudo) {
      var wrap = el("div", "linha");
      wrap.appendChild(el("dt", null, R[chave]));
      var dd = el("dd");
      if (conteudo && conteudo.nodeType) dd.appendChild(conteudo); else dd.textContent = conteudo || t("naoResp");
      wrap.appendChild(dd);
      var b = el("button", "editar", t("editar")); b.type = "button";
      b.setAttribute("aria-label", fmt(t("editarAria"), { campo: R[chave] }));
      b.addEventListener("click", function () { S.editando = true; ir(step, -1); });
      wrap.appendChild(b); dl.appendChild(wrap);
    }
    function minis(arr) {
      if (!arr.length) return t("nenhuma");
      var m = el("span", "mini");
      arr.forEach(function (it, i) { var s = el("span"); if (it.objUrl) { var im = el("img"); im.src = it.objUrl; im.alt = fmt(t("imgAlt"), { n: i + 1 }); s.appendChild(im); } m.appendChild(s); });
      return m;
    }
    linha("nome", 1, S.nome);
    linha("whatsapp", 2, foneBonito());
    linha("email", 4, S.email);
    linha("parte", 5, valorLabel(t("partes"), S.parte));
    linha("tipo", 6, valorLabel(t("tipos"), S.tipo));
    linha("ideia", 7, S.ideia);
    linha("refs", 8, minis(S.refs));
    linha("local", 9, minis(S.local));
    var pais = valorLabel(t("paises"), S.pais);
    if (S.pais === "OUTRO" && S.cidade) pais += ": " + S.cidade;
    linha("pais", 10, pais);
    var ar = resumoAreas(), ti = tamanhoInfo();
    linha("mapa", 11, ar.length || ti ? ar.join("; ") + (ti ? (ar.length ? " · " : "") + ti[2] : "") : "");
  }

  // ---------- Envio ----------
  function sha256(txt) {
    var enc = new TextEncoder().encode(txt);
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      return crypto.subtle.digest("SHA-256", enc).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      });
    }
    var h = 2166136261; for (var i = 0; i < enc.length; i++) { h ^= enc[i]; h = Math.imul(h, 16777619) >>> 0; }
    return Promise.resolve("fnv1a-" + h.toString(16));
  }
  function limita(v, n) { return String(v || "").slice(0, n); }
  function origem() {
    var o = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) { o[k] = limita(params.get(k), 120); });
    var ref = ""; try { ref = document.referrer ? new URL(document.referrer).origin : ""; } catch (e) { ref = ""; }
    o.referrer = limita(ref, 120);
    return o;
  }
  function montarPayload() {
    var texto = TT[S.lang].consent + " " + TT[S.lang].consentLink + ".";
    return sha256(S.lang + "|" + texto).then(function (hash) {
      var m = montarMapaPayload();
      var est = m ? EST.calcular(m.tamanho, m.lados) : null;
      var p = PAY.montar({
        lead_id: S.leadId, enviado_em: new Date().toISOString(), lang: S.lang,
        nome: S.nome, whatsapp: S.whatsapp, email: S.email, parte_corpo: S.parte, tipo: S.tipo, ideia: S.ideia,
        referencias_paths: S.refs.filter(function (i) { return i.status === "pronta"; }).map(function (i) { return i.path; }),
        local_fotos_paths: S.local.filter(function (i) { return i.status === "pronta"; }).map(function (i) { return i.path; }),
        pais_desejado: S.pais || null, cidade_desejada: S.pais === "OUTRO" ? S.cidade : null,
        mapa: m, estimativa: est,
        consent_versao: CFG.CONSENTIMENTO_VERSAO || "2026-10", texto_hash: hash,
        origem: origem(), ua: navigator.userAgent, teste: ehTeste(), tempo_ms: Date.now() - T0
      });
      p.hp = limita($("#f-hp").value, 50);
      return p;
    });
  }
  function enviar() {
    if (S.enviando || S.enviado) return;
    var r = validar(12);
    if (r.key) { setErro(12, r.key, null, r.campo); return; }
    limparErro(12);
    S.consent = true;
    S.enviando = true; renderAcoes();
    fila.then(montarPayload).then(function (p) {
      S.ultimo = p;
      if (DEMO) return { ok: true, copia: true };
      var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var to = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
      return fetch(webhook, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p),
        credentials: "omit", signal: ctl ? ctl.signal : undefined
      }).then(function (resp) {
        clearTimeout(to);
        return resp.json().catch(function () { return {}; }).then(function (j) { return { ok: resp.ok && j.ok !== false, copia: j.copia === true }; });
      }, function () { clearTimeout(to); return { ok: false }; });
    }).then(function (res) {
      S.enviando = false;
      if (res.ok) { S.enviado = true; S.copia = res.copia === true; renderAcoes(); ir(13, 1); S.leadId = PAY.uuid4(); }
      else { renderAcoes(); setErro(12, "erRede"); }
    }, function () {
      S.enviando = false; renderAcoes(); setErro(12, "erRede");
    });
  }
  function montarFinal() {
    var ne = $("#nota-email");
    ne.hidden = !S.copia;
    ne.textContent = S.copia ? fmt(t("nota"), { email: S.email }) : "";
    var ig = !isPh(CFG.INSTAGRAM_URL);
    $("#nota-insta").hidden = !ig;
    if (ig) { var a = $("#link-insta"); a.href = CFG.INSTAGRAM_URL; a.textContent = t("insta"); }
    var pb = $("#payload-box"), mostra = (DEMO || (S.ultimo && S.ultimo.teste)) && S.ultimo;
    pb.hidden = !mostra;
    if (mostra) { pb.textContent = JSON.stringify(S.ultimo, null, 2); pb.setAttribute("aria-label", t("payloadTitulo")); }
  }

  // ---------- Render geral ----------
  // Foto dos campos do formulario (valores digitados e ainda nao confirmados, foco, cursor) para reaplicar apos reescrever os textos.
  function fotoCampos() {
    var campos = $$("#form input, #form textarea, #form select").filter(function (c) { return c.type !== "file"; });
    var ativo = document.activeElement;
    return {
      itens: campos.map(function (c) { return { c: c, v: c.value, ck: c.checked }; }),
      foco: ativo && ativo !== document.body ? ativo : null,
      ini: ativo && typeof ativo.selectionStart === "number" ? ativo.selectionStart : null,
      fim: ativo && typeof ativo.selectionEnd === "number" ? ativo.selectionEnd : null
    };
  }
  function restauraCampos(f) {
    f.itens.forEach(function (i) {
      if (i.c.id === "f-ddi") return; // as opcoes do DDI sao recriadas por renderDdi, que ja preserva o valor
      if (i.c.type === "checkbox" || i.c.type === "radio") { if (i.c.checked !== i.ck) i.c.checked = i.ck; }
      else if (i.c.value !== i.v) i.c.value = i.v;
    });
    if (f.foco && document.contains(f.foco) && document.activeElement !== f.foco) {
      try { f.foco.focus({ preventScroll: true }); if (f.ini != null) f.foco.setSelectionRange(f.ini, f.fim); } catch (e) { /* ignora */ }
    }
  }
  function trocarIdioma(novo) {
    var f = fotoCampos();
    var ddiAtual = $("#f-ddi").value, temNum = !!$("#f-num").value.trim();
    S.lang = novo;
    // DDI so acompanha o idioma se a pessoa ainda nao mexeu nele E nao digitou numero (senao o numero mudaria de pais).
    if (!S.ddiTocado && !temNum) S.ddi = S.lang === "pt" ? "+55" : "+49"; else S.ddi = ddiAtual;
    renderAll();
    restauraCampos(f);
  }
  function renderAll() {
    aplicarTextos(); renderKickers(); renderRadios(); renderDdi(); renderAcoes();
    renderOla();
    ["refs", "local"].forEach(atualizarUpload);
    montarLista(); atualizarMapa();
    if (S.step === 3) $("#fone-conf").textContent = foneBonito();
    if (S.step === 12) montarRevisao();
    if (S.step === 13) montarFinal();
    renderFaixa();
    Object.keys(S.erros).forEach(function (n) { renderErro(n); });
  }

  // ---------- Eventos ----------
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-act],[data-lang],[data-vista],#btn-lista") : null;
    if (!b) return;
    if (b.hasAttribute("data-lang")) { if (b.getAttribute("data-lang") !== S.lang) trocarIdioma(b.getAttribute("data-lang")); return; }
    if (b.hasAttribute("data-vista")) { S.vista = b.getAttribute("data-vista"); atualizarMapa(); return; }
    if (b.id === "btn-lista") { S.listaModo = !S.listaModo; atualizarMapa(); return; }
    var act = b.getAttribute("data-act");
    if (act === "comecar") ir(1, 1);
    else if (act === "voltar") voltar();
    else if (act === "avancar") avancar();
    else if (act === "enviar") enviar();
  });
  $("#f-ddi").addEventListener("change", function () { S.ddi = $("#f-ddi").value; S.ddiTocado = true; limparErro(2); });
  $("#form").addEventListener("input", function (e) {
    if (e.target.id === "f-nome") renderFaixa();
    if (e.target.type === "file") return;
    if (S.erros[S.step] && S.step !== 8 && S.step !== 9) limparErro(S.step);
  });
  $("#form").addEventListener("submit", function (e) { e.preventDefault(); });
  $("#f-consent").addEventListener("change", function (e) { S.consent = e.target.checked; if (S.consent) limparErro(12); });
  $("#f-cidade").addEventListener("input", function (e) { S.cidade = e.target.value; });

  function ehCampoTexto(x) {
    if (!x || !x.tagName) return false;
    if (x.tagName === "TEXTAREA" || x.tagName === "SELECT") return true;
    return x.tagName === "INPUT" && /^(text|tel|email|search|url)$/i.test(x.type);
  }
  document.addEventListener("keydown", function (e) {
    if (e.isComposing) return;
    var x = e.target, n = S.step;
    // setas dentro de radiogroup
    if (x.getAttribute && x.getAttribute("role") === "radio" && /^Arrow/.test(e.key)) {
      var g = x.parentNode, rs = $$('[role="radio"]', g), i = rs.indexOf(x);
      var ni = (e.key === "ArrowDown" || e.key === "ArrowRight") ? (i + 1) % rs.length : (i - 1 + rs.length) % rs.length;
      e.preventDefault(); rs[ni].focus(); rs[ni].click(); return;
    }
    // setas nas abas Frente/Costas (roving)
    if (x.getAttribute && x.getAttribute("role") === "tab" && /^Arrow|^Home$|^End$/.test(e.key)) {
      var novaV = (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "Home") ? "frente" : "costas";
      e.preventDefault(); S.vista = novaV; atualizarMapa(); $("#aba-" + novaV).focus(); return;
    }
    // letras A-G
    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1 && /[a-g]/i.test(e.key) && !ehCampoTexto(x)) {
      var s = sec(n), ops = s ? $$(".opcao", s) : [];
      var idx = e.key.toUpperCase().charCodeAt(0) - 65;
      if (ops[idx]) { e.preventDefault(); ops[idx].focus(); ops[idx].click(); return; }
    }
    if (e.key !== "Enter") return;
    if (x.tagName === "TEXTAREA") { if (e.ctrlKey || e.metaKey) { e.preventDefault(); avancar(); } return; }
    if (x.tagName === "INPUT" && /^(text|tel|email)$/i.test(x.type)) { e.preventDefault(); if (n >= 1 && n <= 11) avancar(); return; }
    if (x.getAttribute && x.getAttribute("role") === "radio" && x.classList.contains("opcao")) {
      e.preventDefault();
      if (x.getAttribute("aria-checked") === "true") avancar(); else x.click();
      return;
    }
    if (x === document.body || (x.classList && (x.classList.contains("pergunta") || x.classList.contains("gotico")))) {
      if (n === 0) { ir(1, 1); return; }
      if ((n === 3 && S.conf === "sim") || (n === 5 && S.parte) || (n === 6 && S.tipo) || (n === 10 && S.pais)) { e.preventDefault(); avancar(); }
    }
  });

  window.addEventListener("popstate", function (e) {
    var st = e.state && e.state.cl ? e.state.step : 0;
    if (typeof st !== "number" || st < 0 || st > 13) st = 0;
    if (S.enviado && st !== 13) { // depois do envio nao se volta ao formulario (evita reenvio por engano)
      try { history.pushState({ cl: 1, step: 13 }, "", location.href); } catch (x) { /* ignora */ }
      if (S.step !== 13) ir(13, 1, true);
      return;
    }
    if (st === S.step) return;
    if (st === 13 && !S.enviado) st = 12;
    var dir = st < S.step ? -1 : 1;
    S.editando = false;
    ir(st, dir, true);
  });

  // ---------- Inicio ----------
  montarUpload("refs"); montarUpload("local"); montarFiguras();
  $("#f-ddi").value = S.ddi;
  renderAll();
  ir(0, 1);
})();
