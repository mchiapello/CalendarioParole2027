"use strict";

// Riepiloghi settimanali, mensili e annuali, ciascuno con la propria verifica.
const DOMANDE_ANNUALI = 50;
const NOMI = { settimana: "Settimana", mese: "Mese", anno: "Anno" };
let tipoScelto = "settimana";
let riferimento = null; // un giorno qualsiasi del periodo mostrato

function maiuscola(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
function formatta(iso, opzioni) {
  return new Date(iso + "T12:00:00").toLocaleDateString("it-IT", opzioni);
}

// Intervallo (estremi compresi) del periodo che contiene il giorno indicato.
// Le settimane vanno da lunedì a domenica.
function periodoDi(tipo, giorno) {
  let inizio, fine, titolo;
  if (tipo === "settimana") {
    inizio = piuGiorni(giorno, -((numeroGiorno(giorno) + 3) % 7));
    fine = piuGiorni(inizio, 6);
    titolo = `${formatta(inizio, { day: "numeric", month: "short" })} – ` +
      formatta(fine, { day: "numeric", month: "short", year: "numeric" });
  } else if (tipo === "mese") {
    const [a, m] = giorno.split("-").map(Number);
    inizio = `${giorno.slice(0, 7)}-01`;
    fine = new Date(Date.UTC(a, m, 0)).toISOString().slice(0, 10);
    titolo = maiuscola(formatta(inizio, { month: "long", year: "numeric" }));
  } else {
    inizio = `${giorno.slice(0, 4)}-01-01`;
    fine = `${giorno.slice(0, 4)}-12-31`;
    titolo = giorno.slice(0, 4);
  }
  return { tipo, inizio, fine, titolo, chiave: `${tipo}:${inizio}` };
}
function vociDi(periodo) {
  return note().filter(v => v.data >= periodo.inizio && v.data <= periodo.fine)
    .sort((a, b) => a.data.localeCompare(b.data));
}
function risultatiDi(periodo) {
  return (stato.verifiche ?? []).filter(r => r.periodo === periodo.chiave);
}
function percentuale(r) { return Math.round(100 * r.punti / r.totale); }

function apriPeriodo(tipo, giorno) {
  tipoScelto = tipo;
  riferimento = giorno;
  mostra("riepiloghi");
}

// Inviti, nella pagina di oggi, per i periodi appena conclusi e non ancora verificati.
function promemoria() {
  const nomi = { settimana: "della settimana scorsa", mese: "del mese scorso", anno: "dell'anno scorso" };
  return Object.keys(NOMI).flatMap(tipo => {
    const precedente = periodoDi(tipo, piuGiorni(periodoDi(tipo, oggi()).inizio, -1));
    if (!vociDi(precedente).length || risultatiDi(precedente).length) return [];
    return [el("div", { class: "azioni" },
      bottone(`Fai la verifica ${nomi[tipo]}`, () => apriPeriodo(tipo, precedente.inizio)))];
  });
}

function vistaRiepiloghi() {
  riferimento ??= oggi();
  const periodo = periodoDi(tipoScelto, riferimento);
  const voci = vociDi(periodo);
  const primoGiorno = note().map(v => v.data).sort()[0] ?? oggi();

  const scelta = el("div", { class: "periodi" }, ...Object.entries(NOMI).map(([tipo, nome]) => {
    const b = bottone(nome, () => apriPeriodo(tipo, oggi()));
    b.setAttribute("aria-pressed", String(tipo === tipoScelto));
    return b;
  }));
  const freccia = (testo, etichetta, giorno, disattivata) => {
    const b = bottone(testo, () => apriPeriodo(tipoScelto, giorno));
    b.setAttribute("aria-label", etichetta);
    b.disabled = disattivata;
    return b;
  };
  contenuto.append(scelta, el("div", { class: "scorri" },
    freccia("←", "Periodo precedente", piuGiorni(periodo.inizio, -1), periodo.inizio <= primoGiorno),
    el("h2", {}, periodo.titolo),
    freccia("→", "Periodo successivo", piuGiorni(periodo.fine, 1), periodo.fine >= oggi())));

  contenuto.append(schedaVerifica(periodo, voci));

  if (tipoScelto === "settimana") contenuto.append(programmaSettimana(periodo, voci));
  else {
    if (tipoScelto === "anno") contenuto.append(andamentoAnno(periodo));
    contenuto.append(...elencoParole(voci));
  }
}

function schedaVerifica(periodo, voci) {
  const annuale = periodo.tipo === "anno";
  const quante = annuale ? Math.min(voci.length, DOMANDE_ANNUALI) : voci.length;
  const scheda = el("div", { class: "scheda" },
    el("h3", {}, "Verifica"),
    el("p", {}, `Parole scoperte nel periodo: ${voci.length}.`));
  if (!voci.length) {
    scheda.append(el("p", { class: "tenue" }, "Non ci sono parole su cui fare la verifica."));
    return scheda;
  }
  if (periodo.fine >= oggi()) {
    scheda.append(el("p", { class: "tenue" },
      "Il periodo è ancora in corso: la verifica riguarda le parole scoperte finora."));
  }
  const risultati = risultatiDi(periodo);
  if (risultati.length) {
    scheda.append(el("ul", {}, ...risultati.slice(-5).reverse().map(r => el("li", {},
      `${formatta(r.data, { day: "numeric", month: "long", year: "numeric" })}: ` +
      `${r.punti} su ${r.totale} (${percentuale(r)}%)`))));
  }
  scheda.append(bottone(
    `${risultati.length ? "Ripeti" : "Inizia"} la verifica (${quante} ${quante === 1 ? "domanda" : "domande"})`,
    () => {
      // Nella verifica annuale, se le parole sono troppe, hanno la precedenza quelle più sbagliate.
      const scelte = mescola(voci).sort((a, b) => b.errate - a.errate).slice(0, quante);
      avvia(scelte, { limite: quante, periodo: periodo.chiave,
        ritorno: () => apriPeriodo(periodo.tipo, periodo.inizio) });
    }, "primario"));
  return scheda;
}

function programmaSettimana(periodo, voci) {
  const righe = Array.from({ length: 7 }, (_, n) => {
    const giorno = piuGiorni(periodo.inizio, n);
    const voce = voci.find(v => v.data === giorno);
    const nome = maiuscola(formatta(giorno, { weekday: "long", day: "numeric" }));
    const testo = voce ? el("strong", {}, voce.parola)
      : el("span", { class: "tenue" }, giorno > oggi() ? "in arrivo" : "nessuna parola");
    return el("li", {}, el("span", {}, nome), testo);
  });
  return el("div", {},
    el("h3", {}, "Programma della settimana"),
    el("ul", { class: "giorni" }, ...righe),
    ...(voci.length ? [el("h3", {}, "Ripasso delle parole"), ...voci.map(schedaVoce)] : []));
}

function andamentoAnno(periodo) {
  const anno = periodo.inizio.slice(0, 4);
  const righe = Array.from({ length: 12 }, (_, n) => {
    const mese = periodoDi("mese", `${anno}-${String(n + 1).padStart(2, "0")}-01`);
    const quante = vociDi(mese).length;
    if (!quante) return null;
    const ultimo = risultatiDi(mese).at(-1);
    return el("li", {},
      bottone(mese.titolo, () => apriPeriodo("mese", mese.inizio)),
      el("span", { class: "tenue" }, `${quante} ${quante === 1 ? "parola" : "parole"} · ` +
        (ultimo ? `ultima verifica ${percentuale(ultimo)}%` : "verifica non fatta")));
  }).filter(Boolean);
  return el("div", {}, ...(righe.length
    ? [el("h3", {}, "Mese per mese"), el("ul", { class: "giorni" }, ...righe)] : []));
}

// Le parole con errori vengono messe in evidenza prima dell'elenco completo.
function elencoParole(voci) {
  if (!voci.length) return [];
  const difficili = voci.filter(v => v.errate > 0).sort((a, b) => b.errate - a.errate).slice(0, 5);
  return [
    ...(difficili.length ? [el("h3", {}, "Le più difficili per te"), ...difficili.map(schedaVoce)] : []),
    el("h3", {}, "Tutte le parole del periodo"),
    ...voci.map(schedaVoce)
  ];
}
