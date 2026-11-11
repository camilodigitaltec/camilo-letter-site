/* /orcamento v2 (06/11/2026). Formulário de uma página em PT/EN/DE/ES/NL/FR (09/11, mesmo conjunto do site).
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
    { id: 'alemanha', pt: 'Frankenberg · Alemanha', en: 'Frankenberg · Germany', de: 'Frankenberg · Deutschland', es: 'Frankenberg · Alemania', nl: 'Frankenberg · Duitsland', fr: 'Frankenberg · Allemagne', estudio: 'schwarzmaler_tattoo', inicio: '2026-10-29', fim: '2026-11-05' },
    { id: 'belgica', pt: 'Bruxelas · Bélgica', en: 'Brussels · Belgium', de: 'Brüssel · Belgien', es: 'Bruselas · Bélgica', nl: 'Brussel · België', fr: 'Bruxelles · Belgique', estudio: 'n13supply', inicio: '2026-11-06', fim: '2026-11-17' },
    { id: 'holanda', pt: 'Amsterdã · Holanda', en: 'Amsterdam · Netherlands', de: 'Amsterdam · Niederlande', es: 'Ámsterdam · Países Bajos', nl: 'Amsterdam · Nederland', fr: 'Amsterdam · Pays-Bas', estudio: 'thefoxdenamsterdam', inicio: '2026-11-18', fim: '2026-11-23' },
    { id: 'espanha', pt: 'Barcelona · Espanha', en: 'Barcelona · Spain', de: 'Barcelona · Spanien', es: 'Barcelona · España', nl: 'Barcelona · Spanje', fr: 'Barcelona · Espagne', estudio: 'bhorn.tattoo', inicio: '2026-11-24', fim: '' }
  ];
  /* Opções: [id, pt, en, de, es, nl, fr] (índice = LANGS.indexOf(lang) + 1). */
  var PARTES = [
    ['pescoco', 'Pescoço', 'Neck', 'Hals', 'Cuello', 'Nek', 'Cou'],
    ['braco', 'Braço', 'Arm', 'Arm', 'Brazo', 'Arm', 'Bras'],
    ['antebraco', 'Antebraço', 'Forearm', 'Unterarm', 'Antebrazo', 'Onderarm', 'Avant-bras'],
    ['mao', 'Mão', 'Hand', 'Hand', 'Mano', 'Hand', 'Main'],
    ['peito', 'Peito', 'Chest', 'Brust', 'Pecho', 'Borst', 'Poitrine'],
    ['costas', 'Costas', 'Back', 'Rücken', 'Espalda', 'Rug', 'Dos'],
    ['costela', 'Costela', 'Ribs', 'Rippen', 'Costillas', 'Ribben', 'Côtes'],
    ['barriga', 'Barriga', 'Stomach', 'Bauch', 'Abdomen', 'Buik', 'Ventre'],
    ['coxa', 'Coxa', 'Thigh', 'Oberschenkel', 'Muslo', 'Dij', 'Cuisse'],
    ['canela', 'Canela', 'Shin', 'Schienbein', 'Espinilla', 'Scheen', 'Tibia'],
    ['panturrilha', 'Panturrilha', 'Calf', 'Wade', 'Gemelo', 'Kuit', 'Mollet'],
    ['rosto_cabeca', 'Rosto / cabeça', 'Face / head', 'Gesicht / Kopf', 'Cara / cabeza', 'Gezicht / hoofd', 'Visage / tête'],
    ['outras', 'Outra área', 'Other area', 'Andere Stelle', 'Otra zona', 'Andere plek', 'Autre zone']];
  var TAMANHOS = [
    ['p', 'Pequena · palma da mão', 'Small · palm-sized', 'Klein · handflächengroß', 'Pequeño · tamaño palma', 'Klein · handpalmgroot', 'Petite · taille de la paume'],
    ['m', 'Média · parte da área', 'Medium · part of the area', 'Mittel · Teil der Stelle', 'Mediano · parte de la zona', 'Middel · deel van de plek', 'Moyenne · une partie de la zone'],
    ['g', 'Grande · área inteira', 'Large · whole area', 'Groß · ganze Stelle', 'Grande · zona completa', 'Groot · hele plek', 'Grande · toute la zone'],
    ['nao_sei', 'Não sei', 'Not sure', 'Weiß ich nicht', 'No lo sé', 'Weet ik niet', 'Je ne sais pas']];
  var ESTILOS = [
    ['dark_ornamental', 'Dark Ornamental', 'Dark Ornamental', 'Dark Ornamental', 'Dark Ornamental', 'Dark Ornamental', 'Dark Ornamental'],
    ['dark_letter', 'Dark Letter', 'Dark Letter', 'Dark Letter', 'Dark Letter', 'Dark Letter', 'Dark Letter'],
    ['ambos', 'Os dois', 'Both', 'Beides', 'Los dos', 'Allebei', 'Les deux']];
  var LANGS = ['pt', 'en', 'de', 'es', 'nl', 'fr'];
  var HTML_LANG = { pt: 'pt-BR', en: 'en', de: 'de', es: 'es', nl: 'nl', fr: 'fr' };
  function rotulo(it) { return it[LANGS.indexOf(lang) + 1] || it[2]; }

  var T = {
    pt: { voltar: '← Camilo Letter', kicker: 'Peça seu orçamento', bloco1: 'Quem é você', bloco2: 'O guest spot', bloco3: 'A tattoo', bloco4: 'Enviar', intro: 'Conte a ideia, escolha a cidade do guest spot e eu respondo com o orçamento.',
      destino: 'Onde será a tattoo', destEuropa: 'Guest spot na Europa', destBrasil: 'Projeto no Brasil', introBr: 'Conte a ideia e a cidade onde você está. A agenda no Brasil reabre por este formulário e eu respondo com o orçamento.', bloco2Br: 'No Brasil', cidadeBr: 'Sua cidade', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'Cidade e estado onde você está.',
      cdTitulo: 'A agenda do Brasil abre em', cdFuso: 'horário de Brasília', cdTexto: 'O formulário para projetos no Brasil abre aqui, neste horário.', cdUn: ['dias', 'horas', 'min', 'seg'],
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
      destino: 'Where the tattoo will be', destEuropa: 'Guest spot in Europe', destBrasil: 'Project in Brazil', introBr: 'Tell me the idea and the city you are in. Bookings in Brazil reopen through this form and I will reply with a quote.', bloco2Br: 'In Brazil', cidadeBr: 'Your city', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'City and state where you are.',
      cdTitulo: 'Bookings for Brazil open in', cdFuso: 'Brasília time', cdTexto: 'The form for projects in Brazil opens here at that time.', cdUn: ['days', 'hours', 'min', 'sec'],
      offTitulo: 'Coming soon', offTexto: 'The quote form will be back soon. In the meantime, reach me on Instagram.',
      nome: 'Name', contato: 'Instagram or email', contatoDica: 'This is where I will reply.', contatoPh: '@your.handle · you@email.com', cidade: 'Guest spot city', parte: 'Body part',
      tamanho: 'Approximate size', estilo: 'Style', refs: 'References', opcional: '(optional)', refsDica: 'Pinterest, Drive or Instagram post link.',
      mensagem: 'Your idea', consent: 'I allow this data to be used only to reply to my quote.', privacidade: 'Privacy',
      enviar: 'Send request', enviando: 'Sending…', obrigado: 'Request received', obrigadoTexto: 'Thank you. I will reply through the contact you left.',
      escolha: 'Choose…', encerrada: 'closed', aPartir: 'from', naoSei: 'Not sure about the city yet',
      erObrig: 'Please fill in this field.', erContato: 'Use an Instagram @handle or a valid email.', erEscolha: 'Please choose an option.', erUrl: 'Paste a full link starting with https://',
      erMsg: 'Describe the idea in at least 10 characters.', erConsent: 'Tick the consent box to send.', erEnvio: 'Could not send right now. Try again or message @camilo.letter on Instagram.',
      erResumo: function (n) { return n + (n > 1 ? ' fields need attention.' : ' field needs attention.'); },
      faixa: 'DEMO MODE · TEST lead · nothing is sent', idioma: 'Language', meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
    de: { voltar: '← Camilo Letter', kicker: 'Angebot anfragen', bloco1: 'Wer du bist', bloco2: 'Der Guest Spot', bloco3: 'Das Tattoo', bloco4: 'Senden', intro: 'Erzähl mir deine Idee, wähl die Stadt des Guest Spots, und ich antworte mit einem Angebot.',
      destino: 'Wo das Tattoo gestochen wird', destEuropa: 'Guest Spot in Europa', destBrasil: 'Projekt in Brasilien', introBr: 'Erzähl mir deine Idee und in welcher Stadt du bist. Termine in Brasilien laufen wieder über dieses Formular, und ich antworte mit einem Angebot.', bloco2Br: 'In Brasilien', cidadeBr: 'Deine Stadt', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'Stadt und Bundesstaat, in dem du bist.',
      cdTitulo: 'Die Termine für Brasilien öffnen in', cdFuso: 'Brasília-Zeit', cdTexto: 'Das Formular für Projekte in Brasilien öffnet hier zu diesem Zeitpunkt.', cdUn: ['Tage', 'Std.', 'Min.', 'Sek.'],
      offTitulo: 'In Vorbereitung', offTexto: 'Das Anfrageformular ist bald wieder da. Bis dahin erreichst du mich auf Instagram.',
      nome: 'Name', contato: 'Instagram oder E-Mail', contatoDica: 'Hierüber antworte ich dir.', contatoPh: '@dein.profil · du@email.com', cidade: 'Stadt des Guest Spots', parte: 'Körperstelle',
      tamanho: 'Ungefähre Größe', estilo: 'Stil', refs: 'Referenzen', opcional: '(optional)', refsDica: 'Link zu Pinterest, Drive oder einem Instagram-Post.',
      mensagem: 'Deine Idee', consent: 'Ich erlaube, dass diese Daten nur zur Beantwortung meiner Anfrage verwendet werden.', privacidade: 'Datenschutz',
      enviar: 'Anfrage senden', enviando: 'Wird gesendet…', obrigado: 'Anfrage erhalten', obrigadoTexto: 'Danke. Ich antworte dir über den Kontakt, den du angegeben hast.',
      escolha: 'Auswählen…', encerrada: 'beendet', aPartir: 'ab', naoSei: 'Ich weiß die Stadt noch nicht',
      erObrig: 'Bitte fülle dieses Feld aus.', erContato: 'Gib ein Instagram-@profil oder eine gültige E-Mail an.', erEscolha: 'Bitte wähle eine Option.', erUrl: 'Füge einen vollständigen Link ein, der mit https:// beginnt',
      erMsg: 'Beschreibe die Idee in mindestens 10 Zeichen.', erConsent: 'Setz das Häkchen bei der Einwilligung, um zu senden.', erEnvio: 'Senden hat gerade nicht geklappt. Versuch es noch einmal oder schreib mir auf Instagram @camilo.letter.',
      erResumo: function (n) { return n + (n > 1 ? ' Felder müssen angepasst werden.' : ' Feld muss angepasst werden.'); },
      faixa: 'DEMO-MODUS · TEST-Lead · es wird nichts gesendet', idioma: 'Sprache', meses: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'] },
    es: { voltar: '← Camilo Letter', kicker: 'Pide tu presupuesto', bloco1: 'Quién eres', bloco2: 'El guest spot', bloco3: 'El tatuaje', bloco4: 'Enviar', intro: 'Cuéntame la idea, elige la ciudad del guest spot y te respondo con el presupuesto.',
      destino: 'Dónde será el tatuaje', destEuropa: 'Guest spot en Europa', destBrasil: 'Proyecto en Brasil', introBr: 'Cuéntame la idea y la ciudad donde estás. La agenda en Brasil se reabre por este formulario y te respondo con el presupuesto.', bloco2Br: 'En Brasil', cidadeBr: 'Tu ciudad', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'Ciudad y estado donde estás.',
      cdTitulo: 'La agenda de Brasil abre en', cdFuso: 'hora de Brasilia', cdTexto: 'El formulario para proyectos en Brasil se abre aquí a esa hora.', cdUn: ['días', 'horas', 'min', 's'],
      offTitulo: 'En preparación', offTexto: 'El formulario de presupuesto vuelve pronto. Mientras tanto, escríbeme por Instagram.',
      nome: 'Nombre', contato: 'Instagram o e-mail', contatoDica: 'Te respondo por aquí.', contatoPh: '@tu.perfil · tu@email.com', cidade: 'Ciudad del guest spot', parte: 'Parte del cuerpo',
      tamanho: 'Tamaño aproximado', estilo: 'Estilo', refs: 'Referencias', opcional: '(opcional)', refsDica: 'Enlace de Pinterest, Drive o una publicación de Instagram.',
      mensagem: 'Tu idea', consent: 'Autorizo el uso de estos datos solo para responder a mi presupuesto.', privacidade: 'Privacidad',
      enviar: 'Enviar solicitud', enviando: 'Enviando…', obrigado: 'Solicitud recibida', obrigadoTexto: 'Gracias. Te respondo por el contacto que dejaste.',
      escolha: 'Elige…', encerrada: 'finalizado', aPartir: 'desde el', naoSei: 'Todavía no sé la ciudad',
      erObrig: 'Rellena este campo.', erContato: 'Usa tu @perfil de Instagram o un e-mail válido.', erEscolha: 'Elige una opción.', erUrl: 'Pega un enlace completo que empiece por https://',
      erMsg: 'Cuenta la idea en al menos 10 caracteres.', erConsent: 'Marca la autorización para enviar.', erEnvio: 'No se pudo enviar ahora. Inténtalo de nuevo o escríbeme por Instagram @camilo.letter.',
      erResumo: function (n) { return n + (n > 1 ? ' campos necesitan ajustes.' : ' campo necesita ajustes.'); },
      faixa: 'MODO DEMO · lead de PRUEBA · no se envía nada', idioma: 'Idioma', meses: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] },
    nl: { voltar: '← Camilo Letter', kicker: 'Vraag je offerte aan', bloco1: 'Wie je bent', bloco2: 'De guest spot', bloco3: 'De tattoo', bloco4: 'Versturen', intro: 'Vertel je idee, kies de stad van de guest spot en ik antwoord met een offerte.',
      destino: 'Waar de tattoo wordt gezet', destEuropa: 'Guest spot in Europa', destBrasil: 'Project in Brazilië', introBr: 'Vertel je idee en in welke stad je bent. Afspraken in Brazilië lopen weer via dit formulier en ik antwoord met een offerte.', bloco2Br: 'In Brazilië', cidadeBr: 'Jouw stad', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'Stad en deelstaat waar je bent.',
      cdTitulo: 'De agenda voor Brazilië opent over', cdFuso: 'tijd in Brasília', cdTexto: 'Het formulier voor projecten in Brazilië opent hier op dat moment.', cdUn: ['dagen', 'uur', 'min', 'sec'],
      offTitulo: 'In voorbereiding', offTexto: 'Het offerteformulier is binnenkort terug. Neem in de tussentijd contact op via Instagram.',
      nome: 'Naam', contato: 'Instagram of e-mail', contatoDica: 'Hier antwoord ik je.', contatoPh: '@jouw.profiel · jij@email.com', cidade: 'Stad van de guest spot', parte: 'Plek op het lichaam',
      tamanho: 'Geschatte grootte', estilo: 'Stijl', refs: 'Referenties', opcional: '(optioneel)', refsDica: 'Link naar Pinterest, Drive of een Instagram-post.',
      mensagem: 'Jouw idee', consent: 'Ik geef toestemming om deze gegevens alleen te gebruiken om op mijn offerteaanvraag te reageren.', privacidade: 'Privacy',
      enviar: 'Aanvraag versturen', enviando: 'Bezig met versturen…', obrigado: 'Aanvraag ontvangen', obrigadoTexto: 'Bedankt. Ik antwoord via het contact dat je hebt opgegeven.',
      escolha: 'Kies…', encerrada: 'afgelopen', aPartir: 'vanaf', naoSei: 'Ik weet de stad nog niet',
      erObrig: 'Vul dit veld in.', erContato: 'Gebruik je Instagram-@profiel of een geldig e-mailadres.', erEscolha: 'Kies een optie.', erUrl: 'Plak een volledige link die begint met https://',
      erMsg: 'Beschrijf het idee in minstens 10 tekens.', erConsent: 'Vink de toestemming aan om te versturen.', erEnvio: 'Versturen lukt nu niet. Probeer het opnieuw of stuur een bericht via Instagram @camilo.letter.',
      erResumo: function (n) { return n + (n > 1 ? ' velden moeten worden aangepast.' : ' veld moet worden aangepast.'); },
      faixa: 'DEMOMODUS · TEST-lead · er wordt niets verstuurd', idioma: 'Taal', meses: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'] },
    fr: { voltar: '← Camilo Letter', kicker: 'Demandez votre devis', bloco1: 'Qui vous êtes', bloco2: 'Le guest spot', bloco3: 'Le tatouage', bloco4: 'Envoyer', intro: 'Décrivez votre idée, choisissez la ville du guest spot et je vous réponds avec un devis.',
      destino: 'Où sera réalisé le tatouage', destEuropa: 'Guest spot en Europe', destBrasil: 'Projet au Brésil', introBr: 'Décrivez votre idée et la ville où vous êtes. Les demandes pour le Brésil rouvrent via ce formulaire et je vous réponds avec un devis.', bloco2Br: 'Au Brésil', cidadeBr: 'Votre ville', cidadeBrPh: 'Brasília · DF', cidadeBrDica: 'Ville et État où vous êtes.',
      cdTitulo: 'L’agenda pour le Brésil ouvre dans', cdFuso: 'heure de Brasilia', cdTexto: 'Le formulaire pour les projets au Brésil ouvre ici à ce moment-là.', cdUn: ['jours', 'heures', 'min', 's'],
      offTitulo: 'En préparation', offTexto: 'Le formulaire de devis revient bientôt. En attendant, écrivez-moi sur Instagram.',
      nome: 'Nom', contato: 'Instagram ou e-mail', contatoDica: 'C’est par ici que je vous réponds.', contatoPh: '@votre.profil · vous@email.com', cidade: 'Ville du guest spot', parte: 'Endroit du corps',
      tamanho: 'Taille approximative', estilo: 'Style', refs: 'Références', opcional: '(facultatif)', refsDica: 'Lien Pinterest, Drive ou d’une publication Instagram.',
      mensagem: 'Votre idée', consent: 'J’autorise l’utilisation de ces données uniquement pour répondre à ma demande de devis.', privacidade: 'Confidentialité',
      enviar: 'Envoyer la demande', enviando: 'Envoi…', obrigado: 'Demande reçue', obrigadoTexto: 'Merci. Je vous réponds via le contact que vous avez laissé.',
      escolha: 'Choisir…', encerrada: 'terminé', aPartir: 'à partir du', naoSei: 'Je ne connais pas encore la ville',
      erObrig: 'Veuillez remplir ce champ.', erContato: 'Indiquez votre @profil Instagram ou un e-mail valide.', erEscolha: 'Veuillez choisir une option.', erUrl: 'Collez un lien complet commençant par https://',
      erMsg: 'Décrivez l’idée en au moins 10 caractères.', erConsent: 'Cochez l’autorisation pour envoyer.', erEnvio: 'Impossible d’envoyer pour le moment. Réessayez ou écrivez-moi sur Instagram @camilo.letter.',
      erResumo: function (n) { return n + (n > 1 ? ' champs sont à corriger.' : ' champ est à corriger.'); },
      faixa: 'MODE DÉMO · lead TEST · rien n’est envoyé', idioma: 'Langue', meses: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] }
  };

  var $ = function (s) { return document.querySelector(s); };
  var lang = (function () {
    var ql = (q.get('lang') || '').toLowerCase();
    if (LANGS.indexOf(ql) >= 0) return ql;
    try { var m = localStorage.getItem('cl-lang'); if (LANGS.indexOf(m) >= 0) return m; } catch (e) {}
    var nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < nav.length; i++) { var p2 = String(nav[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(p2) >= 0) return p2; }
    return 'en';
  })();
  /* 11/11: destino = 'europa' (guest spot, padrão) ou 'brasil' (projeto no Brasil; cidade em texto livre). Link direto: ?destino=brasil */
  var destino = q.get('destino') === 'brasil' ? 'brasil' : 'europa';
  /* 11/11: abertura da agenda do Brasil. Antes de ABRE_BR o modo Brasil mostra a contagem no lugar do formulário. */
  var ABRE_BR = Date.parse(C.BRASIL_ABRE_EM || '') || 0;
  var enviado = false;
  function brFechado() { return destino === 'brasil' && ABRE_BR > 0 && Date.now() < ABRE_BR; }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  var UN1 = { pt: ['dia', 'hora'], en: ['day', 'hour'], de: ['Tag', 'Std.'], es: ['día', 'hora'], nl: ['dag', 'uur'], fr: ['jour', 'heure'] };
  function tique() {
    if (!ATIVO || enviado) return;
    var fechado = brFechado();
    if (fechado !== !$('#cd-br').hidden) { render(); return; }
    if (!fechado) return;
    var s = Math.max(0, Math.floor((ABRE_BR - Date.now()) / 1000));
    $('#cd-d').textContent = Math.floor(s / 86400); $('#cd-h').textContent = p2(Math.floor(s % 86400 / 3600));
    var un1 = UN1[lang] || UN1.en, un = T[lang].cdUn, nd = Math.floor(s / 86400), nh = Math.floor(s % 86400 / 3600);
    $('#cd-u0').textContent = nd === 1 ? un1[0] : un[0]; $('#cd-u1').textContent = nh === 1 ? un1[1] : un[1];
    $('#cd-m').textContent = p2(Math.floor(s % 3600 / 60)); $('#cd-s').textContent = p2(s % 60);
  }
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
      return '<label class="op"><input type="radio" name="' + nome + '" value="' + it[0] + '"' + (it[0] === atual ? ' checked' : '') + '><span>' + rotulo(it) + '</span></label>';
    }).join('');
  }

  function render() {
    var t = T[lang];
    document.documentElement.lang = HTML_LANG[lang];
    document.title = ({ pt: 'Orçamento', en: 'Quote', de: 'Anfrage', es: 'Presupuesto', nl: 'Offerte', fr: 'Devis' })[lang] + ' · Camilo Letter';
    document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (typeof t[k] === 'string') el.textContent = t[k]; });
    document.querySelectorAll('[data-ph]').forEach(function (el) { var k = el.getAttribute('data-ph'); if (typeof t[k] === 'string') el.placeholder = t[k]; });
    $('#voltar').href = '/?lang=' + lang;
    var br = destino === 'brasil';
    $('#intro').textContent = br ? t.introBr : t.intro;
    $('#t-bloco2').textContent = br ? t.bloco2Br : t.bloco2;
    $('#destino').setAttribute('aria-label', t.destino);
    document.querySelectorAll('#destino button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.destino === destino)); });
    $('#c-cidade').hidden = br; $('#c-cidade-br').hidden = !br;
    $('#f-cidade').required = !br; $('#f-cidade-br').required = br;
    if (ATIVO && !enviado) {
      var fechado = brFechado();
      $('#form').hidden = fechado; $('#cd-br').hidden = !fechado;
      if (fechado) {
        for (var iu = 0; iu < 4; iu++) $('#cd-u' + iu).textContent = t.cdUn[iu];
        var qd = '';
        try { qd = new Intl.DateTimeFormat(HTML_LANG[lang], { timeZone: 'America/Sao_Paulo', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(ABRE_BR)); } catch (e) {}
        $('#cd-quando').textContent = qd ? qd + ' (' + t.cdFuso + ')' : '';
        tique();
      }
    }
    $('#idioma').setAttribute('aria-label', t.idioma);
    document.querySelectorAll('#idioma button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var cid = DATAS.map(function (d) {
      var enc = d.fim && hoje > d.fim;
      return { v: d.id, t: (d[lang] || d.en) + ' · ' + faixaDatas(d) + (enc ? ' (' + t.encerrada + ')' : ''), dis: enc };
    });
    cid.push({ v: 'nao_sei', t: t.naoSei });
    preencherSelect($('#f-cidade'), cid, $('#f-cidade').value);
    preencherSelect($('#f-parte'), PARTES.map(function (p) { return { v: p[0], t: rotulo(p) }; }), $('#f-parte').value);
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
    if (destino === 'brasil') { marcar($('#f-cidade'), null, $('#e-cidade'), ''); campo('#f-cidade-br', '#e-cidade-br', $('#f-cidade-br').value.trim().length < 2 ? t.erObrig : ''); }
    else { marcar($('#f-cidade-br'), null, $('#e-cidade-br'), ''); campo('#f-cidade', '#e-cidade', $('#f-cidade').value ? '' : t.erEscolha); }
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
    var cbr = destino === 'brasil' ? $('#f-cidade-br').value.trim() : '';
    if (cbr) d = null;
    return {
      versao: 'cl-form-2', origem: 'site-orcamento', teste: TESTE || DEMO, enviado_em: new Date().toISOString(), idioma: lang,
      nome: $('#f-nome').value.trim(),
      contato: { tipo: v.ehEmail ? 'email' : 'instagram', valor: v.ehEmail ? c.toLowerCase() : '@' + c.replace(/^@/, '') },
      guest_spot: d ? { id: d.id, cidade: d.pt.split(' · ')[0], cidade_en: d.en.split(' · ')[0], estudio: d.estudio, inicio: d.inicio, fim: d.fim || null }
                    : cbr ? { id: 'brasil', cidade: cbr, cidade_en: cbr, estudio: null, inicio: null, fim: null }
                    : { id: 'nao_sei', cidade: null, cidade_en: null, estudio: null, inicio: null, fim: null },
      parte_corpo: $('#f-parte').value, tamanho: radio('tamanho'), estilo: radio('estilo'),
      referencias_url: $('#f-refs').value.trim() || null, mensagem: $('#f-msg').value.trim(),
      consentimento: { aceito: true, versao: C.CONSENTIMENTO_VERSAO || null },
      utm: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].reduce(function (o, k) { var x = q.get(k); if (x) o[k.slice(4)] = x; return o; }, {}),
      pagina: location.pathname, user_agent: navigator.userAgent.slice(0, 200)
    };
  }

  function concluir(p) {
    enviado = true;
    $('#form').hidden = true; $('#destino').hidden = true; $('.cab .intro').hidden = true; $('#fim').hidden = false;
    if (DEMO) { var b = $('#payload-box'); b.hidden = false; b.textContent = JSON.stringify(p, null, 2); }
    $('#h-fim').focus(); window.scrollTo(0, 0);
  }

  function enviar(ev) {
    ev.preventDefault();
    var t = T[lang]; $('#e-envio').textContent = '';
    if ($('#f-hp').value) return; // robô
    if (brFechado()) { render(); return; }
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
  document.querySelectorAll('#destino button').forEach(function (b) {
    b.addEventListener('click', function () {
      if (destino === b.dataset.destino) return;
      destino = b.dataset.destino;
      try { var u = new URL(location.href); if (destino === 'brasil') u.searchParams.set('destino', 'brasil'); else u.searchParams.delete('destino'); history.replaceState(null, '', u); } catch (e) {}
      render();
    });
  });
  if (ATIVO) { $('#destino').hidden = false; $('#aviso-off').hidden = true; $('#form').hidden = false; $('#form').addEventListener('submit', enviar); }
  render();
  if (ATIVO && ABRE_BR > Date.now()) setInterval(tique, 1000);
})();
