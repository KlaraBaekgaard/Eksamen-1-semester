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

// "Du spillede sidst" = de spil, man sidst har åbnet
function visSidst() {
    visKort(
        sidstListe,
        spilFraIds(hentListe("sidstSet")),
        "Du har ikke kigget på nogen spil endnu."
    );
}

visFavoritter();
visAnbefalet();
visSidst();

// Når et hjerte trykkes (kort.js "råber"), opdateres favorit-rækken med det samme
document.addEventListener("favoritterAendret", visFavoritter);