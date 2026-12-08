// -------------- Javascript til forsiden: fylder de tre scroll-rækker med kort -----------------

const favoritterListe = document.getElementById("favoritter-liste");
const anbefaletListe = document.getElementById("anbefalet-liste");
const sidstListe = document.getElementById("sidst-liste");


// Laver en liste af id'er om til en liste af spil fra data.js.
// filter(Boolean) fjerner id'er, der ikke findes (find giver så undefined)
function spilFraIds(ids) {
    return ids
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean);
}

// Række 1: brugerens favoritter (gemt i localStorage)
function visFavoritter() {
    visKort(
        favoritterListe,
        spilFraIds(hentListe("favoritter")),
        "Du har ingen favoritter endnu. Tryk på hjertet på et spil for at gemme det her."
    );
}


// Række 2: de 6 spil med højest rating.
// [...products] laver en kopi, så sort() ikke ændrer rækkefølgen i den originale liste
function visAnbefalet() {
    const bedstVurderet = [...products]
        .sort((a, b) => b.rating - a.rating)   // højeste rating først
        .slice(0, 6);                          // tag de første 6
    visKort(anbefaletListe, bedstVurderet, "Ingen anbefalinger lige nu.");
}



// Giver et antal tilfældige spil
function tilfaeldigeSpil(antal) {
    const kopi = [...products];

    // Blander kopien (Fisher-Yates-metoden): går baglæns gennem listen
    // og bytter hvert spil med et tilfældigt spil foran det
    for (let i = kopi.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));   // tilfældigt tal fra 0 til i
        [kopi[i], kopi[j]] = [kopi[j], kopi[i]];         // bytter de to spil om
    }

    return kopi.slice(0, antal);   // tager de første fra den blandede liste
}


// Række 3: "Du spillede sidst" – 4 tilfældige spil, da siden ikke ved, hvad man rigtigt har spillet
function visSidst() {
    visKort(sidstListe, tilfaeldigeSpil(4), "Ingen spil at vise.");
}

// Fylder alle tre rækker, når siden indlæses
visFavoritter();
visAnbefalet();
visSidst();


// Når et hjerte trykkes (kort.js sender "favoritterAendret"), opdateres favoritrækken med det samme
document.addEventListener("favoritterAendret", visFavoritter);
