// -------------- Javascript til søgning, filtrering og sortering -----------------


const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("predefined-search");
const filterForm = document.getElementById("filter-form");
const minMinutterInput = document.getElementById("min-minutter"); 
const maxMinutterInput = document.getElementById("max-minutter"); 



const tidsIntervaller = {
    "15": [0, 15],
    "30": [16, 30],
    "45": [31, 45],
    "60": [46, 60],
    over60: [61, Infinity],
};


const sorteringer = {
    populaere: (a, b) => b.rating - a.rating,
    "minutter-stigende": (a, b) => a.minutter - b.minutter,
    "minutter-faldende": (a, b) => b.minutter - a.minutter,
};


function valgteVaerdier(name) {
    return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(
        (felt) => felt.value
    );
}

function filtrerProdukter() {
    
    const soegetekst = searchInput.value.toLowerCase().trim();
    const kategorier = valgteVaerdier("category");
    const tider = valgteVaerdier("minutter");
    const spillere = valgteVaerdier("player");
    const minRating =
        Number(document.querySelector('input[name="rating"]:checked')?.value) || 0;
    const minMinutter = parseFloat(minMinutterInput.value); 
    const maxMinutter = parseFloat(maxMinutterInput.value); 

    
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

        
        const matcherSpillere =
            spillere.length === 0 || p.player.some((s) => spillere.includes(s));

        const matcherRating = p.rating >= minRating;

        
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

    
    const sorter = sorteringer[sortSelect.value];
    if (sorter) {
        resultat.sort(sorter);
    }

   
    displayProducts(resultat);
}


searchInput.addEventListener("input", filtrerProdukter);
sortSelect.addEventListener("change", filtrerProdukter);


filterForm.addEventListener("submit", (e) => {
    e.preventDefault(); // forhindrer, at siden genindlæses
    filtrerProdukter();
    closeFilterPanel();
});


filterForm.addEventListener("reset", () => setTimeout(filtrerProdukter));


const soegFraForside = new URLSearchParams(location.search).get("soeg");
if (soegFraForside) {
    searchInput.value = soegFraForside;
    filtrerProdukter();
}