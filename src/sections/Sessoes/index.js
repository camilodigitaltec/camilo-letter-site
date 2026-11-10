import './sessoes.css';
import { videoFundo, videoTag } from '../../lib/videoFundo.js';
import { orn } from '../../lib/ornaments.js';
import { getLang, onLang, ctaHref, txOf } from '../../lib/i18n.js';
import { ScrollTrigger, reveal, gsap, reducedMotion, isDesktop } from '../../lib/smooth.js';
import { borrar } from '../../lib/borrar.js';
import { parallax } from '../_fatiaE/cyber.js';

// Como funcionam as sessões · DESIGN §5.6. Textos desta seção ficam aqui (não no dicionário geral).
// Sem preço, sem número de vagas, sem prazo. O que depende do Camilo = [A CARREGAR] (ver A-SUBSTITUIR.md).
const TX = {
  pt: {
    kicker: 'Sessões',
    title: 'Como funciona', titleA: 'Como ', titleB: 'funciona',
    intro: 'Do primeiro desenho na pele ao cuidado depois da sessão, o caminho é este.',
    list: 'Etapas da sessão',
    form: 'Abrir o formulário →',
    conf: 'A CONFIRMAR',
    ex: 'EXEMPLO',
    itens: [
      ['Freehand no corpo', 'O desenho é feito direto na pele, sem decalque, seguindo o encaixe do corpo.'],
      ['Orçamento pelo formulário', 'Conte a ideia, a parte do corpo e as referências. A resposta vem pelo WhatsApp.'],
      ['Sinal', 'Com o orçamento aprovado, a data é combinada.', 'Valor e regras do sinal'],
      ['Diária · 1 cliente por dia', 'A sessão é uma diária: um único cliente no dia, com o tempo todo dedicado à sua peça.'],
      ['Preparo', 'Orientações para antes da sessão.', 'Orientações de preparo do Camilo'],
      ['Cuidados', 'Orientações para depois da sessão.', 'Passo a passo de cuidados do Camilo'],
    ],
  },
  en: {
    kicker: 'Sessions',
    title: 'How it works', titleA: 'How it ', titleB: 'works',
    intro: 'From the first line drawn on the skin to aftercare, this is how it works.',
    list: 'Session steps',
    form: 'Open the form →',
    conf: 'TO CONFIRM',
    ex: 'EXAMPLE',
    itens: [
      ['Freehand on the body', 'The design is drawn straight onto the skin, with no stencil, following the flow of the body.'],
      ['Quote through the form', 'Share your idea, the body part and your references. The reply comes via WhatsApp.'],
      ['Deposit', 'Once the quote is approved, the date is set.', 'Deposit amount and terms'],
      ['Full day · one client per day', 'Each session takes the whole day: one client only, with all the time devoted to your piece.'],
      ['Before the session', 'Guidance for before the session.', "Camilo's preparation guidance"],
      ['Aftercare', 'Guidance for after the session.', "Camilo's aftercare step-by-step"],
    ],
  },
  de: {
    kicker: 'Sessions',
    title: 'Der Ablauf', titleA: 'Der ', titleB: 'Ablauf',
    intro: 'Von der ersten Linie auf der Haut bis zur Pflege nach der Session: So sieht der Weg aus.',
    list: 'Ablauf der Session',
    form: 'Zum Formular →',
    conf: 'NOCH OFFEN',
    ex: 'BEISPIEL',
    itens: [
      ['Freehand auf dem Körper', 'Das Motiv entsteht direkt auf der Haut, ohne Stencil, und folgt der Form des Körpers.'],
      ['Anfrage über das Formular', 'Erzähl mir deine Idee, die Körperstelle und deine Referenzen. Die Antwort kommt per WhatsApp.'],
      ['Anzahlung', 'Sobald das Angebot steht, wird der Termin vereinbart.', 'Höhe und Bedingungen der Anzahlung'],
      ['Ganzer Tag · ein Kunde pro Tag', 'Die Session dauert einen ganzen Tag: nur ein Kunde an diesem Tag, die ganze Zeit für dein Stück.'],
      ['Vorbereitung', 'Hinweise für die Zeit vor der Session.', 'Vorbereitungshinweise von Camilo'],
      ['Pflege', 'Hinweise für die Zeit nach der Session.', 'Pflegeanleitung von Camilo, Schritt für Schritt'],
    ],
  },
  es: {
    kicker: 'Sesiones',
    title: 'Cómo funciona', titleA: 'Cómo ', titleB: 'funciona',
    intro: 'Desde el primer trazo en la piel hasta los cuidados después de la sesión, este es el camino.',
    list: 'Etapas de la sesión',
    form: 'Abrir el formulario →',
    conf: 'POR CONFIRMAR',
    ex: 'EJEMPLO',
    itens: [
      ['Freehand sobre el cuerpo', 'El diseño se dibuja directamente sobre la piel, sin calco, siguiendo la forma del cuerpo.'],
      ['Presupuesto por el formulario', 'Cuéntame la idea, la parte del cuerpo y tus referencias. La respuesta llega por WhatsApp.'],
      ['Señal', 'Con el presupuesto aprobado, se acuerda la fecha.', 'Importe y condiciones de la señal'],
      ['Jornada completa · 1 cliente por día', 'La sesión ocupa el día entero: un único cliente ese día, con todo el tiempo dedicado a tu pieza.'],
      ['Preparación', 'Indicaciones para antes de la sesión.', 'Indicaciones de preparación de Camilo'],
      ['Cuidados', 'Indicaciones para después de la sesión.', 'Paso a paso de cuidados de Camilo'],
    ],
  },
  nl: {
    kicker: 'Sessies',
    title: 'Zo werkt het', titleA: 'Zo werkt ', titleB: 'het',
    intro: 'Van de eerste lijn op de huid tot de nazorg na de sessie: dit is de route.',
    list: 'Stappen van de sessie',
    form: 'Open het formulier →',
    conf: 'NOG TE BEVESTIGEN',
    ex: 'VOORBEELD',
    itens: [
      ['Freehand op het lichaam', 'Het ontwerp wordt direct op de huid getekend, zonder stencil, en volgt de vorm van het lichaam.'],
      ['Offerte via het formulier', 'Vertel je idee, de plek op het lichaam en je referenties. Het antwoord komt via WhatsApp.'],
      ['Aanbetaling', 'Is de offerte akkoord, dan spreken we de datum af.', 'Bedrag en voorwaarden van de aanbetaling'],
      ['Hele dag · 1 klant per dag', 'Een sessie duurt een hele dag: één klant die dag, met alle tijd voor jouw stuk.'],
      ['Voorbereiding', 'Richtlijnen voor vóór de sessie.', 'Voorbereidingsrichtlijnen van Camilo'],
      ['Nazorg', 'Richtlijnen voor na de sessie.', 'Nazorg van Camilo, stap voor stap'],
    ],
  },
  fr: {
    kicker: 'Séances',
    title: 'Comment ça se passe', titleA: 'Comment ça ', titleB: 'se passe',
    intro: 'Du premier trait sur la peau aux soins après la séance, voici le chemin.',
    list: 'Étapes de la séance',
    form: 'Ouvrir le formulaire →',
    conf: 'À CONFIRMER',
    ex: 'EXEMPLE',
    itens: [
      ['Freehand sur le corps', 'Le dessin est réalisé directement sur la peau, sans stencil, en suivant les lignes du corps.'],
      ['Devis via le formulaire', 'Décrivez l’idée, l’endroit du corps et vos références. La réponse arrive par WhatsApp.'],
      ['Acompte', 'Une fois le devis accepté, la date est fixée.', 'Montant et conditions de l’acompte'],
      ['Journée complète · 1 client par jour', 'La séance dure toute la journée : un seul client ce jour-là, tout le temps consacré à votre pièce.'],
      ['Préparation', 'Conseils pour avant la séance.', 'Conseils de préparation de Camilo'],
      ['Soins', 'Conseils pour après la séance.', 'Les soins pas à pas, par Camilo'],
    ],
  },
};
const EX = { 2: 'sessao-iii', 4: 'sessao-v', 5: 'sessao-vi' };
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// filete-estrela do DS (06 - Design System/ornamentos/filete-estrela.svg), inline, currentColor.
const FILETE = '<svg class="ses__fil" viewBox="0 0 400 30" width="240" height="18" aria-hidden="true" focusable="false"><path d="M0 15H178M222 15H400" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M0-48C3-14 14-3 48 0 14 3 3 14 0 48-3 14-14 3-48 0-14-3-3-14 0-48Z" transform="translate(200 15) scale(.28)" fill="currentColor"/></svg>';

