// Idiomas (09/11): PT (padrão), EN, DE, ES, NL, FR. Escolha por ?lang=xx ou pelo seletor (memória em localStorage['cl-lang']);
// sem escolha salva, detecta pelo navigator.languages (idioma fora da lista = EN).
// Um idioma por vez na tela. Termos fixos sem tradução: Camilo Letter, Dark Ornamental, Dark Letter, freehand, guest spot.

const DICT = {
  pt: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: tatuagem freehand em Dark Ornamental e Dark Letter. Guest spots na Alemanha, Bélgica, Holanda e Espanha. Peça seu orçamento.',
    skip: 'Pular para o conteúdo',
    'nav.aria': 'Navegação principal',
    'nav.home': 'Camilo Letter, voltar ao início',
    'nav.datas': 'Datas',
    'nav.sessoes': 'Sessões',
    'nav.portfolio': 'Portfólio',
    'nav.shop': 'Shop',
    'nav.cta': 'Orçamento',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Menu do site',
    'lang.aria': 'Idioma',
    'lang.atual': 'Idioma: {l}',
    'lang.pt': 'Português',
    'lang.en': 'Inglês',
    'cta.main': 'Peça seu orçamento',
    'cta.fixa': 'Orçamento',
    'hero.text': 'Freehand direto no corpo, em Dark Ornamental e Dark Letter. Nesta temporada, em guest spots pela Europa.',
    'hero.alt': 'Tatuagem Dark Ornamental no pescoço e no peito, em preto e branco',
    'hero.next': 'Próxima parada',
    'hero.vbClasse': 's.',
    'hero.vbDef': 'Letras góticas em preto sólido, desenhadas à mão livre direto no corpo e encaixadas na anatomia.',
    'hero.all': 'Ver todas as datas ↓',
    'hero.countries': 'Alemanha · Bélgica · Holanda · Espanha',
    'datas.over': 'Próximas datas',
    'datas.title': 'Agenda',
    'datas.text': 'O orçamento é feito pelo formulário, e a data é combinada depois da aprovação.',
    'datas.list': 'Datas da temporada',
    'datas.tag': 'Próxima parada',
    'datas.done': 'Encerrado',
    'datas.from': 'A partir de',
    'datas.to': 'a',
    'datas.brazil': 'Brasil',
    'datas.brazilText': 'Agenda reabre pelo formulário',
    'datas.brazilAbre': 'Agenda abre em',
    'datas.brazilLink': 'Pedir orçamento →',
    'datas.note': 'Vagas limitadas.',
    'datas.insta': '{h} no Instagram (abre em nova aba)',
    'orc.kicker': 'Próximo passo',
    'orc.title': 'Orçamento',
    'orc.text': 'Você me conta a ideia pelo formulário: o que quer tatuar, em que parte do corpo, o tamanho aproximado e as referências.',
    'orc.quem1': 'Seu passo', 'orc.quem2': 'Minha resposta', 'orc.quem3': 'Reserva da data', 'orc.quem4': 'Sessão',
    'orc.p2t': 'Eu leio o pedido e respondo com o valor, o tempo de sessão e as datas possíveis.',
    'orc.p4t': 'Com o sinal confirmado, a data fica marcada. Os últimos detalhes a gente alinha antes da sessão, e o desenho nasce na pele, à mão livre.',
    'orc.sub': 'Resposta pelo WhatsApp.',
    'selo.conf': 'A CONFIRMAR',
    'orc.p1': 'Formulário', 'orc.p2': 'Resposta', 'orc.p3': 'Sinal', 'orc.p4': 'Data',
    'orc.p3t': 'Para garantir a data, um sinal. Valor e forma de pagamento: [A CARREGAR].',
    'orc.passos': 'Como funciona o orçamento',
    'selo.ex': 'EXEMPLO',
    'loader': 'Carregando',
    'orc.cta': 'Peça seu orçamento →',
    'foot.aria': 'Links do rodapé',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Orçamento',
    'foot.priv': 'Privacidade',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'],
  },
  en: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: freehand tattoos in Dark Ornamental and Dark Letter. Guest spots in Germany, Belgium, the Netherlands and Spain. Get a quote.',
    skip: 'Skip to content',
    'nav.aria': 'Main navigation',
    'nav.home': 'Camilo Letter, back to top',
    'nav.datas': 'Dates',
    'nav.sessoes': 'Sessions',
    'nav.portfolio': 'Portfolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Quote',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Site menu',
    'lang.aria': 'Language',
    'lang.atual': 'Language: {l}',
    'lang.pt': 'Portuguese',
    'lang.en': 'English',
    'cta.main': 'Get a quote',
    'cta.fixa': 'Get a quote',
    'hero.text': 'Freehand drawn straight onto the body, in Dark Ornamental and Dark Letter. This season, on guest spots across Europe.',
    'hero.alt': 'Dark Ornamental tattoo on the neck and chest, in black and white',
    'hero.next': 'Next stop',
    'hero.vbClasse': 'n.',
    'hero.vbDef': 'Gothic letters in solid black, drawn freehand straight onto the body and fitted to the anatomy.',
    'hero.all': 'See all dates ↓',
    'hero.countries': 'Germany · Belgium · Netherlands · Spain',
    'datas.over': 'Upcoming dates',
    'datas.title': 'Dates',
    'datas.text': 'Quotes are handled through the form, and the date is set once approved.',
    'datas.list': 'Season dates',
    'datas.tag': 'Next stop',
    'datas.done': 'Done',
    'datas.from': 'From',
    'datas.to': 'to',
    'datas.brazil': 'Brazil',
    'datas.brazilText': 'Quote requests reopen through the form',
    'datas.brazilAbre': 'Bookings open in',
    'datas.brazilLink': 'Request a quote →',
    'datas.note': 'Limited spots.',
    'datas.insta': '{h} on Instagram (opens in a new tab)',
    'orc.kicker': 'Next step',
    'orc.title': 'Quote',
    'orc.text': 'Tell me the idea through the form: what you want tattooed, where on the body, the approximate size and your references.',
    'orc.quem1': 'Your step', 'orc.quem2': 'My reply', 'orc.quem3': 'Booking the date', 'orc.quem4': 'Session',
    'orc.p2t': 'I read your request and reply with the price, the session length and the available dates.',
    'orc.p4t': 'Once the deposit is confirmed, your date is set. We align the last details before the session, and the design is born on the skin, freehand.',
    'orc.sub': 'You’ll get a reply on WhatsApp.',
    'selo.conf': 'TO CONFIRM',
    'orc.p1': 'Form', 'orc.p2': 'Reply', 'orc.p3': 'Deposit', 'orc.p4': 'Date',
    'orc.p3t': 'A deposit secures your date. Amount and payment method: [TO LOAD].',
    'orc.passos': 'How the quote works',
    'selo.ex': 'EXAMPLE',
    'loader': 'Loading',
    'orc.cta': 'Get a quote →',
    'foot.aria': 'Footer links',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Quote',
    'foot.priv': 'Privacy',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  },
  de: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: Freehand-Tattoos in Dark Ornamental und Dark Letter. Guest Spots in Deutschland, Belgien, den Niederlanden und Spanien. Jetzt Angebot anfragen.',
    skip: 'Zum Inhalt springen',
    'nav.aria': 'Hauptnavigation',
    'nav.home': 'Camilo Letter, zurück zum Anfang',
    'nav.datas': 'Termine',
    'nav.sessoes': 'Sessions',
    'nav.portfolio': 'Portfolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Anfrage',
    'nav.menu': 'Menü',
    'nav.menuAria': 'Seitenmenü',
    'lang.aria': 'Sprache',
    'lang.atual': 'Sprache: {l}',
    'lang.pt': 'Portugiesisch',
    'lang.en': 'Englisch',
    'cta.main': 'Angebot anfragen',
    'cta.fixa': 'Anfrage',
    'hero.text': 'Freehand direkt auf der Haut, in Dark Ornamental und Dark Letter. Diese Saison als Guest Spot quer durch Europa.',
    'hero.alt': 'Dark-Ornamental-Tattoo an Hals und Brust, in Schwarz-Weiß',
    'hero.next': 'Nächster Stopp',
    'hero.vbClasse': 'Subst.',
    'hero.vbDef': 'Gotische Buchstaben in sattem Schwarz, freihand direkt auf den Körper gezeichnet und an die Anatomie angepasst.',
    'hero.all': 'Alle Termine ansehen ↓',
    'hero.countries': 'Deutschland · Belgien · Niederlande · Spanien',
    'datas.over': 'Nächste Termine',
    'datas.title': 'Termine',
    'datas.text': 'Die Anfrage läuft über das Formular, der Termin wird nach der Zusage vereinbart.',
    'datas.list': 'Termine der Saison',
    'datas.tag': 'Nächster Stopp',
    'datas.done': 'Beendet',
    'datas.from': 'Ab',
    'datas.to': 'bis',
    'datas.brazil': 'Brasilien',
    'datas.brazilText': 'Anfragen wieder über das Formular',
    'datas.brazilAbre': 'Termine öffnen in',
    'datas.brazilLink': 'Angebot anfragen →',
    'datas.note': 'Begrenzte Plätze.',
    'datas.insta': '{h} auf Instagram (öffnet in neuem Tab)',
    'orc.kicker': 'Nächster Schritt',
    'orc.title': 'Anfrage',
    'orc.text': 'Erzähl mir deine Idee über das Formular: was du dir tätowieren lassen möchtest, an welcher Körperstelle, die ungefähre Größe und deine Referenzen.',
    'orc.quem1': 'Dein Schritt', 'orc.quem2': 'Meine Antwort', 'orc.quem3': 'Termin sichern', 'orc.quem4': 'Session',
    'orc.p2t': 'Ich lese deine Anfrage und antworte mit dem Preis, der Dauer der Session und den möglichen Terminen.',
    'orc.p4t': 'Sobald die Anzahlung bestätigt ist, steht dein Termin. Die letzten Details klären wir vor der Session, und das Motiv entsteht freihand auf der Haut.',
    'orc.sub': 'Antwort per WhatsApp.',
    'selo.conf': 'NOCH OFFEN',
    'orc.p1': 'Formular', 'orc.p2': 'Antwort', 'orc.p3': 'Anzahlung', 'orc.p4': 'Termin',
    'orc.p3t': 'Eine Anzahlung sichert deinen Termin. Betrag und Zahlungsart: [A CARREGAR].',
    'orc.passos': 'So läuft die Anfrage ab',
    'selo.ex': 'BEISPIEL',
    'loader': 'Lädt',
    'orc.cta': 'Angebot anfragen →',
    'foot.aria': 'Links im Footer',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Anfrage',
    'foot.priv': 'Datenschutz',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'],
  },
  es: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: tatuajes freehand en Dark Ornamental y Dark Letter. Guest spots en Alemania, Bélgica, Países Bajos y España. Pide tu presupuesto.',
    skip: 'Saltar al contenido',
    'nav.aria': 'Navegación principal',
    'nav.home': 'Camilo Letter, volver al inicio',
    'nav.datas': 'Fechas',
    'nav.sessoes': 'Sesiones',
    'nav.portfolio': 'Portafolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Presupuesto',
    'nav.menu': 'Menú',
    'nav.menuAria': 'Menú del sitio',
    'lang.aria': 'Idioma',
    'lang.atual': 'Idioma: {l}',
    'lang.pt': 'Portugués',
    'lang.en': 'Inglés',
    'cta.main': 'Pide tu presupuesto',
    'cta.fixa': 'Presupuesto',
    'hero.text': 'Freehand directo sobre el cuerpo, en Dark Ornamental y Dark Letter. Esta temporada, en guest spots por Europa.',
    'hero.alt': 'Tatuaje Dark Ornamental en el cuello y el pecho, en blanco y negro',
    'hero.next': 'Próxima parada',
    'hero.vbClasse': 's.',
    'hero.vbDef': 'Letras góticas en negro sólido, dibujadas a mano alzada directamente sobre el cuerpo y adaptadas a la anatomía.',
    'hero.all': 'Ver todas las fechas ↓',
    'hero.countries': 'Alemania · Bélgica · Países Bajos · España',
    'datas.over': 'Próximas fechas',
    'datas.title': 'Agenda',
    'datas.text': 'El presupuesto se pide por el formulario y la fecha se acuerda tras la aprobación.',
    'datas.list': 'Fechas de la temporada',
    'datas.tag': 'Próxima parada',
    'datas.done': 'Finalizado',
    'datas.from': 'Desde el',
    'datas.to': 'al',
    'datas.brazil': 'Brasil',
    'datas.brazilText': 'La agenda se reabre por el formulario',
    'datas.brazilAbre': 'La agenda abre en',
    'datas.brazilLink': 'Pedir presupuesto →',
    'datas.note': 'Plazas limitadas.',
    'datas.insta': '{h} en Instagram (se abre en una pestaña nueva)',
    'orc.kicker': 'Siguiente paso',
    'orc.title': 'Presupuesto',
    'orc.text': 'Cuéntame tu idea en el formulario: qué quieres tatuarte, en qué parte del cuerpo, el tamaño aproximado y tus referencias.',
    'orc.quem1': 'Tu paso', 'orc.quem2': 'Mi respuesta', 'orc.quem3': 'Reserva de la fecha', 'orc.quem4': 'Sesión',
    'orc.p2t': 'Leo tu solicitud y te respondo con el precio, la duración de la sesión y las fechas posibles.',
    'orc.p4t': 'Con la señal confirmada, la fecha queda reservada. Los últimos detalles los cerramos antes de la sesión, y el diseño nace en la piel, a mano alzada.',
    'orc.sub': 'Respuesta por WhatsApp.',
    'selo.conf': 'POR CONFIRMAR',
    'orc.p1': 'Formulario', 'orc.p2': 'Respuesta', 'orc.p3': 'Señal', 'orc.p4': 'Fecha',
    'orc.p3t': 'Para asegurar la fecha, una señal. Importe y forma de pago: [A CARREGAR].',
    'orc.passos': 'Cómo funciona el presupuesto',
    'selo.ex': 'EJEMPLO',
    'loader': 'Cargando',
    'orc.cta': 'Pide tu presupuesto →',
    'foot.aria': 'Enlaces del pie de página',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Presupuesto',
    'foot.priv': 'Privacidad',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
  },
  nl: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter: freehand tattoos in Dark Ornamental en Dark Letter. Guest spots in Duitsland, België, Nederland en Spanje. Vraag je offerte aan.',
    skip: 'Naar de inhoud',
    'nav.aria': 'Hoofdnavigatie',
    'nav.home': 'Camilo Letter, terug naar boven',
    'nav.datas': 'Data',
    'nav.sessoes': 'Sessies',
    'nav.portfolio': 'Portfolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Offerte',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Sitemenu',
    'lang.aria': 'Taal',
    'lang.atual': 'Taal: {l}',
    'lang.pt': 'Portugees',
    'lang.en': 'Engels',
    'cta.main': 'Vraag je offerte aan',
    'cta.fixa': 'Offerte',
    'hero.text': 'Freehand direct op het lichaam, in Dark Ornamental en Dark Letter. Dit seizoen op guest spots door heel Europa.',
    'hero.alt': 'Dark Ornamental-tattoo op de nek en de borst, in zwart-wit',
    'hero.next': 'Volgende stop',
    'hero.vbClasse': 'zn.',
    'hero.vbDef': 'Gotische letters in diep zwart, uit de vrije hand direct op het lichaam getekend en afgestemd op de anatomie.',
    'hero.all': 'Bekijk alle data ↓',
    'hero.countries': 'Duitsland · België · Nederland · Spanje',
    'datas.over': 'Komende data',
    'datas.title': 'Agenda',
    'datas.text': 'De offerte loopt via het formulier; de datum spreken we af na goedkeuring.',
    'datas.list': 'Data van het seizoen',
    'datas.tag': 'Volgende stop',
    'datas.done': 'Afgelopen',
    'datas.from': 'Vanaf',
    'datas.to': 'tot',
    'datas.brazil': 'Brazilië',
    'datas.brazilText': 'Aanvragen weer via het formulier',
    'datas.brazilAbre': 'De agenda opent over',
    'datas.brazilLink': 'Offerte aanvragen →',
    'datas.note': 'Beperkt aantal plekken.',
    'datas.insta': '{h} op Instagram (opent in een nieuw tabblad)',
    'orc.kicker': 'Volgende stap',
    'orc.title': 'Offerte',
    'orc.text': 'Vertel me je idee via het formulier: wat je wilt laten tatoeëren, op welke plek, de geschatte grootte en je referenties.',
    'orc.quem1': 'Jouw stap', 'orc.quem2': 'Mijn antwoord', 'orc.quem3': 'Datum vastleggen', 'orc.quem4': 'Sessie',
    'orc.p2t': 'Ik lees je aanvraag en antwoord met de prijs, de duur van de sessie en de mogelijke data.',
    'orc.p4t': 'Zodra de aanbetaling binnen is, staat je datum vast. De laatste details stemmen we vóór de sessie af, en het ontwerp ontstaat op de huid, uit de vrije hand.',
    'orc.sub': 'Antwoord via WhatsApp.',
    'selo.conf': 'NOG TE BEVESTIGEN',
    'orc.p1': 'Formulier', 'orc.p2': 'Antwoord', 'orc.p3': 'Aanbetaling', 'orc.p4': 'Datum',
    'orc.p3t': 'Een aanbetaling legt je datum vast. Bedrag en betaalwijze: [A CARREGAR].',
    'orc.passos': 'Zo werkt de offerte',
    'selo.ex': 'VOORBEELD',
    'loader': 'Laden',
    'orc.cta': 'Vraag je offerte aan →',
    'foot.aria': 'Links in de footer',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Offerte',
    'foot.priv': 'Privacy',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FEB', 'MRT', 'APR', 'MEI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEC'],
  },
  fr: {
    'meta.title': 'Camilo Letter · Dark Ornamental × Dark Letter · Guest Europe',
    'meta.desc': 'Camilo Letter : tatouage freehand en Dark Ornamental et Dark Letter. Guest spots en Allemagne, en Belgique, aux Pays-Bas et en Espagne. Demandez votre devis.',
    skip: 'Aller au contenu',
    'nav.aria': 'Navigation principale',
    'nav.home': 'Camilo Letter, retour en haut',
    'nav.datas': 'Dates',
    'nav.sessoes': 'Séances',
    'nav.portfolio': 'Portfolio',
    'nav.shop': 'Shop',
    'nav.cta': 'Devis',
    'nav.menu': 'Menu',
    'nav.menuAria': 'Menu du site',
    'lang.aria': 'Langue',
    'lang.atual': 'Langue : {l}',
    'lang.pt': 'Portugais',
    'lang.en': 'Anglais',
    'cta.main': 'Demandez votre devis',
    'cta.fixa': 'Devis',
    'hero.text': 'Du freehand directement sur le corps, en Dark Ornamental et Dark Letter. Cette saison, en guest spots à travers l’Europe.',
    'hero.alt': 'Tatouage Dark Ornamental sur le cou et la poitrine, en noir et blanc',
    'hero.next': 'Prochaine étape',
    'hero.vbClasse': 'n.',
    'hero.vbDef': 'Lettres gothiques en noir plein, dessinées à main levée directement sur le corps et ajustées à l’anatomie.',
    'hero.all': 'Voir toutes les dates ↓',
    'hero.countries': 'Allemagne · Belgique · Pays-Bas · Espagne',
    'datas.over': 'Prochaines dates',
    'datas.title': 'Agenda',
    'datas.text': 'Le devis se demande via le formulaire, et la date est fixée après validation.',
    'datas.list': 'Dates de la saison',
    'datas.tag': 'Prochaine étape',
    'datas.done': 'Terminé',
    'datas.from': 'À partir du',
    'datas.to': 'au',
    'datas.brazil': 'Brésil',
    'datas.brazilText': 'Les demandes rouvrent via le formulaire',
    'datas.brazilAbre': 'L’agenda ouvre dans',
    'datas.brazilLink': 'Demander un devis →',
    'datas.note': 'Places limitées.',
    'datas.insta': '{h} sur Instagram (s’ouvre dans un nouvel onglet)',
    'orc.kicker': 'Prochaine étape',
    'orc.title': 'Devis',
    'orc.text': 'Racontez-moi votre idée via le formulaire : ce que vous voulez vous faire tatouer, à quel endroit du corps, la taille approximative et vos références.',
    'orc.quem1': 'Votre étape', 'orc.quem2': 'Ma réponse', 'orc.quem3': 'Réservation de la date', 'orc.quem4': 'Séance',
    'orc.p2t': 'Je lis votre demande et vous réponds avec le prix, la durée de la séance et les dates possibles.',
    'orc.p4t': 'Une fois l’acompte confirmé, la date est réservée. Les derniers détails, on les règle avant la séance, et le dessin naît sur la peau, à main levée.',
    'orc.sub': 'Réponse par WhatsApp.',
    'selo.conf': 'À CONFIRMER',
    'orc.p1': 'Formulaire', 'orc.p2': 'Réponse', 'orc.p3': 'Acompte', 'orc.p4': 'Date',
    'orc.p3t': 'Un acompte garantit votre date. Montant et mode de paiement : [A CARREGAR].',
    'orc.passos': 'Comment se passe le devis',
    'selo.ex': 'EXEMPLE',
    'loader': 'Chargement',
    'orc.cta': 'Demandez votre devis →',
    'foot.aria': 'Liens du pied de page',
    'foot.insta': 'Instagram @camilo.letter',
    'foot.orc': 'Devis',
    'foot.priv': 'Confidentialité',
    'foot.copy': '© 2026 Camilo Letter',
    'foot.sign': 'Freehand · guest spot',
    months: ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛ', 'SEP', 'OCT', 'NOV', 'DÉC'],
  },
};

