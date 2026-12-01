"use strict";

const CHIAVE = "parola-del-giorno";
// Giorni di attesa prima di ripassare una parola, in base al livello raggiunto.
const INTERVALLI = [0, 1, 3, 7, 14, 30];
const DOMANDE_PER_PROVA = 10;

// Parole dal significato vicino: non compaiono come alternative nella stessa domanda.
const SIMILI = [
  "aduso avvezzo",
  "abulia accidia ignavia tedio",
  "albagia protervia protervo sicumera iattanza spocchia sussiego tracotante saccente tronfio vanaglorioso sprezzante insolente impudente",
  "alacre solerte sedulo indefesso",
  "astio livore",
  "astruso arcano sibillino ostico",
  "bislacco balzano estroso",
  "caduco effimero evanescente labile",
  "callido scaltro sagace perspicace",
  "coacervo congerie miscellanea",
  "corroborare suffragare",
  "cupidigia bramosia",
  "desueto vieto frusto stantio retrivo",
  "esiziale ferale nefasto infausto deleterio iniquo",
  "mendace fallace menzognero fittizio spurio",
  "mesto mestizia accorato gemebondo querulo",
  "stigmatizzare deplorare deprecare esecrare vituperare denigrare",
  "pervicace intransigente tetragono indomito",
  "nequizia perfidia nefando turpe efferato",
  "redarguire rampogna reprimenda intemerata rimostranza",
  "vetusto atavico annoso diuturno inveterato",
  "nocumento iattura",
  "pleonastico ridondante prolisso verboso pletorico pletora profluvio dovizia",
  "magniloquente roboante paludato forbito",
  "mellifluo suadente lezioso melenso stucchevole affettato artefatto smanceria",
  "dileggio beffardo sardonico caustico",
  "deferente ossequioso",
  "cimento temerario intrepido",
  "encomio panegirico encomiabile mirabile",
  "gaglioffo fellone maramaldo",
  "contrito compunto",
  "elargire prodigo munifico magnanimo largizione",
  "pusillanime pusillanimità codardia imbelle",
  "gaio giulivo giubilo",
  "crapula gozzoviglia",
  "ambascia angustia cruccio rammarico",
  "ameno gioviale",
  "inane inconcludente",
  "perspicuo nitore",
  "restio ritroso riluttante refrattario",
  "ubertoso ferace opimo florido",
  "emaciato macilento scarno",
  "impervio gravoso oneroso",
  "ineluttabile ineludibile",
  "sordido gretto meschino taccagno rapace",
  "inconsulto incauto insipiente stolido dabbenaggine",
  "agognare anelito vagheggiare concupire uzzolo ghiribizzo",
  "abbacinare obnubilare ottenebrare adombrare",
  "lugubre tetro",
  "vacuo fatuo frivolo scialbo"
].map(g => g.split(" "));
function simili(a, b) { return SIMILI.some(g => g.includes(a) && g.includes(b)); }

const contenuto = document.getElementById("contenuto");
const perNome = new Map(PAROLE.map(p => [p.parola, p]));
let stato = carica();
let vista = "oggi";
let giornoMostrato = "";
let avvisoSalvataggio = false;

// ---------- Date (ora locale) ----------
function oggi() {
  const d = new Date();
  const due = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;
}
function numeroGiorno(iso) {
  const [a, m, g] = iso.split("-").map(Number);
  return Date.UTC(a, m - 1, g) / 86400000;
}
function piuGiorni(iso, n) {
  return new Date((numeroGiorno(iso) + n) * 86400000).toISOString().slice(0, 10);
}
function dataLeggibile(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("it-IT",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

// ---------- Salvataggio ----------
function valida(s) {
  const data = /^\d{4}-\d{2}-\d{2}$/;
  return !!s && Array.isArray(s.imparate) && s.imparate.every(v =>
    v && typeof v.parola === "string" && data.test(v.data) && data.test(v.ripasso) &&
    Number.isInteger(v.livello) && v.livello >= 0 && v.livello < INTERVALLI.length &&
    Number.isInteger(v.giuste) && Number.isInteger(v.errate)) &&
    // "verifiche" manca nelle copie salvate con la prima versione.
    (s.verifiche === undefined || (Array.isArray(s.verifiche) && s.verifiche.every(r =>
      r && typeof r.periodo === "string" && data.test(r.data) &&
      Number.isInteger(r.punti) && Number.isInteger(r.totale) && r.totale > 0)));
}
function carica() {
  try {
    const s = JSON.parse(localStorage.getItem(CHIAVE));
    if (valida(s)) return s;
  } catch { /* dati assenti o illeggibili: si riparte da zero */ }
  return { imparate: [] };
}
function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); }
  catch { avvisoSalvataggio = true; }
}