export function mount() {
  const el = document.createElement('section');
  el.className = 'ses';
  el.id = 'sessoes';
  el.dataset.section = 'sessoes';
  el.setAttribute('aria-labelledby', 'ses-h2');
  el.innerHTML = `
    <div class="ses__in" data-pin>
      <div class="ses__col">
        <div class="ses__txt" data-reveal>
          <p class="kicker" data-reveal-item>${orn('star')}<span data-ses="kicker"></span>${orn('star')}</p>
          <h2 id="ses-h2" class="gothic h2 e-h2 ses__h2" data-reveal-item><span><span data-ses="titleA"></span><span class="blood" data-ses="titleB"></span></span></h2>
          <span class="filete-blood ses__fb" aria-hidden="true" data-reveal-item></span>
          <p class="ses__intro" data-reveal-item data-ses="intro"></p>
        </div>
        <div class="ses__janela" data-janela><div class="ses__rolo" data-rolo>
          <ol class="ses__grid" data-ses-list></ol>
        </div></div>
      </div>
      <div class="ses__fig faixa-void" aria-hidden="true">
        <img class="ses__brutal" src="/img/cyber/brutal.webp" alt="" loading="lazy" decoding="async" data-flutua>
      </div>
    </div>`;
  return el;
}

function render(el) {
  const tx = txOf(TX);
  el.querySelectorAll('[data-ses]').forEach((n) => { n.textContent = tx[n.dataset.ses]; });
  const ol = el.querySelector('[data-ses-list]');
  ol.setAttribute('aria-label', tx.list);
  ol.innerHTML = tx.itens.map(([titulo, texto, falta], i) => `
    <li class="ses__card${EX[i] ? ' has-ex' : ''}">
      ${EX[i] ? `<span class="ex-seal" data-exemplo="${EX[i]}">${esc(tx.ex)}</span>` : ''}
      <span class="ses__num" aria-hidden="true">${ROMANOS[i]}</span>
      <h3 class="ses__t"><span class="sr-only">${i + 1}. </span>${esc(titulo)}</h3>
      <p class="ses__p">${esc(texto)}${i === 1 ? ` <span class="ph ph--inline">${esc(tx.conf)}</span>` : ''}</p>
      ${i === 1 ? `<a class="tlink ses__link" data-cta href="${ctaHref()}">${esc(tx.form)}</a>` : ''}
      ${falta ? `<p class="ses__ph"><span class="ph">[A CARREGAR]</span><span>${esc(falta)}</span></p>` : ''}
    </li>`).join('');
}

