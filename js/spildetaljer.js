// -------------- Ekstra oplysninger til spilsiden (spil.html) -----------------
// data.js har det, der står på kortene. Her ligger det, der kun vises på spilsiden:
// BGG-rating, sværhedsgrad, venners ratings, forberedelse, regler, ideer og video.

// Samme tre venner bruges på alle spil (de er opdigtede, da der ikke er rigtige brugere)
const vennerStandard = [
    { navn: "Sofie", rating: 4 },
    { navn: "Mikkel", rating: 5 },
    { navn: "Emilie", rating: 2 }
];

// Et objekt hvor nøglen er spillets id fra data.js. spilDetaljer[3] giver fx Matadors detaljer.
// Felter der mangler, bliver bare ikke vist (eller spil.js bruger værdien fra data.js i stedet).

const spilDetaljer = {
    // ===== Partners (id 1) =====
    1: {
        bgg: "5,97",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "I skal være 4 spillere, som spiller sammen 2 og 2.",
            "Hver spiller vælger en farve og får 4 brikker.",
            "Alle placerer deres brikker i deres eget startfelt.",
            "Bland kortene, og læg dem i en bunke med bagsiden opad."
        ],
        regler: [
            "Spillerne skiftes til at trække et kort og følge dets instruktioner.",
            "Kortet fortæller, hvor mange felter du må flytte dine brikker, eller om du skal udføre en særlig handling.",
            "Du skal bruge kortene til at få dine brikker hele vejen rundt på spillepladen og ind i dit målområde.",
            "Hvis du lander på en modstanders brik, bliver den slået hjem til start.",
            "Du og din makker skal hjælpe hinanden med at få alle jeres 8 brikker i mål.",
            "I vinder sammen, når alle jeres brikker er kommet i mål."
        ],
        video: "",   // link til videogennemgang – tomt indtil der er en video
        qr: ""       // sti til QR-kode-billede – tomt betyder at standard-QR'en i HTML'en bruges
    },

    // ===== Bezzerwizzer (id 2) =====
    2: {
        spillere: "2-6",
        tid: "45 min",
        bgg: "6,40",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Spillerne deles op i hold eller spiller hver for sig.",
            "Hvert hold eller hver spiller får en spillebrik og vælger sine kategorier.",
            "Bland spørgsmålskortene, og gør spillebrættet klar."
        ],
        regler: [
            "Spillerne skiftes til at svare på spørgsmål fra forskellige kategorier.",
            "Man får point, når man svarer rigtigt på et spørgsmål.",
            "Man kan bytte rundt på kategorierne for at få spørgsmål, man er bedre til.",
            "Man kan bruge særlige brikker til at udfordre eller stjæle point fra de andre spillere.",
            "Den spiller eller det hold, der først når målet på spillepladen, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Matador (id 3) =====
    3: {
        spillere: "2-6",
        tid: "60+ min",
        bgg: "4,68",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller vælger en spillebrik og placerer den på START.",
            "Bland chance- og prøv lykken-kortene, og læg dem på deres felter.",
            "Vælg en bankør, der holder styr på pengene og ejendommene.",
            "Alle spillere får et startbeløb på 30.000 kroner:<ul><li>2 × 5.000 kr.</li><li>4 × 2.000 kr.</li><li>5 × 1.000 kr.</li><li>5 × 500 kr.</li><li>5 × 200 kr.</li><li>5 × 100 kr.</li><li>5 × 50 kr.</li></ul>"
        ],
        regler: [
            "Spillerne skiftes til at slå med terningerne og rykke rundt på spillepladen.",
            "Hvis du lander på en grund, kan du købe den, hvis den ikke allerede ejes af en anden.",
            "Lander du på en andens grund, skal du betale husleje til ejeren.",
            "Du kan bygge huse og hoteller på dine grunde for at tjene mere i husleje.",
            "Lander du på et chance- eller prøv lykken-felt, skal du trække et kort og følge instruktionen.",
            "Hvis du løber tør for penge og ikke kan betale, risikerer du at gå fallit.",
            "Den sidste spiller, der stadig har penge og ejendomme, vinder spillet."
        ],
        video: "",
        qr: ""
    },

    // ===== Sequence (id 4) =====
    4: {
        spillere: "2-6",
        tid: "30 min",
        bgg: "6,20",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Læg spillepladen på bordet, og bland kortene.",
            "Hver spiller eller hvert hold vælger en farve af brikker.",
            "Del kort ud til alle. Jo flere spillere, jo færre kort på hånden.",
            "Resten af kortene lægges i en bunke, som man trækker fra."
        ],
        regler: [
            "Spil et kort fra din hånd, og læg en af dine brikker på det samme kort på spillepladen.",
            "Træk derefter et nyt kort fra bunken.",
            "Fem af dine brikker på række giver en sequence.",
            "Jokerne virker forskelligt: Dem med to øjne placerer du frit, og dem med ét øje fjerner en modstanders brik.",
            "Det hold, der først får det nødvendige antal sequences, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Alias (id 5) =====
    5: {
        spillere: "2-6",
        tid: "45 min",
        bgg: "5,97",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Del jer op i hold med mindst 2 personer på hvert hold.",
            "Placer spillebrættet, og bland kortene i en bunke.",
            "Find timeglasset frem, så I er klar til at tage tid."
        ],
        regler: [
            "En spiller trækker et kort og skal forklare ordene på kortet uden at sige selve ordene.",
            "Holdkammeraterne skal gætte så mange ord som muligt, inden tiden løber ud.",
            "Man må gerne bruge fagter og beskrivelser, men ikke sige dele af ordet.",
            "Holdet får point for hvert rigtigt gættet ord.",
            "Holdene skiftes til at forklare og gætte.",
            "Det hold, der først når målet på spillebrættet, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Spillekort (id 6) =====
    // Spillekort og terninger har ikke faste regler, så de har "ideer" i stedet for forberedelse og regler
    6: {
        spillere: "2-6",
        tid: "15 min",
        svaerhed: "Let",
        venner: vennerStandard,
        ideer: {
            titel: "Ideer til kortspil",
            punkter: ["500", "Røvhul", "Fisk", "Blackjack", "Poker", "Krig", "Sorteper", "Tunge"]
        },
        video: "",
        qr: ""
    },

    // ===== Terninger (id 7) =====
    7: {
        spillere: "2-6",
        tid: "15 min",
        svaerhed: "Let",
        venner: vennerStandard,
        ideer: {
            titel: "Ideer til terninge spil",
            punkter: ["Yatzy", "Meyer", "Åben meyer", "Snyd", "Gris", "Bokke"]
        },
        video: "",
        qr: ""
    },

    // ===== UNO (id 8) =====
    8: {
        spillere: "2-6",
        tid: "15 min",
        bgg: "5,49",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller får 7 kort.",
            "Resten af kortene lægges i en bunke med bagsiden opad.",
            "Vend det øverste kort, så spillet kan begynde."
        ],
        regler: [
            "Spillerne skiftes til at lægge et kort, der matcher farven eller tallet på det øverste kort.",
            "Hvis du ikke kan lægge et kort, skal du trække et nyt.",
            "Brug specialkort til at springe over, vende spilleretningen eller få andre til at trække kort.",
            "Når du kun har ét kort tilbage, skal du sige UNO!",
            "Den første spiller, der kommer af med alle sine kort, vinder runden."
        ],
        video: "",
        qr: ""
    },

    // ===== Ligretto (id 9) =====
    9: {
        spillere: "2-4",
        tid: "15 min",
        bgg: "6,20",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller vælger et sæt kort i sin egen farve.",
            "Læg 10 kort i en Ligretto-bunke foran dig, og vend det øverste kort.",
            "Resten af kortene holdes på hånden."
        ],
        regler: [
            "Alle spiller samtidig – der er ingen turorden.",
            "Læg kort i midten i stigende rækkefølge fra 1 til 10 i samme farve.",
            "Du må bruge kort fra din Ligretto-bunke, dine håndkort og dine åbne kort foran dig.",
            "Råb LIGRETTO, når du har tømt din Ligretto-bunke.",
            "Der gives point for kortene, der er lagt i midten."
        ],
        video: "",
        qr: ""
    },

    // ===== Flip 7 (id 10) =====
    10: {
        spillere: "2-6",
        tid: "15 min",
        bgg: "7,19",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Bland kortene, og læg dem i en bunke med bagsiden opad.",
            "Alle spillere starter uden kort."
        ],
        regler: [
            "Spillerne skiftes til at trække et kort og vælge, om de vil fortsætte eller stoppe.",
            "Målet er at samle så mange forskellige tal som muligt.",
            "Hvis du trækker et tal, du allerede har, ryger du ud af runden uden point.",
            "Du kan vælge at stoppe og sikre dine point.",
            "Hvis du samler 7 forskellige tal, vinder du automatisk runden.",
            "Spilleren med flest point efter flere runder vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== The Mind (id 11) =====
    11: {
        spillere: "2-6",
        tid: "30 min",
        bgg: "6,70",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Spillerne får hver et antal kort med tal fra 1 til 100.",
            "Kortene holdes skjult for de andre spillere.",
            "Læg kortene med talrækkefølge som fælles mål."
        ],
        regler: [
            "I skal samarbejde om at lægge alle kortene i stigende rækkefølge.",
            "I må ikke fortælle hinanden, hvilke kort I har på hånden.",
            "Der er ingen turorden – I skal selv mærke, hvornår det er jeres tur til at lægge et kort.",
            "Hvis alle kort bliver lagt i den rigtige rækkefølge, klarer I niveauet.",
            "I vinder sammen, hvis I gennemfører alle niveauerne."
        ],
        video: "",
        qr: ""
    },

    // ===== Trivial Pursuit (id 12) =====
    12: {
        spillere: "2-6",
        tid: "60 min",
        bgg: "5,26",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller vælger en spillebrik og placerer den på startfeltet.",
            "Alle spillere får en spillebrik med plads til seks farvede oste.",
            "Bland spørgsmålskortene, og læg dem på spillepladen."
        ],
        regler: [
            "Spillerne skiftes til at slå med terningen og rykke rundt på spillepladen.",
            "Farven på feltet bestemmer, hvilken kategori du skal svare på.",
            "Svarer du rigtigt, får du lov til at fortsætte og får en oste-brik, når du lander på et kategorifelt.",
            "Målet er at samle alle seks oste i forskellige farver.",
            "Når du har samlet alle oste, skal du svare rigtigt på et sidste spørgsmål for at vinde."
        ],
        video: "",
        qr: ""
    },

    // ===== Azul (id 13) =====
    13: {
        spillere: "2-4",
        tid: "30 min",
        bgg: "7,71",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller får en spilleplade.",
            "Læg de farvede brikker i posen.",
            "Placér fabriksskiverne midt på bordet, og fyld dem med farvede brikker."
        ],
        regler: [
            "Spillerne skiftes til at vælge alle brikker af samme farve fra en fabrik.",
            "De resterende brikker fra fabrikken flyttes ind på midten af bordet.",
            "Brikkerne placeres på rækkerne på din spilleplade.",
            "Når en række er fyldt, flyttes en brik over på væggen, hvor du får point.",
            "Du får ekstra point for at samle bestemte mønstre og fuldføre rækker.",
            "Spillet slutter, når en spiller har fyldt en vandret række på sin væg. Spilleren med flest point vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Det dårlige selskab (id 14) =====
    14: {
        spillere: "3-6",
        tid: "45 min",
        bgg: "6,20",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller får et antal hvide svarkort på hånden.",
            "Bland de sorte spørgsmålskort, og læg dem i en bunke.",
            "Vælg en spiller, der starter som dommer."
        ],
        regler: [
            "Dommeren trækker et sort kort og læser spørgsmålet højt.",
            "De andre spillere vælger et hvidt kort fra hånden, som passer bedst eller er sjovest til spørgsmålet.",
            "Dommeren læser svarene op og vælger sit yndlingssvar.",
            "Spilleren med det valgte svar får pointet.",
            "I skiftes til at være dommer.",
            "Spilleren med flest point, når spillet slutter, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Hitster (id 15) =====
    15: {
        spillere: "2-6",
        tid: "30 min",
        bgg: "7,51",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller får et startkort med en sang.",
            "Læg resten af musikkortene i en bunke.",
            "Sørg for, at I kan afspille musikken via Hitster-appen."
        ],
        regler: [
            "En spiller scanner et kort, og sangen bliver afspillet.",
            "Spilleren skal gætte, hvornår sangen er udgivet, og placere kortet det rigtige sted på sin tidslinje.",
            "Man må gerne gætte årstal og diskutere med de andre.",
            "Når kortet vendes, kan man se, om placeringen er rigtig.",
            "Den første spiller, der har 10 sange i den rigtige rækkefølge, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Hint (id 16) =====
    16: {
        spillere: "4-6",
        tid: "45 min",
        bgg: "6,58",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Del jer op i hold.",
            "Læg kortene i en bunke, og find spillebrættet frem.",
            "Hvert hold vælger en spillebrik."
        ],
        regler: [
            "En spiller trækker et kort og skal få sit hold til at gætte et bestemt ord eller en sætning.",
            "Man skal bruge den kategori, der er angivet på kortet, f.eks. tegning, nynnen, tale eller mime.",
            "Man må ikke sige selve ordet, man skal have de andre til at gætte.",
            "Holdet får point, hvis de gætter rigtigt inden for tiden.",
            "Holdene skiftes til at udføre opgaverne.",
            "Det hold, der først når målet, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Codenames (id 17) =====
    17: {
        spillere: "4-6",
        tid: "30 min",
        bgg: "7,5",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Del jer op i to hold: rødt og blåt.",
            "Læg 25 ordkort på bordet i et felt på 5 x 5.",
            "Hvert hold vælger en spymaster, som kender holdets hemmelige ord."
        ],
        regler: [
            "Spymasteren giver et hint bestående af ét ord og et tal.",
            "Holdet skal gætte, hvilke ord på bordet hintet passer til.",
            "Holdet må gætte op til det antal ord, som tallet angiver, plus ét ekstra.",
            "Hvis holdet rammer et forkert ord, går turen videre til det andet hold.",
            "Pas på lejemorderen – rammer I det ord, taber I med det samme.",
            "Det første hold, der finder alle sine hemmelige ord, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Tegn & Gæt (id 18) =====
    18: {
        spillere: "4-6",
        tid: "60 min",
        bgg: "5,85",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Del jer op i hold med mindst 2 personer på hvert hold.",
            "Find papir, blyanter og eventuelt et timeglas frem.",
            "Lav en bunke med ord eller kort, som skal tegnes."
        ],
        regler: [
            "En spiller trækker et ord og skal tegne det, så holdkammeraterne kan gætte det.",
            "Man må ikke tale, skrive bogstaver eller bruge tal i tegningen.",
            "Holdet skal gætte ordet, inden tiden løber ud.",
            "Hvis holdet gætter rigtigt, får det point.",
            "Holdene skiftes til at tegne.",
            "Holdet med flest point eller først til målet vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Catan (id 19) =====
    19: {
        spillere: "3-4",
        tid: "60 min",
        bgg: "7,09",
        svaerhed: "Middel",
        venner: vennerStandard,
        forberedelse: [
            "Saml spillepladen af de sekskantede landskabsbrikker.",
            "Hver spiller vælger en farve og får veje, byer og bosættelser.",
            "Alle placerer deres første bosættelser og veje på spillepladen.",
            "Bland ressourcekortene, og læg udviklingskortene ved siden af spillepladen."
        ],
        regler: [
            "Spillerne skiftes til at slå med to terninger.",
            "Tallet bestemmer, hvilke landskaber der producerer ressourcer som træ, sten, ler, korn og får.",
            "Du bruger ressourcerne til at bygge veje, bosættelser og byer.",
            "Du kan bytte ressourcer med andre spillere eller banken.",
            "Du får point for bosættelser, byer og særlige bonusser.",
            "Den første spiller, der når 10 point, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Skak (id 20) =====
    20: {
        spillere: "2",
        tid: "30 min",
        bgg: "7,11",
        svaerhed: "Svær",
        venner: vennerStandard,
        forberedelse: [
            "Skak spilles af 2 personer.",
            "Hver spiller vælger enten de hvide eller sorte brikker.",
            "Stil alle 16 brikker op på hver sin side af skakbrættet.",
            "De hvide brikker starter altid spillet."
        ],
        regler: [
            "Spillerne skiftes til at flytte én brik ad gangen.",
            "Hver brik har sine egne regler for, hvordan den må flytte sig.",
            "Du kan slå modstanderens brikker ved at flytte ind på deres felt.",
            "Målet er at sætte modstanderens konge i skakmat, så den ikke kan undslippe.",
            "Den spiller, der først sætter modstanderens konge i skakmat, vinder."
        ],
        video: "",
        qr: ""
    },

    // ===== Skip-Bo (id 21) =====
    21: {
        spillere: "2-6",
        tid: "30 min",
        bgg: "5,67",
        svaerhed: "Let",
        venner: vennerStandard,
        forberedelse: [
            "Hver spiller får en bunke med 30 kort med bagsiden opad.",
            "Hver spiller vender det øverste kort i sin bunke.",
            "Resten af kortene placeres i en fælles trækbunke."
        ],
        regler: [
            "Målet er at komme af med alle kortene i sin egen bunke.",
            "Spillerne skiftes til at trække kort og bygge bunker i rækkefølge fra 1 til 12.",
            "Du må bruge kort fra din egen bunke, dine håndkort eller dine egne aflæggerbunker.",
            "Skip-Bo-kort fungerer som jokere og kan bruges som alle tal.",
            "Den første spiller, der får tømt sin egen bunke, vinder."
        ],
        video: "",
        qr: ""
    }
};
