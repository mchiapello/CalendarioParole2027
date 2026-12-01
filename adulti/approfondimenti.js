// Schede estese, facoltative. La chiave è la parola come compare in parole.js.
//   spiegazione: sfumature e uso    esempi: frasi aggiuntive
//   sinonimi, contrari: testo       letteratura: citazioni, con autore, opera e commento
// Le citazioni vanno copiate da un'edizione affidabile, mai a memoria.
const APPROFONDIMENTI = {
  tetragono: {
    spiegazione: "Il termine nasce in geometria: dal greco, significa «che ha quattro angoli». Poiché un solido squadrato poggia stabilmente ed è difficile da rovesciare, la parola è passata a indicare chi resiste senza cedere. Oggi appartiene al registro colto e si costruisce di solito con «a»: tetragono alle critiche, alle lusinghe, alle difficoltà. Può essere un elogio (la fermezza) oppure un rimprovero (l'ottusa chiusura).",
    esempi: ["Il comitato rimase tetragono a ogni proposta di modifica.", "Tetragona alle lusinghe, la giudice decise secondo coscienza.", "Con tetragona pazienza ricominciò il lavoro da capo."],
    sinonimi: "saldo, irremovibile, incrollabile",
    contrari: "arrendevole, cedevole, volubile",
    letteratura: [{ citazione: "avvegna ch'io mi senta / ben tetragono ai colpi di ventura", autore: "Dante Alighieri", opera: "Paradiso, XVII, 23-24", commento: "Dante dice a Cacciaguida di sentirsi saldo di fronte ai colpi della sorte, pur volendo conoscere il futuro che lo attende. È il passo che ha reso celebre l'uso figurato della parola." }]
  },
  gramo: {
    spiegazione: "Descrive ciò che è povero di gioia e di mezzi: una vita, un raccolto, un'annata, un compenso. Unisce l'idea della scarsità a quella della tristezza. Si usa ancora, con tono letterario, soprattutto in espressioni come «vita grama» e «tempi grami».",
    esempi: ["Furono anni grami per tutta la valle.", "Con quel gramo stipendio arrivava a stento a fine mese.", "Il pescatore tornò a riva con un gramo bottino."],
    sinonimi: "misero, stentato, infelice",
    contrari: "prospero, florido, felice",
    letteratura: [{ citazione: "e molte genti fé già viver grame", autore: "Dante Alighieri", opera: "Inferno, I, 51", commento: "È detto della lupa, la terza fiera che sbarra il cammino a Dante: la sua avidità ha reso infelice la vita di molti." }]
  },
  bieco: {
    spiegazione: "In origine indica lo sguardo storto, di traverso. Da qui il senso di minaccioso e ostile, e poi quello morale di malvagio, ignobile: un bieco ricatto, biechi interessi. Riferito allo sguardo, suggerisce rancore o cattive intenzioni.",
    esempi: ["L'usuraio ci squadrò con occhio bieco.", "Dietro quella gentilezza si nascondeva un bieco calcolo.", "Fu una manovra dettata dal più bieco opportunismo."],
    sinonimi: "torvo, sinistro, losco",
    contrari: "benevolo, schietto, limpido",
    letteratura: [{ citazione: "Li diritti occhi torse allora in biechi", autore: "Dante Alighieri", opera: "Inferno, VI, 91", commento: "Ciacco, finito il colloquio con Dante, storce gli occhi prima di ricadere nel fango. Qui «biechi» vale proprio «storti», il significato originario." }]
  },
  solingo: {
    spiegazione: "È la variante poetica di «solitario». Si dice di persone e animali che stanno soli e di luoghi appartati e poco frequentati. Rispetto a «solitario» ha un tono più lirico e malinconico, perciò nella prosa quotidiana suona ricercato.",
    esempi: ["Un airone solingo sostava sulla riva.", "Amava percorrere i solinghi sentieri del bosco.", "La casa, solinga in cima al colle, si vedeva da lontano."],
    sinonimi: "solitario, appartato, romito",
    contrari: "affollato, frequentato, socievole",
    letteratura: [{ citazione: "Tu, solingo augellin, venuto a sera", autore: "Giacomo Leopardi", opera: "Il passero solitario, v. 45", commento: "Il poeta si rivolge al passero, che vive appartato per natura, e lo confronta con la propria solitudine, della quale invece un giorno si pentirà." }]
  },
  tedio: {
    spiegazione: "È più forte e più profondo della semplice noia: indica un senso di fastidio e di vuoto che può investire l'intera esistenza («il tedio della vita»). Appartiene al registro elevato. L'aggettivo corrispondente è «tedioso», cioè noioso e opprimente.",
    esempi: ["Per vincere il tedio dell'attesa contava le finestre di fronte.", "La riunione si trascinò nel tedio generale.", "Fu preso da un tedio che nessun divertimento riusciva a scacciare."],
    sinonimi: "noia, uggia, fastidio",
    contrari: "interesse, diletto, entusiasmo",
    letteratura: [{ citazione: "Me, s'io giaccio in riposo, il tedio assale?", autore: "Giacomo Leopardi", opera: "Canto notturno di un pastore errante dell'Asia", commento: "Il pastore si chiede perché il gregge, quando riposa, sia appagato, mentre lui è assalito dal tedio: la noia come condizione propria dell'uomo." }]
  },
  ineffabile: {
    spiegazione: "Alla lettera, «che non si può dire» (dal latino «fari», parlare). Si usa per esperienze così intense o elevate che le parole non bastano: gioia, dolcezza, bellezza. Nell'uso scherzoso o ironico indica una persona impareggiabile nel suo genere: «l'ineffabile ragioniere ha colpito ancora».",
    esempi: ["Davanti a quel paesaggio provò una pace ineffabile.", "Il suo sorriso aveva una dolcezza ineffabile.", "L'ineffabile vicino ha parcheggiato di nuovo davanti al cancello."],
    sinonimi: "indicibile, inesprimibile",
    contrari: "esprimibile, descrivibile",
    letteratura: [{ citazione: "Oh gioia! oh ineffabile allegrezza!", autore: "Dante Alighieri", opera: "Paradiso, XXVII, 7", commento: "Dante esprime l'emozione provata ascoltando il canto dei beati. Il tema dell'indicibile attraversa tutta la terza cantica." }]
  },
  vetusto: {
    spiegazione: "Indica un'antichità che ispira rispetto: edifici, alberi, tradizioni. È più solenne di «vecchio». Nell'italiano di oggi è usato spesso con ironia per ciò che è decrepito o superato: «la mia vetusta automobile».",
    esempi: ["La biblioteca conserva vetusti codici miniati.", "All'ombra di quel vetusto castagno si riunivano i pastori.", "Il mio vetusto computer impiega dieci minuti ad accendersi."],
    sinonimi: "antico, annoso, venerando",
    contrari: "nuovo, recente, moderno",
    letteratura: [{ citazione: "indi partissi povero e vetusto", autore: "Dante Alighieri", opera: "Paradiso, VI, 139", commento: "Si parla di Romeo di Villanova che, calunniato, lasciò la corte povero e vecchio. Qui l'aggettivo è riferito all'età di una persona." }]
  },
  ghermire: {
    spiegazione: "È il gesto del rapace che afferra la preda con gli artigli: rapido, violento, senza scampo. Si estende a persone che afferrano con forza e, in senso figurato, a forze che colgono all'improvviso, come la morte, il sonno o la paura.",
    esempi: ["La poiana ghermì il topo e risalì in volo.", "Una mano lo ghermì per il bavero.", "Fu ghermito da un'angoscia improvvisa."],
    sinonimi: "afferrare, artigliare, agguantare",
    contrari: "lasciare, mollare",
    letteratura: [{ citazione: "e fu con lui sopra 'l fosso ghermito", autore: "Dante Alighieri", opera: "Inferno, XXII, 138", commento: "Nella zuffa tra diavoli, Calcabrina rivolge gli artigli contro il compagno e i due si avvinghiano sopra la pece bollente." }]
  },
  accidia: {
    spiegazione: "Dal greco «akedía», negligenza, mancanza di cura. Nella tradizione cristiana è uno dei sette vizi capitali: il torpore dell'animo che rende indifferenti al bene. Nell'uso comune indica un'inerzia svogliata e malinconica, più cupa della semplice pigrizia. L'aggettivo è «accidioso».",
    esempi: ["Scosse l'accidia e si rimise a studiare.", "Nelle giornate d'afa lo prendeva una pesante accidia.", "La sua non era stanchezza, ma accidia."],
    sinonimi: "ignavia, indolenza, apatia",
    contrari: "alacrità, solerzia, zelo",
    letteratura: [{ citazione: "portando dentro accidïoso fummo", autore: "Dante Alighieri", opera: "Inferno, VII, 123", commento: "I dannati immersi nel fango dello Stige confessano di aver covato dentro di sé, in vita, un fumo pigro e cupo." }]
  },
  caduco: {
    spiegazione: "Viene dal latino «cadere». Ha un senso concreto, per ciò che cade a un certo punto dello sviluppo (foglie caduche, denti caduchi), e uno figurato, molto frequente in poesia, per i beni destinati a svanire: bellezza, fama, speranze.",
    esempi: ["Il faggio è un albero a foglie caduche.", "Nessuno ignora quanto sia caduca la fortuna.", "Inseguiva successi caduchi, dimenticati dopo una stagione."],
    sinonimi: "effimero, passeggero, fugace",
    contrari: "duraturo, perenne, imperituro",
    letteratura: [{ citazione: "O caduche speranze, o penser' folli!", autore: "Francesco Petrarca", opera: "Canzoniere, CCCXX", commento: "Tornato nei luoghi di Laura, ormai morta, il poeta riconosce la fragilità delle speranze che vi aveva coltivato." }]
  },
  ameno: {
    spiegazione: "Il primo significato è «piacevole alla vista, che rallegra»: un luogo ameno, un'amena lettura. Per estensione, e spesso con ironia, indica anche chi è bizzarro o divertente: «sei proprio un tipo ameno».",
    esempi: ["Il convento sorge in un'amena vallata.", "Ci intrattenne con amene storielle di paese.", "Che tipo ameno: vuole il rimborso di un regalo!"],
    sinonimi: "ridente, piacevole, gradevole",
    contrari: "squallido, tetro, sgradevole",
    letteratura: [{ citazione: "O speranze, speranze; ameni inganni / della mia prima età!", autore: "Giacomo Leopardi", opera: "Le ricordanze", commento: "Le speranze della giovinezza sono «inganni» perché non si avverano, ma «ameni» perché rendevano dolce la vita." }]
  },
  oblio: {
    spiegazione: "È la dimenticanza piena e duratura, quella che cancella persone ed eventi dalla memoria collettiva. Ricorre in espressioni come «cadere nell'oblio» e «sottrarre all'oblio». Nel linguaggio giuridico si parla di «diritto all'oblio», cioè a non essere ricordati per fatti ormai lontani.",
    esempi: ["Un paziente lavoro d'archivio sottrasse quel nome all'oblio.", "Cercava nel sonno un momento di oblio.", "Ha chiesto di far valere il diritto all'oblio."],
    sinonimi: "dimenticanza",
    contrari: "ricordo, memoria",
    letteratura: [{ citazione: "e involve / tutte cose l'obblio nella sua notte", autore: "Ugo Foscolo", opera: "Dei Sepolcri, vv. 17-18", commento: "L'oblio avvolge ogni cosa come una notte: contro questa forza il poeta pone il valore dei sepolcri e della poesia. «Obblio» è grafia antica." }]
  },
  meriggiare: {
    spiegazione: "Deriva da «meriggio», il mezzogiorno. Indica il sostare all'ombra, all'aperto, nelle ore più calde, quando ogni attività si ferma. È un verbo letterario, che evoca la campagna estiva, l'immobilità e il silenzio.",
    esempi: ["D'agosto meriggiavamo sotto il pergolato.", "Il gregge meriggiava all'ombra dei lecci.", "Preferiva meriggiare in riva al torrente con un libro."],
    sinonimi: "riposare all'ombra, fare la siesta",
    contrari: "",
    letteratura: [{ citazione: "Meriggiare pallido e assorto", autore: "Eugenio Montale", opera: "Ossi di seppia (1925)", commento: "È il verso d'apertura, e il titolo corrente, di una delle poesie più note di Montale: il meriggio assolato diventa immagine della condizione umana." }]
  },
  indomito: {
    "spiegazione": "Alla lettera «non domato»: si dice di animali non addomesticati e, per estensione, di persone, popoli o sentimenti che non si lasciano sottomettere. Nell'uso corrente è quasi sempre un elogio.",
    "esempi": [
      "Nonostante le sconfitte conservò un coraggio indomito.",
      "Un puledro indomito scalciava nel recinto.",
      "La sua indomita curiosità la spingeva sempre oltre."
    ],
    "sinonimi": "fiero, invitto, irriducibile",
    "contrari": "docile, remissivo",
    "letteratura": [
      {
        "citazione": "costei ch'è fatta indomita e selvaggia",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, VI, 98",
        "commento": "L'Italia è paragonata a una cavalla che nessuno più governa: qui l'aggettivo ha una sfumatura negativa."
      }
    ]
  },
  astio: {
    "spiegazione": "È un rancore sordo e duraturo, spesso nutrito di invidia, che traspare dal tono e dagli atteggiamenti. Si costruisce con «verso» o «contro». L'aggettivo è «astioso».",
    "esempi": [
      "Non serbo astio verso nessuno.",
      "Rispose con un tono carico di astio.",
      "Tra le due famiglie covava un antico astio."
    ],
    "sinonimi": "rancore, livore, malanimo",
    "contrari": "benevolenza, simpatia",
    "letteratura": [
      {
        "citazione": "dal corpo suo per astio e per inveggia",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, VI, 20",
        "commento": "Si parla di un'anima separata dal corpo per odio e invidia: «inveggia» è forma antica per «invidia»."
      }
    ]
  },
  baldanza: {
    "spiegazione": "È la sicurezza vivace di chi si sente forte, visibile nel portamento e nella voce. Può essere simpatica, come nell'entusiasmo giovanile, o sfiorare la presunzione.",
    "esempi": [
      "Entrò con la baldanza dei vent'anni.",
      "Alla prima difficoltà perse tutta la sua baldanza.",
      "Rispose con baldanza, sicuro di vincere."
    ],
    "sinonimi": "ardimento, spavalderia, sicurezza",
    "contrari": "timidezza, scoraggiamento",
    "letteratura": [
      {
        "citazione": "Li occhi a la terra e le ciglia avea rase / d'ogne baldanza",
        "autore": "Dante Alighieri",
        "opera": "Inferno, VIII, 118-119",
        "commento": "Virgilio, respinto dai diavoli alle porte della città di Dite, appare con lo sguardo basso e senza più sicurezza."
      }
    ]
  },
  bramosia: {
    "spiegazione": "È un desiderio così intenso da somigliare alla fame: di ricchezza, di potere, di successo. Ha di norma una sfumatura negativa. Corrispondono l'aggettivo «bramoso» e il verbo «bramare».",
    "esempi": [
      "Lo guidava la bramosia di arricchirsi.",
      "Si gettò sul cibo con bramosia.",
      "La bramosia di fama gli tolse la pace."
    ],
    "sinonimi": "avidità, brama, cupidigia",
    "contrari": "moderazione, indifferenza",
    "letteratura": [
      {
        "citazione": "la gittò dentro a le bramose canne",
        "autore": "Dante Alighieri",
        "opera": "Inferno, VI, 27",
        "commento": "Virgilio getta un pugno di terra nelle gole affamate di Cerbero. Il passo usa l'aggettivo corrispondente, «bramose»."
      }
    ]
  },
  fallace: {
    "spiegazione": "Si dice di ciò che inganna anche senza intenzione: un indizio, una speranza, un ragionamento. A differenza di «mendace», che implica la menzogna, descrive soprattutto la capacità di indurre in errore.",
    "esempi": [
      "Si affidò a un calcolo fallace.",
      "La memoria è spesso fallace.",
      "Quella speranza si rivelò fallace."
    ],
    "sinonimi": "ingannevole, illusorio, erroneo",
    "contrari": "veritiero, fondato",
    "letteratura": [
      {
        "citazione": "disviluppato dal mondo fallace",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XV, 146",
        "commento": "Cacciaguida racconta di essere stato sciolto, con la morte, dai legami del mondo ingannevole."
      }
    ]
  },
  iniquo: {
    "spiegazione": "Significa contrario all'equità: ingiusto in modo grave. Si applica a leggi, sentenze, condizioni e persone; in senso più generico indica ciò che è malvagio o sfavorevole.",
    "esempi": [
      "Si ribellarono a un'imposta iniqua.",
      "Furono costretti ad accettare patti iniqui.",
      "La sorte fu con loro iniqua."
    ],
    "sinonimi": "ingiusto, malvagio",
    "contrari": "equo, giusto",
    "letteratura": [
      {
        "citazione": "come cupidità fa ne la iniqua",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XV, 3",
        "commento": "La volontà buona nasce dall'amore rettamente rivolto, quella iniqua dalla cupidigia."
      }
    ]
  },
  vagheggiare: {
    "spiegazione": "Unisce il guardare con piacere al desiderare. Si vagheggia ciò che si ammira o ciò che si sogna di ottenere: un volto, un progetto, un futuro diverso.",
    "esempi": [
      "Da anni vagheggiava un viaggio in Oriente.",
      "Vagheggiava il quadro appena finito.",
      "Vagheggiano una società senza ingiustizie."
    ],
    "sinonimi": "sognare, ammirare, desiderare",
    "contrari": "disprezzare, ignorare",
    "letteratura": [
      {
        "citazione": "e lì comincia a vagheggiar ne l'arte / di quel maestro",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, X, 10-11",
        "commento": "Il lettore è invitato a contemplare con ammirazione l'opera di Dio nell'ordine dei cieli."
      }
    ]
  },
  fulgido: {
    "spiegazione": "Indica una luce viva e splendente. Nel linguaggio figurato, oggi il più comune, qualifica qualità ed esempi che risaltano: un fulgido esempio, un fulgido avvenire.",
    "esempi": [
      "Una fulgida stella brillava a oriente.",
      "Le si prospettava un fulgido avvenire.",
      "Resta una fulgida figura di studiosa."
    ],
    "sinonimi": "splendente, luminoso, radioso",
    "contrari": "opaco, oscuro",
    "letteratura": [
      {
        "citazione": "de la fulgida fiamma che lo spense",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XXVI, 2",
        "commento": "La luce splendente di san Giovanni ha abbagliato Dante; da essa esce ora una voce."
      }
    ]
  },
  iattanza: {
    "spiegazione": "È la vanteria arrogante di chi ostenta meriti o forza. Appartiene al registro colto e si riferisce soprattutto al modo di parlare. Si trova anche la grafia «giattanza».",
    "esempi": [
      "Parlava dei suoi successi con iattanza.",
      "La sua iattanza irritò la giuria.",
      "Senza alcuna iattanza, ammise di essere il migliore."
    ],
    "sinonimi": "millanteria, boria, arroganza",
    "contrari": "modestia, umiltà",
    "letteratura": [
      {
        "citazione": "ché non li saran forti / né di iattanza",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XXV, 61-62",
        "commento": "Beatrice lascia a Dante le altre domande: per lui non saranno difficili né occasione di vanto."
      }
    ]
  },
  livore: {
    "spiegazione": "In origine indica il colore livido; in senso figurato, oggi prevalente, l'invidia astiosa che avvelena giudizi e parole.",
    "esempi": [
      "Commentò con livore la promozione del collega.",
      "La recensione trasudava livore.",
      "Non riuscì a nascondere il suo livore."
    ],
    "sinonimi": "astio, invidia, acrimonia",
    "contrari": "benevolenza, generosità",
    "letteratura": [
      {
        "citazione": "visto m'avresti di livore sparso",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, XIV, 84",
        "commento": "Guido del Duca confessa la propria invidia: bastava la felicità altrui a farlo diventare livido."
      }
    ]
  },
  magnanimo: {
    "spiegazione": "Dal latino, «di animo grande»: chi è capace di generosità, perdona le offese e mira a cose elevate. Si usa talvolta con ironia per una concessione da poco.",
    "esempi": [
      "Con gesto magnanimo rinunciò al risarcimento.",
      "Fu magnanima con chi l'aveva offesa.",
      "Magnanimo, mi concesse cinque minuti di pausa."
    ],
    "sinonimi": "generoso, nobile",
    "contrari": "meschino, vendicativo",
    "letteratura": [
      {
        "citazione": "Ma quell'altro magnanimo",
        "autore": "Dante Alighieri",
        "opera": "Inferno, X, 73",
        "commento": "È Farinata degli Uberti, che resta immobile e fiero. Nel canto II Dante chiama «magnanimo» anche Virgilio."
      }
    ]
  },
  mendace: {
    "spiegazione": "È più letterario di «bugiardo» e si riferisce volentieri a parole, promesse e documenti. Nel linguaggio giuridico si parla di dichiarazioni mendaci.",
    "esempi": [
      "Sottoscrivere dichiarazioni mendaci è punito.",
      "Un sorriso mendace gli increspò le labbra.",
      "Smascherò il testimone mendace."
    ],
    "sinonimi": "bugiardo, falso, menzognero",
    "contrari": "veritiero, sincero",
    "letteratura": [
      {
        "citazione": "a privilegi venduti e mendaci",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XXVII, 53",
        "commento": "San Pietro si indigna perché la sua immagine fa da sigillo a privilegi comprati e falsi."
      }
    ]
  },
  protervia: {
    "spiegazione": "È l'arroganza ostinata di chi non riconosce limiti né torti. L'aggettivo è «protervo». Nell'italiano antico poteva indicare anche una fierezza severa.",
    "esempi": [
      "Con protervia rifiutò di scusarsi.",
      "La protervia del potere non ha memoria.",
      "Ci rispose con la solita protervia."
    ],
    "sinonimi": "arroganza, tracotanza, sfrontatezza",
    "contrari": "umiltà, mitezza",
    "letteratura": [
      {
        "citazione": "regalmente ne l'atto ancor proterva",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, XXX, 70",
        "commento": "Beatrice si rivolge a Dante con atteggiamento regale e ancora severo. Il passo usa l'aggettivo «proterva»."
      }
    ]
  },
  sfavillare: {
    "spiegazione": "Significa mandare faville e quindi brillare di luce viva e mobile. Si usa per fuochi, gemme, stelle e, spesso, per occhi accesi da un sentimento.",
    "esempi": [
      "Il mare sfavillava sotto il sole.",
      "Le sfavillavano gli occhi per l'entusiasmo.",
      "I lampadari sfavillavano nella sala."
    ],
    "sinonimi": "scintillare, brillare, risplendere",
    "contrari": "spegnersi, offuscarsi",
    "letteratura": [
      {
        "citazione": "Oh vero sfavillar del Santo Spiro!",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XIV, 76",
        "commento": "Dante esclama davanti al nuovo splendore di anime che appare nel cielo."
      }
    ]
  },
  cruccio: {
    "spiegazione": "È un dispiacere che rode a lungo. In italiano antico significava anche ira, collera. L'espressione «darsi cruccio» vale preoccuparsi.",
    "esempi": [
      "Non aver studiato è il suo grande cruccio.",
      "Non darti cruccio per così poco.",
      "Confidò all'amica il proprio cruccio."
    ],
    "sinonimi": "pena, rammarico, afflizione",
    "contrari": "sollievo, contentezza",
    "letteratura": [
      {
        "citazione": "ch'io 'l vidi omo di sangue e di crucci",
        "autore": "Dante Alighieri",
        "opera": "Inferno, XXIV, 129",
        "commento": "Dante dice di aver conosciuto Vanni Fucci come uomo violento e iroso: qui «crucci» conserva il senso antico."
      }
    ]
  },
  rampogna: {
    "spiegazione": "È un rimprovero aspro, spesso lungo e solenne. È voce letteraria, come il verbo «rampognare».",
    "esempi": [
      "Dovette subire le rampogne del padre.",
      "Non risparmiò rampogne a nessuno.",
      "La sua lettera era una continua rampogna."
    ],
    "sinonimi": "rimbrotto, reprimenda, biasimo",
    "contrari": "lode, elogio",
    "letteratura": [
      {
        "citazione": "in cui rampogna / l'antica età la nova",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, XVI, 121-122",
        "commento": "Marco Lombardo ricorda tre vecchi nei quali il passato rimprovera il presente. Il passo usa il verbo «rampognare»."
      }
    ]
  },
  giubilo: {
    "spiegazione": "È una gioia grande e manifesta, spesso condivisa. Si trova in formule come «grida di giubilo» e «con sommo giubilo», talvolta in tono scherzoso.",
    "esempi": [
      "La vittoria suscitò il giubilo della città.",
      "Si levarono grida di giubilo.",
      "Con sommo giubilo annunciò le ferie."
    ],
    "sinonimi": "esultanza, letizia, tripudio",
    "contrari": "mestizia, afflizione",
    "letteratura": [
      {
        "citazione": "con un giubilo cordiale, con una tenerezza in gran parte sincera",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. X",
        "commento": "È la reazione del principe quando crede che la figlia Gertrude abbia acconsentito ai suoi disegni."
      }
    ]
  },
  cipiglio: {
    "spiegazione": "Indica l'espressione accigliata di chi è severo, irritato o minaccioso. Si accompagna spesso ad aggettivi come fiero, severo, burbero.",
    "esempi": [
      "Il custode ci fermò con severo cipiglio.",
      "Sotto quel cipiglio batteva un cuore tenero.",
      "Assunse il cipiglio delle grandi occasioni."
    ],
    "sinonimi": "aria accigliata, piglio severo",
    "contrari": "sorriso, aria serena",
    "letteratura": [
      {
        "citazione": "disse alla vecchia, con un cipiglio iracondo",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXI",
        "commento": "L'innominato rimprovera la vecchia per il modo in cui è stata trattata Lucia."
      }
    ]
  },
  imbelle: {
    "spiegazione": "Dal latino, «non adatto alla guerra». Si riferisce a chi non sa o non vuole combattere e, in senso spregiativo, a chi è fiacco e vile.",
    "esempi": [
      "Fu accusato di essere un capo imbelle.",
      "Assistettero imbelli alla distruzione.",
      "Una politica imbelle favorì i prepotenti."
    ],
    "sinonimi": "inetto, vile, fiacco",
    "contrari": "battagliero, valoroso",
    "letteratura": [
      {
        "citazione": "e insieme non aveva aria d'imbelle",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXIII",
        "commento": "Don Abbondio cerca con lo sguardo qualcuno che ispiri fiducia e trova il lettighiero, uomo dabbene e non timoroso."
      }
    ]
  },
  macilento: {
    "spiegazione": "Descrive una magrezza sofferente, da fame o malattia: volto pallido, guance scavate. È più forte di «magro».",
    "esempi": [
      "Tornò dalla prigionia macilento.",
      "Un cane macilento frugava tra i rifiuti.",
      "Aveva il viso macilento per la febbre."
    ],
    "sinonimi": "emaciato, scarno, patito",
    "contrari": "florido, robusto",
    "letteratura": [
      {
        "citazione": "s'incontravano mendichi laceri e macilenti",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. IV",
        "commento": "Nel cammino di padre Cristoforo i mendicanti rivelano la carestia."
      }
    ]
  },
  mansueto: {
    "spiegazione": "Si dice di animali docili e di persone miti, pazienti, che evitano lo scontro. Il contrario naturale è «feroce» o «selvatico».",
    "esempi": [
      "Il bue è un animale mansueto.",
      "Con aria mansueta chiese scusa.",
      "Il tempo lo rese più mansueto."
    ],
    "sinonimi": "mite, docile, remissivo",
    "contrari": "feroce, aggressivo",
    "letteratura": [
      {
        "citazione": "con la voce mansueta e gentile di chi vuol persuadere un impaziente",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "Don Abbondio cerca di rabbonire i bravi che gli intimano di non celebrare il matrimonio."
      }
    ]
  },
  perentorio: {
    "spiegazione": "Che non ammette discussioni né rinvii. Nel linguaggio giuridico un termine perentorio va rispettato pena la perdita di un diritto.",
    "esempi": [
      "La scadenza è perentoria.",
      "Con tono perentorio ci ordinò di uscire.",
      "Ricevette un invito perentorio a presentarsi."
    ],
    "sinonimi": "tassativo, categorico",
    "contrari": "prorogabile, conciliante",
    "letteratura": [
      {
        "citazione": "che questa sia l'ultima e perentoria monizione",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "La formula appartiene a una delle gride, i bandi minacciosi e inefficaci che Manzoni cita."
      }
    ]
  },
  turpe: {
    "spiegazione": "Qualifica ciò che ripugna sul piano morale: un ricatto, un mercato, un linguaggio. È un giudizio molto severo.",
    "esempi": [
      "Si prestò a un turpe commercio.",
      "Rifiutò la turpe proposta.",
      "Il processo svelò turpi retroscena."
    ],
    "sinonimi": "ignobile, infame, abietto",
    "contrari": "nobile, onesto",
    "letteratura": [
      {
        "citazione": "per la turpe persecuzione della quale era divenuta l'oggetto",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. IV",
        "commento": "Padre Cristoforo è indignato per la persecuzione ai danni di Lucia."
      }
    ]
  },
  uggioso: {
    "spiegazione": "Deriva da «uggia», noia, fastidio. Si dice del tempo grigio, ma anche di persone di malumore o noiose.",
    "esempi": [
      "Pioveva: una domenica uggiosa.",
      "Oggi sei proprio uggioso.",
      "Ci lesse una relazione uggiosa."
    ],
    "sinonimi": "tedioso, noioso, tetro",
    "contrari": "allegro, sereno",
    "letteratura": [
      {
        "citazione": "preceduti da don Abbondio, uggioso in mezzo a tanta festa",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXV",
        "commento": "Il curato è infastidito dall'accoglienza festosa che il paese prepara al cardinale."
      }
    ]
  },
  mesto: {
    "spiegazione": "Indica una tristezza composta e silenziosa, visibile nel volto, nella voce, in una cerimonia o in una musica.",
    "esempi": [
      "Un mesto corteo attraversò il paese.",
      "Suonava una melodia mesta.",
      "Tornò a casa mesto e pensieroso."
    ],
    "sinonimi": "triste, afflitto, malinconico",
    "contrari": "lieto, allegro",
    "letteratura": [
      {
        "citazione": "s'inoltra mesto e disattento nelle città tumultuose",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VIII",
        "commento": "È la pagina dell'addio ai monti: lo stato d'animo di chi lascia il paese natale."
      }
    ]
  },
  beffardo: {
    "spiegazione": "Si riferisce a chi schernisce e a ciò che esprime scherno: un sorriso, un tono. In senso figurato si parla di destino beffardo.",
    "esempi": [
      "Ci salutò con un ghigno beffardo.",
      "Per un caso beffardo perse il treno di un secondo.",
      "Il suo tono beffardo offese tutti."
    ],
    "sinonimi": "canzonatorio, sarcastico",
    "contrari": "rispettoso, serio",
    "letteratura": [
      {
        "citazione": "di tutti gl'impostori e di tutti i beffardi del mondo",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXII",
        "commento": "Le parole che esprimono nobili sentimenti restano belle, se confermate da una vita coerente. Qui «beffardi» è sostantivo."
      }
    ]
  },
  vessare: {
    "spiegazione": "Significa tormentare con abusi, pretese e soprusi ripetuti, spesso da una posizione di forza. Il sostantivo è «vessazione».",
    "esempi": [
      "Il funzionario vessava i contribuenti.",
      "Fu vessata per mesi dal superiore.",
      "Le truppe vessavano la popolazione."
    ],
    "sinonimi": "angariare, opprimere, tormentare",
    "contrari": "proteggere, favorire",
    "letteratura": [
      {
        "citazione": "d'aggiunger molte vessazioni a quelle che i pacifici e i deboli già soffrivano",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "Le gride contro i bravi finivano per opprimere ancora di più gli innocenti. Il passo usa il sostantivo «vessazioni»."
      }
    ]
  },
  foriero: {
    "spiegazione": "Che va innanzi annunciando: si usa quasi sempre con un complemento, «foriero di». Può preannunciare guai o, meno spesso, buone notizie.",
    "esempi": [
      "Il silenzio era foriero di tempesta.",
      "Un accordo foriero di sviluppi positivi.",
      "Quei segnali furono forieri di crisi."
    ],
    "sinonimi": "annunciatore, premonitore",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "di que' tempi forieri della burrasca",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXV",
        "commento": "L'aria immobile e opprimente annuncia il temporale che si prepara."
      }
    ]
  },
  ferale: {
    "spiegazione": "È voce letteraria legata alla morte: «la ferale notizia» è l'annuncio di un decesso o di una grave sciagura.",
    "esempi": [
      "Il telegramma portò la ferale notizia.",
      "Suonò un rintocco ferale.",
      "Fu per l'impresa un colpo ferale."
    ],
    "sinonimi": "funesto, luttuoso, mortale",
    "contrari": "lieto, fausto",
    "letteratura": [
      {
        "citazione": "questo feral mio dí",
        "autore": "Giacomo Leopardi",
        "opera": "Consalvo, v. 45",
        "commento": "Consalvo, morente, parla del giorno della propria fine."
      }
    ]
  },
  fervido: {
    "spiegazione": "Dal latino «fervere», bollire: indica calore e intensità di sentimenti, fantasia, auguri. La formula «fervidi auguri» è comune nelle lettere.",
    "esempi": [
      "Porgo i miei più fervidi auguri.",
      "È un fervido sostenitore del progetto.",
      "Ci vuole una fantasia fervida."
    ],
    "sinonimi": "ardente, appassionato, vivace",
    "contrari": "tiepido, fiacco",
    "letteratura": [
      {
        "citazione": "Ai fervidi, ai felici, / agli animosi ingegni",
        "autore": "Giacomo Leopardi",
        "opera": "Amore e Morte",
        "commento": "Il verso nomina, tra gli altri, gli ingegni ardenti e animosi: «fervidi» ne indica il calore e lo slancio."
      }
    ]
  },
  furtivo: {
    "spiegazione": "Dal latino «fur», ladro: è ciò che si fa come un ladro, senza farsi notare.",
    "esempi": [
      "Si scambiarono un'occhiata furtiva.",
      "Con passo furtivo uscì di casa.",
      "Asciugò furtivo una lacrima."
    ],
    "sinonimi": "nascosto, guardingo, clandestino",
    "contrari": "palese, aperto",
    "letteratura": [
      {
        "citazione": "sguardi furtivi, erranti",
        "autore": "Giacomo Leopardi",
        "opera": "Il risorgimento",
        "commento": "Il poeta ricorda gli sguardi di sfuggita che un tempo sapevano commuoverlo."
      }
    ]
  },
  nefando: {
    "spiegazione": "Alla lettera «che non si deve dire»: tanto scellerato che fa orrore nominarlo. È aggettivo solenne, riservato a colpe gravissime.",
    "esempi": [
      "Si macchiò di un delitto nefando.",
      "Condannarono quelle nefande violenze.",
      "Fu un patto nefando."
    ],
    "sinonimi": "scellerato, abominevole, infame",
    "contrari": "lodevole, nobile",
    "letteratura": [
      {
        "citazione": "nefando stile / di schiatta ignava e finta",
        "autore": "Giacomo Leopardi",
        "opera": "Nelle nozze della sorella Paolina",
        "commento": "Leopardi condanna il costume di una generazione fiacca e falsa verso la virtù."
      }
    ]
  },
  nugolo: {
    "spiegazione": "Variante di «nuvolo»: indica una massa densa che si muove, di insetti, polvere, frecce o persone.",
    "esempi": [
      "Un nugolo di polvere seguiva il carro.",
      "Fu circondato da un nugolo di fotografi.",
      "Dal campo si alzò un nugolo di storni."
    ],
    "sinonimi": "nube, stormo, folla",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "Un nugol torbo, padre di procella",
        "autore": "Giacomo Leopardi",
        "opera": "Canti, XXXIX (Spento il diurno raggio)",
        "commento": "Una nube scura che porta tempesta: qui la parola ha ancora il senso concreto di «nuvola»."
      }
    ]
  },
  ambascia: {
    "spiegazione": "In senso proprio è il respiro affannoso; in senso figurato, oggi più comune, un'angoscia che opprime. Nell'uso antico vale anche fatica penosa.",
    "esempi": [
      "Aspettò il responso con grande ambascia.",
      "Raccontò le sue ambasce a un vecchio amico.",
      "La salita lo lasciò in preda all'ambascia."
    ],
    "sinonimi": "affanno, angoscia, pena",
    "contrari": "sollievo, serenità",
    "letteratura": [
      {
        "citazione": "che spesa indarno vi saria ogni ambascia",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto IV",
        "commento": "Chi non sa volare faticherebbe invano a salire al castello del mago: qui la parola vale «fatica affannosa»."
      }
    ]
  },
  circonfuso: {
    "spiegazione": "Letteralmente «sparso intorno»: si dice di ciò che è avvolto da ogni parte, quasi sempre da una luce. È voce elevata.",
    "esempi": [
      "Il santo è raffigurato circonfuso di luce.",
      "Il borgo apparve circonfuso di nebbia.",
      "Se ne andò circonfuso di un'aura di mistero."
    ],
    "sinonimi": "avvolto, soffuso",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "dal mare / medesmo che li cinge, è circonfusa",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XL",
        "commento": "Si descrive l'isoletta di Lipadusa, circondata dal mare: qui il senso è concreto."
      }
    ]
  },
  compunto: {
    "spiegazione": "Indica chi appare toccato dal pentimento o dal dolore, con un atteggiamento serio e raccolto. Oggi è spesso ironico, per una serietà ostentata.",
    "esempi": [
      "Con faccia compunta si scusò del ritardo.",
      "I bambini ascoltavano compunti.",
      "Aveva l'aria compunta di chi ha combinato un guaio."
    ],
    "sinonimi": "contrito, afflitto, serio",
    "contrari": "sfrontato, allegro",
    "letteratura": [
      {
        "citazione": "e come poi da gran dolor compunto",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XLVI",
        "commento": "Si narra la vicenda di Ruggiero, spinto dal dolore a desiderare la morte."
      }
    ]
  },
  contrito: {
    "spiegazione": "Dal latino «conterere», stritolare: è chi si sente come schiacciato dal pentimento. Il sostantivo «contrizione» ha un preciso valore religioso.",
    "esempi": [
      "Si presentò contrito a chiedere perdono.",
      "Ascoltò il rimprovero con aria contrita.",
      "Un messaggio contrito arrivò la sera stessa."
    ],
    "sinonimi": "pentito, compunto",
    "contrari": "impenitente",
    "letteratura": [
      {
        "citazione": "pentuto e contrito come io veggio te",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata I, novella 1",
        "commento": "Il frate rassicura ser Ciappelletto sul perdono di Dio, ingannato dalla sua finta devozione."
      }
    ]
  },
  cupidigia: {
    "spiegazione": "È un desiderio smodato e avido, in particolare di denaro e beni. È più severa di «avidità» per il suo sapore letterario e morale.",
    "esempi": [
      "La cupidigia lo rese cieco ai pericoli.",
      "Guardava i gioielli con cupidigia.",
      "La cupidigia di terre scatenò il conflitto."
    ],
    "sinonimi": "avidità, bramosia",
    "contrari": "generosità, moderazione",
    "letteratura": [
      {
        "citazione": "mai sitire / potesse cupidigia feminile",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XLIII",
        "commento": "Un pellegrino afferma che nessun tesoro, per quanto grande la brama, basterebbe a comprare il suo cane."
      }
    ]
  },
  derelitto: {
    "spiegazione": "Chi è lasciato solo e senza aiuto, in miseria materiale o morale. Si usa anche come sostantivo: «un povero derelitto».",
    "esempi": [
      "Soccorse un vecchio derelitto.",
      "La villa giaceva derelitta tra le erbacce.",
      "Si sentiva derelitto e dimenticato."
    ],
    "sinonimi": "abbandonato, misero",
    "contrari": "assistito, protetto",
    "letteratura": [
      {
        "citazione": "morti erano infiniti, e derelitti / al lupo, al corvo",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XIV",
        "commento": "I caduti in battaglia restano abbandonati agli animali."
      }
    ]
  },
  dipanare: {
    "spiegazione": "Il significato concreto è svolgere una matassa per farne un gomitolo; quello figurato, oggi frequentissimo, è sbrogliare una situazione intricata.",
    "esempi": [
      "La nonna dipanava la lana.",
      "Occorrerà tempo per dipanare la questione.",
      "Il romanzo si dipana lungo tre generazioni."
    ],
    "sinonimi": "sbrogliare, districare",
    "contrari": "ingarbugliare, aggrovigliare",
    "letteratura": [
      {
        "citazione": "per dipanare le reti che non finivano più",
        "autore": "Giovanni Verga",
        "opera": "I Malavoglia, cap. VII",
        "commento": "Il vecchio gira nel cortile come un arcolaio per srotolare le reti."
      }
    ]
  },
  facondo: {
    "spiegazione": "Dal latino «fari», parlare: chi ha parola abbondante, facile e piacevole. A differenza di «logorroico», è un complimento.",
    "esempi": [
      "Un narratore facondo animava la serata.",
      "Di solito taciturno, quella sera fu facondo.",
      "La sua facondia conquistò l'uditorio."
    ],
    "sinonimi": "eloquente, loquace",
    "contrari": "taciturno, impacciato",
    "letteratura": [
      {
        "citazione": "e di parlar sí dolce e sí facondo",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XX",
        "commento": "Le parole del personaggio sono così dolci che persino un serpente l'avrebbe ascoltato volentieri."
      }
    ]
  },
  fellone: {
    "spiegazione": "Nel mondo feudale e cavalleresco è il traditore del proprio signore; più in generale il malvagio. Oggi si usa per scherzo o in contesti storici.",
    "esempi": [
      "Il fellone aprì le porte al nemico.",
      "«Fellone!», gridò il cavaliere.",
      "Mi hai mangiato il dolce, fellone!"
    ],
    "sinonimi": "traditore, ribaldo",
    "contrari": "leale",
    "letteratura": [
      {
        "citazione": "piú crudo e piú fellone",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXXVI",
        "commento": "Qui è aggettivo: chi è accusato risulta più crudele e malvagio dei Ciclopi."
      }
    ]
  },
  ferace: {
    "spiegazione": "Si dice di terre che producono molto e, in senso figurato, di un ingegno ricco di idee.",
    "esempi": [
      "Coltivavano una valle ferace.",
      "Fu un periodo ferace di scoperte.",
      "Ha un ingegno ferace."
    ],
    "sinonimi": "fertile, fecondo",
    "contrari": "sterile, arido",
    "letteratura": [
      {
        "citazione": "Terra di biade e d'animai ferace",
        "autore": "Torquato Tasso",
        "opera": "Gerusalemme liberata, canto I",
        "commento": "Si descrive la regione tra Mosa e Reno, ricca di messi e di bestiame."
      }
    ]
  },
  flebile: {
    "spiegazione": "Dal latino «flere», piangere: in origine «lamentevole», oggi soprattutto «debole», di voce o suono appena udibile.",
    "esempi": [
      "Dal fondo giunse un flebile lamento.",
      "Rispose con un filo di voce, flebile.",
      "Restava una flebile speranza."
    ],
    "sinonimi": "fioco, debole",
    "contrari": "forte, squillante",
    "letteratura": [
      {
        "citazione": "Sicchè tornò la flebile parola / Più amara indietro",
        "autore": "Torquato Tasso",
        "opera": "Gerusalemme liberata, canto XVI",
        "commento": "Ad Armida, abbandonata, il dolore chiude la gola e la voce le ricade sul cuore."
      }
    ]
  },
  garrulo: {
    "spiegazione": "Chi chiacchiera di continuo, e per estensione ciò che produce un suono vivace e insistente, come uccelli o ruscelli.",
    "esempi": [
      "Un vicino garrulo mi trattenne un'ora.",
      "Si udiva il garrulo ruscello.",
      "Entrò una garrula comitiva."
    ],
    "sinonimi": "ciarliero, loquace",
    "contrari": "taciturno, silenzioso",
    "letteratura": [
      {
        "citazione": "il garrulo eremita",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXIX",
        "commento": "Rodomonte si libera dell'eremita che lo infastidiva con i suoi discorsi."
      }
    ]
  },
  infido: {
    "spiegazione": "Dal latino, «non fidato»: persone sleali, ma anche cose che nascondono un pericolo, come un terreno o un mare.",
    "esempi": [
      "Si rivelò un alleato infido.",
      "Navigavano in acque infide.",
      "La neve fresca è infida."
    ],
    "sinonimi": "sleale, insidioso",
    "contrari": "fidato, sicuro",
    "letteratura": [
      {
        "citazione": "per l'alto mar di quel giovene infido",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto X",
        "commento": "Il giovane che parte tradisce Olimpia, mentre i venti portano via anche i suoi lamenti."
      }
    ]
  },
  irretire: {
    "spiegazione": "Da «rete»: prendere qualcuno in una trama di lusinghe o inganni, da cui è difficile liberarsi.",
    "esempi": [
      "Il truffatore irretiva i risparmiatori.",
      "Si lasciò irretire da promesse facili.",
      "Non farti irretire dalle apparenze."
    ],
    "sinonimi": "adescare, abbindolare",
    "contrari": "liberare, disingannare",
    "letteratura": [
      {
        "citazione": "si era lasciato irretire dentro le gonnelle della Mangiacarrubbe",
        "autore": "Giovanni Verga",
        "opera": "I Malavoglia, cap. II",
        "commento": "La voce del paese racconta come Rocco si sia fatto conquistare."
      }
    ]
  },
  languido: {
    "spiegazione": "Indica mancanza di forze e, per estensione, un abbandono sentimentale: occhi, voce, gesti languidi.",
    "esempi": [
      "Lo guardò con occhi languidi.",
      "Il caldo lo rendeva languido.",
      "Suonava un valzer languido."
    ],
    "sinonimi": "fiacco, sdolcinato",
    "contrari": "vigoroso, energico",
    "letteratura": [
      {
        "citazione": "i languidi occhi al ciel tenea levati",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto VIII",
        "commento": "Gli occhi sfiniti rivolti al cielo accompagnano un atto di accusa contro Dio."
      }
    ]
  },
  loquace: {
    "spiegazione": "Chi parla molto e volentieri; si dice anche di gesti o sguardi molto espressivi.",
    "esempi": [
      "Dopo il brindisi divenne loquace.",
      "Il testimone fu poco loquace.",
      "Mi rivolse un'occhiata loquace."
    ],
    "sinonimi": "ciarliero, facondo",
    "contrari": "taciturno, laconico",
    "letteratura": [
      {
        "citazione": "come vien Progne al suo loquace nido",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXXIX",
        "commento": "Progne, la rondine del mito, torna al nido pieno di pigolii."
      }
    ]
  },
  malia: {
    "spiegazione": "È l'incantesimo che lega la volontà e, in senso figurato, un fascino a cui non si resiste.",
    "esempi": [
      "Credevano fosse vittima di una malia.",
      "La malia di quegli occhi lo vinse.",
      "La città esercita una strana malia."
    ],
    "sinonimi": "incantesimo, fascino",
    "contrari": "repulsione",
    "letteratura": [
      {
        "citazione": "Malagigi, che sa d'ogni malia",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXVI",
        "commento": "Del mago Malagigi si dice che conosce ogni incantesimo."
      }
    ]
  },
  mirabile: {
    "spiegazione": "Degno di ammirazione perché straordinario; nell'uso antico anche prodigioso.",
    "esempi": [
      "Eseguì il brano con mirabile precisione.",
      "È una sintesi mirabile.",
      "La cupola è un'opera mirabile."
    ],
    "sinonimi": "ammirevole, stupendo",
    "contrari": "mediocre, spregevole",
    "letteratura": [
      {
        "citazione": "con l'annello mirabile tal prova",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto IV",
        "commento": "L'anello è «mirabile» perché dotato di poteri prodigiosi."
      }
    ]
  },
  negletto: {
    "spiegazione": "Participio di «negligere»: ciò che è trascurato, tenuto in poco conto; detto dell'aspetto, disadorno.",
    "esempi": [
      "Riportò in luce un poeta negletto.",
      "È un settore a lungo negletto.",
      "Aveva la barba negletta."
    ],
    "sinonimi": "trascurato, dimenticato",
    "contrari": "curato, apprezzato",
    "letteratura": [
      {
        "citazione": "che sí negletta / ogni femina fosse",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXVIII",
        "commento": "Un uomo anziano non tollera che tutte le donne siano tenute in così poco conto."
      }
    ]
  },
  onusto: {
    "spiegazione": "Dal latino «onus», peso: carico, in senso concreto o figurato (di anni, di gloria). È decisamente letterario.",
    "esempi": [
      "Un carro onusto di covoni avanzava lento.",
      "Si ritirò onusto di anni e di onori.",
      "Le navi tornarono onuste di merci."
    ],
    "sinonimi": "carico, gravato",
    "contrari": "privo, scarico",
    "letteratura": [
      {
        "citazione": "di gran preda onusti",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XL",
        "commento": "I vincitori escono dalle porte carichi di bottino."
      }
    ]
  },
  pusillanime: {
    "spiegazione": "Dal latino, «di animo piccolo»: il contrario di «magnanimo». Chi si tira indietro per paura o debolezza di carattere.",
    "esempi": [
      "Un funzionario pusillanime evitò di firmare.",
      "Non essere pusillanime: parla.",
      "Fu una resa pusillanime."
    ],
    "sinonimi": "vile, pavido",
    "contrari": "coraggioso, magnanimo",
    "letteratura": [
      {
        "citazione": "Questo non è atto di re magnanimo, anzi d'un pusillanimo giovanetto",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata X, novella 6",
        "commento": "Un re viene rimproverato per essersi lasciato dominare dalla passione. «Pusillanimo» è variante antica."
      }
    ]
  },
  ritroso: {
    "spiegazione": "Chi è restio, schivo, poco disposto ad acconsentire. «A ritroso» significa invece all'indietro.",
    "esempi": [
      "È ritrosa a farsi fotografare.",
      "Un bambino ritroso si nascondeva.",
      "Ripercorse la storia a ritroso."
    ],
    "sinonimi": "restio, schivo",
    "contrari": "disponibile, espansivo",
    "letteratura": [
      {
        "citazione": "E quando anco mio padre a lui ritroso / stato fosse",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXXIV",
        "commento": "Chi parla avrebbe pregato il padre anche se fosse stato contrario all'amato."
      }
    ]
  },
  sagace: {
    "spiegazione": "In origine si dice del fiuto fine, poi della mente pronta e avveduta.",
    "esempi": [
      "Un'investigatrice sagace notò il dettaglio.",
      "Fece una scelta sagace.",
      "Il suo commento fu breve e sagace."
    ],
    "sinonimi": "acuto, perspicace",
    "contrari": "ottuso, sprovveduto",
    "letteratura": [
      {
        "citazione": "E qual sagace can",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto VIII",
        "commento": "Il paragone è con un cane da caccia dal fiuto esperto: il senso originario della parola."
      }
    ]
  },
  satollo: {
    "spiegazione": "Sazio fino a non poterne più. Ha un tono popolare o scherzoso rispetto a «sazio».",
    "esempi": [
      "Si alzò satollo e soddisfatto.",
      "Il gatto dormiva satollo.",
      "Non era mai satollo di elogi."
    ],
    "sinonimi": "sazio, rimpinzato",
    "contrari": "affamato, digiuno",
    "letteratura": [
      {
        "citazione": "che falcone o ch'astor resti satollo",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXIX",
        "commento": "L'immagine è quella dei rapaci che si saziano delle viscere della preda."
      }
    ]
  },
  solerte: {
    "spiegazione": "Chi agisce con prontezza e cura. Si usa talvolta con ironia per uno zelo eccessivo.",
    "esempi": [
      "Una solerte segretaria aveva già provveduto.",
      "Il solerte vigile lasciò la multa.",
      "Ringrazio per il solerte intervento."
    ],
    "sinonimi": "diligente, sollecito",
    "contrari": "pigro, negligente",
    "letteratura": [
      {
        "citazione": "forse ch'ancor con piú solerti studi",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto III",
        "commento": "Il poeta spera di perfezionare un giorno il lavoro con un impegno più accurato."
      }
    ]
  },
  strale: {
    "spiegazione": "È la freccia nel linguaggio poetico; in senso figurato indica una critica o un colpo della sorte.",
    "esempi": [
      "Scagliò i suoi strali contro la stampa.",
      "Resistette agli strali della sorte.",
      "Cupido scoccò il suo strale."
    ],
    "sinonimi": "freccia, dardo, frecciata",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "mette su l'arco un de' suoi strali acuti",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XIX",
        "commento": "Un arciere nascosto incocca la freccia: il senso è quello concreto."
      }
    ]
  },
  temerario: {
    "spiegazione": "Chi sfida il pericolo senza riflettere; si dice anche di giudizi avventati.",
    "esempi": [
      "Un sorpasso temerario.",
      "È temerario affermarlo senza prove.",
      "Il temerario scalatore partì da solo."
    ],
    "sinonimi": "avventato, spericolato",
    "contrari": "prudente, cauto",
    "letteratura": [
      {
        "citazione": "temerario, importuno et arrogante",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXIX",
        "commento": "Un guerriero apostrofa chi avanza dove, a suo parere, non dovrebbe."
      }
    ]
  },
  tetro: {
    "spiegazione": "Indica un'oscurità che opprime l'animo: ambienti, volti, pensieri.",
    "esempi": [
      "Un tetro corridoio portava alle celle.",
      "Aveva pensieri tetri.",
      "Il cielo si fece tetro."
    ],
    "sinonimi": "cupo, lugubre",
    "contrari": "luminoso, allegro",
    "letteratura": [
      {
        "citazione": "ne l'ozio immerso abominoso e tetro",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXXVIII",
        "commento": "È l'ozio a essere definito tetro, cioè cupo e spregevole."
      }
    ]
  },
  vituperare: {
    "spiegazione": "Coprire di biasimo e ingiurie; in antico anche disonorare. Il sostantivo è «vituperio».",
    "esempi": [
      "La folla lo vituperò.",
      "Fu vituperata ingiustamente sui giornali.",
      "Non serve vituperare gli avversari."
    ],
    "sinonimi": "insultare, infamare",
    "contrari": "lodare, onorare",
    "letteratura": [
      {
        "citazione": "non s'è vergognata di vituperare, e se medesima insieme con lui",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata V, novella 10",
        "commento": "Con ipocrisia, un personaggio condanna la donna che ha disonorato il marito: qui il verbo vale «disonorare»."
      }
    ]
  },
  zotico: {
    "spiegazione": "Chi ha modi grossolani e privi di educazione. Si usa come aggettivo e come sostantivo.",
    "esempi": [
      "Si comportò da zotico.",
      "Rispose con zotica arroganza.",
      "Non fare lo zotico a tavola."
    ],
    "sinonimi": "rozzo, villano",
    "contrari": "garbato, raffinato",
    "letteratura": [
      {
        "citazione": "né sí duro o zotico, che io non ammorbidisca bene",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata V, novella 10",
        "commento": "Una vecchia si vanta di saper rendere docile anche la persona più rozza."
      }
    ]
  }
};
