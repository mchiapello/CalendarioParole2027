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
  },
  adamantino: {
    "spiegazione": "Dal greco «adàmas», indomabile, come il diamante: duro, incrollabile. Si dice di materiali e, in senso figurato, di caratteri e princìpi.",
    "esempi": [
      "Mostrò una fermezza adamantina.",
      "Aveva una lealtà adamantina.",
      "Costruì la sua carriera su una probità adamantina."
    ],
    "sinonimi": "duro, saldo, incorruttibile",
    "contrari": "fragile, cedevole",
    "letteratura": [
      {
        "citazione": "se fosse stato adamantino smalto",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XLVI",
        "commento": "Un colpo violentissimo avrebbe aperto l'armatura anche se fosse stata di durezza adamantina."
      }
    ]
  },
  adombrare: {
    "spiegazione": "Ha due sensi quasi opposti: coprire d'ombra, e quindi velare, nascondere; oppure accennare in modo vago, lasciar intravedere un'idea.",
    "esempi": [
      "Un portico adombrava la piazza.",
      "L'articolo adombra un possibile accordo.",
      "Il suo discorso adombrava una critica."
    ],
    "sinonimi": "velare, accennare, lasciar intendere",
    "contrari": "svelare, dichiarare",
    "letteratura": [
      {
        "citazione": "Per adombrar, per onestar la cosa",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XIX",
        "commento": "Per dare decoro a un'unione segreta e coprirla di legittimità si celebrano cerimonie sante."
      }
    ]
  },
  angustia: {
    "spiegazione": "Dal latino «angustus», stretto: è la sensazione di essere stretti in una difficoltà, per cui si prova ansia, pena o penuria.",
    "esempi": [
      "Visse anni di angustia economica.",
      "L'angustia dell'attesa lo consumava.",
      "Lo prese una grande angustia."
    ],
    "sinonimi": "ansia, pena, strettezza",
    "contrari": "agio, serenità",
    "letteratura": [
      {
        "citazione": "era la cagion principale della sua angustia",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXIX",
        "commento": "Nel racconto delle fughe dall'invasione, l'angustia è la preoccupazione di chi non sa dove rifugiarsi."
      }
    ]
  },
  balzano: {
    "spiegazione": "Chi ha idee o comportamenti bizzarri e imprevedibili; si dice anche di un'idea stravagante. Nei cavalli indicava la macchia bianca sulla zampa.",
    "esempi": [
      "Ebbe un'idea balzana.",
      "Era un tipo balzano, ma simpatico.",
      "Un progetto balzano e senza capo né coda."
    ],
    "sinonimi": "stravagante, bizzarro",
    "contrari": "assennato, ordinario",
    "letteratura": [
      {
        "citazione": "un cervello bizzarro e un po' balzano",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XIV",
        "commento": "Manzoni nota che per il volgo «poeta» significa un cervello strambo e originale."
      }
    ]
  },
  bandolo: {
    "spiegazione": "È il capo del filo di una matassa, da cui si comincia a sbrogliarla. In senso figurato è il punto da cui si risolve una questione: «trovare il bandolo della matassa».",
    "esempi": [
      "Non trovo il bandolo del problema.",
      "Finalmente ritrovò il bandolo della storia.",
      "Cercava il bandolo di quella faccenda."
    ],
    "sinonimi": "capo, chiave, filo",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "il bandolo d'aiutarci",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VI",
        "commento": "Lucia confida che Dio saprà trovare il modo di aiutarli meglio di tutte le furberie dei due."
      }
    ]
  },
  cabala: {
    "spiegazione": "Nata come dottrina mistica ebraica, ha preso il senso di raggiro e di macchinazione segreta; nel gioco, di sistema per indovinare i numeri.",
    "esempi": [
      "Dietro la nomina c'era una cabala.",
      "Giocava al lotto seguendo la cabala.",
      "Una cabala di corridoio lo escluse."
    ],
    "sinonimi": "intrigo, complotto, manovra",
    "contrari": "trasparenza, lealtà",
    "letteratura": [
      {
        "citazione": "c'era tutta la cabala",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XVII",
        "commento": "Si parla di un fascio di lettere che racchiude tutto un intrigo ed è finito in mano alla giustizia."
      }
    ]
  },
  canizie: {
    "spiegazione": "È la bianchezza dei capelli e della barba per l'età; da qui, la vecchiaia stessa, vista con rispetto.",
    "esempi": [
      "Rispettava la sua veneranda canizie.",
      "La canizie gli dava un'aria nobile.",
      "Fu la canizie a imporgli il rispetto."
    ],
    "sinonimi": "capelli bianchi, vecchiaia",
    "contrari": "giovinezza",
    "letteratura": [
      {
        "citazione": "con la canizie, nel pallore",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXIII",
        "commento": "È la descrizione del cardinal Federigo: la canizie si accompagna al pallore dell'astinenza."
      }
    ]
  },
  dissimulare: {
    "spiegazione": "Nascondere ciò che si prova o si pensa, a volte per inganno, a volte per riservatezza. Può anche valere «non voler ammettere».",
    "esempi": [
      "Dissimulò la delusione con un sorriso.",
      "Non possiamo dissimulare la gravità del fatto.",
      "Dissimulava male l'imbarazzo."
    ],
    "sinonimi": "celare, occultare",
    "contrari": "rivelare, manifestare",
    "letteratura": [
      {
        "citazione": "Non dobbiamo però dissimulare che tenne con ferma persuasione",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXII",
        "commento": "Il narratore ammette che Federigo sostenne opinioni oggi discutibili, senza voler nascondere il fatto."
      }
    ]
  },
  dissipare: {
    "spiegazione": "Disperdere ciò che si è accumulato: nubi, dubbi, paure, ma anche ricchezze sperperate.",
    "esempi": [
      "Il vento dissipò la nebbia.",
      "Un chiarimento dissipò ogni sospetto.",
      "Dissipò il patrimonio di famiglia."
    ],
    "sinonimi": "disperdere, sperperare",
    "contrari": "accumulare, raccogliere",
    "letteratura": [
      {
        "citazione": "dissipare affatto quell'ombre",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXIII",
        "commento": "Si tratta di allontanare i timori vili di chi ha paura di viaggiare con un uomo tremendo."
      }
    ]
  },
  emendare: {
    "spiegazione": "Togliere gli errori da un testo o correggere i difetti di una persona. In diritto, modificare un articolo di legge con un emendamento.",
    "esempi": [
      "Il testo va emendato in più punti.",
      "Si propose di emendarsi dai vizi.",
      "Il Parlamento ha emendato la norma."
    ],
    "sinonimi": "correggere, riformare",
    "contrari": "peggiorare",
    "letteratura": [
      {
        "citazione": "che non si può emendare",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XVI",
        "commento": "Si dice che il giovane Grifone sia incorreggibile, pur vedendo il proprio errore."
      }
    ]
  },
  fittizio: {
    "spiegazione": "Costruito, non reale: può essere un nome inventato o, nel linguaggio economico, un valore solo apparente.",
    "esempi": [
      "Usò un nome fittizio.",
      "Il bilancio rivelò guadagni fittizi.",
      "Costruì un'identità fittizia."
    ],
    "sinonimi": "finto, simulato, apparente",
    "contrari": "reale, autentico",
    "letteratura": [
      {
        "citazione": "non par corpo fittizio",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, XXVI, 12",
        "commento": "Le anime notano che Dante ha un corpo vero, perché getta ombra."
      }
    ]
  },
  foggia: {
    "spiegazione": "È il modo in cui qualcosa è fatto o tagliato: abito, strumento, edificio. Si usa spesso in espressioni come «a foggia di».",
    "esempi": [
      "Indossava un cappello di strana foggia.",
      "Un campanile a foggia di torre.",
      "Era una collana di foggia antica."
    ],
    "sinonimi": "forma, taglio, maniera",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "a foggia d'un ipsilon",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "La strada si divide in due viottole disposte come una Y."
      }
    ]
  },
  fortuito: {
    "spiegazione": "Che accade per caso, senza che sia stato previsto o voluto.",
    "esempi": [
      "Fu un incontro fortuito.",
      "Un fortuito ritrovamento riaprì il caso.",
      "L'esito fu del tutto fortuito."
    ],
    "sinonimi": "casuale, accidentale",
    "contrari": "voluto, premeditato",
    "letteratura": [
      {
        "citazione": "all'infinita moltiplicazione de' contatti fortuiti",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXII",
        "commento": "Si racconta come in tempo di peste la gente credesse agli untori più che ai contagi."
      }
    ]
  },
  frugale: {
    "spiegazione": "Che si accontenta di poco, soprattutto nel cibo e nello stile di vita.",
    "esempi": [
      "Consumò un pasto frugale.",
      "Viveva con frugale semplicità.",
      "Cena frugale per un cuoco famoso."
    ],
    "sinonimi": "sobrio, parco",
    "contrari": "lauto, sfarzoso",
    "letteratura": [
      {
        "citazione": "Volle una tavola piuttosto povera che frugale",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXII",
        "commento": "Federigo preferì una mensa più povera che semplicemente parca."
      }
    ]
  },
  giulivo: {
    "spiegazione": "Allegro in modo vivace e un po' ingenuo; spesso scherzoso o ironico.",
    "esempi": [
      "Tornò giulivo dalla gita.",
      "Un giulivo scampanio annunciò la festa.",
      "Se ne andò giulivo con il suo premio."
    ],
    "sinonimi": "lieto, festante",
    "contrari": "mesto, cupo",
    "letteratura": [
      {
        "citazione": "ricomparve giulivo",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. IX",
        "commento": "L'uomo che accompagnava Agnese e Lucia al monastero ritorna soddisfatto dopo aver chiesto la grazia."
      }
    ]
  },
  gozzoviglia: {
    "spiegazione": "Baldoria con abbondanza di cibo e vino. Si usa soprattutto al plurale, «gozzoviglie».",
    "esempi": [
      "La festa finì in gozzoviglie.",
      "Passavano le notti in gozzoviglie.",
      "Non era tempo di gozzoviglie."
    ],
    "sinonimi": "bagordo, baldoria",
    "contrari": "digiuno, sobrietà",
    "letteratura": [
      {
        "citazione": "piú volte insieme fecer poi gozzoviglia",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata VIII, novella 2",
        "commento": "Il prete e monna Belcolore si rappattumano e fanno spesso insieme festa."
      }
    ]
  },
  gretto: {
    "spiegazione": "Meschino e avaro, ma anche di idee ristrette e senza respiro.",
    "esempi": [
      "Ha una mentalità gretta.",
      "Fu gretto con i collaboratori.",
      "Un calcolo gretto lo guidava."
    ],
    "sinonimi": "meschino, avaro",
    "contrari": "generoso, largo",
    "letteratura": [
      {
        "citazione": "d'una virtù gretta, misera, angustiosa",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXII",
        "commento": "Manzoni riconosce che le cure di Federigo potrebbero far pensare a una virtù meschina, ma la sua biblioteca lo smentisce."
      }
    ]
  },
  ignaro: {
    "spiegazione": "Chi non sa o non è consapevole di qualcosa.",
    "esempi": [
      "Ignaro del pericolo, avanzò.",
      "Era ignara di tutto.",
      "Lasciò ignaro il vicino dei lavori."
    ],
    "sinonimi": "inconsapevole, all'oscuro",
    "contrari": "consapevole, informato",
    "letteratura": [
      {
        "citazione": "al vulgo sciocco e ignaro",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto VII",
        "commento": "Il poeta dichiara di non curarsi del volgo, e si rivolge ai lettori più avveduti."
      }
    ]
  },
  impudente: {
    "spiegazione": "Chi non ha ritegno né vergogna e agisce con sfacciataggine.",
    "esempi": [
      "Fu una risposta impudente.",
      "Un impudente bugiardo.",
      "L'impudente chiese pure il bis."
    ],
    "sinonimi": "sfacciato, sfrontato",
    "contrari": "pudico, riservato",
    "letteratura": [
      {
        "citazione": "gioveni impudenti e vecchi stolti",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto VI",
        "commento": "Fra i mostri che popolano il cammino verso la città di Alcina ci sono giovani sfrontati e vecchi sciocchi."
      }
    ]
  },
  indigente: {
    "spiegazione": "Che vive in povertà e privazione. Si usa anche come sostantivo.",
    "esempi": [
      "Aiutò le famiglie indigenti.",
      "Un indigente chiese un pasto.",
      "L'associazione assiste gli indigenti."
    ],
    "sinonimi": "povero, bisognoso",
    "contrari": "ricco, agiato",
    "letteratura": [
      {
        "citazione": "a tutti questi diversi indigenti",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXVIII",
        "commento": "Durante la carestia, Manzoni elenca chi si trovava ridotto in miseria, tra cui famiglie abituate a vivere del lavoro altrui."
      }
    ]
  },
  lugubre: {
    "spiegazione": "Che comunica tristezza e idea di morte: suoni, luoghi, aspetti.",
    "esempi": [
      "Si udì un lugubre rintocco.",
      "Entrarono in una sala lugubre.",
      "Il suo tono era lugubre."
    ],
    "sinonimi": "funereo, cupo",
    "contrari": "allegro, festoso",
    "letteratura": [
      {
        "citazione": "veniva una voce lugubre",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXIV",
        "commento": "Durante la peste le finestre chiamano i monatti, chiamati con voci sinistre."
      }
    ]
  },
  lusinga: {
    "spiegazione": "Parola o atto adulatorio per ottenere un favore; anche promessa seducente.",
    "esempi": [
      "Non cedette alle lusinghe.",
      "Ci provò con ogni lusinga.",
      "Le lusinghe del successo lo allontanarono."
    ],
    "sinonimi": "adulazione, allettamento",
    "contrari": "franchezza, offesa",
    "letteratura": [
      {
        "citazione": "la più leggiera lusinga",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. II",
        "commento": "Renzo non può credere che Lucia abbia dato a don Rodrigo la minima occasione di sperare."
      }
    ]
  },
  magagna: {
    "spiegazione": "Difetto nascosto o vizio segreto; per estensione, acciacco o guaio.",
    "esempi": [
      "L'auto aveva più d'una magagna.",
      "Cercava la magagna nascosta.",
      "A una certa età ogni giorno spunta una magagna."
    ],
    "sinonimi": "difetto, acciacco",
    "contrari": "pregio",
    "letteratura": [
      {
        "citazione": "qualche magagna, qualche pecca nascosta",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXV",
        "commento": "Donna Prassede è convinta che una ragazza fidanzata con un sedizioso debba avere qualche difetto segreto."
      }
    ]
  },
  masserizie: {
    "spiegazione": "Il complesso di mobili e oggetti domestici di una casa.",
    "esempi": [
      "Caricarono le masserizie sul carro.",
      "Perse nell'incendio le sue masserizie.",
      "Trasportò le masserizie in solaio."
    ],
    "sinonimi": "suppellettili, arredi",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "alcune masserizie del suo padrone",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXX",
        "commento": "Perpetua scopre che certe cose del curato, date per perdute, sono in casa di gente del paese."
      }
    ]
  },
  obliquo: {
    "spiegazione": "Inclinato rispetto a una direzione; in senso figurato, non diretto e poco leale.",
    "esempi": [
      "Un raggio obliquo attraversava la stanza.",
      "Usò mezzi obliqui per ottenere l'incarico.",
      "Mi lanciò uno sguardo obliquo."
    ],
    "sinonimi": "inclinato, traverso, sleale",
    "contrari": "dritto, diretto",
    "letteratura": [
      {
        "citazione": "col mento obliquo",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VII",
        "commento": "È un dettaglio della descrizione di un ritratto bellicoso."
      }
    ]
  },
  opimo: {
    "spiegazione": "Dal latino, «ricco, abbondante». Nel linguaggio solenne indica un bottino, un onore o una messe di grande valore.",
    "esempi": [
      "Un opimo raccolto riempì i granai.",
      "Ne trasse un opimo guadagno.",
      "Fu un'impresa dagli opimi frutti."
    ],
    "sinonimi": "ricco, abbondante",
    "contrari": "scarso, misero",
    "letteratura": [
      {
        "citazione": "ch'avrá l'onor opimo",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto III",
        "commento": "Si profetizza a Rinaldo il grande onore di liberare la Chiesa."
      }
    ]
  },
  ossequioso: {
    "spiegazione": "Che mostra rispetto con molta deferenza, a volte in modo eccessivo.",
    "esempi": [
      "Si inchinò ossequioso.",
      "Con un tono ossequioso lo salutò.",
      "Gli ossequiosi funzionari tacquero."
    ],
    "sinonimi": "deferente, riverente",
    "contrari": "insolente, sfrontato",
    "letteratura": [
      {
        "citazione": "tutto premuroso, e quasi ossequioso",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXIV",
        "commento": "Il monatto, commosso, si fa quasi deferente."
      }
    ]
  },
  perfidia: {
    "spiegazione": "Malvagità sleale, spesso fredda e calcolata.",
    "esempi": [
      "Agì con perfidia.",
      "Nelle sue lusinghe c'era perfidia.",
      "La perfidia dell'inganno lo ferì."
    ],
    "sinonimi": "malvagità, slealtà",
    "contrari": "lealtà, bontà",
    "letteratura": [
      {
        "citazione": "con una scellerata perfidia",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XX",
        "commento": "A Gertrude viene ordinato di consegnare Lucia con inganno."
      }
    ]
  },
  perorare: {
    "spiegazione": "Difendere con calore una causa; in origine, pronunciare l'arringa conclusiva.",
    "esempi": [
      "Perorò la causa dei profughi.",
      "L'avvocato perorò a lungo.",
      "Perorava a favore della riforma."
    ],
    "sinonimi": "patrocinare, difendere",
    "contrari": "accusare",
    "letteratura": [
      {
        "citazione": "per perorare, ne' giorni d'apparato",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. III",
        "commento": "L'Azzecca-garbugli indossa la toga consunta con cui un tempo arringava nelle cause importanti."
      }
    ]
  },
  petulante: {
    "spiegazione": "Insistente e fastidioso nel chiedere o nel disturbare.",
    "esempi": [
      "Un cane petulante abbaiava.",
      "Con tono petulante pretese attenzione.",
      "Fu un cliente petulante."
    ],
    "sinonimi": "importuno, insistente",
    "contrari": "discreto",
    "letteratura": [
      {
        "citazione": "petulante e di provocativo",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. V",
        "commento": "Perfino i fanciulli del paese, dominato dalla prepotenza, hanno modi provocatori."
      }
    ]
  },
  plaga: {
    "spiegazione": "Voce letteraria per «regione, paese», spesso lontana o remota.",
    "esempi": [
      "Viaggiò in remote plaghe.",
      "Nelle plaghe del nord le notti sono lunghe.",
      "Giunsero in una plaga desolata."
    ],
    "sinonimi": "regione, contrada",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "venendo da tal plaga",
        "autore": "Dante Alighieri",
        "opera": "Paradiso, XXXI, 31",
        "commento": "Si parla dei barbari che scendevano dalle regioni del nord, sotto la costellazione dell'Orsa."
      }
    ]
  },
  prolisso: {
    "spiegazione": "Che usa più parole del necessario, in discorsi o scritti.",
    "esempi": [
      "Una relazione prolissa.",
      "Evitò un discorso prolisso.",
      "È un autore prolisso."
    ],
    "sinonimi": "verboso, lungo",
    "contrari": "conciso, sintetico",
    "letteratura": [
      {
        "citazione": "sarebbero molte e prolisse",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXII",
        "commento": "Il narratore rinuncia a una digressione perché sarebbe lunga e noiosa."
      }
    ]
  },
  rapace: {
    "spiegazione": "Che afferra con violenza o avidità; il nome indica anche gli uccelli da preda.",
    "esempi": [
      "L'aquila è un rapace.",
      "Un usuraio rapace lo rovinò.",
      "Gli sguardi rapaci dei creditori lo seguivano."
    ],
    "sinonimi": "predatore, avido",
    "contrari": "generoso",
    "letteratura": [
      {
        "citazione": "il rapace nibio",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto II",
        "commento": "È l'uccello da preda che ruba il pulcino accanto alla chioccia: paragone per la donna rapita."
      }
    ]
  },
  rubicondo: {
    "spiegazione": "Di colorito rosso vivace, per salute, vino o calore.",
    "esempi": [
      "Un oste rubicondo ci accolse.",
      "Aveva il viso rubicondo.",
      "Era un frate rubicondo e sorridente."
    ],
    "sinonimi": "rosso, acceso",
    "contrari": "pallido, smunto",
    "letteratura": [
      {
        "citazione": "col naso più rubicondo del solito",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. V",
        "commento": "L'Azzecca-garbugli siede a tavola da don Rodrigo, più rosso del solito."
      }
    ]
  },
  saccente: {
    "spiegazione": "Chi si crede dotto e sa di tutto, in tono presuntuoso. Nell'italiano antico poteva valere «sapiente».",
    "esempi": [
      "Parlò con tono saccente.",
      "È il solito saccente.",
      "Non fare il saccente."
    ],
    "sinonimi": "sapientone, presuntuoso",
    "contrari": "umile",
    "letteratura": [
      {
        "citazione": "con un saccente barattier",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata IX, novella 8",
        "commento": "Qui «saccente» ha il valore antico di «esperto, scaltro»."
      }
    ]
  },
  sardonico: {
    "spiegazione": "Detto di riso o ironia: amaro, beffardo e maligno.",
    "esempi": [
      "Aveva un sorriso sardonico.",
      "Fece un commento sardonico.",
      "Parlò con tono sardonico."
    ],
    "sinonimi": "sarcastico, caustico",
    "contrari": "bonario",
    "letteratura": [
      {
        "citazione": "un non so che di sardonico",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXVIII",
        "commento": "È il tratto di un personaggio che trova sempre da criticare."
      }
    ]
  },
  sbigottire: {
    "spiegazione": "Turbare e lasciare stupefatto, o rimanere atterriti.",
    "esempi": [
      "La notizia ci sbigottì.",
      "Non si sbigottì affatto.",
      "Rimase sbigottita davanti alla scena."
    ],
    "sinonimi": "sgomentare, sconcertare",
    "contrari": "rassicurare",
    "letteratura": [
      {
        "citazione": "senza sbigottire punto",
        "autore": "Giovanni Boccaccio",
        "opera": "Decameron, giornata VI, novella 7",
        "commento": "Davanti al giudice, madonna Filippa risponde con tranquilla prontezza."
      }
    ]
  },
  scarno: {
    "spiegazione": "Magro, e per estensione povero di contenuti.",
    "esempi": [
      "Un volto scarno e pallido.",
      "Offrì una spiegazione scarna.",
      "Una scarna cena."
    ],
    "sinonimi": "magro, esile, essenziale",
    "contrari": "florido, ricco",
    "letteratura": [
      {
        "citazione": "il viso scarno e smorto",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXV",
        "commento": "Renzo ritrova padre Cristoforo cambiato, sfinito dalla fatica."
      }
    ]
  },
  scialbo: {
    "spiegazione": "Privo di colore e di vivacità, in senso concreto e figurato.",
    "esempi": [
      "Uno stile scialbo.",
      "Il cielo era di un grigio scialbo.",
      "Fu una prova scialba."
    ],
    "sinonimi": "pallido, insipido",
    "contrari": "vivace, brillante",
    "letteratura": [
      {
        "citazione": "di colore scialba",
        "autore": "Dante Alighieri",
        "opera": "Purgatorio, XIX, 9",
        "commento": "Nel sogno di Dante compare una donna deforme e pallida."
      }
    ]
  },
  sotterfugio: {
    "spiegazione": "Espediente nascosto per ottenere qualcosa o evitare un'imposizione.",
    "esempi": [
      "Ricorse a un sotterfugio.",
      "Usarono un sotterfugio per entrare.",
      "Disprezzava ogni sotterfugio."
    ],
    "sinonimi": "stratagemma, raggiro",
    "contrari": "franchezza",
    "letteratura": [
      {
        "citazione": "fare a una madre così buona un sotterfugio",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXV",
        "commento": "Lucia soffre perché deve nascondere qualcosa alla madre."
      }
    ]
  },
  stolido: {
    "spiegazione": "Ottuso e privo di prontezza o di giudizio.",
    "esempi": [
      "Mi fissò con sguardo stolido.",
      "Fu una risposta stolida.",
      "Uno stolido ostinato."
    ],
    "sinonimi": "stupido, ottuso",
    "contrari": "sveglio, acuto",
    "letteratura": [
      {
        "citazione": "lo stolido orso",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXIX",
        "commento": "Rodomonte, che si accanisce contro Orlando, è paragonato a un orso ottuso."
      }
    ]
  },
  tafferuglio: {
    "spiegazione": "Rissa breve e confusa, tra più persone.",
    "esempi": [
      "Scoppiò un tafferuglio all'uscita.",
      "Rimase fuori dal tafferuglio.",
      "Il tafferuglio finì in fretta."
    ],
    "sinonimi": "rissa, zuffa",
    "contrari": "calma",
    "letteratura": [
      {
        "citazione": "senza mettersi lui nel tafferuglio",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VIII",
        "commento": "Il sagrestano cerca di aiutare senza immischiarsi nella zuffa."
      }
    ]
  },
  vezzo: {
    "spiegazione": "Abitudine caratteristica, spesso un po' affettata; ma anche, in antico, collana di perle o pietre.",
    "esempi": [
      "Ha il vezzo di citare in latino.",
      "Un vezzo di perle ornava il collo.",
      "È un vezzo che le perdono tutti."
    ],
    "sinonimi": "abitudine, vizietto, collana",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "un vezzo di granati",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. II",
        "commento": "Qui significa «collana»: così Lucia è descritta prima delle nozze."
      }
    ]
  },
  volubile: {
    "spiegazione": "Che cambia facilmente idea o umore.",
    "esempi": [
      "Un carattere volubile.",
      "Era volubile come il vento.",
      "La moda è volubile."
    ],
    "sinonimi": "incostante, mutevole",
    "contrari": "costante, fermo",
    "letteratura": [
      {
        "citazione": "piú volubile che foglia",
        "autore": "Ludovico Ariosto",
        "opera": "Orlando furioso, canto XXI",
        "commento": "Gabrina è dipinta come più incostante di una foglia d'autunno."
      }
    ]
  },
  lambiccarsi: {
    "spiegazione": "Alla lettera, distillare con il lambicco; l'espressione «lambiccarsi il cervello» vale arrovellarsi su un problema.",
    "esempi": [
      "Mi lambiccai a lungo il cervello.",
      "Inutile lambiccarsi su una cosa così semplice.",
      "Si lambiccava per trovare una scusa."
    ],
    "sinonimi": "arrovellarsi, spremersi",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "senza star altro a lambiccarsi il cervello",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XI",
        "commento": "Don Rodrigo decide di rivolgersi all'Azzecca-garbugli senza più scervellarsi."
      }
    ]
  },
  vagito: {
    "spiegazione": "Il pianto del neonato; in senso figurato, i primi segni di qualcosa che nasce.",
    "esempi": [
      "Si udì il vagito di un bambino.",
      "Furono i primi vagiti del cinema.",
      "Il suo vagito riempì la stanza."
    ],
    "sinonimi": "pianto, belato",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "un misto singolare di vagiti e di belati",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXXV",
        "commento": "Nel lazzaretto, Renzo distingue vagiti di neonati e belati di capre."
      }
    ]
  },
  abbacinare: {
    "spiegazione": "Deriva da «bacino»: indicava il supplizio che toglieva la vista accostando agli occhi un bacino di metallo rovente; poi abbagliare con una luce troppo forte e, in senso figurato, confondere, ingannare con l'apparenza.",
    "esempi": [
      "Il sole radente ci abbacinò.",
      "Si lasciò abbacinare dal denaro.",
      "Le luci del palco abbacinavano il pubblico."
    ],
    "sinonimi": "abbagliare, accecare",
    "contrari": "illuminare, schiarire",
    "letteratura": [
      {
        "citazione": "scriverei una tal pagina da abbacinare i lettori",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Il narratore ormai vecchio immagina di scrivere una pagina così splendida da abbagliare chi legge."
      }
    ]
  },
  albagia: {
    "spiegazione": "Presunzione altezzosa, boria di chi si crede superiore agli altri.",
    "esempi": [
      "Parlava con albagia dei suoi titoli.",
      "L'albagia gli impedì di chiedere aiuto.",
      "Nessuno sopportava la sua albagia."
    ],
    "sinonimi": "boria, superbia, alterigia",
    "contrari": "umiltà, modestia",
    "letteratura": [
      {
        "citazione": "per frivolezza ed albagia",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XI",
        "commento": "Si mette in guardia dall'assumere un alto incarico civile per vanità e non per vera convinzione."
      }
    ]
  },
  astruso: {
    "spiegazione": "Difficile da capire, oscuro e intricato: si dice di ragionamenti, stili, argomenti.",
    "esempi": [
      "Un discorso astruso e cavilloso.",
      "Il manuale era pieno di formule astruse.",
      "Evitò ogni terminologia astrusa."
    ],
    "sinonimi": "oscuro, arduo, ostico",
    "contrari": "chiaro, limpido",
    "letteratura": [
      {
        "citazione": "o lo stile troppo astruso",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXII",
        "commento": "Si ricorda che gli scritti proposti venivano respinti perché giudicati di stile troppo oscuro o di argomento fuori moda."
      }
    ]
  },
  bislacco: {
    "spiegazione": "Strano e stravagante, un po' fuori di testa; si dice di persone e di idee.",
    "esempi": [
      "Ha sempre idee bislacche.",
      "Era un tipo bislacco, ma simpatico.",
      "Un progetto bislacco e senza futuro."
    ],
    "sinonimi": "strambo, stravagante, balzano",
    "contrari": "assennato, posato",
    "letteratura": [
      {
        "citazione": "curiosa e bislacca",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. III",
        "commento": "Mattia descrive l'erudizione bizzarra di un personaggio, dottissimo in poesie giocose e in bisticci di parole."
      }
    ]
  },
  cerbero: {
    "spiegazione": "Dal mostro a tre teste che custodiva l'Ade: oggi è un guardiano burbero e inflessibile, o una persona severissima.",
    "esempi": [
      "Il portiere era un vero cerbero.",
      "Trovò un cerbero alla porta dell'ufficio.",
      "La segretaria faceva da cerbero."
    ],
    "sinonimi": "guardiano, custode, arcigno",
    "contrari": "accogliente",
    "letteratura": [
      {
        "citazione": "appostato questo mio Cerbero alla cucina",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIV",
        "commento": "Il narratore chiama scherzosamente Cerbero chi ha messo a guardia della cucina."
      }
    ]
  },
  cimento: {
    "spiegazione": "Prova dura che mette alla prova il coraggio o le capacità; anche rischio, pericolo.",
    "esempi": [
      "Uscì dal cimento con onore.",
      "Uscì vincitore dal cimento.",
      "Affrontò il cimento senza timore."
    ],
    "sinonimi": "prova, sfida, rischio",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "al gran cimento d'una regola del tre",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXIII",
        "commento": "Con ironia, il narratore dichiara di temere un semplice calcolo come una prova ardua."
      }
    ]
  },
  corrivo: {
    "spiegazione": "Che è troppo pronto o incline a fare o credere qualcosa, con poca riflessione.",
    "esempi": [
      "Fu corrivo nel giudicare.",
      "Non essere corrivo a promettere.",
      "Un magistrato corrivo alle accuse."
    ],
    "sinonimi": "precipitoso, facile, indulgente",
    "contrari": "cauto, circospetto",
    "letteratura": [
      {
        "citazione": "un po' corrivi a tale specie di entrata",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Si parla dei giudici inclini a lasciarsi tentare dalla quota delle multe che incassavano."
      }
    ]
  },
  deliquio: {
    "spiegazione": "Improvvisa perdita dei sensi; svenimento, o grande abbandono emotivo.",
    "esempi": [
      "Cadde in deliquio per il caldo.",
      "Fu preso da un deliquio.",
      "Un lungo deliquio la lasciò stremata."
    ],
    "sinonimi": "svenimento, mancamento",
    "contrari": "vigore, lucidità",
    "letteratura": [
      {
        "citazione": "stesse lì lì per andare in deliquio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Alla notizia di una visita inattesa, il cappellano rischia di svenire per l'emozione."
      }
    ]
  },
  egida: {
    "spiegazione": "Dal greco: lo scudo di Zeus e Atena. Oggi vale protezione, tutela, patrocinio: «sotto l'egida di...».",
    "esempi": [
      "La mostra è sotto l'egida dell'Unesco.",
      "Operò sotto l'egida del ministero.",
      "Si pose sotto l'egida di un potente."
    ],
    "sinonimi": "protezione, patrocinio, tutela",
    "contrari": "abbandono",
    "letteratura": [
      {
        "citazione": "un'egida divina lo protesse",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XX",
        "commento": "Un combattente uscito illeso da una battaglia viene detto salvato da una protezione divina."
      }
    ]
  },
  fatuo: {
    "spiegazione": "Vano e privo di sostanza: si dice di persone vanitose e di cose di breve durata. «Fuoco fatuo» è la fiammella che appare su paludi e cimiteri.",
    "esempi": [
      "Una vanità fatua.",
      "Un successo fatuo e passeggero.",
      "Parlava con tono fatuo."
    ],
    "sinonimi": "vano, vacuo, vanitoso",
    "contrari": "sostanzioso, serio",
    "letteratura": [
      {
        "citazione": "come un fuoco fatuo di cimitero",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IX",
        "commento": "Il brio di una persona disperata lampeggia a tratti come una luce effimera sopra le tombe."
      }
    ]
  },
  ghiribizzo: {
    "spiegazione": "Idea improvvisa e bizzarra, capriccio senza un motivo serio.",
    "esempi": [
      "Gli venne il ghiribizzo di partire.",
      "Seguì ogni suo ghiribizzo.",
      "Un ghiribizzo da artista."
    ],
    "sinonimi": "capriccio, grillo, estro",
    "contrari": "ponderatezza",
    "letteratura": [
      {
        "citazione": "si tolse il ghiribizzo di saldare il debito di tutti",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Un ufficiale ha il capriccio di pagare di tasca propria i debiti di una scommessa di tutti."
      }
    ]
  },
  ignavia: {
    "spiegazione": "Pigrizia morale e mancanza di volontà di agire; viltà di chi non si impegna.",
    "esempi": [
      "La condannò per ignavia.",
      "Cadde nell'ignavia più cupa.",
      "Fu un periodo di ignavia civile."
    ],
    "sinonimi": "inerzia, pigrizia, accidia",
    "contrari": "operosità, zelo",
    "letteratura": [
      {
        "citazione": "perdute nell'ignavia universale",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Si ricorda che a Venezia grandezza militare e sapienza civile erano ormai dissolte nell'inerzia di tutti."
      }
    ]
  },
  inane: {
    "spiegazione": "Inutile, vano, senza risultato o contenuto; in poesia anche «vuoto».",
    "esempi": [
      "Un tentativo inane.",
      "Fu uno sforzo inane.",
      "Le sue parole restarono inani."
    ],
    "sinonimi": "vano, inutile, sterile",
    "contrari": "efficace, fruttuoso",
    "letteratura": [
      {
        "citazione": "dall'etere inane",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. V",
        "commento": "Il narratore passa dal pensiero di un cielo luminoso e vuoto alla visione del nulla gelido."
      }
    ]
  },
  ineluttabile: {
    "spiegazione": "Dal latino «eluctari», sfuggire lottando: non si può evitare, inevitabile e fatale.",
    "esempi": [
      "Una fine ineluttabile.",
      "Il declino sembrava ineluttabile.",
      "Accettò il suo destino ineluttabile."
    ],
    "sinonimi": "inevitabile, fatale",
    "contrari": "evitabile",
    "letteratura": [
      {
        "citazione": "La necessità è ineluttabile",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XII",
        "commento": "Nell'immagine di una nave nella tempesta, davanti alla necessità sono vane preghiere e bestemmie."
      }
    ]
  },
  inveterato: {
    "spiegazione": "Radicato da molto tempo e difficile da togliere: si dice di abitudini, vizi, costumi.",
    "esempi": [
      "Un vizio inveterato.",
      "Era un fumatore inveterato.",
      "Combatté un pregiudizio inveterato."
    ],
    "sinonimi": "radicato, consolidato, cronico",
    "contrari": "recente, nuovo",
    "letteratura": [
      {
        "citazione": "una scusa del vizio inveterato",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VIII",
        "commento": "Il protagonista si rimprovera: certi pretesti non sono che scuse a un vizio ormai radicato."
      }
    ]
  },
  lezioso: {
    "spiegazione": "Affettato e svenevole nei modi o nello stile, con una grazia troppo ricercata.",
    "esempi": [
      "Un tono lezioso.",
      "Aveva modi leziosi.",
      "Una prosa piena di vezzi leziosi."
    ],
    "sinonimi": "affettato, smanceroso, sdolcinato",
    "contrari": "naturale, spontaneo",
    "letteratura": [
      {
        "citazione": "una gran ressa di queste leziose",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VI",
        "commento": "Le dame affettate e smancerose si affollano intorno alla nobildonna appena arrivata."
      }
    ]
  },
  mellifluo: {
    "spiegazione": "Dal latino «mel» e «fluere»: che scorre come il miele. Si dice di voce o modi dolciastri e insinuanti, spesso insinceri.",
    "esempi": [
      "Una voce melliflua e sdolcinata.",
      "Parlava con tono mellifluo.",
      "Un sorriso mellifluo."
    ],
    "sinonimi": "untuoso, sdolcinato, zuccheroso",
    "contrari": "brusco, schietto",
    "letteratura": [
      {
        "citazione": "colla sua voce più melliflua",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VII",
        "commento": "Un personaggio zuccheroso e insinuante si rivolge alla contessina con la voce più dolce possibile."
      }
    ]
  },
  nequizia: {
    "spiegazione": "Malvagità, perversità, azione iniqua.",
    "esempi": [
      "Si macchiò di nequizia.",
      "Condannò la nequizia dei potenti.",
      "Una nequizia imperdonabile."
    ],
    "sinonimi": "iniquità, malvagità, scelleratezza",
    "contrari": "bontà, rettitudine",
    "letteratura": [
      {
        "citazione": "una nequizia imperdonabile",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Un personaggio servile dichiara che il comportamento in questione sarebbe una perfidia imperdonabile verso il suo protettore."
      }
    ]
  },
  nocumento: {
    "spiegazione": "Danno, pregiudizio, detrimento.",
    "esempi": [
      "Ne derivò grave nocumento.",
      "Senza nocumento per nessuno.",
      "Provocò nocumento al raccolto."
    ],
    "sinonimi": "danno, pregiudizio, detrimento",
    "contrari": "vantaggio, giovamento",
    "letteratura": [
      {
        "citazione": "qualche grave nocumento",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXI",
        "commento": "Al ferito si raccomanda di non agitarsi per non peggiorare la sua condizione."
      }
    ]
  },
  paventare: {
    "spiegazione": "Temere con apprensione qualcosa che può accadere.",
    "esempi": [
      "Paventava le conseguenze.",
      "Si paventava il peggio.",
      "Non paventò il pericolo."
    ],
    "sinonimi": "temere, temere fortemente",
    "contrari": "sperare, confidare",
    "letteratura": [
      {
        "citazione": "paventa di essere cacciato dalla sua cattedra",
        "autore": "Ugo Foscolo",
        "opera": "Ultime lettere di Jacopo Ortis, Parte seconda",
        "commento": "Un vecchio professore teme di perdere il posto dopo una vita di studi."
      }
    ]
  },
  prosopopea: {
    "spiegazione": "Dal greco: figura retorica che fa parlare un oggetto o un morto. Oggi vale atteggiamento borioso, altezzoso e pieno di sé.",
    "esempi": [
      "Parlava con prosopopea.",
      "Con grande prosopopea annunciò la notizia.",
      "Una prosopopea ridicola."
    ],
    "sinonimi": "boria, tracotanza, presunzione",
    "contrari": "umiltà, semplicità",
    "letteratura": [
      {
        "citazione": "con gran prosopopea",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte IV, cap. IV",
        "commento": "Don Margheritino racconta la malattia di Gesualdo con pompa e importanza."
      }
    ]
  },
  recondito: {
    "spiegazione": "Nascosto, appartato e quindi poco accessibile o difficile da cogliere.",
    "esempi": [
      "Il suo recondito pensiero.",
      "Nei recessi più reconditi del bosco.",
      "Un significato recondito."
    ],
    "sinonimi": "nascosto, segreto, intimo",
    "contrari": "evidente, palese",
    "letteratura": [
      {
        "citazione": "non ne capii affatto il recondito significato",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XV",
        "commento": "Il narratore non riesce a comprendere il senso nascosto di alcune parole sottolineate in una lettera."
      }
    ]
  },
  sinecura: {
    "spiegazione": "Dal latino «sine cura», senza pensiero: ufficio ben remunerato che richiede poco o nessun lavoro.",
    "esempi": [
      "Quel posto era una sinecura.",
      "Gli diedero una sinecura in curia.",
      "Cercava una sinecura per la pensione."
    ],
    "sinonimi": "posto comodo, prebenda",
    "contrari": "fatica, impegno",
    "letteratura": [
      {
        "citazione": "e come sinecura, a qualche sfaccendato ben protetto",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. I",
        "commento": "Mattia racconta che certi incarichi di custodia venivano affidati a protetti, pagati per non fare quasi nulla."
      }
    ]
  },
  sordido: {
    "spiegazione": "Sporco, squallido e ripugnante; in senso figurato, meschino e vile.",
    "esempi": [
      "Una stanza sordida.",
      "Si comportò in modo sordido.",
      "Un'avarizia sordida."
    ],
    "sinonimi": "squallido, lurido, meschino",
    "contrari": "pulito, nobile",
    "letteratura": [
      {
        "citazione": "la cameretta dello zio, sordida, affumicata",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte terza, cap. I",
        "commento": "Gesualdo ritrova la stanza dello zio don Ferdinando sporca, annerita e desolata."
      }
    ]
  },
  stentoreo: {
    "spiegazione": "Da Stentore, eroe omerico dalla voce potente: detto di voce fortissima e tonante.",
    "esempi": [
      "Una voce stentorea.",
      "Con tono stentoreo annunciò il verdetto.",
      "Il banditore parlò con voce stentorea."
    ],
    "sinonimi": "tonante, altisonante",
    "contrari": "fioco, debole",
    "letteratura": [
      {
        "citazione": "voce stentorea del portiere",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIX",
        "commento": "Il portiere annuncia con voce tonante i nobili che entrano nella sala."
      }
    ]
  },
  subitaneo: {
    "spiegazione": "Che avviene all'improvviso, senza preavviso.",
    "esempi": [
      "Un mutamento subitaneo.",
      "Fu preso da un subitaneo malore.",
      "Un dolore subitaneo."
    ],
    "sinonimi": "improvviso, repentino",
    "contrari": "graduale, lento",
    "letteratura": [
      {
        "citazione": "da quella furia subitanea",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIII",
        "commento": "Dopo un accesso di furia improvvisa, un personaggio si calma subito come un agnello."
      }
    ]
  },
  vacuo: {
    "spiegazione": "Vuoto, privo di contenuto o di sostanza; in senso figurato, futile.",
    "esempi": [
      "Un discorso vacuo.",
      "Parole vacue e retoriche.",
      "Aveva uno sguardo vacuo."
    ],
    "sinonimi": "vuoto, futile, insulso",
    "contrari": "pieno, sostanzioso",
    "letteratura": [
      {
        "citazione": "l'essere vacuo da ogni piacere e dispiacere",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Dialogo di Torquato Tasso e del suo Genio familiare",
        "commento": "Nel dialogo il Genio spiega che la mancanza di ogni piacere e dispiacere produce la noia, anch'essa una passione."
      }
    ]
  },
  veemente: {
    "spiegazione": "Impetuoso e intenso, dotato di grande forza emotiva.",
    "esempi": [
      "Un discorso veemente.",
      "Protestò con veemente indignazione.",
      "Una passione veemente."
    ],
    "sinonimi": "impetuoso, ardente, vivace",
    "contrari": "pacato, tiepido",
    "letteratura": [
      {
        "citazione": "più affettuoso più veemente più devoto che mai",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Il protagonista offre alla donna amata il suo amore, ancora più forte e devoto di prima."
      }
    ]
  },
  accorato: {
    "spiegazione": "Pieno di dolore intimo e di affanno, profondamente addolorato.",
    "esempi": [
      "Un appello accorato.",
      "Pronunciò parole accorate.",
      "Un sospiro accorato."
    ],
    "sinonimi": "afflitto, sofferto, dolente",
    "contrari": "sereno, indifferente",
    "letteratura": [
      {
        "citazione": "uno sbalordimento accorato",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte terza, cap. II",
        "commento": "Gli occhi di Bianca esprimono un terrore vago e un turbamento doloroso."
      }
    ]
  },
  affettato: {
    "spiegazione": "Privo di naturalezza, studiato e artificiale nei modi o nel linguaggio.",
    "esempi": [
      "Parlava con tono affettato.",
      "Una cortesia affettata.",
      "Un'eleganza affettata."
    ],
    "sinonimi": "artificioso, lezioso, studiato",
    "contrari": "naturale, spontaneo",
    "letteratura": [
      {
        "citazione": "senza affettata divozione",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XX",
        "commento": "Davanti al prete, la Pisana non finge un'artificiosa devozione né mostra freddo disprezzo."
      }
    ]
  },
  ammaliare: {
    "spiegazione": "Dal latino «malum»: incantare con un maleficio; oggi sedurre, affascinare con arti fascinose.",
    "esempi": [
      "Seppe ammaliare il pubblico.",
      "Fu ammaliato dal suo sguardo.",
      "Un canto che ammalia."
    ],
    "sinonimi": "incantare, sedurre, stregare",
    "contrari": "disgustare, respingere",
    "letteratura": [
      {
        "citazione": "per ammaliare i sensi",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IX",
        "commento": "Il paesaggio descritto sembra fatto di colori e profumi che incantano i sensi."
      }
    ]
  },
  anelito: {
    "spiegazione": "Respiro affannoso; in senso figurato, aspirazione ardente. Nella poesia anche «ultimo respiro».",
    "esempi": [
      "Un anelito di libertà.",
      "Sentì un anelito di riscatto.",
      "L'anelito alla pace."
    ],
    "sinonimi": "desiderio, aspirazione, ansito",
    "contrari": "rassegnazione",
    "letteratura": [
      {
        "citazione": "agli ultimi aneliti del regno",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVI",
        "commento": "Pirandello colloca la lettera del 1860 quando il regno borbonico stava ormai spirando."
      }
    ]
  },
  annoso: {
    "spiegazione": "Che dura da molti anni; si dice di piante, malattie o questioni.",
    "esempi": [
      "Un albero annoso.",
      "Un annoso problema.",
      "Una lite annosa."
    ],
    "sinonimi": "antico, vecchio, secolare",
    "contrari": "recente, giovane",
    "letteratura": [
      {
        "citazione": "pergolati di vigne annose",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. III",
        "commento": "Nel giardino del castello i pergolati sono carichi di vecchie viti e grappoli d'oro."
      }
    ]
  },
  arcano: {
    "spiegazione": "Misterioso e nascosto; come sostantivo, mistero, segreto.",
    "esempi": [
      "Un rito arcano.",
      "Svelò l'arcano.",
      "Un sorriso arcano."
    ],
    "sinonimi": "misterioso, occulto, segreto",
    "contrari": "chiaro, evidente",
    "letteratura": [
      {
        "citazione": "ne sente e ne raccoglie l'arcano calore",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIII",
        "commento": "Come le stelle invisibili, la speranza riscalda con un calore misterioso."
      }
    ]
  },
  avvezzo: {
    "spiegazione": "Abituato, assuefatto a qualcosa per lunga pratica.",
    "esempi": [
      "Era avvezzo al freddo.",
      "Non sono avvezzo a queste cose.",
      "Un uomo avvezzo al comando."
    ],
    "sinonimi": "abituato, assuefatto, uso",
    "contrari": "inesperto, impreparato",
    "letteratura": [
      {
        "citazione": "avvezzi alla oligarchia",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIII",
        "commento": "I veneziani, abituati al governo di pochi, non vedevano motivo di rifiutare il dominio straniero."
      }
    ]
  },
  bighellonare: {
    "spiegazione": "Andare in giro senza meta e senza far nulla, perdendo tempo.",
    "esempi": [
      "Passò il pomeriggio a bighellonare.",
      "Non bighellonare per strada.",
      "Bighellonava per i vicoli."
    ],
    "sinonimi": "vagabondare, perdere tempo, gironzolare",
    "contrari": "lavorare, impegnarsi",
    "letteratura": [
      {
        "citazione": "dal bighellonare in piazza tutta la giornata",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte prima, cap. V",
        "commento": "Santo torna affamato dopo aver perso il tempo in piazza, e trova il fuoco spento."
      }
    ]
  },
  burbero: {
    "spiegazione": "Di modi bruschi e severi, ma spesso non senza bontà.",
    "esempi": [
      "Un nonno burbero.",
      "Aveva un'aria burbera.",
      "Rispose in modo burbero."
    ],
    "sinonimi": "scontroso, ruvido, arcigno",
    "contrari": "affabile, cordiale",
    "letteratura": [
      {
        "citazione": "della burbera accoglienza di suo padre",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIII",
        "commento": "Un giovane si scusa per l'accoglienza brusca del padre."
      }
    ]
  },
  condiscendente: {
    "spiegazione": "Disposto a venire incontro agli altri, anche cedendo; talvolta con una punta di superiorità.",
    "esempi": [
      "Un padre condiscendente.",
      "Fu condiscendente con i figli.",
      "Un atteggiamento condiscendente."
    ],
    "sinonimi": "accomodante, arrendevole",
    "contrari": "intransigente, rigido",
    "letteratura": [
      {
        "citazione": "buoni e condiscendenti, quanto l'ambizione soddisfatta",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VII",
        "commento": "Il narratore osserva ironicamente che nulla ci rende tanto arrendevoli quanto l'ambizione appagata."
      }
    ]
  },
  dabbenaggine: {
    "spiegazione": "Eccessiva ingenuità e semplicità d'animo, che porta a lasciarsi ingannare.",
    "esempi": [
      "La sua dabbenaggine era proverbiale.",
      "Approfittò della dabbenaggine altrui.",
      "Peccò di dabbenaggine."
    ],
    "sinonimi": "ingenuità, semplicità, candore",
    "contrari": "furbizia, scaltrezza",
    "letteratura": [
      {
        "citazione": "la solita dabbenaggine paesana",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Il narratore ironizza sul candore della gente di campagna davanti a certi nomi pomposi."
      }
    ]
  },
  denigrare: {
    "spiegazione": "Dal latino «denigrare», rendere nero: screditare, parlar male di qualcuno infangandone la fama.",
    "esempi": [
      "Cercò di denigrare il rivale.",
      "Lo denigrava alle spalle.",
      "Una campagna per denigrare l'opera."
    ],
    "sinonimi": "screditare, diffamare, infangare",
    "contrari": "lodare, esaltare",
    "letteratura": [
      {
        "citazione": "udii denigrare la fama d'una persona rispettabile",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXI",
        "commento": "Il protagonista giustifica la sfida a duello con l'offesa a una persona che stima."
      }
    ]
  },
  diafano: {
    "spiegazione": "Dal greco: che lascia passare la luce; trasparente, e per estensione pallido, quasi trasparente.",
    "esempi": [
      "Un volto diafano.",
      "Una stoffa diafana.",
      "Pelle diafana e delicata."
    ],
    "sinonimi": "trasparente, pallido, evanescente",
    "contrari": "opaco, colorito",
    "letteratura": [
      {
        "citazione": "dal volto lungo lungo, diafano",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XI",
        "commento": "Mattia vede un giovane smilzo, biondissimo, dal viso pallido e quasi trasparente."
      }
    ]
  },
  dileggio: {
    "spiegazione": "Scherno sprezzante, derisione che mira a umiliare.",
    "esempi": [
      "Fu oggetto di dileggio.",
      "Rispose con dileggio.",
      "Un tono di dileggio."
    ],
    "sinonimi": "scherno, derisione, sberleffo",
    "contrari": "rispetto, ossequio",
    "letteratura": [
      {
        "citazione": "scotendo quasi a dileggio la coda ritta",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVI",
        "commento": "Un animale in una scena domestica scuote la coda come per prendersi gioco del pittore."
      }
    ]
  },
  disdicevole: {
    "spiegazione": "Che non si addice, sconveniente rispetto alle regole del decoro.",
    "esempi": [
      "Un comportamento disdicevole.",
      "Trovò disdicevole la sua risposta.",
      "Parole disdicevoli."
    ],
    "sinonimi": "sconveniente, indecoroso",
    "contrari": "decoroso, conveniente",
    "letteratura": [
      {
        "citazione": "nessuno trovasse disdicevoli tante cerimonie",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. III",
        "commento": "Il narratore ride delle cerimonie esagerate con cui si salutava ogni starnuto del Conte."
      }
    ]
  },
  diuturno: {
    "spiegazione": "Che dura a lungo, prolungato nel tempo.",
    "esempi": [
      "Un diuturno lavoro.",
      "Una diuturna attesa.",
      "Un impegno diuturno."
    ],
    "sinonimi": "duraturo, prolungato",
    "contrari": "breve, effimero",
    "letteratura": [
      {
        "citazione": "Dalle sue diuturne incubazioni sui libri delle biblioteche",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXI",
        "commento": "Il conte Rinaldo sta per produrre un'opera dopo lunghi periodi passati sui libri."
      }
    ]
  },
  dovizia: {
    "spiegazione": "Grande abbondanza, ricchezza di cose o di beni.",
    "esempi": [
      "Con dovizia di particolari.",
      "Una dovizia di mezzi.",
      "La dovizia del raccolto."
    ],
    "sinonimi": "abbondanza, profusione",
    "contrari": "scarsità, penuria",
    "letteratura": [
      {
        "citazione": "delle dovizie Veneziane",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIII",
        "commento": "I Francesi, prima di partire, caricano quante più ricchezze di Venezia possono."
      }
    ]
  },
  duttile: {
    "spiegazione": "Che si piega facilmente senza spezzarsi, detto di materiali, di mente o di carattere.",
    "esempi": [
      "Un metallo duttile.",
      "Una mente duttile.",
      "Un carattere duttile e adattabile."
    ],
    "sinonimi": "malleabile, flessibile, plasmabile",
    "contrari": "rigido, inflessibile",
    "letteratura": [
      {
        "citazione": "colla duttile arrendevolezza del Maggior Consiglio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XI",
        "commento": "Nel testo si nota l'arrendevolezza flessibile delle istituzioni veneziane."
      }
    ]
  },
  estroso: {
    "spiegazione": "Che ha estro, fantasia improvvisa e originale, a volte bizzarra.",
    "esempi": [
      "Un artista estroso.",
      "Un'idea estrosa.",
      "Un cuoco estroso."
    ],
    "sinonimi": "fantasioso, bizzarro, geniale",
    "contrari": "metodico, scialbo",
    "letteratura": [
      {
        "citazione": "Era gajo, estroso, brillante",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VI",
        "commento": "Lucilio è descritto come allegro, fantasioso e brillante nelle sue rare apparizioni al gioco."
      }
    ]
  },
  favella: {
    "spiegazione": "Capacità di parlare e modo di esprimersi, specie in senso solenne.",
    "esempi": [
      "Perse la favella.",
      "Una favella spedita.",
      "Sciolse la favella davanti all'assemblea."
    ],
    "sinonimi": "parola, loquela, linguaggio",
    "contrari": "silenzio",
    "letteratura": [
      {
        "citazione": "Quanto alla favella, pare che non si possa volgere in dubbio",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Proposta di premi fatta dall'Accademia dei Sillografi",
        "commento": "Nel testo ironico si afferma che gli uomini possono comunicare la parola anche alle macchine."
      }
    ]
  },
  gaio: {
    "spiegazione": "Allegro, spensierato e vivace.",
    "esempi": [
      "Un canto gaio.",
      "Un colore gaio.",
      "Era di umore gaio."
    ],
    "sinonimi": "allegro, festoso, brioso",
    "contrari": "mesto, cupo",
    "letteratura": [
      {
        "citazione": "uno gaio e ridente che capitava",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XV",
        "commento": "Ogni pensiero cupo che passa è sostituito da un pensiero lieto e ridente."
      }
    ]
  },
  imperituro: {
    "spiegazione": "Che non perisce, destinato a durare nel tempo senza fine.",
    "esempi": [
      "Una gloria imperitura.",
      "Un ricordo imperituro.",
      "Lasciò un nome imperituro."
    ],
    "sinonimi": "immortale, eterno, perenne",
    "contrari": "effimero, caduco",
    "letteratura": [
      {
        "citazione": "d'una causa nobile, generosa, imperitura",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Un vecchio ammonisce a non affidare mai una causa nobile all'interesse altrui."
      }
    ]
  },
  inaudito: {
    "spiegazione": "Mai udito, quindi straordinario, senza precedenti; spesso con senso negativo, scandaloso.",
    "esempi": [
      "Un fatto inaudito.",
      "Una violenza inaudita.",
      "Reagì con inaudito coraggio."
    ],
    "sinonimi": "incredibile, straordinario, senza precedenti",
    "contrari": "consueto, ordinario",
    "letteratura": [
      {
        "citazione": "con esempio unico e fino allora inaudito",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, La scommessa di Prometeo",
        "commento": "Nel racconto il premio viene assegnato con un esempio senza precedenti."
      }
    ]
  },
  inopinato: {
    "spiegazione": "Imprevisto, inatteso, che stupisce.",
    "esempi": [
      "Un esito inopinato.",
      "Giunse un aiuto inopinato.",
      "Inopinata fortuna."
    ],
    "sinonimi": "inatteso, imprevisto, improvviso",
    "contrari": "previsto, atteso",
    "letteratura": [
      {
        "citazione": "Qui tutto nuovo strano, inopinato",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXIII",
        "commento": "Dall'esilio il narratore trova ogni cosa nuova e inaspettata."
      }
    ]
  },
  insigne: {
    "spiegazione": "Che si distingue per meriti, fama o qualità; illustre, eminente.",
    "esempi": [
      "Un insigne studioso.",
      "Un'insigne opera.",
      "Un artista insigne."
    ],
    "sinonimi": "illustre, eminente, celebre",
    "contrari": "oscuro, mediocre",
    "letteratura": [
      {
        "citazione": "insigne per una singolare onestà, fortezza e sapienza dei capi",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Si elogia la Repubblica Partenopea per le qualità dei suoi capi."
      }
    ]
  },
  intemerata: {
    "spiegazione": "Rimprovero lungo e severo, ramanzina violenta.",
    "esempi": [
      "Fece un'intemerata ai figli.",
      "Subì una lunga intemerata.",
      "Una solenne intemerata."
    ],
    "sinonimi": "sfuriata, ramanzina, predica",
    "contrari": "elogio, lode",
    "letteratura": [
      {
        "citazione": "Quest'ultima intemerata della mia padrona mi persuase",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IX",
        "commento": "Il narratore ammette di essere stato convinto dal lungo rimprovero della sua padrona."
      }
    ]
  },
  intransigente: {
    "spiegazione": "Che non scende a compromessi, rigido nelle proprie posizioni.",
    "esempi": [
      "Un capo intransigente.",
      "Si mostrò intransigente.",
      "Una morale intransigente."
    ],
    "sinonimi": "inflessibile, rigido, irremovibile",
    "contrari": "tollerante, accomodante",
    "letteratura": [
      {
        "citazione": "dai più intransigenti prelati della Curia",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVI",
        "commento": "La casa del marchese è frequentata dagli esponenti più rigidi del mondo ecclesiastico."
      }
    ]
  },
  laconico: {
    "spiegazione": "Dalla Laconia (Sparta): che parla poco e in modo asciutto e conciso.",
    "esempi": [
      "Una risposta laconica.",
      "Uno stile laconico.",
      "Un biglietto laconico."
    ],
    "sinonimi": "conciso, sbrigativo, sintetico",
    "contrari": "prolisso, loquace",
    "letteratura": [
      {
        "citazione": "col laconico bigliettino",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVII",
        "commento": "Mattia ricorda il biglietto lasciato con cappello e bastone al suo presunto suicidio."
      }
    ]
  },
  latente: {
    "spiegazione": "Presente ma nascosto, che non si manifesta ancora ma può emergere.",
    "esempi": [
      "Un conflitto latente.",
      "Una tensione latente.",
      "Un'infezione latente."
    ],
    "sinonimi": "nascosto, sottaciuto, potenziale",
    "contrari": "palese, manifesto",
    "letteratura": [
      {
        "citazione": "una falange latente e instancabile di devastatori",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VIII",
        "commento": "Un personaggio conservatore denuncia l'esistenza di insidiosi nemici nascosti dell'ordine antico."
      }
    ]
  },
  lauto: {
    "spiegazione": "Abbondante e ricco, soprattutto di pasti, mance e guadagni.",
    "esempi": [
      "Un lauto pranzo.",
      "Un lauto compenso.",
      "Una lauta mancia."
    ],
    "sinonimi": "abbondante, sontuoso, generoso",
    "contrari": "frugale, scarso",
    "letteratura": [
      {
        "citazione": "d'un lauto e perenne pascolo",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Si descrivono giovani interessati solo ai piaceri materiali e al denaro che li procura."
      }
    ]
  },
  lenire: {
    "spiegazione": "Alleviare, rendere meno forte un dolore fisico o morale.",
    "esempi": [
      "Una crema per lenire il prurito.",
      "Lenì il suo dolore.",
      "Parole che lenivano l'angoscia."
    ],
    "sinonimi": "alleviare, attenuare, calmare",
    "contrari": "inasprire, acuire",
    "letteratura": [
      {
        "citazione": "a lenire le angosce, a calmare gli scrupoli",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte prima, cap. VI",
        "commento": "La voce del confessore dal confessionale placa angosce e scrupoli."
      }
    ]
  },
  lignaggio: {
    "spiegazione": "Insieme degli antenati di una famiglia, la sua discendenza nobile.",
    "esempi": [
      "Un lignaggio illustre.",
      "Vantava un lignaggio antico.",
      "Di nobile lignaggio."
    ],
    "sinonimi": "stirpe, casato, schiatta",
    "contrari": "plebe",
    "letteratura": [
      {
        "citazione": "illustre eccellenza del loro lignaggio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Il narratore ironizza sulla fiducia dei nobili nell'eccellenza della propria stirpe."
      }
    ]
  },
  limaccioso: {
    "spiegazione": "Pieno di limo, torbido e fangoso; detto di acque.",
    "esempi": [
      "Un fiume limaccioso.",
      "Acque limacciose.",
      "Uno stagno limaccioso."
    ],
    "sinonimi": "fangoso, torbido, melmoso",
    "contrari": "limpido, cristallino",
    "letteratura": [
      {
        "citazione": "d'acqua limacciosa e stagnante",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. III",
        "commento": "Un luogo deserto finisce in un canale di acqua torbida e immobile."
      }
    ]
  },
  melenso: {
    "spiegazione": "Ottuso e insulso, privo di brio; detto anche di discorsi stucchevoli.",
    "esempi": [
      "Un tipo melenso.",
      "Un discorso melenso.",
      "Aveva un sorriso melenso."
    ],
    "sinonimi": "sciocco, insulso, ottuso",
    "contrari": "brioso, sveglio",
    "letteratura": [
      {
        "citazione": "lui, melenso, sciocco, buono a nulla",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVIII",
        "commento": "La suocera di Mattia insulta il genero Pomino, che non sa che piangere e disperarsi."
      }
    ]
  },
  mestizia: {
    "spiegazione": "Tristezza silenziosa e raccolta.",
    "esempi": [
      "Uno sguardo carico di mestizia.",
      "Un velo di mestizia.",
      "Provò una dolce mestizia."
    ],
    "sinonimi": "tristezza, malinconia",
    "contrari": "gioia, allegria",
    "letteratura": [
      {
        "citazione": "un'ombra di mestizia",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Alla rozzezza guerriera di un ufficiale si è mescolata una leggera tristezza."
      }
    ]
  },
  munifico: {
    "spiegazione": "Generoso e splendido nel donare, che dà con larghezza.",
    "esempi": [
      "Un mecenate munifico.",
      "Fu munifico con i poveri.",
      "Una munifica donazione."
    ],
    "sinonimi": "generoso, liberale, magnanimo",
    "contrari": "avaro, gretto",
    "letteratura": [
      {
        "citazione": "un intendente di finanza molto facondo e munifico",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVIII",
        "commento": "Il narratore, nel descrivere sé stesso, si dà con ironia i meriti di un funzionario generoso a parole."
      }
    ]
  },
  ondeggiare: {
    "spiegazione": "Muoversi con movimento di onda, oscillare; in senso figurato, esitare.",
    "esempi": [
      "Le spighe ondeggiano.",
      "Ondeggiò fra due partiti.",
      "La bandiera ondeggiava al vento."
    ],
    "sinonimi": "oscillare, fluttuare, vacillare",
    "contrari": "star fermo, decidere",
    "letteratura": [
      {
        "citazione": "nell'ondeggiare fresco e boscoso dei colli",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVI",
        "commento": "Il paesaggio italiano si distende in colline boscose che salgono e scendono come onde."
      }
    ]
  },
  panegirico: {
    "spiegazione": "Discorso o scritto di lode solenne, anche esagerata.",
    "esempi": [
      "Fece il panegirico del defunto.",
      "Un panegirico esagerato.",
      "Scrisse un panegirico del sovrano."
    ],
    "sinonimi": "elogio, encomio, apologia",
    "contrari": "invettiva, satira",
    "letteratura": [
      {
        "citazione": "Contiene il panegirico del Padre Pendola e del suo alunno",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VII",
        "commento": "Il sommario del capitolo annuncia l'elogio di due personaggi."
      }
    ]
  },
  parco: {
    "spiegazione": "Moderato, che si contenta di poco, soprattutto nel mangiare e nello spendere.",
    "esempi": [
      "Un pasto parco.",
      "Fu parco di parole.",
      "Un uomo parco nei consumi."
    ],
    "sinonimi": "frugale, sobrio, misurato",
    "contrari": "smodato, lauto",
    "letteratura": [
      {
        "citazione": "il cibo parco e regolare",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XV",
        "commento": "Lucilio indica come cure un'alimentazione sobria e un'occupazione moderata."
      }
    ]
  },
  parsimonia: {
    "spiegazione": "Moderazione nello spendere, nel consumare e nel parlare.",
    "esempi": [
      "Spendeva con parsimonia.",
      "Una vita di parsimonia.",
      "Usò le parole con parsimonia."
    ],
    "sinonimi": "risparmio, sobrietà, misura",
    "contrari": "spreco, sperpero",
    "letteratura": [
      {
        "citazione": "a quella parsimonia naturale",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXI",
        "commento": "Il testo propone di ricondurre un corpo malato, in senso politico e fisiologico, a una sobrietà naturale."
      }
    ]
  },
  pedante: {
    "spiegazione": "Chi dà importanza eccessiva a piccole regole ed erudizione, in modo minuzioso e noioso.",
    "esempi": [
      "Un professore pedante.",
      "Sei troppo pedante.",
      "Uno stile pedante."
    ],
    "sinonimi": "cavilloso, pignolo, saccente",
    "contrari": "spigliato, disinvolto",
    "letteratura": [
      {
        "citazione": "Lascia questo pedante seccatore",
        "autore": "Luigi Pirandello",
        "opera": "Il fu Mattia Pascal, cap. XVIII",
        "commento": "Mattia, scherzando, definisce così Pomino mentre parla alla moglie Romilda."
      }
    ]
  },
  pugnace: {
    "spiegazione": "Battagliero, incline a combattere e a sostenere le proprie idee con energia.",
    "esempi": [
      "Un oratore pugnace.",
      "Uno spirito pugnace.",
      "Era un pugnace difensore della scuola."
    ],
    "sinonimi": "battagliero, combattivo, bellicoso",
    "contrari": "pacifico, mite",
    "letteratura": [
      {
        "citazione": "ombre pugnaci delle selve",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXIII",
        "commento": "Il testo celebra la magnanimità nascosta nelle foreste dei popoli barbarici."
      }
    ]
  },
  rammarico: {
    "spiegazione": "Dispiacere vivo per qualcosa che non si può più cambiare.",
    "esempi": [
      "Con grande rammarico.",
      "Espresse il suo rammarico.",
      "Provò rammarico per l'accaduto."
    ],
    "sinonimi": "dispiacere, rimpianto, pentimento",
    "contrari": "soddisfazione",
    "letteratura": [
      {
        "citazione": "quasi pel rammarico di esser rimesse al lavoro",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Le catene del ponte levatoio stridono come se si rammaricassero di essere rimesse in servizio."
      }
    ]
  },
  restio: {
    "spiegazione": "Che si oppone o esita a fare qualcosa, riluttante.",
    "esempi": [
      "Era restio a parlare.",
      "Un cavallo restio.",
      "Restio a ogni cambiamento."
    ],
    "sinonimi": "riluttante, recalcitrante, titubante",
    "contrari": "docile, volenteroso",
    "letteratura": [
      {
        "citazione": "non era restio dal ricorrere a questo demonio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XI",
        "commento": "I patrizi, nonostante le paure, non esitavano a ricorrere al medico quando si ammalavano."
      }
    ]
  },
  riluttante: {
    "spiegazione": "Che si mostra poco disposto, che oppone resistenza interiore.",
    "esempi": [
      "Un allievo riluttante.",
      "Accettò con aria riluttante.",
      "Era riluttante ad ammetterlo."
    ],
    "sinonimi": "restio, recalcitrante, contrario",
    "contrari": "entusiasta, pronto",
    "letteratura": [
      {
        "citazione": "sfera riluttante dei fatti",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IX",
        "commento": "Il narratore parla di idee nuove che pesano sulla realtà, che resiste."
      }
    ]
  },
  rimostranza: {
    "spiegazione": "Protesta rispettosa, lamentela motivata per ottenere riparazione.",
    "esempi": [
      "Presentò una rimostranza ufficiale.",
      "Rimostranze ignorate.",
      "Fece rimostranze al capo."
    ],
    "sinonimi": "protesta, reclamo, lagnanza",
    "contrari": "approvazione, assenso",
    "letteratura": [
      {
        "citazione": "rimostranze di neutralità fatte dal Granduca",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVI",
        "commento": "La legione si è avviata altrove a causa delle proteste del Granduca per la neutralità."
      }
    ]
  },
  risibile: {
    "spiegazione": "Che muove al riso, ma più spesso così insignificante o ridicolo da non meritare considerazione.",
    "esempi": [
      "Un compenso risibile.",
      "Una proposta risibile.",
      "Argomenti risibili."
    ],
    "sinonimi": "ridicolo, irrisorio, comico",
    "contrari": "serio, considerevole",
    "letteratura": [
      {
        "citazione": "per animale risibile",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Elogio degli uccelli",
        "commento": "Nel testo si ricorda che alcuni definivano l'uomo animale capace di ridere."
      }
    ]
  },
  scaltro: {
    "spiegazione": "Astuto e abile nel raggiungere i propri scopi, spesso con furbizia.",
    "esempi": [
      "Un mercante scaltro.",
      "Una mossa scaltra.",
      "Era scaltra e prudente."
    ],
    "sinonimi": "astuto, furbo, accorto",
    "contrari": "ingenuo, candido",
    "letteratura": [
      {
        "citazione": "il più scaltro regna sempre",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Novella: Senofonte e Niccolò Machiavello",
        "commento": "Nel testo preparatorio, Leopardi nota con amarezza che nel mondo vince il più astuto."
      }
    ]
  },
  schermirsi: {
    "spiegazione": "Difendersi da un'accusa o da un complimento con garbo; evitare un impegno o una domanda.",
    "esempi": [
      "Si schermì con una battuta.",
      "Cercò di schermirsi dal complimento.",
      "Si schermiva con modestia."
    ],
    "sinonimi": "difendersi, evitare, sottrarsi",
    "contrari": "accettare, affrontare",
    "letteratura": [
      {
        "citazione": "schermirsi pulitamente dalle beffe di Gaetano",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Il personaggio riesce a evitare con abilità le battute pungenti di Gaetano."
      }
    ]
  },
  scevro: {
    "spiegazione": "Libero, privo di qualcosa di negativo o indesiderato.",
    "esempi": [
      "Scevro da pregiudizi.",
      "Un giudizio scevro d'errori.",
      "Una vita scevra di preoccupazioni."
    ],
    "sinonimi": "privo, immune, esente",
    "contrari": "gravato, pieno",
    "letteratura": [
      {
        "citazione": "il cui nome va scevro, almeno in questo, dalla comune ignominia",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VIII",
        "commento": "Il narratore salva il nome di Filippo Calbo dall'ignominia comune ai senatori."
      }
    ]
  },
  scurrile: {
    "spiegazione": "Volgare e triviale, di cattivo gusto, specie nel linguaggio.",
    "esempi": [
      "Una battuta scurrile.",
      "Discorsi scurrili.",
      "Un umorismo scurrile."
    ],
    "sinonimi": "volgare, triviale, sconcio",
    "contrari": "garbato, decoroso",
    "letteratura": [
      {
        "citazione": "le scurrili maniere di Alessandro",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVIII",
        "commento": "Il protagonista rimprovera alla donna di tollerare modi villani."
      }
    ]
  },
  sedizione: {
    "spiegazione": "Rivolta contro l'autorità, tumulto per sovvertire un ordine.",
    "esempi": [
      "Fu arrestato per sedizione.",
      "La sedizione fu repressa.",
      "Una sedizione popolare."
    ],
    "sinonimi": "rivolta, sommossa, tumulto",
    "contrari": "concordia, obbedienza",
    "letteratura": [
      {
        "citazione": "in quei tempi di guerre e di sedizioni",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Detti memorabili di Filippo Ottonieri, cap. I",
        "commento": "Si osserva che Ottonieri non aveva le qualità per trattare gli affari pubblici in quei tempi turbolenti."
      }
    ]
  },
  serafico: {
    "spiegazione": "Da «serafino», angelo: placido, dolce e senza turbamento. Spesso ironico: finto-tranquillo.",
    "esempi": [
      "Un sorriso serafico.",
      "Un'aria serafica.",
      "Rimase serafico."
    ],
    "sinonimi": "placido, angelico, sereno",
    "contrari": "irato, turbato",
    "letteratura": [
      {
        "citazione": "con un sorriso serafico",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VII",
        "commento": "Un personaggio dolciastro consola con aria quasi angelica la ragazza turbata."
      }
    ]
  },
  smanceria: {
    "spiegazione": "Gesto o parola troppo languido, leziosaggine amorosa.",
    "esempi": [
      "Fece mille smancerie.",
      "Non sopportava le smancerie.",
      "Parlava con smancerie e moine."
    ],
    "sinonimi": "moina, leziosaggine, svenevolezza",
    "contrari": "schiettezza",
    "letteratura": [
      {
        "citazione": "per le sue smancerie",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIV",
        "commento": "Una donna ironizza sui modi languidi del suo corteggiatore."
      }
    ]
  },
  sperticato: {
    "spiegazione": "Dal verbo «sperticare»: smisurato, esagerato; spesso in «elogi sperticati».",
    "esempi": [
      "Elogi sperticati.",
      "Un entusiasmo sperticato.",
      "Lodi sperticate."
    ],
    "sinonimi": "esagerato, smodato, enfatico",
    "contrari": "misurato, sobrio",
    "letteratura": [
      {
        "citazione": "un ingegno sperticato",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVIII",
        "commento": "Si esalta con enfasi l'ingegno straordinario del colonnello Alessandro."
      }
    ]
  },
  sprezzante: {
    "spiegazione": "Che mostra disprezzo e superiorità verso qualcuno.",
    "esempi": [
      "Un tono sprezzante.",
      "Lo guardò sprezzante.",
      "Un sorriso sprezzante."
    ],
    "sinonimi": "altero, sdegnoso, sprezzoso",
    "contrari": "rispettoso, deferente",
    "letteratura": [
      {
        "citazione": "più superba e sprezzante a tre doppi",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Lucilio sostiene lo sguardo altero di Clara con indifferenza ancora più orgogliosa."
      }
    ]
  },
  stucchevole: {
    "spiegazione": "Che a lungo andare nausea per eccesso di dolcezza o di ripetizione.",
    "esempi": [
      "Un dolce stucchevole.",
      "Una canzone stucchevole.",
      "Un sentimentalismo stucchevole."
    ],
    "sinonimi": "nauseante, nauseabondo, melenso",
    "contrari": "gradevole, leggero",
    "letteratura": [
      {
        "citazione": "ed eziandio stucchevoli o faticose",
        "autore": "Giacomo Leopardi",
        "opera": "Operette morali, Il Parini, ovvero Della Gloria, cap. VI",
        "commento": "Si osserva che molte occupazioni noiose o faticose diventano gradite grazie alla speranza di un frutto."
      }
    ]
  },
  subdolo: {
    "spiegazione": "Insidioso e falso, che agisce di nascosto per ingannare.",
    "esempi": [
      "Un piano subdolo.",
      "Una risposta subdola.",
      "Un avversario subdolo."
    ],
    "sinonimi": "insidioso, infido, ambiguo",
    "contrari": "leale, sincero",
    "letteratura": [
      {
        "citazione": "la loro vita subdola e ladronesca",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIX",
        "commento": "Si accenna a due vecchi funzionari che finiscono male una vita ingannatrice."
      }
    ]
  },
  suffragare: {
    "spiegazione": "Sostenere con prove o con appoggio; nella liturgia, pregare per i morti.",
    "esempi": [
      "I dati suffragano la tesi.",
      "Suffragò la sua causa.",
      "Messe per suffragare i defunti."
    ],
    "sinonimi": "avvalorare, sostenere, confermare",
    "contrari": "smentire, contraddire",
    "letteratura": [
      {
        "citazione": "per suffragar l'anima del defunto",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XVII",
        "commento": "Il protagonista offre al prete alcune monete per i funerali e le preghiere del morto."
      }
    ]
  },
  uzzolo: {
    "spiegazione": "Voglia improvvisa e vivace, capriccio.",
    "esempi": [
      "Gli venne l'uzzolo di partire.",
      "Contentò ogni uzzolo.",
      "Un uzzolo di dolce."
    ],
    "sinonimi": "capriccio, voglia, ghiribizzo",
    "contrari": "indifferenza",
    "letteratura": [
      {
        "citazione": "Gli è venuto l'uzzolo adesso?",
        "autore": "Giovanni Verga",
        "opera": "Mastro-don Gesualdo, parte quarta, cap. V",
        "commento": "Il domestico, infastidito, chiede se a Gesualdo sia venuto un capriccio proprio ora."
      }
    ]
  },
  vanaglorioso: {
    "spiegazione": "Chi si vanta delle proprie qualità e ne è tronfio.",
    "esempi": [
      "Un vanaglorioso millantatore.",
      "Era vanagloriosa del suo titolo.",
      "Parlava da vanaglorioso."
    ],
    "sinonimi": "borioso, tronfio, vanitoso",
    "contrari": "modesto, umile",
    "letteratura": [
      {
        "citazione": "più vanagloriosa di sè che innamorata di Leopardo",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "La Doretta gode della rivalità tra i pretendenti più per orgoglio che per amore."
      }
    ]
  },
  verecondo: {
    "spiegazione": "Pudico e riservato, con ritegno e timidezza.",
    "esempi": [
      "Uno sguardo verecondo.",
      "Un riserbo verecondo.",
      "Modi verecondi."
    ],
    "sinonimi": "pudico, riservato, modesto",
    "contrari": "sfacciato, impudente",
    "letteratura": [
      {
        "citazione": "quella vereconda ingenuità",
        "autore": "Ugo Foscolo",
        "opera": "Ultime lettere di Jacopo Ortis, Parte prima",
        "commento": "Jacopo osserva che una dama ha perduto il pudore ingenuo che fa la sua grazia."
      }
    ]
  },
  apodittico: {
    "spiegazione": "Si dice di un'affermazione presentata come evidente e indiscutibile, senza bisogno di dimostrazione.",
    "esempi": [
      "Parlò con tono apodittico.",
      "Un giudizio apodittico non ammette repliche.",
      "Le sue conclusioni erano troppo apodittiche."
    ],
    "sinonimi": "categorico, perentorio, indiscutibile",
    "contrari": "dubitativo, problematico",
    "letteratura": [
      {
        "citazione": "con certezza apodittica",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. X",
        "commento": "Il protagonista è certo di una cosa come se l'avesse sentita dichiarare apertamente."
      }
    ]
  },
  baluginare: {
    "spiegazione": "Apparire e sparire con una luce debole e incerta; in senso figurato, di un'idea che si affaccia appena.",
    "esempi": [
      "In fondo alla valle baluginava un lume.",
      "Gli baluginò un sospetto.",
      "L'alba cominciava a baluginare."
    ],
    "sinonimi": "luccicare, intravedersi, balenare",
    "contrari": "splendere, svanire",
    "letteratura": [
      {
        "citazione": "cominciava a baluginare il giorno",
        "autore": "Carlo Collodi",
        "opera": "Le avventure di Pinocchio, cap. XIV",
        "commento": "Pinocchio fugge dagli assassini fino alle prime luci dell'alba."
      }
    ]
  },
  bolso: {
    "spiegazione": "Detto di un cavallo, che respira a fatica; di una persona, gonfia e fiacca; di uno stile, enfatico e senza vigore.",
    "esempi": [
      "Un ronzino bolso.",
      "Una retorica bolsa.",
      "Tornò dalla convalescenza bolso e pallido."
    ],
    "sinonimi": "fiacco, sfiatato, ampolloso",
    "contrari": "vigoroso, asciutto",
    "letteratura": [
      {
        "citazione": "quella enfatica e bolsa prosa",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. III",
        "commento": "Si parla della prosa secentesca, gonfia e senza forza, che un personaggio predilige."
      }
    ]
  },
  conculcare: {
    "spiegazione": "Calpestare, in senso figurato: opprimere o violare diritti, libertà, dignità.",
    "esempi": [
      "Non si possono conculcare i diritti.",
      "La libertà fu conculcata.",
      "Un regime che conculcava ogni voce."
    ],
    "sinonimi": "calpestare, violare, opprimere",
    "contrari": "rispettare, tutelare",
    "letteratura": [
      {
        "citazione": "non rimanga conculcata quella religione",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VIII",
        "commento": "Un personaggio giustifica il ricorso alle armi con la difesa della religione."
      }
    ]
  },
  crapula: {
    "spiegazione": "Eccesso nel mangiare e soprattutto nel bere; bagordo.",
    "esempi": [
      "Dopo una notte di crapula stette male.",
      "Passava la vita tra gioco e crapula.",
      "Condannava la crapula dei ricchi."
    ],
    "sinonimi": "gozzoviglia, bagordo, stravizio",
    "contrari": "sobrietà, temperanza",
    "letteratura": [
      {
        "citazione": "Dopo una notte d'amore o di giuoco o di crapula",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. V",
        "commento": "Si avverte che gli stravizi guastano il corpo e quindi anche la mira dello schermidore."
      }
    ]
  },
  diatriba: {
    "spiegazione": "Discussione aspra e polemica, spesso lunga; discorso violento contro qualcuno.",
    "esempi": [
      "Una diatriba tra studiosi.",
      "Si accese una diatriba politica.",
      "Non voglio entrare nella diatriba."
    ],
    "sinonimi": "polemica, disputa, invettiva",
    "contrari": "accordo, elogio",
    "letteratura": [
      {
        "citazione": "neppure udiva le diatribe del Cassinese",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. VII",
        "commento": "Padre Camillo, assorto nella devozione, non bada alle sfuriate di un altro religioso."
      }
    ]
  },
  emaciato: {
    "spiegazione": "Molto magro e consunto, soprattutto in viso, per malattia o stenti.",
    "esempi": [
      "Un volto emaciato.",
      "Tornò emaciato dal lungo viaggio.",
      "Il malato appariva emaciato."
    ],
    "sinonimi": "smunto, scarno, consunto",
    "contrari": "florido, paffuto",
    "letteratura": [
      {
        "citazione": "Nel viso emaciato, negli occhi gialli",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. IX",
        "commento": "È il ritratto di Ferdinando, che deperisce da un anno."
      }
    ]
  },
  encomiabile: {
    "spiegazione": "Degno di lode.",
    "esempi": [
      "Un impegno encomiabile.",
      "Ha mostrato un'encomiabile pazienza.",
      "Il suo gesto è encomiabile."
    ],
    "sinonimi": "lodevole, ammirevole",
    "contrari": "biasimevole, riprovevole",
    "letteratura": [
      {
        "citazione": "Opera meritoria, zelo encomiabile",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. IX",
        "commento": "La lode è ironica: riguarda lo zelo di chi spera di convertire un giovane."
      }
    ]
  },
  esacerbare: {
    "spiegazione": "Rendere più aspro un dolore, un conflitto, un risentimento.",
    "esempi": [
      "La risposta esacerbò gli animi.",
      "Il freddo esacerbava la ferita.",
      "Non esacerbare la polemica."
    ],
    "sinonimi": "inasprire, acuire, irritare",
    "contrari": "lenire, placare",
    "letteratura": [
      {
        "citazione": "glielo avevano esacerbato a segno",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "Don Abbondio, costretto a ingoiare tanti bocconi amari, ne ha l'animo inasprito."
      }
    ]
  },
  fedifrago: {
    "spiegazione": "Chi rompe la fede data, un patto o un giuramento; oggi spesso detto, per scherzo, del coniuge infedele.",
    "esempi": [
      "Il fedifrago non si fece più vedere.",
      "Un alleato fedifrago.",
      "Accusò il marito fedifrago."
    ],
    "sinonimi": "traditore, spergiuro",
    "contrari": "fedele, leale",
    "letteratura": [
      {
        "citazione": "fiottava contro il fedifrago",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. II",
        "commento": "In salotto qualcuno brontola contro chi ritiene un traditore."
      }
    ]
  },
  inconsulto: {
    "spiegazione": "Compiuto senza riflettere, avventato.",
    "esempi": [
      "Un gesto inconsulto.",
      "Una reazione inconsulta.",
      "Evitò parole inconsulte."
    ],
    "sinonimi": "avventato, sconsiderato, impulsivo",
    "contrari": "ponderato, meditato",
    "letteratura": [
      {
        "citazione": "a qualche atto inconsulto",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Moglie e amante",
        "commento": "Zeno teme che l'amante compia un gesto avventato."
      }
    ]
  },
  indefesso: {
    "spiegazione": "Che non si stanca mai, instancabile.",
    "esempi": [
      "Un lavoratore indefesso.",
      "Con impegno indefesso.",
      "Fu un indefesso difensore della scuola."
    ],
    "sinonimi": "instancabile, infaticabile, assiduo",
    "contrari": "svogliato, pigro",
    "letteratura": [
      {
        "citazione": "con zelo indefesso",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. IX",
        "commento": "Don Lodovico assiste il malato senza mai stancarsi."
      }
    ]
  },
  latore: {
    "spiegazione": "Chi porta e consegna una lettera, un messaggio, una notizia.",
    "esempi": [
      "Il latore della presente lettera.",
      "Si fece latore delle proteste.",
      "Fui latore di buone notizie."
    ],
    "sinonimi": "portatore, messaggero",
    "contrari": "destinatario",
    "letteratura": [
      {
        "citazione": "il frate latore dev'essere il compagno di viaggio",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XIX",
        "commento": "Si organizza la partenza di un frate: chi porta l'ordine deve anche accompagnarlo."
      }
    ]
  },
  magniloquente: {
    "spiegazione": "Che parla o scrive con solennità esagerata, con parole altisonanti.",
    "esempi": [
      "Un discorso magniloquente.",
      "Uno stile magniloquente.",
      "Il magniloquente proclama non convinse."
    ],
    "sinonimi": "altisonante, ampolloso, enfatico",
    "contrari": "sobrio, semplice",
    "letteratura": [
      {
        "citazione": "Nella chiusa magniloquente",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. XI",
        "commento": "È il finale altisonante della lettera con cui Volpini lascia Angiolina."
      }
    ]
  },
  ottenebrare: {
    "spiegazione": "Coprire di tenebre; in senso figurato, offuscare la mente o la vista.",
    "esempi": [
      "La rabbia gli ottenebrò la mente.",
      "Nubi nere ottenebravano il cielo.",
      "Il vino ottenebra il giudizio."
    ],
    "sinonimi": "offuscare, oscurare, annebbiare",
    "contrari": "rischiarare, illuminare",
    "letteratura": [
      {
        "citazione": "l'ira ottenebrò la vista",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. VII",
        "commento": "La collera acceca il sognatore e fa svanire la sua visione."
      }
    ]
  },
  procrastinare: {
    "spiegazione": "Rimandare a un altro giorno, rinviare di continuo.",
    "esempi": [
      "Non procrastinare la visita.",
      "Procrastinò la decisione.",
      "Chi procrastina si ritrova sommerso."
    ],
    "sinonimi": "rimandare, rinviare, differire",
    "contrari": "anticipare, sbrigare",
    "letteratura": [
      {
        "citazione": "Egli avea procrastinato di giorno in giorno",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XII",
        "commento": "Un personaggio ha rinviato l'impresa aspettando che la sua parte trionfasse a Venezia."
      }
    ]
  },
  redarguire: {
    "spiegazione": "Rimproverare, ammonire severamente.",
    "esempi": [
      "Il maestro lo redarguì.",
      "Fu redarguita per il ritardo.",
      "Non osava redarguire il figlio."
    ],
    "sinonimi": "rimproverare, sgridare, ammonire",
    "contrari": "lodare, elogiare",
    "letteratura": [
      {
        "citazione": "l'avevano redarguita duramente",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Matrimonio",
        "commento": "La piccola Anna non aggredisce più Zeno davanti agli altri perché è stata sgridata."
      }
    ]
  },
  reiterare: {
    "spiegazione": "Ripetere più volte un atto o una richiesta.",
    "esempi": [
      "Reiterò la domanda.",
      "Un reato reiterato.",
      "Reiterarono gli inviti."
    ],
    "sinonimi": "ripetere, rinnovare",
    "contrari": "desistere",
    "letteratura": [
      {
        "citazione": "le reiterate condoglianze",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. II",
        "commento": "Un personaggio accoglie con gratitudine le ripetute condoglianze di chi si congeda."
      }
    ]
  },
  sciorinare: {
    "spiegazione": "Stendere all'aria panni o tessuti; in senso figurato, esibire o snocciolare con ostentazione.",
    "esempi": [
      "Sciorinò il bucato al sole.",
      "Sciorinava date e nomi.",
      "Sciorinò le carte sul tavolo."
    ],
    "sinonimi": "stendere, spiegare, snocciolare",
    "contrari": "ripiegare, tacere",
    "letteratura": [
      {
        "citazione": "tenendo la grida sciorinata in aria",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. III",
        "commento": "L'Azzecca-garbugli tiene spiegato il bando mentre lo legge in fretta a Renzo."
      }
    ]
  },
  sicumera: {
    "spiegazione": "Sicurezza presuntuosa e ostentata.",
    "esempi": [
      "Rispose con sicumera.",
      "La sua sicumera irritava tutti.",
      "Parlava di tutto con grande sicumera."
    ],
    "sinonimi": "presunzione, spocchia, saccenteria",
    "contrari": "modestia, esitazione",
    "letteratura": [
      {
        "citazione": "saliva in cattedra con maggior sicumera di prima",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. VI",
        "commento": "Dopo nuove manifestazioni di stima, un personaggio pontifica con ancora più boria."
      }
    ]
  },
  trasecolare: {
    "spiegazione": "Restare sbalordito, strabiliare.",
    "esempi": [
      "A quella notizia trasecolai.",
      "Cose da far trasecolare.",
      "Lo guardò trasecolato."
    ],
    "sinonimi": "sbalordire, allibire, strabiliare",
    "contrari": "restare indifferente",
    "letteratura": [
      {
        "citazione": "cose da far trasecolare",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. III",
        "commento": "Don Blasco grida allo scandalo per il comportamento affettuoso degli sposi."
      }
    ]
  },
  ubbia: {
    "spiegazione": "Idea fissa e infondata, timore irragionevole, fisima.",
    "esempi": [
      "Ha l'ubbia delle correnti d'aria.",
      "Sono tutte ubbie.",
      "Si liberò di vecchie ubbie."
    ],
    "sinonimi": "fisima, fissazione, pregiudizio",
    "contrari": "certezza fondata",
    "letteratura": [
      {
        "citazione": "Questi villani, che son pieni d'ubbie",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VII",
        "commento": "Si deride la superstizione dei contadini, che temono un luogo dove si dice vadano le streghe."
      }
    ]
  },
  abnegazione: {
    "spiegazione": "Dedizione che rinuncia ai propri interessi per il bene altrui.",
    "esempi": [
      "Curò i malati con abnegazione.",
      "Spirito di abnegazione.",
      "La sua abnegazione fu esemplare."
    ],
    "sinonimi": "dedizione, altruismo, sacrificio",
    "contrari": "egoismo",
    "letteratura": [
      {
        "citazione": "invecchiato nel sacrificio e nell'abnegazione",
        "autore": "Antonio Fogazzaro",
        "opera": "Piccolo mondo antico, parte seconda, La sonata del chiaro di luna e delle nuvole",
        "commento": "Si parla di uno zio che ha passato la vita sacrificandosi per gli altri."
      }
    ]
  },
  aborrire: {
    "spiegazione": "Detestare con orrore, provare ripugnanza.",
    "esempi": [
      "Aborriva la violenza.",
      "Aborro le menzogne.",
      "Aborrì quel pensiero."
    ],
    "sinonimi": "detestare, esecrare",
    "contrari": "amare, apprezzare",
    "letteratura": [
      {
        "citazione": "Aborro la caccia",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Un'associazione",
        "commento": "Zeno rifiuta l'invito di Guido ad andare a caccia."
      }
    ]
  },
  accolito: {
    "spiegazione": "Nella Chiesa, chi serve all'altare; in senso figurato, seguace fedele, spesso con tono spregiativo.",
    "esempi": [
      "Il capo e i suoi accoliti.",
      "Arrivò circondato dagli accoliti.",
      "Fu ordinato accolito."
    ],
    "sinonimi": "seguace, gregario, complice",
    "contrari": "avversario",
    "letteratura": [
      {
        "citazione": "quel malvagio e dei suoi accoliti",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte terza, cap. V",
        "commento": "Ximena è costretta a subire i discorsi di un uomo malvagio e della sua cerchia."
      }
    ]
  },
  agognare: {
    "spiegazione": "Desiderare ardentemente, bramare.",
    "esempi": [
      "Agognava la vittoria.",
      "Il tanto agognato riposo.",
      "Agognano un po' di pace."
    ],
    "sinonimi": "bramare, anelare, ambire",
    "contrari": "disdegnare",
    "letteratura": [
      {
        "citazione": "E in cotal guisa la vendetta agogna",
        "autore": "Torquato Tasso",
        "opera": "Gerusalemme liberata, canto XIX",
        "commento": "Tancredi, punto dallo sdegno, desidera soltanto vendicarsi."
      }
    ]
  },
  alterco: {
    "spiegazione": "Litigio vivace a parole.",
    "esempi": [
      "Ebbero un alterco in strada.",
      "L'alterco degenerò.",
      "Dopo un breve alterco si separarono."
    ],
    "sinonimi": "litigio, diverbio, battibecco",
    "contrari": "accordo, intesa",
    "letteratura": [
      {
        "citazione": "udì l'alterco, e disse",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. V",
        "commento": "Un nobile sente il litigio e invita i due a regolare la questione l'indomani."
      }
    ]
  },
  ammansire: {
    "spiegazione": "Rendere mansueto un animale; calmare una persona adirata.",
    "esempi": [
      "Ammansì il cane con un boccone.",
      "Cercò di ammansire il creditore.",
      "La musica lo ammansiva."
    ],
    "sinonimi": "placare, calmare, domare",
    "contrari": "aizzare, irritare",
    "letteratura": [
      {
        "citazione": "ammansato l'uomo che cercava sua moglie con un coltello in mano",
        "autore": "Antonio Fogazzaro",
        "opera": "Piccolo mondo antico, parte seconda, La sonata del chiaro di luna e delle nuvole",
        "commento": "Un personaggio calma un marito furioso e armato."
      }
    ]
  },
  anacoreta: {
    "spiegazione": "Religioso che vive in solitudine, in preghiera e penitenza; per estensione, chi fa vita ritirata.",
    "esempi": [
      "Vive come un anacoreta.",
      "La grotta di un anacoreta.",
      "Gli anacoreti del deserto."
    ],
    "sinonimi": "eremita, solitario",
    "contrari": "mondano",
    "letteratura": [
      {
        "citazione": "tu trovatello in un eremitaggio",
        "autore": "Giovanni Pascoli",
        "opera": "Myricae, Il pesco",
        "commento": "Il pesco è visto come un trovatello in mezzo a un eremo di solitari."
      }
    ]
  },
  antesignano: {
    "spiegazione": "In origine il soldato romano che combatteva davanti alle insegne; chi precorre un'idea, un'arte, un movimento.",
    "esempi": [
      "Un antesignano dell'ecologia.",
      "Fu l'antesignano del genere.",
      "Gli antesignani della riforma."
    ],
    "sinonimi": "precursore, pioniere",
    "contrari": "epigono, seguace",
    "letteratura": [
      {
        "citazione": "veri antesignani di quel medio ceto",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. VIII",
        "commento": "Nievo indica, con disprezzo, chi anticipava i difetti di un certo ceto medio."
      }
    ]
  },
  apologo: {
    "spiegazione": "Breve racconto allegorico con un intento morale, spesso con animali o oggetti.",
    "esempi": [
      "L'apologo di Menenio Agrippa.",
      "Raccontò un apologo.",
      "Un apologo sulla pazienza."
    ],
    "sinonimi": "favola, parabola, allegoria",
    "contrari": "cronaca",
    "letteratura": [
      {
        "citazione": "l'apologo del cauterio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Il narratore usa un raccontino esemplare per spiegare meglio la sua idea."
      }
    ]
  },
  appannaggio: {
    "spiegazione": "Rendita assegnata a un principe o a un figlio cadetto; in senso figurato, prerogativa esclusiva.",
    "esempi": [
      "La cultura non è appannaggio di pochi.",
      "Riceveva un ricco appannaggio.",
      "Un privilegio appannaggio dei nobili."
    ],
    "sinonimi": "prerogativa, rendita, dote",
    "contrari": "esclusione",
    "letteratura": [
      {
        "citazione": "contribuito ad impinguare il suo appannaggio",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. III",
        "commento": "Si parla della rendita di un figlio non primogenito, accresciuta da alcuni zii."
      }
    ]
  },
  arrabattarsi: {
    "spiegazione": "Darsi da fare affannosamente, con mezzi di fortuna, per riuscire.",
    "esempi": [
      "Si arrabatta per arrivare a fine mese.",
      "Mi arrabattai con gli attrezzi.",
      "Si arrabattavano in mille lavoretti."
    ],
    "sinonimi": "ingegnarsi, affannarsi, industriarsi",
    "contrari": "oziare",
    "letteratura": [
      {
        "citazione": "si arrabattavano in tutti i modi per far quattrini",
        "autore": "Giovanni Verga",
        "opera": "I Malavoglia, cap. VI",
        "commento": "La famiglia dei Malavoglia si ingegna in ogni modo per guadagnare."
      }
    ]
  },
  artefatto: {
    "spiegazione": "Reso artificiosamente diverso dal naturale; finto, alterato. Come nome, oggetto fatto dall'uomo.",
    "esempi": [
      "Un sorriso artefatto.",
      "Una voce artefatta.",
      "Gli artefatti antichi del museo."
    ],
    "sinonimi": "artificiale, finto, contraffatto",
    "contrari": "naturale, genuino",
    "letteratura": [
      {
        "citazione": "artefatto dal capo a' piedi",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. II",
        "commento": "D'Annunzio ritrae un vecchio imbellettato e tinto, tutto finto."
      }
    ]
  },
  astante: {
    "spiegazione": "Chi è presente a un fatto, a una scena.",
    "esempi": [
      "Si rivolse agli astanti.",
      "Tra lo stupore degli astanti.",
      "Un astante chiamò i soccorsi."
    ],
    "sinonimi": "presente, spettatore",
    "contrari": "assente",
    "letteratura": [
      {
        "citazione": "disser chiaro agli astanti",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. IV",
        "commento": "Il contegno di fra Cristoforo mostra ai presenti che non si è fatto frate per paura."
      }
    ]
  },
  avvedutezza: {
    "spiegazione": "Capacità di prevedere e agire con accortezza.",
    "esempi": [
      "Gestì tutto con avvedutezza.",
      "Mancò di avvedutezza.",
      "Lodarono la sua avvedutezza."
    ],
    "sinonimi": "accortezza, prudenza, sagacia",
    "contrari": "sventatezza, imprudenza",
    "letteratura": [
      {
        "citazione": "il signore zio, con la sua avvedutezza",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XVIII",
        "commento": "Il conte Attilio adula il conte zio per spingerlo a intervenire."
      }
    ]
  },
  beneplacito: {
    "spiegazione": "Approvazione, consenso di chi ha autorità.",
    "esempi": [
      "Con il beneplacito del preside.",
      "Agì senza il suo beneplacito.",
      "Ottenne il beneplacito."
    ],
    "sinonimi": "consenso, assenso, benestare",
    "contrari": "divieto, veto",
    "letteratura": [
      {
        "citazione": "il beneplacito, la benedizione",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. IX",
        "commento": "Manca il consenso di chi rappresenta la memoria del padre."
      }
    ]
  },
  brulicare: {
    "spiegazione": "Muoversi in gran numero, come insetti; essere pieno di cose o esseri in movimento.",
    "esempi": [
      "La piazza brulicava di gente.",
      "Il formicaio brulicava.",
      "Mi brulicavano mille idee."
    ],
    "sinonimi": "pullulare, formicolare",
    "contrari": "essere deserto",
    "letteratura": [
      {
        "citazione": "Tutte le strade brulicavano di ragazzi",
        "autore": "Edmondo De Amicis",
        "opera": "Cuore, Ottobre, Il primo giorno di scuola",
        "commento": "Enrico descrive le vie affollate il primo giorno di scuola."
      }
    ]
  },
  bugigattolo: {
    "spiegazione": "Stanzino piccolo e buio.",
    "esempi": [
      "Dormiva in un bugigattolo.",
      "Il bugigattolo sotto le scale.",
      "Lavorava in un bugigattolo pieno di carte."
    ],
    "sinonimi": "stambugio, sgabuzzino",
    "contrari": "salone",
    "letteratura": [
      {
        "citazione": "un piccolo abituro, un bugigattolo, dove dormiva il sagrestano",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VIII",
        "commento": "È la stanzetta del sagrestano, accanto alla chiesa, nella notte degli imbrogli."
      }
    ]
  },
  caldeggiare: {
    "spiegazione": "Sostenere con calore una proposta o una persona.",
    "esempi": [
      "Caldeggiò la candidatura.",
      "Il progetto è caldeggiato da molti.",
      "Caldeggio questa soluzione."
    ],
    "sinonimi": "appoggiare, patrocinare, raccomandare",
    "contrari": "osteggiare",
    "letteratura": [
      {
        "citazione": "l'avvocato Ormenta, che la caldeggiava",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XIX",
        "commento": "Chi sosteneva con forza l'idea rischiava di essere messo a riposo."
      }
    ]
  },
  capzioso: {
    "spiegazione": "Che mira a trarre in inganno con sottigliezze; insidioso.",
    "esempi": [
      "Una domanda capziosa.",
      "Un ragionamento capzioso.",
      "Non cadere in argomenti capziosi."
    ],
    "sinonimi": "insidioso, cavilloso, ingannevole",
    "contrari": "schietto, lineare",
    "letteratura": [
      {
        "citazione": "il doloroso e capzioso artifizio dello stile",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. Dedica",
        "commento": "D'Annunzio contrappone all'artificio insidioso dello stile la semplicità di un amico."
      }
    ]
  },
  cavillo: {
    "spiegazione": "Argomento sottile e pretestuoso, usato per aggirare la sostanza.",
    "esempi": [
      "Si aggrappò a un cavillo.",
      "Un cavillo giuridico.",
      "Basta con i cavilli."
    ],
    "sinonimi": "sofisma, pretesto, appiglio",
    "contrari": "argomento solido",
    "letteratura": [
      {
        "citazione": "col cavillo dell'approvazione regia",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. V",
        "commento": "Un personaggio accusa il principe di aver derubato i parenti con un pretesto legale."
      }
    ]
  },
  collimare: {
    "spiegazione": "Far coincidere con precisione; corrispondere, concordare.",
    "esempi": [
      "Le due versioni collimano.",
      "I nostri interessi collimano.",
      "I dati non collimano."
    ],
    "sinonimi": "coincidere, combaciare, concordare",
    "contrari": "divergere, contrastare",
    "letteratura": [
      {
        "citazione": "collimavano così finitamente colle sue viste",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Gli insegnamenti di genitori e maestri coincidevano del tutto con le idee di un giovane."
      }
    ]
  },
  compiacente: {
    "spiegazione": "Pronto ad accontentare gli altri, talvolta anche in cose poco corrette.",
    "esempi": [
      "Un amico compiacente.",
      "Un testimone compiacente.",
      "Sorrise compiacente."
    ],
    "sinonimi": "accondiscendente, servizievole",
    "contrari": "scontroso, intransigente",
    "letteratura": [
      {
        "citazione": "amici compiacenti stavano alle vedette",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. V",
        "commento": "Amici complici fanno la guardia perché il marito non scopra il gioco."
      }
    ]
  },
  concitato: {
    "spiegazione": "Agitato, pieno di eccitazione, nel parlare o nei movimenti.",
    "esempi": [
      "Una telefonata concitata.",
      "Momenti concitati.",
      "Parlava con voce concitata."
    ],
    "sinonimi": "agitato, eccitato, convulso",
    "contrari": "calmo, pacato",
    "letteratura": [
      {
        "citazione": "con voce concitata domandava",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Moglie e amante",
        "commento": "Carla si rivolge alla madre dallo spiraglio della porta con tono agitato."
      }
    ]
  },
  corroborare: {
    "spiegazione": "Rinvigorire; rafforzare un'ipotesi o un argomento.",
    "esempi": [
      "Le prove corroborano la tesi.",
      "Una bevanda che corrobora.",
      "Corroborò il suo racconto con documenti."
    ],
    "sinonimi": "avvalorare, rafforzare, rinvigorire",
    "contrari": "smentire, indebolire",
    "letteratura": [
      {
        "citazione": "corroborò il modo di vedere di Angiolina",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. XI",
        "commento": "Un'osservazione di Emilio rafforza l'opinione di Angiolina."
      }
    ]
  },
  dardeggiare: {
    "spiegazione": "Lanciare dardi; detto del sole o degli sguardi, colpire con raggi intensi.",
    "esempi": [
      "Il sole dardeggiava sui campi.",
      "Gli dardeggiò un'occhiata.",
      "Dardeggiavano gli ultimi raggi."
    ],
    "sinonimi": "saettare, sferzare",
    "contrari": "velarsi",
    "letteratura": [
      {
        "citazione": "Il sole mi dardeggiava cocentissimo sul capo",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. III",
        "commento": "Il protagonista cammina nei campi sotto un sole feroce."
      }
    ]
  },
  deferente: {
    "spiegazione": "Che mostra rispetto e sottomissione cortese.",
    "esempi": [
      "Un saluto deferente.",
      "Si mostrò deferente.",
      "Con tono deferente."
    ],
    "sinonimi": "ossequioso, rispettoso",
    "contrari": "insolente, irriverente",
    "letteratura": [
      {
        "citazione": "gli stava dinanzi in atto deferente",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. I",
        "commento": "L'uditorio familiare ascolta con aria rispettosa."
      }
    ]
  },
  deplorare: {
    "spiegazione": "Giudicare con dispiacere e biasimo; lamentare.",
    "esempi": [
      "Deploriamo l'accaduto.",
      "Deplorò la violenza.",
      "È da deplorare tanta incuria."
    ],
    "sinonimi": "biasimare, condannare, rammaricarsi",
    "contrari": "approvare, lodare",
    "letteratura": [
      {
        "citazione": "deplorava una gioventù destinata a struggersi in un lento martirio",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. X",
        "commento": "Gertrude compiange la propria giovinezza chiusa in convento."
      }
    ]
  },
  ebdomadario: {
    "spiegazione": "Settimanale; come nome, giornale che esce ogni settimana.",
    "esempi": [
      "Un ebdomadario illustrato.",
      "La riunione ebdomadaria.",
      "Scriveva su un ebdomadario."
    ],
    "sinonimi": "settimanale",
    "contrari": "quotidiano",
    "letteratura": [
      {
        "citazione": "una messa ebdomadaria",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. II",
        "commento": "Nel testamento si dispone una messa ogni settimana per l'anima."
      }
    ]
  },
  efferato: {
    "spiegazione": "Di crudeltà feroce.",
    "esempi": [
      "Un delitto efferato.",
      "Una violenza efferata.",
      "Il tiranno efferato."
    ],
    "sinonimi": "feroce, spietato, atroce",
    "contrari": "mite, umano",
    "letteratura": [
      {
        "citazione": "uomo d'efferato animo",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte terza, cap. V",
        "commento": "Un'antica cronaca di famiglia descrive il marito di Ximena come crudele."
      }
    ]
  },
  effluvio: {
    "spiegazione": "Emanazione di odore, per lo più gradevole; diffusione di profumo.",
    "esempi": [
      "Gli effluvi dei tigli.",
      "Un effluvio di spezie.",
      "Dalla cucina saliva un dolce effluvio."
    ],
    "sinonimi": "profumo, esalazione, aroma",
    "contrari": "fetore, puzzo",
    "letteratura": [
      {
        "citazione": "Le rose avrebbero avuto il loro pieno effluvio",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Psico-analisi",
        "commento": "Zeno immagina un ricordo completo, con tutto il profumo delle rose e le spine."
      }
    ]
  },
  elargire: {
    "spiegazione": "Donare con larghezza.",
    "esempi": [
      "Elargì una somma all'ospedale.",
      "Elargiva consigli a tutti.",
      "Il comune ha elargito un contributo."
    ],
    "sinonimi": "donare, prodigare, concedere",
    "contrari": "negare, lesinare",
    "letteratura": [
      {
        "citazione": "io avevo elargito il denaro per il pianino",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Moglie e amante",
        "commento": "Si ricorda la generosità di Zeno, che ha pagato un piccolo pianoforte."
      }
    ]
  },
  elucubrazione: {
    "spiegazione": "Ragionamento lungo e faticoso, spesso cervellotico.",
    "esempi": [
      "Le sue elucubrazioni notturne.",
      "Risparmiaci certe elucubrazioni.",
      "Frutto di lunghe elucubrazioni."
    ],
    "sinonimi": "arzigogolo, riflessione, congettura",
    "contrari": "intuizione",
    "letteratura": [
      {
        "citazione": "alle elucubrazioni politiche del fratello duca",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. IV",
        "commento": "Don Blasco sbuffa ascoltando i ragionamenti politici del duca."
      }
    ]
  },
  encomio: {
    "spiegazione": "Lode solenne, spesso ufficiale.",
    "esempi": [
      "Ricevette un encomio.",
      "Merita un encomio.",
      "Un encomio al valore."
    ],
    "sinonimi": "elogio, plauso",
    "contrari": "biasimo, nota di demerito",
    "letteratura": [
      {
        "citazione": "merita speciale encomio quello del 1770",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. I",
        "commento": "Tra le ispezioni ricordate, una del 1770 è giudicata particolarmente lodevole."
      }
    ]
  },
  esecrare: {
    "spiegazione": "Detestare e maledire con orrore.",
    "esempi": [
      "Esecriamo ogni crudeltà.",
      "Un nome esecrato.",
      "Il popolo esecrava il tiranno."
    ],
    "sinonimi": "detestare, aborrire, maledire",
    "contrari": "venerare, benedire",
    "letteratura": [
      {
        "citazione": "dell'esecrato Borbone",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. IX",
        "commento": "In un discorso elettorale si parla del sovrano odiato."
      }
    ]
  },
  esimere: {
    "spiegazione": "Liberare da un obbligo; «esimersi» è sottrarsi.",
    "esempi": [
      "Non posso esimermi dal dirlo.",
      "Volle esimersi dall'incarico con una scusa.",
      "La legge non esime nessuno."
    ],
    "sinonimi": "esonerare, dispensare, sottrarsi",
    "contrari": "obbligare, costringere",
    "letteratura": [
      {
        "citazione": "tentò tutte le strade per esimersi dall'orribile comando",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XX",
        "commento": "Gertrude cerca invano di sottrarsi all'ordine di consegnare Lucia."
      }
    ]
  },
  esiguo: {
    "spiegazione": "Molto scarso, piccolo di quantità.",
    "esempi": [
      "Un compenso esiguo.",
      "Un numero esiguo di iscritti.",
      "Risorse esigue."
    ],
    "sinonimi": "scarso, modesto, irrisorio",
    "contrari": "cospicuo, ingente",
    "letteratura": [
      {
        "citazione": "Era troppo esigua per comprare una proprietà",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. V",
        "commento": "Si parla di una sommetta avanzata, troppo piccola per un investimento."
      }
    ]
  },
  farneticare: {
    "spiegazione": "Delirare; dire cose senza senso.",
    "esempi": [
      "Farneticava per la febbre.",
      "Ma che cosa farnetichi?",
      "Farneticava di tesori nascosti."
    ],
    "sinonimi": "delirare, vaneggiare",
    "contrari": "ragionare",
    "letteratura": [
      {
        "citazione": "il suo ragazzo farneticava dalla febbre",
        "autore": "Giovanni Verga",
        "opera": "Novelle rusticane, Storia dell'asino di S. Giuseppe",
        "commento": "Una madre veglia il figlio che delira, senza pane in casa."
      }
    ]
  },
  filantropo: {
    "spiegazione": "Chi ama il prossimo e si adopera, anche con denaro, per il bene degli altri.",
    "esempi": [
      "Un filantropo finanziò la scuola.",
      "Era un noto filantropo.",
      "Fare il filantropo costa."
    ],
    "sinonimi": "benefattore",
    "contrari": "misantropo, egoista",
    "letteratura": [
      {
        "citazione": "La mia carica di filantropo cominciava a pesarmi",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Moglie e amante",
        "commento": "Zeno, con ironia, si stanca della parte del benefattore."
      }
    ]
  },
  forbito: {
    "spiegazione": "Pulito e lucido; di linguaggio o modi, curato ed elegante.",
    "esempi": [
      "Parlava un italiano forbito.",
      "Armi forbite.",
      "Uno stile forbito."
    ],
    "sinonimi": "elegante, ricercato, terso",
    "contrari": "rozzo, sciatto",
    "letteratura": [
      {
        "citazione": "forbite e lucenti",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. I",
        "commento": "È la descrizione delle armi dei bravi che aspettano don Abbondio: qui vale «lustrate»."
      }
    ]
  },
  fuorviare: {
    "spiegazione": "Portare fuori strada, anche in senso figurato.",
    "esempi": [
      "Un indizio che fuorvia.",
      "Non lasciarti fuorviare.",
      "Fu fuorviato da cattivi consigli."
    ],
    "sinonimi": "sviare, traviare, ingannare",
    "contrari": "guidare, indirizzare",
    "letteratura": [
      {
        "citazione": "poveri pellegrini fuorviati",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. V",
        "commento": "Gli uomini sono paragonati a pellegrini che hanno smarrito la via."
      }
    ]
  },
  gaudente: {
    "spiegazione": "Chi pensa soprattutto a godersi la vita.",
    "esempi": [
      "Un vecchio gaudente.",
      "Vita da gaudenti.",
      "Una brigata gaudente."
    ],
    "sinonimi": "godereccio, epicureo",
    "contrari": "asceta, austero",
    "letteratura": [
      {
        "citazione": "la signorile dimora dei Padri gaudenti",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte terza, cap. IX",
        "commento": "Si ricorda il monastero dove i monaci vivevano negli agi."
      }
    ]
  },
  iattura: {
    "spiegazione": "Disgrazia, grave danno; sfortuna.",
    "esempi": [
      "La grandine fu una iattura.",
      "Che iattura!",
      "Considerava il trasloco una iattura."
    ],
    "sinonimi": "sciagura, calamità, sventura",
    "contrari": "fortuna",
    "letteratura": [
      {
        "citazione": "Immensa iattura!... Catastrofe immensurabile!",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. I",
        "commento": "Esclamazione enfatica di condoglianze davanti alla principessa."
      }
    ]
  },
  ieratico: {
    "spiegazione": "Proprio dei sacerdoti; di atteggiamento solenne e immobile.",
    "esempi": [
      "Un gesto ieratico.",
      "Figure ieratiche dei mosaici.",
      "Rimase in posa ieratica."
    ],
    "sinonimi": "solenne, sacrale, grave",
    "contrari": "disinvolto, profano",
    "letteratura": [
      {
        "citazione": "più ieratici delle piramidi",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. VII",
        "commento": "I cipressi appaiono solenni e misteriosi più dei monumenti egizi."
      }
    ]
  },
  imberbe: {
    "spiegazione": "Senza barba; per estensione, giovanissimo e inesperto.",
    "esempi": [
      "Un giovane imberbe.",
      "Soldati ancora imberbi.",
      "Non prendo lezioni da un ragazzo imberbe."
    ],
    "sinonimi": "sbarbato, acerbo",
    "contrari": "barbuto, maturo",
    "letteratura": [
      {
        "citazione": "Un signorino imberbe, bruno e pallido",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Matrimonio",
        "commento": "Un giovanotto senza barba interrompe Zeno mentre vuole parlare con Ada."
      }
    ]
  },
  incombenza: {
    "spiegazione": "Compito, incarico da svolgere.",
    "esempi": [
      "Gli affidò un'incombenza.",
      "Ho varie incombenze da sbrigare.",
      "Un'incombenza delicata."
    ],
    "sinonimi": "compito, mansione, commissione",
    "contrari": "esonero",
    "letteratura": [
      {
        "citazione": "l'incombenza di distribuirle",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXVIII",
        "commento": "Durante la carestia il tribunale riceve il compito di distribuire le sovvenzioni."
      }
    ]
  },
  inconcludente: {
    "spiegazione": "Che non porta a nessun risultato; di persona che non combina niente.",
    "esempi": [
      "Una riunione inconcludente.",
      "Chiacchiere inconcludenti.",
      "È un tipo inconcludente."
    ],
    "sinonimi": "sterile, vano, vuoto",
    "contrari": "efficace, concreto",
    "letteratura": [
      {
        "citazione": "in mezzo a chiacchiere inconcludenti",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. XI",
        "commento": "Andrea viene a sapere la verità per caso, durante discorsi a vuoto."
      }
    ]
  },
  infausto: {
    "spiegazione": "Di cattivo augurio; funesto, sfortunato.",
    "esempi": [
      "Una data infausta.",
      "Un presagio infausto.",
      "Esito infausto."
    ],
    "sinonimi": "funesto, nefasto, sinistro",
    "contrari": "propizio, fausto",
    "letteratura": [
      {
        "citazione": "alzando la voce, per troncar quella dell'infausto profeta",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. VI",
        "commento": "Don Rodrigo interrompe fra Cristoforo, che gli sta predicendo sventure."
      }
    ]
  },
  ingiungere: {
    "spiegazione": "Ordinare con autorità, intimare.",
    "esempi": [
      "Gli ingiunse di tacere.",
      "Il giudice ha ingiunto il pagamento.",
      "Ingiunse loro di uscire."
    ],
    "sinonimi": "intimare, imporre, comandare",
    "contrari": "permettere, pregare",
    "letteratura": [
      {
        "citazione": "ingiungendo: «Largo!... largo!...»",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. I",
        "commento": "Un servitore si fa strada tra la folla intimando di scostarsi."
      }
    ]
  },
  ingraziarsi: {
    "spiegazione": "Procurarsi la benevolenza di qualcuno.",
    "esempi": [
      "Cercava di ingraziarsi il capo.",
      "Si ingraziò i vicini con dei doni.",
      "Voleva ingraziarsi la giuria."
    ],
    "sinonimi": "accattivarsi, propiziarsi",
    "contrari": "inimicarsi",
    "letteratura": [
      {
        "citazione": "per ingraziarsi suo marito",
        "autore": "Giovanni Verga",
        "opera": "I Malavoglia, cap. IX",
        "commento": "I Malavoglia invitano la Piedipapera per ottenere il favore del marito."
      }
    ]
  },
  intemperante: {
    "spiegazione": "Che non sa moderarsi, nel bere, nel parlare, nei desideri.",
    "esempi": [
      "Un bevitore intemperante.",
      "Parole intemperanti.",
      "Uno zelo intemperante."
    ],
    "sinonimi": "smodato, sfrenato",
    "contrari": "moderato, sobrio",
    "letteratura": [
      {
        "citazione": "più fiduciosa, più intemperante che mai",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XII",
        "commento": "La speranza, rinata dalla disperazione, diventa senza misura."
      }
    ]
  },
  intingolo: {
    "spiegazione": "Sugo o salsa saporita; piatto cotto nel proprio condimento.",
    "esempi": [
      "Un intingolo di funghi.",
      "Intinse il pane nell'intingolo.",
      "Preparava intingoli squisiti."
    ],
    "sinonimi": "sugo, salsa, manicaretto",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "tutti gli intingoli di pesce che sapeva",
        "autore": "Giovanni Verga",
        "opera": "Novelle rusticane, Malaria",
        "commento": "Si cucinano piatti saporiti per stuzzicare l'appetito del malato."
      }
    ]
  },
  intonso: {
    "spiegazione": "Non tosato, non tagliato; di libro, con le pagine ancora unite.",
    "esempi": [
      "Un volume intonso.",
      "Barba intonsa.",
      "Il manuale rimase intonso."
    ],
    "sinonimi": "integro, non tagliato",
    "contrari": "sfogliato, usato",
    "letteratura": [
      {
        "citazione": "Elena prese il libro ch'era a metà intonso",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. II",
        "commento": "Il libro ha ancora metà delle pagine da tagliare."
      }
    ]
  },
  inviso: {
    "spiegazione": "Malvisto, antipatico, odiato.",
    "esempi": [
      "Un ministro inviso al popolo.",
      "Era inviso ai colleghi.",
      "Una tassa invisa."
    ],
    "sinonimi": "malvisto, sgradito, odiato",
    "contrari": "benvoluto, gradito",
    "letteratura": [
      {
        "citazione": "invisa ai fratelli maggiori",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. III",
        "commento": "Una ragazza vive segregata, malvista dai fratelli."
      }
    ]
  },
  irriverente: {
    "spiegazione": "Che manca di rispetto.",
    "esempi": [
      "Una battuta irriverente.",
      "Satira irriverente.",
      "Un atteggiamento irriverente."
    ],
    "sinonimi": "insolente, sfrontato",
    "contrari": "riverente, rispettoso",
    "letteratura": [
      {
        "citazione": "La tua parola irriverente m'è entrata nel cuore",
        "autore": "Edmondo De Amicis",
        "opera": "Cuore, Novembre, Mia madre",
        "commento": "Il padre rimprovera Enrico per aver mancato di rispetto alla madre."
      }
    ]
  },
  labile: {
    "spiegazione": "Che scorre via, fugace; di memoria o equilibrio, debole e instabile.",
    "esempi": [
      "Una memoria labile.",
      "Un confine labile.",
      "Segni labili sulla sabbia."
    ],
    "sinonimi": "fugace, debole, instabile",
    "contrari": "saldo, duraturo",
    "letteratura": [
      {
        "citazione": "il mio equilibrio labile",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Matrimonio",
        "commento": "Basta un colpetto per far perdere a Zeno il suo equilibrio precario."
      }
    ]
  },
  largizione: {
    "spiegazione": "Donazione generosa di denaro.",
    "esempi": [
      "Largizioni ai poveri.",
      "Visse delle largizioni dello zio.",
      "Una largizione sospetta."
    ],
    "sinonimi": "elargizione, donativo",
    "contrari": "avarizia, esazione",
    "letteratura": [
      {
        "citazione": "A furia di largizioni",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. V",
        "commento": "Si critica chi, per farsi popolare, regala denaro fino a rovinarsi."
      }
    ]
  },
  lesinare: {
    "spiegazione": "Risparmiare al massimo, dare con avarizia.",
    "esempi": [
      "Non lesinò gli sforzi.",
      "Lesinava il centesimo.",
      "Non lesinare sul materiale."
    ],
    "sinonimi": "risparmiare, centellinare",
    "contrari": "scialare, largheggiare",
    "letteratura": [
      {
        "citazione": "il Re non è di quelli che stanno a lesinare per un tarì",
        "autore": "Giovanni Verga",
        "opera": "Novelle rusticane, Cos'è il re",
        "commento": "Un lettighiere spera che il Re non sia di quelli che tirano sul prezzo."
      }
    ]
  },
  lindo: {
    "spiegazione": "Pulitissimo e ordinato.",
    "esempi": [
      "Una cucina linda.",
      "Un abito lindo.",
      "Case linde e fiorite."
    ],
    "sinonimi": "pulito, nitido, ordinato",
    "contrari": "sudicio, trasandato",
    "letteratura": [
      {
        "citazione": "un avvocato lindo e incipriato",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. I",
        "commento": "È il ritratto di un avvocato curato e incipriato, vecchio corteggiatore."
      }
    ]
  },
  lubrico: {
    "spiegazione": "Che fa scivolare; in senso figurato, osceno o licenzioso.",
    "esempi": [
      "Racconti lubrichi.",
      "Un terreno lubrico.",
      "Allusioni lubriche."
    ],
    "sinonimi": "licenzioso, scabroso, viscido",
    "contrari": "pudico, casto",
    "letteratura": [
      {
        "citazione": "la parola lubrica ma precisa e possente",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. X",
        "commento": "Si descrive l'abilità di un personaggio nel raccontare scene sensuali."
      }
    ]
  },
  madido: {
    "spiegazione": "Bagnato, soprattutto di sudore.",
    "esempi": [
      "La fronte madida.",
      "Camicia madida di sudore.",
      "Occhi madidi di pianto."
    ],
    "sinonimi": "bagnato, grondante, intriso",
    "contrari": "asciutto",
    "letteratura": [
      {
        "citazione": "con la fronte madida di sudor freddo",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. VIII",
        "commento": "Un personaggio perde la sicurezza e comincia a tremare."
      }
    ]
  },
  mecenate: {
    "spiegazione": "Da Mecenate, amico di Augusto e protettore dei poeti: chi sostiene artisti e studiosi.",
    "esempi": [
      "Un mecenate delle arti.",
      "Trovò un mecenate.",
      "L'industriale fece da mecenate."
    ],
    "sinonimi": "protettore, benefattore",
    "contrari": "",
    "letteratura": [
      {
        "citazione": "Quel mecenate pretensioso",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. V",
        "commento": "Balli descrive con antipatia un protettore invadente."
      }
    ]
  },
  menzognero: {
    "spiegazione": "Che mente o inganna.",
    "esempi": [
      "Promesse menzognere.",
      "Un testimone menzognero.",
      "Apparenze menzognere."
    ],
    "sinonimi": "bugiardo, falso, ingannevole",
    "contrari": "veritiero, sincero",
    "letteratura": [
      {
        "citazione": "Una confessione in iscritto è sempre menzognera",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Psico-analisi",
        "commento": "Zeno osserva che scrivendo in italiano chi parla dialetto finisce per mentire."
      }
    ]
  },
  misantropo: {
    "spiegazione": "Chi odia o evita la compagnia degli uomini.",
    "esempi": [
      "Vive da misantropo.",
      "Un vecchio misantropo.",
      "Non sono misantropo, solo riservato."
    ],
    "sinonimi": "solitario, scontroso",
    "contrari": "filantropo, socievole",
    "letteratura": [
      {
        "citazione": "nel suo cervello di solitario misantropo",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. IV",
        "commento": "Un uomo isolato si convince di avere tutte le malattie."
      }
    ]
  },
  nefasto: {
    "spiegazione": "Funesto, che porta sventura.",
    "esempi": [
      "Una decisione nefasta.",
      "Giorni nefasti.",
      "Un'influenza nefasta."
    ],
    "sinonimi": "funesto, infausto, rovinoso",
    "contrari": "fausto, benefico",
    "letteratura": [
      {
        "citazione": "come molto nefasta per me",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Moglie e amante",
        "commento": "Zeno giudica dannosa per sé la visita di un malato allegro."
      }
    ]
  },
  neofita: {
    "spiegazione": "Chi ha da poco abbracciato una fede, un'idea o una disciplina.",
    "esempi": [
      "L'entusiasmo del neofita.",
      "Un neofita della montagna.",
      "Spiegò le regole ai neofiti."
    ],
    "sinonimi": "novizio, principiante, proselito",
    "contrari": "veterano",
    "letteratura": [
      {
        "citazione": "col fervore d'un neofita",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte terza, cap. II",
        "commento": "Un personaggio si getta nello studio con lo slancio del nuovo convertito."
      }
    ]
  },
  orpello: {
    "spiegazione": "Lega che imita l'oro; ornamento vistoso e falso, apparenza che nasconde la sostanza.",
    "esempi": [
      "Senza orpelli retorici.",
      "Un salone pieno di orpelli.",
      "Sotto l'orpello c'era il nulla."
    ],
    "sinonimi": "fronzolo, lustrino, apparenza",
    "contrari": "sostanza, semplicità",
    "letteratura": [
      {
        "citazione": "sotto l'orpello luccicante della nostra civiltà",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. II",
        "commento": "Dietro la vernice brillante della civiltà si annidano cattivi costumi."
      }
    ]
  },
  ostracismo: {
    "spiegazione": "Nell'antica Atene, esilio deciso con voti scritti su cocci; oggi esclusione, boicottaggio.",
    "esempi": [
      "Subì l'ostracismo dei colleghi.",
      "Dare l'ostracismo a qualcuno.",
      "Un ostracismo ingiusto."
    ],
    "sinonimi": "bando, esclusione, emarginazione",
    "contrari": "accoglienza",
    "letteratura": [
      {
        "citazione": "non è l'ostracismo della pazzia e della nequizia che soffrirai",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XXII",
        "commento": "Si distingue tra l'essere respinti dai malvagi e il subire il giudizio dei generosi."
      }
    ]
  },
  parvenza: {
    "spiegazione": "Apparenza, aspetto esteriore; ombra di qualcosa.",
    "esempi": [
      "Non c'è parvenza di verità.",
      "Una parvenza di ordine.",
      "Salvare una parvenza di dignità."
    ],
    "sinonimi": "apparenza, sembianza, ombra",
    "contrari": "sostanza, realtà",
    "letteratura": [
      {
        "citazione": "illuso in quei giorni da una parvenza di liberazione",
        "autore": "Gabriele D'Annunzio",
        "opera": "Il piacere, cap. VII",
        "commento": "Il protagonista si illude per qualche giorno di essersi liberato."
      }
    ]
  },
  pigolare: {
    "spiegazione": "Emettere il verso dei pulcini; lamentarsi con voce lamentosa e insistente.",
    "esempi": [
      "I pulcini pigolavano.",
      "I bambini pigolavano per la merenda.",
      "Smettila di pigolare."
    ],
    "sinonimi": "cinguettare, piagnucolare",
    "contrari": "tacere",
    "letteratura": [
      {
        "citazione": "lascian soli pigolare al vento",
        "autore": "Giovanni Pascoli",
        "opera": "Myricae, Colloquio",
        "commento": "Pascoli si chiede quali madri lascino soli al vento i piccoli che pigolano."
      }
    ]
  },
  plaudire: {
    "spiegazione": "Applaudire; approvare con calore.",
    "esempi": [
      "Plaudiamo all'iniziativa.",
      "La folla plaudiva.",
      "Plaudì al coraggio dei volontari."
    ],
    "sinonimi": "applaudire, approvare, encomiare",
    "contrari": "disapprovare, fischiare",
    "letteratura": [
      {
        "citazione": "plaudivano allora ai sanculotti di Parigi",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. X",
        "commento": "Chi pochi giorni prima acclamava gli austriaci ora acclama i francesi."
      }
    ]
  },
  posticcio: {
    "spiegazione": "Finto, aggiunto a imitazione del vero; provvisorio.",
    "esempi": [
      "Baffi posticci.",
      "Un'allegria posticcia.",
      "Un palco posticcio."
    ],
    "sinonimi": "finto, provvisorio, artificiale",
    "contrari": "autentico, stabile",
    "letteratura": [
      {
        "citazione": "il sedile posticcio di parata",
        "autore": "Antonio Fogazzaro",
        "opera": "Piccolo mondo antico, parte prima, Risotto e tartufi",
        "commento": "Sul battello è stato montato un sedile provvisorio per l'occasione."
      }
    ]
  },
  precipuo: {
    "spiegazione": "Principale, che sta al di sopra degli altri.",
    "esempi": [
      "Lo scopo precipuo.",
      "Il suo compito precipuo.",
      "Una caratteristica precipua."
    ],
    "sinonimi": "principale, primario, essenziale",
    "contrari": "secondario, marginale",
    "letteratura": [
      {
        "citazione": "Il mio compito precipuo era di difenderlo",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Un'associazione",
        "commento": "Zeno considera suo primo dovere risparmiare preoccupazioni a Guido."
      }
    ]
  },
  prodigo: {
    "spiegazione": "Che spende o dà senza misura; generoso nel donare.",
    "esempi": [
      "Fu prodigo di consigli.",
      "Il figliol prodigo.",
      "Prodiga di cure."
    ],
    "sinonimi": "scialacquatore, generoso, munifico",
    "contrari": "avaro, parsimonioso",
    "letteratura": [
      {
        "citazione": "Prodigo del suo sangue, e dell'altrui",
        "autore": "Torquato Tasso",
        "opera": "Gerusalemme liberata, canto IX",
        "commento": "Un guerriero non risparmia il proprio sangue ed è avido di quello altrui."
      }
    ]
  },
  proditorio: {
    "spiegazione": "Compiuto a tradimento, in modo vile.",
    "esempi": [
      "Un agguato proditorio.",
      "Un attacco proditorio.",
      "Colpo proditorio alle spalle."
    ],
    "sinonimi": "sleale, a tradimento",
    "contrari": "leale",
    "letteratura": [
      {
        "citazione": "Percotere un disarmato è atto proditorio",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. V",
        "commento": "Alla tavola di don Rodrigo il podestà discute con un sillogismo di cavalleria."
      }
    ]
  },
  profluvio: {
    "spiegazione": "Flusso abbondante; grande quantità di parole, lacrime, complimenti.",
    "esempi": [
      "Un profluvio di parole.",
      "Un profluvio di lacrime.",
      "Profluvio di auguri."
    ],
    "sinonimi": "diluvio, fiume, sovrabbondanza",
    "contrari": "scarsità",
    "letteratura": [
      {
        "citazione": "accompagnando gli atti con effusioni e profluvi di sentimento",
        "autore": "Antonio Fogazzaro",
        "opera": "Piccolo mondo antico, parte seconda, Ore amare",
        "commento": "Un visitatore esagera con baci, abbracci e dichiarazioni d'affetto."
      }
    ]
  },
  propugnare: {
    "spiegazione": "Difendere e sostenere con energia un'idea.",
    "esempi": [
      "Propugnava la riforma.",
      "Propugnare la pace.",
      "La tesi propugnata dal relatore."
    ],
    "sinonimi": "sostenere, difendere, patrocinare",
    "contrari": "avversare, combattere",
    "letteratura": [
      {
        "citazione": "per propugnare l'annessione al Piemonte",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. VIII",
        "commento": "Il giornale fondato dallo zio serve a sostenere l'unione al Piemonte."
      }
    ]
  },
  protervo: {
    "spiegazione": "Superbo e arrogante in modo ostinato.",
    "esempi": [
      "Un atteggiamento protervo.",
      "Rispose protervo.",
      "La proterva sicurezza del colpevole."
    ],
    "sinonimi": "arrogante, tracotante, insolente",
    "contrari": "umile, docile",
    "letteratura": [
      {
        "citazione": "Col fero artiglio, l'aquila proterva",
        "autore": "Torquato Tasso",
        "opera": "Gerusalemme liberata, canto XX",
        "commento": "Un'aquila superba incombe su un timido cigno: paragone per una scena di guerra."
      }
    ]
  },
  pusillanimità: {
    "spiegazione": "Debolezza d'animo, mancanza di coraggio.",
    "esempi": [
      "Cedette per pusillanimità.",
      "Che pusillanimità!",
      "La pusillanimità dei testimoni."
    ],
    "sinonimi": "viltà, codardia, timidezza",
    "contrari": "coraggio, magnanimità",
    "letteratura": [
      {
        "citazione": "per pusillanimità, per qualunque rispetto",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XXVI",
        "commento": "Il cardinal Federigo invita don Abbondio a dirgli se mai abbia mancato per timore."
      }
    ]
  },
  querulo: {
    "spiegazione": "Lamentoso, che si lagna con voce insistente.",
    "esempi": [
      "Una voce querula.",
      "Il querulo richiamo dell'uccello.",
      "Un vecchio querulo."
    ],
    "sinonimi": "lamentoso, piagnucoloso",
    "contrari": "allegro, sereno",
    "letteratura": [
      {
        "citazione": "una voce querula, argentina",
        "autore": "Giovanni Pascoli",
        "opera": "Myricae, Il giorno dei morti",
        "commento": "Nella notte di tempesta il poeta sente la voce lamentosa della sorella morta."
      }
    ]
  },
  raffazzonare: {
    "spiegazione": "Mettere insieme o aggiustare alla meglio, in fretta e senza cura.",
    "esempi": [
      "Raffazzonò un discorso.",
      "Un lavoro raffazzonato.",
      "Raffazzonarono una scusa."
    ],
    "sinonimi": "abborracciare, rabberciare",
    "contrari": "rifinire, curare",
    "letteratura": [
      {
        "citazione": "al raffazzonarsi dei presenti",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. I",
        "commento": "Si parla del passaggio dai vecchi ordinamenti politici a quelli nuovi, messi insieme alla meglio."
      }
    ]
  },
  remissivo: {
    "spiegazione": "Che si sottomette facilmente alla volontà altrui.",
    "esempi": [
      "Un carattere remissivo.",
      "Rispose remissivo.",
      "Era troppo remissiva con tutti."
    ],
    "sinonimi": "arrendevole, docile",
    "contrari": "combattivo, ribelle",
    "letteratura": [
      {
        "citazione": "remissive a segno da non dar appiglio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IV",
        "commento": "Le giurisdizioni comunali sono tanto docili da non offrire pretesti per sopprimerle."
      }
    ]
  },
  retrivo: {
    "spiegazione": "Contrario al progresso, attaccato al passato.",
    "esempi": [
      "Idee retrive.",
      "Un ambiente retrivo.",
      "I partiti retrivi."
    ],
    "sinonimi": "retrogrado, reazionario",
    "contrari": "progressista",
    "letteratura": [
      {
        "citazione": "non dava ascolto ai retrivi",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. VIII",
        "commento": "Si rimprovera a chi comanda di aver ascoltato i reazionari."
      }
    ]
  },
  rimestare: {
    "spiegazione": "Mescolare a lungo; riportare a galla vecchie faccende.",
    "esempi": [
      "Rimestava la polenta.",
      "Non rimestare il passato.",
      "Rimestò tra le carte."
    ],
    "sinonimi": "rimescolare, rivangare",
    "contrari": "lasciar stare",
    "letteratura": [
      {
        "citazione": "che da rimestar quella storia",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. X",
        "commento": "La signora evita con cura di tornare su una storia misteriosa."
      }
    ]
  },
  sentore: {
    "spiegazione": "Odore leggero; in senso figurato, indizio, vaga notizia.",
    "esempi": [
      "Ebbi sentore dell'inganno.",
      "Un sentore di lavanda.",
      "Non ne ho avuto il minimo sentore."
    ],
    "sinonimi": "indizio, odore, presentimento",
    "contrari": "certezza",
    "letteratura": [
      {
        "citazione": "per casa è un sentore di spigo",
        "autore": "Giovanni Pascoli",
        "opera": "Canti di Castelvecchio, La canzone del girarrosto",
        "commento": "In casa si diffonde un leggero odore di lavanda."
      }
    ]
  },
  sfarzo: {
    "spiegazione": "Lusso vistoso.",
    "esempi": [
      "Una festa senza sfarzo.",
      "Lo sfarzo della corte.",
      "Arredi di grande sfarzo."
    ],
    "sinonimi": "lusso, pompa, magnificenza",
    "contrari": "semplicità, sobrietà",
    "letteratura": [
      {
        "citazione": "l'eccedente sfarzo delle cerimonie mortuarie",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. II",
        "commento": "Si ricorda un antico bando contro il lusso eccessivo dei funerali."
      }
    ]
  },
  sibillino: {
    "spiegazione": "Da Sibilla, la profetessa: oscuro, enigmatico.",
    "esempi": [
      "Una risposta sibillina.",
      "Parole sibilline.",
      "Un sorriso sibillino."
    ],
    "sinonimi": "enigmatico, ambiguo, oscuro",
    "contrari": "chiaro, esplicito",
    "letteratura": [
      {
        "citazione": "Che cosa significava questa frase sibillina?",
        "autore": "Italo Svevo",
        "opera": "La coscienza di Zeno, Matrimonio",
        "commento": "Zeno si interroga sul senso di una frase ambigua che gli è stata rivolta."
      }
    ]
  },
  smargiasso: {
    "spiegazione": "Fanfarone che si vanta di forza e coraggio.",
    "esempi": [
      "Non fare lo smargiasso.",
      "Il solito smargiasso da bar.",
      "Parlava da smargiasso."
    ],
    "sinonimi": "spaccone, gradasso, millantatore",
    "contrari": "modesto",
    "letteratura": [
      {
        "citazione": "Non venir qui a fare lo smargiasso",
        "autore": "Carlo Collodi",
        "opera": "Le avventure di Pinocchio, cap. XXVII",
        "commento": "I compagni avvertono Pinocchio di non fare lo spaccone."
      }
    ]
  },
  sobillare: {
    "spiegazione": "Istigare di nascosto alla ribellione o al malcontento.",
    "esempi": [
      "Sobillò gli operai.",
      "Qualcuno li sobilla.",
      "Sobillare la folla."
    ],
    "sinonimi": "istigare, aizzare, fomentare",
    "contrari": "placare, calmare",
    "letteratura": [
      {
        "citazione": "gli sobillava i fratelli e le sorelle",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte prima, cap. III",
        "commento": "Don Blasco mette i fratelli contro il principe."
      }
    ]
  },
  sornione: {
    "spiegazione": "Chi finge indifferenza o sonnolenza ma osserva e trama.",
    "esempi": [
      "Un gatto sornione.",
      "Sorrise sornione.",
      "Un vecchio sornione."
    ],
    "sinonimi": "furbo, dissimulatore, ipocrita",
    "contrari": "schietto",
    "letteratura": [
      {
        "citazione": "quel vecchio sornione di Fulgenzio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. IX",
        "commento": "Il narratore lavora in cancelleria con l'aiuto di un uomo furbo e coperto."
      }
    ]
  },
  spasmodico: {
    "spiegazione": "Dovuto a spasmo; carico di tensione intensa.",
    "esempi": [
      "Un'attesa spasmodica.",
      "Contrazioni spasmodiche.",
      "La ricerca spasmodica del successo."
    ],
    "sinonimi": "convulso, febbrile",
    "contrari": "rilassato, calmo",
    "letteratura": [
      {
        "citazione": "in un muto sforzo spasmodico",
        "autore": "Antonio Fogazzaro",
        "opera": "Piccolo mondo antico, parte seconda, Ore amare",
        "commento": "Due persone abbracciate cercano di comunicare tutto senza parole."
      }
    ]
  },
  spocchia: {
    "spiegazione": "Boria, aria di superiorità.",
    "esempi": [
      "Quanta spocchia!",
      "Parlava con spocchia.",
      "La spocchia dell'esperto."
    ],
    "sinonimi": "boria, alterigia, sussiego",
    "contrari": "umiltà",
    "letteratura": [
      {
        "citazione": "Quanta spocchia, quanta spocchia!",
        "autore": "Giovanni Pascoli",
        "opera": "Myricae, Nozze",
        "commento": "In una favola in versi le ranocchie gracidano il loro giudizio."
      }
    ]
  },
  spurio: {
    "spiegazione": "Non legittimo; non autentico, mescolato.",
    "esempi": [
      "Un figlio spurio.",
      "Un testo spurio.",
      "Dati spuri."
    ],
    "sinonimi": "illegittimo, apocrifo, falso",
    "contrari": "legittimo, autentico",
    "letteratura": [
      {
        "citazione": "fratello spurio di don Blasco",
        "autore": "Federico De Roberto",
        "opera": "I Viceré, parte seconda, cap. III",
        "commento": "Si rivela che frà Carmelo è un figlio illegittimo della famiglia."
      }
    ]
  },
  sussiego: {
    "spiegazione": "Contegno grave e altezzoso.",
    "esempi": [
      "Rispose con sussiego.",
      "L'aria di sussiego.",
      "Il sussiego dei funzionari."
    ],
    "sinonimi": "alterigia, gravità, boria",
    "contrari": "affabilità",
    "letteratura": [
      {
        "citazione": "l'aristocratico sussiego del signor conte",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. I",
        "commento": "Gli ospiti lusingano con il loro seguito l'aria altera del conte."
      }
    ]
  },
  taccagno: {
    "spiegazione": "Avaro fino alla meschinità.",
    "esempi": [
      "Un padrone taccagno.",
      "Non essere taccagno.",
      "Taccagno com'è, non offrirà nulla."
    ],
    "sinonimi": "tirchio, spilorcio, gretto",
    "contrari": "generoso, prodigo",
    "letteratura": [
      {
        "citazione": "chi era invece taccagno, scroccone o cattivo",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. I",
        "commento": "Si distingue tra chi ha buona indole e chi è meschino e approfittatore."
      }
    ]
  },
  traviare: {
    "spiegazione": "Portare fuori dalla retta via.",
    "esempi": [
      "Le cattive compagnie lo traviarono.",
      "Non lasciarti traviare.",
      "Giovani traviati."
    ],
    "sinonimi": "sviare, corrompere, fuorviare",
    "contrari": "correggere, redimere",
    "letteratura": [
      {
        "citazione": "andare in cerca de' traviati",
        "autore": "Alessandro Manzoni",
        "opera": "I promessi sposi, cap. XIX",
        "commento": "Il padre provinciale dice che il compito dei frati è recuperare chi ha smarrito la via."
      }
    ]
  },
  trepidare: {
    "spiegazione": "Essere in ansia, tremare per timore o attesa.",
    "esempi": [
      "Trepidava per il figlio.",
      "Aspettò trepidando.",
      "Il pubblico trepidava."
    ],
    "sinonimi": "palpitare, temere, stare in ansia",
    "contrari": "tranquillizzarsi",
    "letteratura": [
      {
        "citazione": "trepidava tra il feretro e le bandiere",
        "autore": "Edmondo De Amicis",
        "opera": "Cuore, Gennaio, I funerali di Vittorio Emanuele",
        "commento": "Lo sguardo e l'animo di tutti oscillano commossi durante il funerale del re."
      }
    ]
  },
  tronfio: {
    "spiegazione": "Gonfio di sé, pieno di boria.",
    "esempi": [
      "Camminava tronfio.",
      "Un discorso tronfio.",
      "Tronfio del suo successo."
    ],
    "sinonimi": "borioso, pettoruto, vanaglorioso",
    "contrari": "modesto, dimesso",
    "letteratura": [
      {
        "citazione": "a leggere con voce tronfia e nasale",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XX",
        "commento": "La lettura solenne e nasale ricorda al narratore un personaggio noto."
      }
    ]
  },
  veniale: {
    "spiegazione": "Di colpa leggera, che si può perdonare.",
    "esempi": [
      "Un peccato veniale.",
      "Un errore veniale.",
      "Una veniale distrazione."
    ],
    "sinonimi": "perdonabile, lieve",
    "contrari": "grave, mortale",
    "letteratura": [
      {
        "citazione": "un peccato veniale di Lucilio",
        "autore": "Ippolito Nievo",
        "opera": "Le confessioni di un ottuagenario, cap. XII",
        "commento": "Un'anima rigorosa avrebbe pagato con la vita perfino una piccola colpa altrui."
      }
    ]
  },
  verboso: {
    "spiegazione": "Che usa troppe parole.",
    "esempi": [
      "Un relatore verboso.",
      "Una lettera verbosa.",
      "Era verboso e ripetitivo."
    ],
    "sinonimi": "prolisso, logorroico",
    "contrari": "conciso, laconico",
    "letteratura": [
      {
        "citazione": "mentre, verboso chiacchierone come sempre",
        "autore": "Italo Svevo",
        "opera": "Senilità, cap. IX",
        "commento": "Un personaggio loquace racconta la sua strana calma."
      }
    ]
  },
  zufolare: {
    "spiegazione": "Suonare lo zufolo; fischiettare.",
    "esempi": [
      "Zufolava un motivo.",
      "Se ne andò zufolando.",
      "Il vento zufolava tra le fessure."
    ],
    "sinonimi": "fischiettare, sibilare",
    "contrari": "tacere",
    "letteratura": [
      {
        "citazione": "zufolando un'arietta",
        "autore": "Giovanni Verga",
        "opera": "I Malavoglia, cap. VII",
        "commento": "Don Silvestro arriva con aria indifferente, fischiettando."
      }
    ]
  }
};