// 04/11 12h (Camilo): mesma receita da Agenda (pinAgenda). Desktop: cabeçalho + asa parados, só o rolo dos passos sobe
// numa janela; cada passo entra em fromTo (opacity/y). Celular / movimento reduzido: fluxo normal.
let pinTl = null;
function pinSessoes(el) {
  pinTl?.scrollTrigger?.kill(); pinTl?.kill(); pinTl = null;
  const alvo = el.querySelector('[data-pin]');
  const janela = el.querySelector('[data-janela]');
  const rolo = el.querySelector('[data-rolo]');
  const cards = [...rolo.querySelectorAll('.ses__card')];
  gsap.set([rolo, ...cards], { clearProps: 'transform,opacity' });
  if (reducedMotion || !isDesktop()) { el.classList.remove('is-pin'); return; }
  el.classList.add('is-pin');
  const curso = () => Math.max(0, rolo.scrollHeight - janela.clientHeight);
  pinTl = gsap.timeline({
    scrollTrigger: {
      trigger: alvo, pin: true, pinSpacing: true, scrub: 0.4, anticipatePin: 1, invalidateOnRefresh: true,
      start: 'top top+=88px',
      end: () => '+=' + Math.round(curso() + window.innerHeight * 0.35),
    },
  });
  const total = cards.length;
  cards.forEach((c, i) => {
    if (i === 0) return;
    const at = 0.04 + ((i - 1) / Math.max(1, total - 1)) * 0.62;
    pinTl.fromTo(c, { opacity: 0, y: 32 }, { opacity: 1, y: 0, ease: 'power1.out', duration: 0.22 }, at);
  });
  pinTl.fromTo(rolo, { y: 0 }, { y: () => -curso(), ease: 'none', duration: 1 }, 0);
}

export function init(el) {
  // 07/11 (Camilo): em Como funciona só o CYBER-09 (bloco brutal) fica na tela; asa (CYBER-08) e lâmina (CYBER-07) saíram.
  // Fatia J: flutuação leve do objeto chrome (y ±12px, yoyo ~7 s, só transform). Parada em movimento reduzido.
  if (!reducedMotion) el.querySelectorAll('[data-flutua]').forEach((n) => gsap.fromTo(n, { y: -12 }, { y: 12, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true }));

  render(el);
  // Re-render troca os cartões: o reveal já rodou (once), então os novos nascem visíveis.
  onLang(() => { render(el); pinSessoes(el); ScrollTrigger.refresh(); });
  reveal(el);
  borrar(el.querySelector('.ses__h2'));
  parallax(el);
  pinSessoes(el);
  let desk = isDesktop();
  window.addEventListener('resize', () => { if (isDesktop() !== desk) { desk = isDesktop(); pinSessoes(el); ScrollTrigger.refresh(); } });
}
