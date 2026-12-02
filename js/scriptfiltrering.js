// -------------- Javascript til søgning, filtrering og sortering -----------------

// DOM elementer (hentes én gang)
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("predefined-search");
const filterForm = document.getElementById("filter-form");
const minMinutterInput = document.getElementById("min-minutter"); // SLETTES sammen med min/max-gruppen i HTML
const maxMinutterInput = document.getElementById("max-minutter"); // SLETTES sammen med min/max-gruppen i HTML

// Hvert spilletid-valg = [fra, til] (begge tal er med)
// Nøglerne svarer til value på checkboksene i HTML
const tidsIntervaller = {
    "15": [0, 15],
    "30": [16, 30],
    "45": [31, 45],
    "60": [46, 60],
    over60: [61, Infinity],
};

// Hver sorteringsmulighed = en sammenligningsfunktion
const sorteringer = {
    populaere: (a, b) => b.rating - a.rating,
    "minutter-stigende": (a, b) => a.minutter - b.minutter,
    "minutter-faldende": (a, b) => b.minutter - a.minutter,
};

// Henter værdierne fra alle afkrydsede felter med et bestemt name
function valgteVaerdier(name) {
    return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(
        (felt) => felt.value
    );
}

function filtrerProdukter() {
    // 1) Læs alle valg fra brugerfladen
    const soegetekst = searchInput.value.toLowerCase().trim();
    const kategorier = valgteVaerdier("category");
    const tider = valgteVaerdier("minutter");
    const spillere = valgteVaerdier("player");
    const minRating =
        Number(document.querySelector('input[name="rating"]:checked')?.value) || 0;
    const minMinutter = parseFloat(minMinutterInput.value); // SLETTES (se ovenfor)
    const maxMinutter = parseFloat(maxMinutterInput.value); // SLETTES (se ovenfor)

    // 2) Filtrer: inden for en gruppe = ELLER, mellem grupper = OG
    // En tom gruppe (intet afkrydset) betyder "ingen begrænsning"
    const resultat = products.filter((p) => {
        const matcherSoeg =
            !soegetekst ||
            [p.title, p.description, p.category].some((tekst) =>
                tekst.toLowerCase().includes(soegetekst)
            );

        const matcherKategori =
            kategorier.length === 0 || kategorier.includes(p.category);

        const matcherTid =
            tider.length === 0 ||
            tider.some((valg) => {
                const [fra, til] = tidsIntervaller[valg];
                return p.minutter >= fra && p.minutter <= til;
            });

        // Spillet vises, hvis BLOT ÉN af dets player-værdier matcher et valgt felt
        const matcherSpillere =
            spillere.length === 0 || p.player.some((s) => spillere.includes(s));

        const matcherRating = p.rating >= minRating;

        // SLETTES (se ovenfor)
        const matcherMin = isNaN(minMinutter) || p.minutter >= minMinutter;
        const matcherMax = isNaN(maxMinutter) || p.minutter <= maxMinutter;

        return (
            matcherSoeg &&
            matcherKategori &&
            matcherTid &&
            matcherSpillere &&
            matcherRating &&
            matcherMin &&
            matcherMax
        );
    });

    // 3) Sorter (filter() har lavet en ny liste, så "products" ændres ikke)
    const sorter = sorteringer[sortSelect.value];
    if (sorter) {
        resultat.sort(sorter);
    }

    // 4) Vis resultatet
    displayProducts(resultat);
}

//-------Eventlisteners------//
searchInput.addEventListener("input", filtrerProdukter);
sortSelect.addEventListener("change", filtrerProdukter);

// "Vis Produkter" er en submit-knap i en formular (virker også med Enter-tasten)
filterForm.addEventListener("submit", (e) => {
    e.preventDefault(); // forhindrer, at siden genindlæses
    filtrerProdukter();
    closeFilterPanel();
});

// "Nulstil" rydder felterne. Reset sker FØR felterne er ryddet, derfor setTimeout
filterForm.addEventListener("reset", () => setTimeout(filtrerProdukter));

// Hvis man kom fra forsiden med en søgning (spiloversigt.html?soeg=uno),
// så udfyld søgefeltet og vis resultatet med det samme
const soegFraForside = new URLSearchParams(location.search).get("soeg");
if (soegFraForside) {
    searchInput.value = soegFraForside;
    filtrerProdukter();
}