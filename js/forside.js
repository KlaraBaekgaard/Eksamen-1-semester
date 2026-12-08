// -------------- Fælles kode til kort og favoritter -----------------
// Bruges af forsiden, spiloversigten, spilsiden og favoritsiden.

// Henter en liste fra localStorage. localStorage kan kun gemme tekst,
// så JSON.parse laver teksten om til et array igen. Findes der intet, fås en tom liste
function hentListe(noegle) {
    try {
        return JSON.parse(localStorage.getItem(noegle)) || [];
    } catch {
        return [];   // hvis det gemte er ødelagt, starter vi forfra med en tom liste
    }
}

// Gemmer en liste i localStorage. JSON.stringify laver arrayet om til tekst
function gemListe(noegle, liste) {
    localStorage.setItem(noegle, JSON.stringify(liste));
}


// Tilføjer eller fjerner et spil fra favoritterne og giver true tilbage, hvis det nu ER favorit
function skiftFavorit(id) {
    const favoritter = hentListe("favoritter");
    const erFavorit = favoritter.includes(id);
    const nyListe = erFavorit
        ? favoritter.filter((f) => f !== id) // fjern id'et
        : [...favoritter, id];               // tilføj id'et bagerst
    gemListe("favoritter", nyListe);
    return !erFavorit;
}



// Laver stjerner som HTML. role="img" og aria-label gør at skærmlæsere læser "Vurdering: 4 ud af 5"
// i stedet for at læse hvert stjernetegn op
function lavStjerner(rating) {
    const stjerner = "★".repeat(rating) + "☆".repeat(5 - rating);
    return `<span role="img" aria-label="Vurdering: ${rating} ud af 5">${stjerner}</span>`;
}


// Laver HTML'en til ét spilkort. ${...} sætter spillets data ind i teksten
function lavKort(product) {
    const erFavorit = hentListe("favoritter").includes(product.id);
    const antalSpillere = product.spillere.replace(" per.", "");   // "2-6 per." → "2-6"

    // loading="lazy" gør at billedet først hentes, når kortet er tæt på at blive vist.
    // Linket til spil.html?id=... sender spillets id videre til spilsiden
    return `
        <li>
            <article class="kort">
                <img src="${product.image}" alt="${product.title}" class="kort-billede" loading="lazy">
                <p class="kort-kategori">${product.category}</p>
                <h3 class="kort-titel">
                    <a href="spil.html?id=${product.id}" class="kort-knap">${product.title}</a>
                </h3>
                <footer class="kort-bund">
                    <ul class="kort-tags">
                        <li class="kort-tag">
                            <img src="../spilkort_ui/antal_spillere_ikon.svg" alt="Antal spillere:"> ${antalSpillere}
                        </li>
                        <li class="kort-tag">
                            <img src="../spilkort_ui/tid_ikon.svg" alt="Spilletid:"> ${product.minutter} min
                        </li>
                    </ul>
                    <button type="button" class="favorit-knap" data-id="${product.id}"
                        aria-pressed="${erFavorit}" aria-label="Gem ${product.title} som favorit">
                        <span class="hjerte" aria-hidden="true"></span>
                    </button>
                </footer>
            </article>
        </li>
    `;
}


// Viser en liste af spil som kort i en container (fx en <ul>).
// Er listen tom, vises tomTekst i stedet
function visKort(container, liste, tomTekst) {
    if (liste.length === 0) {
        container.innerHTML = `<li class="no-products">${tomTekst}</li>`;
        return;
    }
    // map laver HTML til hvert spil, join("") sætter det hele sammen til én tekst
    container.innerHTML = liste.map(lavKort).join("");
}

// Én fælles klik-lytter på hele siden (event delegation).
// Den virker også på kort, der først bliver lavet senere, fx efter en filtrering
document.addEventListener("click", (e) => {
    // closest finder den nærmeste .favorit-knap – også hvis man klikkede på hjertet inde i knappen
    const hjerteKnap = e.target.closest(".favorit-knap");
    if (hjerteKnap) {
        const id = Number(hjerteKnap.dataset.id);
        const erFavorit = skiftFavorit(id);

        // Opdaterer ALLE hjerter for det spil (samme spil kan stå flere steder på forsiden)
        document.querySelectorAll(`.favorit-knap[data-id="${id}"]`).forEach((knap) => {
            knap.setAttribute("aria-pressed", erFavorit);
        });

        // Sender en egen besked ud, så forside.js og favoritter.js kan opdatere deres lister
        document.dispatchEvent(new CustomEvent("favoritterAendret"));
    }
});