export const LANGS = ['pt', 'en', 'de', 'es', 'nl', 'fr'];
export const NOMES = { pt: 'Português', en: 'English', de: 'Deutsch', es: 'Español', nl: 'Nederlands', fr: 'Français' };
export const HTML_LANG = { pt: 'pt-BR', en: 'en', de: 'de', es: 'es', nl: 'nl', fr: 'fr' };
const KEY = 'cl-lang';
const ouvintes = new Set();
const valido = (l) => LANGS.includes(l);

// Ordem: ?lang= (salva) → escolha salva → idioma do navegador (não salva) → EN.
export function detectar() {
  const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
  if (valido(q)) return { lang: q, url: true };
  try { const m = localStorage.getItem(KEY); if (valido(m)) return { lang: m }; } catch { /* sem storage */ }
  const nav = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
  for (const n of nav) { const p = String(n).slice(0, 2).toLowerCase(); if (valido(p)) return { lang: p }; }
  return { lang: 'en' };
}
function inicial() { const d = detectar(); if (d.url) guardar(d.lang); return d.lang; }
function guardar(l) { try { localStorage.setItem(KEY, l); } catch { /* sem storage */ } }

let lang = inicial();

export const getLang = () => lang;
export const t = (k, vars) => {
  let s = DICT[lang][k] ?? DICT.en[k] ?? DICT.pt[k] ?? k;
  if (vars && typeof s === 'string') for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, b);
  return s;
};
// Campo localizado de dado (JSON): obj.cidade_de → cidade_en → cidade_pt.
export const pick = (obj, base) => (obj ? obj[`${base}_${lang}`] ?? obj[`${base}_en`] ?? obj[`${base}_pt`] : undefined);
// Textos de seção: TX[lang] → TX.en → TX.pt.
export const txOf = (TX) => TX[lang] || TX.en || TX.pt;
export const ctaHref = () => `/orcamento/?lang=${lang}`;
export const onLang = (fn) => { ouvintes.add(fn); return () => ouvintes.delete(fn); };

