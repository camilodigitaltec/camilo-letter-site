/* Camilo Letter - configuracao do formulario /orcamento.
   Enquanto WEBHOOK_URL estiver "[A CARREGAR]" o formulario roda em MODO DEMONSTRACAO:
   nenhuma requisicao externa (alem das fontes), payload mostrado no obrigado.
   A chave anon do Supabase e PUBLICA por desenho (so permite INSERT de imagem no padrao do bucket).
   Nunca cole a service role aqui. */
window.CL_CONFIG = {
  /* FLAG UNICA DO FORMULARIO /orcamento. false = formulario fora do ar (aviso "em preparacao" no lugar, faixa MODO TESTE oculta).
     true = formulario volta igual a antes. Passos em REATIVAR-FORMULARIO.md (pasta MAESTRO/dev-site-form-off-1103). */
  FORM_ATIVO: true,
  /* 06/11 (form v2): true = formulario ligado SO em host de previa (localhost, 127.0.0.1, *.vercel.app). Producao segue FORM_ATIVO. */
  FORM_ATIVO_PREVIA: true,
  /* WEBHOOK_URL continua [A CARREGAR] (modo demonstração) até os workflows serem ativados com aprovo;
     para ligar, copie WEBHOOK_URL_PRODUCAO para WEBHOOK_URL. As duas chaves abaixo são só referência (o form.js não as lê). */
  WEBHOOK_URL: "https://n8n.vps1203.panel.speedfy.host/webhook/cl-formulario",
  WEBHOOK_URL_PRODUCAO: "https://n8n.vps1203.panel.speedfy.host/webhook/cl-formulario",
  WEBHOOK_URL_TESTE: "https://n8n.vps1203.panel.speedfy.host/webhook-test/cl-formulario",
  SUPABASE_URL: "[A CARREGAR]",
  SUPABASE_ANON_KEY: "[A CARREGAR]",
  BUCKET: "cl-midia",
  INSTAGRAM_URL: "[A CARREGAR]",
  /* 11/11: abertura da agenda do BRASIL. Antes desta data o modo "Projeto no Brasil" mostra contagem regressiva no lugar do
     formulário (a Europa segue aberta). Mesma data em src/sections/Datas/index.js (BRASIL_ABRE_EM). Vazio = Brasil aberto. */
  BRASIL_ABRE_EM: "2026-11-12T12:00:00-03:00",
  CONSENTIMENTO_VERSAO: "2026-10"
};
