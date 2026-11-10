(function () {
  "use strict";
  /* 09/11: 6 idiomas (PT EN DE ES NL FR). Ordem: ?lang= → escolha salva (cl-lang) → navegador → EN. */
  var LANGS = ["pt", "en", "de", "es", "nl", "fr"];
  var HTML_LANG = { pt: "pt-BR", en: "en", de: "de", es: "es", nl: "nl", fr: "fr" };
  var TITULO = { pt: "Privacidade", en: "Privacy", de: "Datenschutz", es: "Privacidad", nl: "Privacy", fr: "Confidentialité" };
  var q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  var lang = (function () {
    if (LANGS.indexOf(q) >= 0) return q;
    try { var m = localStorage.getItem("cl-lang"); if (LANGS.indexOf(m) >= 0) return m; } catch (e) {}
    var nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < nav.length; i++) { var p = String(nav[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(p) >= 0) return p; }
    return "en";
  })();
  function aplicar() {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = TITULO[lang] + " · Camilo Letter";
    [].forEach.call(document.querySelectorAll("[data-bloco]"), function (b) { b.hidden = b.getAttribute("data-bloco") !== lang; });
    [].forEach.call(document.querySelectorAll("#idioma button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    [].forEach.call(document.querySelectorAll('a[href^="/orcamento/"]'), function (a) { a.href = "/orcamento/?lang=" + lang; });
  }
  [].forEach.call(document.querySelectorAll("#idioma button"), function (b) {
    b.addEventListener("click", function () { lang = b.getAttribute("data-lang"); try { localStorage.setItem("cl-lang", lang); } catch (e) {} aplicar(); });
  });
  aplicar();
})();