// Seletor compacto (6 siglas). >= 1024: siglas em linha. < 1024: botão com a sigla atual abre a lista.
export function langSwitcherHTML(id = 'lang-lista') {
  return `<div class="lang" data-lang-sw>
      <button type="button" class="lang__cur" aria-expanded="false" aria-controls="${id}"><span data-lang-cur>${lang.toUpperCase()}</span><span class="lang__car" aria-hidden="true"></span></button>
      <div class="lang__list" id="${id}" role="group" data-i18n-aria="lang.aria">
        ${LANGS.map((l) => `<button type="button" data-lang="${l}" lang="${HTML_LANG[l]}" aria-label="${NOMES[l]}">${l.toUpperCase()}</button>`).join('')}
      </div>
    </div>`;
}
export function initLangSwitcher(root) {
  const sw = root.querySelector('[data-lang-sw]');
  if (!sw) return;
  const cur = sw.querySelector('.lang__cur');
  const botoes = sw.querySelectorAll('[data-lang]');
  const aberto = () => cur.getAttribute('aria-expanded') === 'true';
  const fechar = (foco) => { if (!aberto()) return; cur.setAttribute('aria-expanded', 'false'); sw.classList.remove('is-open'); if (foco) cur.focus(); };
  const marcar = () => {
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    sw.querySelector('[data-lang-cur]').textContent = lang.toUpperCase();
    cur.setAttribute('aria-label', t('lang.atual', { l: NOMES[lang] }));
  };
  cur.addEventListener('click', () => {
    const abrir = !aberto();
    cur.setAttribute('aria-expanded', String(abrir));
    sw.classList.toggle('is-open', abrir);
    if (abrir) (sw.querySelector('[data-lang][aria-pressed="true"]') || botoes[0]).focus();
  });
  botoes.forEach((b) => b.addEventListener('click', () => {
    const modoLista = getComputedStyle(cur).display !== 'none';
    setLang(b.dataset.lang);
    fechar(modoLista);
  }));
  sw.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aberto()) { e.preventDefault(); e.stopPropagation(); fechar(true); } });
  document.addEventListener('click', (e) => { if (aberto() && !sw.contains(e.target)) fechar(false); });
  sw.addEventListener('focusout', (e) => { if (aberto() && e.relatedTarget && !sw.contains(e.relatedTarget)) fechar(false); });
  marcar();
  onLang(marcar);
}

