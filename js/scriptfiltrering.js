// -------------- Javascript til søgning, filtrering og sortering -----------------


const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("predefined-search");
const filterForm = document.getElementById("filter-form")


// Spilletids-checkboksenes value peger på et interval [fra, til] i minutter.
// Infinity betyder "uendeligt", altså ingen øvre grænse
const tidsIntervaller = {
    "15": [0, 15],
    "30": [16, 30],
    "45": [31, 45],
    "60": [46, 60],
    over60: [61, Infinity],
};


// En sorteringsfunktion for hver værdi i dropdown'en.
// sort() bytter om på to spil, hvis funktionen giver et tal over 0
const sorteringer = {
    populaere: (a, b) => b.rating - a.rating,                        // højeste rating først
    "minutter-stigende": (a, b) => a.minutter - b.minutter,          // korteste først
    "minutter-faldende": (a, b) => b.minutter - a.minutter,          // længste først
    alfabetisk: (a, b) => a.title.localeCompare(b.title, "da"),      // A-Å med danske regler (æ, ø, å til sidst)
};


// Trækker tallene ud af fx "2-6 per." → [2, 6] eller "4 per." → [4, 4].
// /\d+/g er et regulært udtryk, der finder alle tal i teksten
function spillerInterval(tekst) {
    const [min, max] = tekst.match(/\d+/g).map(Number);
    return [min, max ?? min]; // står der kun ét tal, er mindst og højst det samme
}


// Giver value fra alle afkrydsede checkbokse med et bestemt name, fx ["kortspil", "quizspil"]
function valgteVaerdier(name) {
    return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(
        (felt) => felt.value
    );
}

function filtrerProdukter() {

    // 1. Henter hvad brugeren har skrevet og krydset af
    const soegetekst = searchInput.value.toLowerCase().trim();
    const kategorier = valgteVaerdier("category");
    const tider = valgteVaerdier("minutter");
    const spillere = valgteVaerdier("player").map(Number);


    // 2. Beholder kun de spil, der passer til ALLE valg.
    // Er der intet valgt i en gruppe (length === 0), passer alle spil til den gruppe
    const resultat = products.filter((p) => {
        // Søgeteksten skal findes i titel, beskrivelse eller kategori
        const matcherSoeg =
            !soegetekst ||
            [p.title, p.description, p.category].some((tekst) =>
                tekst.toLowerCase().includes(soegetekst)
            );

        const matcherKategori =
            kategorier.length === 0 || kategorier.includes(p.category);

        // Spilletiden skal ligge inden for mindst ét af de valgte intervaller
        const matcherTid =
            tider.length === 0 ||
            tider.some((valg) => {
                const [fra, til] = tidsIntervaller[valg];
                return p.minutter >= fra && p.minutter <= til;
            });


        // Mindst ét af de valgte antal spillere skal ligge inden for spillets interval
        const [minSpillere, maxSpillere] = spillerInterval(p.spillere);
        const matcherSpillere =
            spillere.length === 0 ||
            spillere.some((antal) => antal >= minSpillere && antal <= maxSpillere);


        return (
            matcherSoeg &&
            matcherKategori &&
            matcherTid &&
            matcherSpillere
        );
    });


    // 3. Sorterer resultatet, hvis der er valgt en sortering
    const sorter = sorteringer[sortSelect.value];
    if (sorter) {
        resultat.sort(sorter);
    }


    // 4. Viser kortene (funktionen ligger i scriptui.js)
    displayProducts(resultat);
}


// Søgningen opdateres for hvert bogstav, og sorteringen når man vælger i dropdown'en
searchInput.addEventListener("input", filtrerProdukter);
sortSelect.addEventListener("change", filtrerProdukter);


// "Vis Produkter": filtrerer og lukker panelet
filterForm.addEventListener("submit", (e) => {
    e.preventDefault(); // forhindrer, at siden genindlæses
    filtrerProdukter();
    closeFilterPanel();
});


// "Nulstil": setTimeout venter, til browseren har fjernet fluebenene, før der filtreres igen
filterForm.addEventListener("reset", () => setTimeout(filtrerProdukter));


// Kommer man fra søgefeltet på forsiden (spiloversigt.html?soeg=uno), søges der med det samme
const soegFraForside = new URLSearchParams(location.search).get("soeg");
if (soegFraForside) {
    searchInput.value = soegFraForside;
    filtrerProdukter();
}

// Kommer man fra en kategori-knap (spiloversigt.html?kategori=kortspil), krydses den kategori af
const kategoriFraAdresse = new URLSearchParams(location.search).get("kategori");

if (kategoriFraAdresse) {
    const felt = document.querySelector(`input[name="category"][value="${kategoriFraAdresse}"]`);
    if (felt) {
        felt.checked = true;
        filtrerProdukter();
    }
}
