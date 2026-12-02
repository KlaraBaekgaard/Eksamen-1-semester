// -------------- Javascript til forsiden: fylder de tre scroll-rækker med kort -----------------

const favoritterListe = document.getElementById("favoritter-liste");
const anbefaletListe = document.getElementById("anbefalet-liste");
const sidstListe = document.getElementById("sidst-liste");

// Laver en liste af spil ud fra en liste af id-numre (fx [3, 7, 1])
function spilFraIds(ids) {
    return ids
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean); // fjerner tomme pladser, hvis et id ikke findes
}

function visFavoritter() {
    visKort(
        favoritterListe,
        spilFraIds(hentListe("favoritter")),
        "Du har ingen favoritter endnu. Tryk på hjertet på et spil for at gemme det her."
    );
}

// "Anbefalet" = de 6 bedst vurderede spil
function visAnbefalet() {
    const bedstVurderet = [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    visKort(anbefaletListe, bedstVurderet, "Ingen anbefalinger lige nu.");
}


// Vælger et antal tilfældige spil. Det er som at blande et spil kort og tage de øverste.
function tilfaeldigeSpil(antal) {
    const kopi = [...products]; // en kopi, så den oprindelige liste ikke bliver rodet rundt i

    // Gå bagfra gennem listen, og byt hvert spil med et tilfældigt spil foran det
    for (let i = kopi.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); // et tilfældigt tal mellem 0 og i
        [kopi[i], kopi[j]] = [kopi[j], kopi[i]];       // bytter plads på de to spil
    }

    return kopi.slice(0, antal); // tag de første 'antal' spil
}

// "Du spillede sidst" = 4 tilfældige spil (bare for at give indtryk af, at man har spillet her før)
function visSidst() {
    visKort(sidstListe, tilfaeldigeSpil(4), "Ingen spil at vise.");
}

visFavoritter();
visAnbefalet();
visSidst();

// Når et hjerte trykkes (kort.js "råber"), opdateres favorit-rækken med det samme
document.addEventListener("favoritterAendret", visFavoritter);