// ---------- Logica ----------
function note() { return stato.imparate.filter(v => perNome.has(v.parola)); }

// Restituisce la parola di oggi, sbloccandone una nuova se serve.
function parolaDiOggi() {
  const giorno = oggi();
  const presente = note().find(v => v.data === giorno);
  if (presente) return perNome.get(presente.parola);
  const viste = new Set(stato.imparate.map(v => v.parola));
  const nuove = PAROLE.filter(p => !viste.has(p.parola));
  if (!nuove.length) return null;
  // Hanno la precedenza le parole che possiedono già una scheda estesa.
  const estese = nuove.filter(x => APPROFONDIMENTI[x.parola]);
  const scelta = caso(estese.length ? estese : nuove);
  stato.imparate.push({ parola: scelta.parola, data: giorno, ripasso: giorno, livello: 0, giuste: 0, errate: 0 });
  salva();
  return scelta;
}
function serie() {
  const giorni = new Set(stato.imparate.map(v => v.data));
  let g = oggi(), n = 0;
  while (giorni.has(g)) { n++; g = piuGiorni(g, -1); }
  return n;
}
function daRipassare() { return note().filter(v => v.ripasso <= oggi()); }

function caso(lista) { return lista[Math.floor(Math.random() * lista.length)]; }
function mescola(lista) {
  const c = [...lista];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

// Un ripasso fatto in anticipo non fa salire di livello; un errore azzera sempre.
function registra(voce, corretta) {
  const giorno = oggi();
  if (!corretta) {
    voce.errate++;
    voce.livello = 0;
    voce.ripasso = giorno;
  } else {
    voce.giuste++;
    if (voce.ripasso <= giorno) {
      voce.livello = Math.min(voce.livello + 1, INTERVALLI.length - 1);
      voce.ripasso = piuGiorni(giorno, INTERVALLI[voce.livello]);
    }
  }
  salva();
}

function normalizza(t) {
  return t.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// ---------- Interfaccia ----------
function el(tag, attributi = {}, ...figli) {
  const nodo = document.createElement(tag);
  for (const [k, v] of Object.entries(attributi)) {
    if (k.startsWith("on")) nodo.addEventListener(k.slice(2), v);
    else if (v !== false) nodo.setAttribute(k, v === true ? "" : v);
  }
  nodo.append(...figli.filter(f => f !== null));
  return nodo;
}
function bottone(testo, azione, classe = "") {
  return el("button", { type: "button", class: classe, onclick: azione }, testo);
}

// Contenuti della scheda estesa; lista vuota se la parola non ne ha una.
function approfondimento(p) {
  const a = APPROFONDIMENTI[p.parola];
  if (!a) return [];
  const riga = (etichetta, testo) => testo
    ? [el("p", {}, el("strong", {}, `${etichetta}: `), testo)] : [];
  return [
    el("h3", {}, "Significato e uso"), el("p", {}, a.spiegazione),
    el("h3", {}, "Altri esempi"), el("ul", {}, ...a.esempi.map(e => el("li", {}, e))),
    ...riga("Sinonimi", a.sinonimi), ...riga("Contrari", a.contrari),
    el("h3", {}, "In letteratura"),
    ...a.letteratura.flatMap(c => [
      el("blockquote", { class: "esempio" }, `«${c.citazione}»`),
      el("p", { class: "tenue" }, `${c.autore}, ${c.opera}`),
      el("p", {}, c.commento)])
  ];
}

function mostra(nome) {
  vista = nome;
  giornoMostrato = oggi();
  const parola = parolaDiOggi(); // sblocca la parola anche se si apre un'altra scheda
  for (const b of document.querySelectorAll("nav button")) {
    if (b.dataset.vista === nome) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  }
  contenuto.replaceChildren();
  if (nome === "oggi") vistaOggi(parola);
  else if (nome === "prova") vistaProva();
  else if (nome === "riepiloghi") vistaRiepiloghi();
  else vistaArchivio();
  if (avvisoSalvataggio) {
    contenuto.prepend(el("p", { class: "esito errato", role: "alert" },
      "Il browser non permette di salvare: i progressi andranno persi alla chiusura."));
  }
}

function vistaOggi(p) {
  if (p) {
    contenuto.append(el("article", { class: "scheda" },
      el("p", { class: "tenue" }, dataLeggibile(oggi())),
      el("h2", { class: "parola" }, p.parola),
      el("p", { class: "tenue" }, `${p.pronuncia} · ${p.categoria}`),
      el("p", { class: "definizione" }, p.definizione),
      el("blockquote", { class: "esempio" }, p.esempio),
      ...approfondimento(p)));
  } else {
    contenuto.append(el("div", { class: "scheda" },
      el("h2", {}, "Hai scoperto tutte le parole!"),
      el("p", {}, "Aggiungine altre nel file parole.js, oppure continua a ripassare.")));
  }
  const numero = (valore, etichetta) =>
    el("div", {}, el("strong", {}, String(valore)), el("span", { class: "tenue" }, etichetta));
  contenuto.append(
    el("div", { class: "numeri" },
      numero(note().length, "parole scoperte"),
      numero(serie(), "giorni di fila"),
      numero(daRipassare().length, "da ripassare")),
    ...promemoria(),
    el("div", { class: "azioni" }, bottone("Mettiti alla prova", () => mostra("prova"), "primario")));
}

function vistaProva() {
  const scadute = daRipassare();
  const tutte = note();
  const scheda = el("div", { class: "scheda" }, el("h2", {}, "Mettiti alla prova"));
  if (!tutte.length) {
    scheda.append(el("p", {}, "Non ci sono ancora parole da ripassare."));
  } else if (scadute.length) {
    scheda.append(
      el("p", {}, `Parole da ripassare oggi: ${scadute.length}.`),
      bottone("Inizia il ripasso", () => avvia(scadute), "primario"));
  } else {
    scheda.append(el("p", {}, "Per oggi hai ripassato tutto. Puoi comunque esercitarti."));
  }
  if (tutte.length) {
    scheda.append(el("div", { class: "azioni" },
      bottone("Esercizio libero su tutte le parole", () => avvia(tutte))));
  }
  contenuto.append(scheda, el("p", { class: "tenue" },
    "Ogni risposta esatta allontana il ripasso successivo (1, 3, 7, 14, 30 giorni). " +
    "Dopo due ripassi superati dovrai scrivere tu la parola."));
}

// "periodo" è indicato solo per le verifiche, il cui risultato viene salvato.
function avvia(voci, { limite = DOMANDE_PER_PROVA, periodo = null, ritorno = null } = {}) {
  const coda = mescola(voci).slice(0, limite);
  let i = 0, punti = 0;
  const sbagliate = [];

  function domanda() {
    if (i >= coda.length) return fine();
    const voce = coda[i];
    const p = perNome.get(voce.parola);
    const tipo = voce.livello >= 2 ? "scrivi" : caso(["definizione", "parola"]);
    const scheda = el("div", { class: "scheda" },
      el("p", { class: "tenue" }, `Domanda ${i + 1} di ${coda.length}`));
    const esito = el("div", { "aria-live": "polite" });
    let risposto = false;

    function concludi(corretta) {
      risposto = true;
      registra(voce, corretta);
      if (corretta) punti++; else sbagliate.push(p);
      const avanti = bottone(i + 1 < coda.length ? "Avanti" : "Vedi il risultato",
        () => { i++; domanda(); }, "primario");
      esito.append(
        el("p", { class: `esito ${corretta ? "giusto" : "errato"}` },
          el("strong", {}, corretta ? "Esatto! " : "Non proprio. "),
          `${p.parola}: ${p.definizione}`),
        el("blockquote", { class: "esempio" }, p.esempio),
        avanti);
      avanti.focus();
    }

    if (tipo === "scrivi") {
      const campo = el("input", { type: "text", "aria-label": "La tua risposta", autocomplete: "off",
        autocapitalize: "off", spellcheck: "false", placeholder: "Scrivi la parola" });
      const invia = el("button", { type: "submit", class: "primario" }, "Rispondi");
      const modulo = el("form", { onsubmit: e => {
        e.preventDefault();
        if (risposto || !campo.value.trim()) return;
        campo.disabled = invia.disabled = true;
        concludi(normalizza(campo.value) === normalizza(p.parola));
      } }, campo, invia);
      scheda.append(
        el("h2", {}, "Quale parola corrisponde a questa definizione?"),
        el("p", { class: "definizione" }, p.definizione),
        el("p", { class: "tenue" },
          `${p.categoria} · inizia per «${p.parola[0]}» · ${p.parola.length} lettere`),
        modulo);
    } else {
      const chiediDefinizione = tipo === "definizione";
      const altre = mescola(PAROLE.filter(x => x !== p && !simili(x.parola, p.parola)));
      // Prima le parole della stessa categoria, così la grammatica non svela la risposta.
      altre.sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria));
      const scelte = [];
      for (const x of altre) {
        if (!scelte.some(y => simili(x.parola, y.parola))) scelte.push(x);
        if (scelte.length === 3) break;
      }
      const opzioni = mescola([p, ...scelte]);
      const bottoni = opzioni.map(o => bottone(chiediDefinizione ? o.definizione : o.parola, () => {
        if (risposto) return;
        bottoni.forEach((b, n) => {
          b.disabled = true;
          if (opzioni[n] === p) { b.classList.add("giusta"); b.prepend("✓ "); }
        });
        const scelto = bottoni[opzioni.indexOf(o)];
        if (o !== p) { scelto.classList.add("sbagliata"); scelto.prepend("✗ "); }
        concludi(o === p);
      }));
      scheda.append(
        el("h2", {}, chiediDefinizione ? `Che cosa significa «${p.parola}»?` : "Quale parola significa:"),
        chiediDefinizione ? "" : el("p", { class: "definizione" }, p.definizione),
        el("div", { class: "opzioni" }, ...bottoni));
    }
    scheda.append(esito);
    contenuto.replaceChildren(scheda);
    scheda.querySelector("input")?.focus();
  }

  function fine() {
    if (periodo) {
      (stato.verifiche ??= []).push({ periodo, data: oggi(), punti, totale: coda.length });
      salva();
    }
    const scheda = el("div", { class: "scheda" },
      el("h2", {}, `Risultato: ${punti} su ${coda.length}`));
    if (sbagliate.length) {
      scheda.append(el("p", {}, "Da rivedere:"),
        el("ul", {}, ...sbagliate.map(p => el("li", {}, el("strong", {}, p.parola), `: ${p.definizione}`))));
    } else {
      scheda.append(el("p", {}, "Nessun errore, ottimo lavoro."));
    }
    scheda.append(el("div", { class: "azioni" },
      ritorno ? bottone("Torna al riepilogo", ritorno, "primario")
        : bottone("Torna alla prova", () => mostra("prova"), "primario"),
      bottone("Parola di oggi", () => mostra("oggi"))));
    contenuto.replaceChildren(scheda);
  }

  domanda();
}

