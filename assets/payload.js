/* Camilo Letter - payload.js - monta o payload v1 (cl-lead/1). Contrato: BLUEPRINT secoes 2 e 6.
   Funcoes puras; exporta para o navegador (window.CL_PAYLOAD) e para node (module.exports). */
(function (root) {
  "use strict";
  var PARTES = ["pescoco", "braco_externo", "braco_interno", "canela", "costas", "panturrilha", "outras"];
  var PAISES = ["DE", "BE", "NL", "ES", "BR", "OUTRO"];

  function uuid4(cr) {
    var c = cr || (typeof crypto !== "undefined" ? crypto : null);
    if (c && typeof c.randomUUID === "function") return c.randomUUID();
    var b = new Uint8Array(16);
    if (c && c.getRandomValues) c.getRandomValues(b);
    else for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }

  function hostLocal(h) { return h === "localhost" || h === "127.0.0.1"; }
  function hostPreview(h) { return hostLocal(h) || /\.vercel\.app$/.test(h || ""); }

  // teste:true so com ?teste=1 em localhost/127.0.0.1/*.vercel.app, ou nome que comeca por "TESTE " (com espaco).
  function ehTeste(nome, teste1, hostname) {
    if (typeof nome === "string" && nome.trim().indexOf("TESTE ") === 0) return true;
    return !!(teste1 && hostPreview(hostname));
  }

  // sel: lista de {area, lado('d'|'e'|''), vista('frente'|'costas'|'ambas')}
  function montarMapa(sel, vistaAtiva, tamanho) {
    sel = sel || [];
    if (!sel.length && !tamanho) return null;
    var areas = [], lados = {}, temFrente = false, temCostas = false;
    sel.forEach(function (s) {
      areas.push(s.lado ? s.area + "_" + s.lado : s.area);
      if (s.lado) lados[s.lado] = true;
      if (s.vista === "frente") temFrente = true;
      if (s.vista === "costas") temCostas = true;
    });
    var vista = vistaAtiva === "costas" ? "costas" : "frente";
    if (temFrente && !temCostas) vista = "frente";
    else if (temCostas && !temFrente) vista = "costas";
    return {
      vista: vista,
      areas: areas.slice(0, 12),
      lados: Object.keys(lados).length > 1 ? "dois" : "um",
      tamanho: tamanho
    };
  }

  function montar(e) {
    var p = {
      schema: "cl-lead/1",
      lead_id: e.lead_id,
      enviado_em: e.enviado_em,
      lang: e.lang,
      nome: String(e.nome || "").trim(),
      whatsapp: e.whatsapp,
      whatsapp_confirmado: true,
      email: String(e.email || "").trim(),
      parte_corpo: e.parte_corpo,
      tipo: e.tipo,
      ideia: String(e.ideia || "").trim(),
      referencias_paths: (e.referencias_paths || []).slice(0, 4),
      local_fotos_paths: (e.local_fotos_paths || []).slice(0, 4),
      pais_desejado: e.pais_desejado || null,
      cidade_desejada: e.cidade_desejada ? (String(e.cidade_desejada).trim().slice(0, 80) || null) : null,
      mapa: e.mapa || null,
      estimativa: e.estimativa || null,
      consentimento: { aceito: true, versao: e.consent_versao, texto_hash: e.texto_hash },
      origem: e.origem || {},
      ua: String(e.ua || "").slice(0, 200),
      teste: !!e.teste,
      hp: "",
      tempo_ms: Math.max(0, Math.round(e.tempo_ms || 0))
    };
    if (!p.mapa) delete p.mapa;
    if (!p.estimativa) delete p.estimativa;
    return p;
  }

  var API = { PARTES: PARTES, PAISES: PAISES, uuid4: uuid4, hostLocal: hostLocal, hostPreview: hostPreview, ehTeste: ehTeste, montarMapa: montarMapa, montar: montar };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  root.CL_PAYLOAD = API;
})(typeof window !== "undefined" ? window : globalThis);
