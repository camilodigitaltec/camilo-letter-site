(function () {
  "use strict";
  var q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  var lang = q === "en" ? "en" : q === "pt" ? "pt" : (/^pt/i.test(navigator.language || "") ? "pt" : "en");
  function aplicar() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = lang === "pt" ? "Privacidade · Camilo Letter" : "Privacy · Camilo Letter";
    [].forEach.call(document.querySelectorAll("[data-bloco]"), function (b) { b.hidden = b.getAttribute("data-bloco") !== lang; });
    [].forEach.call(document.querySelectorAll("#idioma button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
  }
  [].forEach.call(document.querySelectorAll("#idioma button"), function (b) {
    b.addEventListener("click", function () { lang = b.getAttribute("data-lang"); aplicar(); });
  });
  aplicar();
})();
