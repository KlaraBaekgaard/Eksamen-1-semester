const favoritListe = document.getElementById("favoritter-liste");

function visFavoritSide() {
    const ids = hentListe("favoritter");
    const spil = ids
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean);

    visKort(
        favoritListe,
        spil,
        "Du har ikke valgt nogen favoritter endnu. Tryk på hjertet på et spil for at gemme det her."
    );
}

visFavoritSide();

document.addEventListener("favoritterAendret", visFavoritSide);