/* Camilo Letter - estimativa de sessoes (INTERNA). VALORES A CONFIRMAR pelo Camilo.
   Enquanto os valores forem null nao ha calculo: o payload sai sem "estimativa" e a previa mostra "[A CONFIRMAR]".
   Nunca mostrar preco. Ao cliente so aparece com mostrarEstimativaAoCliente=true (padrao false)
   ou com ?estimativa=1 em localhost/127.0.0.1. */
(function (root) {
  "use strict";
  var EST = {
    versao_tabela: "A-CONFIRMAR-0",
    mostrarEstimativaAoCliente: false,
    // sessoes por tamanho para o pedido, um lado: { min, max } (null = A CONFIRMAR)
    base: { p: null, m: null, g: null },
    // multiplicador por numero de lados (um | dois): A CONFIRMAR
    fatorLados: { um: null, dois: null },
    calcular: function (tamanho, lados) {
      var b = EST.base[tamanho];
      var f = EST.fatorLados[lados];
      if (!b || b.min == null || b.max == null || f == null) return null;
      return { sessoes_min: Math.ceil(b.min * f), sessoes_max: Math.ceil(b.max * f), versao_tabela: EST.versao_tabela };
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = EST;
  root.CL_ESTIMATIVA = EST;
})(typeof window !== "undefined" ? window : globalThis);