// Aplica textos estáticos marcados no DOM: data-i18n (texto), data-i18n-aria (aria-label), data-i18n-alt, data-cta (href).
// Página com meta própria (shop) marca <body data-meta-propria> e cuida do title/description.
export function apply(root = document) {
  document.documentElement.lang = HTML_LANG[lang];
  if (!document.body?.hasAttribute('data-meta-propria')) {
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.desc'));
  }
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', t(el.dataset.i18nAlt)));
  root.querySelectorAll('[data-cta]').forEach((el) => el.setAttribute('href', ctaHref()));
  root.querySelectorAll('[data-cta-br]').forEach((el) => el.setAttribute('href', ctaHref() + '&destino=brasil'));
}

export function setLang(l) {
  if (!valido(l) || l === lang) return;
  lang = l;
  guardar(l);
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  apply();
  ouvintes.forEach((fn) => fn(lang));
}

// "29 OUT – 05 NOV": o traço é desenhado (span.cl-dash aria-hidden) e o leitor de tela ouve "a"/"to".
export function dateRange(inicio, fim) {
  const m = DICT[lang].months;
  const [, mi, di] = inicio.split('-');
  const dash = `<span class="cl-dash" aria-hidden="true"></span><span class="sr-only"> ${t('datas.to')} </span>`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fim)) return `${t('datas.from')} ${di} ${m[+mi - 1]}`;
  const [, mf, df] = fim.split('-');
  return mi === mf ? `${di}${dash}${df} ${m[+mf - 1]}` : `${di} ${m[+mi - 1]}${dash}${df} ${m[+mf - 1]}`;
}
