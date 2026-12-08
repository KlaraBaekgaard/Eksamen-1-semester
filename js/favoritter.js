// -------------- Javascript til favoritsiden (favoritter.html) -----------------

const favoritListe = document.getElementById("favoritter-liste");

function visFavoritSide() {
    // Henter de gemte favorit-id'er fra localStorage (funktionen ligger i kort.js)
    const ids = hentListe("favoritter");

    // Laver hvert id om til det rigtige spil fra data.js.
    // filter(Boolean) fjerner id'er, der ikke findes længere
    const spil = ids
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean);

    // Viser kortene – eller teksten nederst, hvis der ingen favoritter er
    visKort(
        favoritListe,
        spil,
        "Du har ikke valgt nogen favoritter endnu. Tryk på hjertet på et spil for at gemme det her."
    );
}

// Viser favoritterne, når siden indlæses
visFavoritSide();

// Når man fjerner et hjerte (kort.js sender beskeden "favoritterAendret"), tegnes listen igen,
// så spillet forsvinder fra siden med det samme
document.addEventListener("favoritterAendret", visFavoritSide);
