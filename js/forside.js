// -------------- Javascript til forsiden: fylder de tre scroll-rækker med kort -----------------

const favoritterListe = document.getElementById("favoritter-liste");
const anbefaletListe = document.getElementById("anbefalet-liste");
const sidstListe = document.getElementById("sidst-liste");


function spilFraIds(ids) {
    return ids
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean); 
}

function visFavoritter() {
    visKort(
        favoritterListe,
        spilFraIds(hentListe("favoritter")),
        "Du har ingen favoritter endnu. Tryk på hjertet på et spil for at gemme det her."
    );
}


function visAnbefalet() {
    const bedstVurderet = [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    visKort(anbefaletListe, bedstVurderet, "Ingen anbefalinger lige nu.");
}



function tilfaeldigeSpil(antal) {
    const kopi = [...products]; 

    
    for (let i = kopi.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); 
        [kopi[i], kopi[j]] = [kopi[j], kopi[i]];       
    }

    return kopi.slice(0, antal); 
}


function visSidst() {
    visKort(sidstListe, tilfaeldigeSpil(4), "Ingen spil at vise.");
}

visFavoritter();
visAnbefalet();
visSidst();


document.addEventListener("favoritterAendret", visFavoritter);