function schedaVoce(v) {
  const p = perNome.get(v.parola);
  return el("details", {},
    el("summary", {}, p.parola),
    el("p", {}, p.definizione),
    el("blockquote", { class: "esempio" }, p.esempio),
    ...approfondimento(p),
    el("p", { class: "tenue" },
      `${p.pronuncia} · ${p.categoria} · scoperta ${dataLeggibile(v.data)} · ` +
      `livello ${v.livello} di ${INTERVALLI.length - 1} · risposte esatte ${v.giuste}, errate ${v.errate}`));
}

function vistaArchivio() {
  const lista = el("div");
  const cerca = el("input", { type: "search", class: "cerca", "aria-label": "Cerca nell'archivio",
    placeholder: "Cerca una parola o un significato", oninput: () => riempi(cerca.value) });

  function riempi(filtro) {
    const f = normalizza(filtro);
    const voci = note().slice().reverse().filter(v => {
      const p = perNome.get(v.parola);
      return normalizza(`${p.parola} ${p.definizione}`).includes(f);
    });
    lista.replaceChildren(...voci.map(schedaVoce));
    if (!voci.length) lista.append(el("p", { class: "tenue" }, "Nessuna parola trovata."));
  }

  const file = el("input", { type: "file", accept: "application/json,.json", hidden: true,
    onchange: async () => {
      try {
        const nuovo = JSON.parse(await file.files[0].text());
        if (!valida(nuovo)) throw new Error("formato non valido");
        if (!confirm("Sostituire i progressi attuali con quelli del file?")) return;
        stato = nuovo;
        salva();
        mostra("archivio");
      } catch {
        alert("Il file scelto non è una copia di sicurezza valida.");
      } finally {
        file.value = "";
      }
    } });

  function esporta() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(stato, null, 2)], { type: "application/json" }));
    el("a", { href: url, download: `parole-${oggi()}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  riempi("");
  contenuto.append(el("h2", {}, "Le tue parole"), cerca, lista,
    el("div", { class: "azioni" },
      bottone("Salva una copia dei progressi", esporta),
      bottone("Ripristina da una copia", () => file.click()),
      file));
}

function avviaApp() {
  for (const b of document.querySelectorAll("nav button")) {
    b.addEventListener("click", () => mostra(b.dataset.vista));
  }
  // Se la pagina resta aperta oltre la mezzanotte, aggiorna al ritorno.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && oggi() !== giornoMostrato) mostra("oggi");
  });
  mostra("oggi");
}
