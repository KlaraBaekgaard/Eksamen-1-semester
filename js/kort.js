// -------------- Fælles kode til kort, favoritter og dialogboks -----------------
// Bruges af BÅDE forsiden (index.html) og spiloversigten (spiloversigt.html).

// ===== 1) Gem og hent lister i browserens localStorage =====
// localStorage kan kun gemme tekst. Derfor laver vi en liste om til tekst (JSON.stringify),
// når vi gemmer, og tilbage til en liste (JSON.parse), når vi henter.
function hentListe(noegle) {
    try {
        return JSON.parse(localStorage.getItem(noegle)) || [];
    } catch {
        return []; // hvis noget går galt, starter vi bare med en tom liste
    }
}

function gemListe(noegle, liste) {
    localStorage.setItem(noegle, JSON.stringify(liste));
}

// ===== 2) Favoritter og "sidst set" =====
// Tilføjer spillet til favoritter, hvis det ikke er der, ellers fjernes det.
// Returnerer true, hvis spillet nu ER en favorit.
function skiftFavorit(id) {
    const favoritter = hentListe("favoritter");
    const erFavorit = favoritter.includes(id);
    const nyListe = erFavorit
        ? favoritter.filter((f) => f !== id) // fjern id'et
        : [...favoritter, id];               // tilføj id'et bagerst
    gemListe("favoritter", nyListe);
    return !erFavorit;
}

// Gemmer de 6 sidst åbnede spil, det nyeste forrest
function tilfoejSidstSet(id) {
    const liste = hentListe("sidstSet").filter((s) => s !== id); // fjern evt. dublet
    liste.unshift(id);                                           // sæt forrest
    gemListe("sidstSet", liste.slice(0, 6));                     // behold kun 6
}

// ===== 3) Selve kortet =====
// Laver stjernerne (fx ★★★★☆) med en tekst til skærmlæsere (bruges i dialogen)
function lavStjerner(rating) {
    const stjerner = "★".repeat(rating) + "☆".repeat(5 - rating);
    return `<span role="img" aria-label="Vurdering: ${rating} ud af 5">${stjerner}</span>`;
}

// Laver HTML-teksten til ÉT kort (ét <li> med et <article> indeni)
function lavKort(product) {
    const erFavorit = hentListe("favoritter").includes(product.id);
    const antalSpillere = product.spillere.replace(" per.", ""); // "2-8 per." bliver til "2-8"

    return `
        <li>
            <article class="kort">
                <img src="${product.image}" alt="${product.title}" class="kort-billede" loading="lazy">
                <p class="kort-kategori">${product.category}</p>
                <h3 class="kort-titel">
                    <button type="button" class="kort-knap" data-id="${product.id}">${product.title}</button>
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
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </button>
                </footer>
            </article>
        </li>
    `;
}

// Viser en liste af spil som kort inde i en <ul>. Er listen tom, vises en besked i stedet.
function visKort(container, liste, tomTekst) {
    if (liste.length === 0) {
        container.innerHTML = `<li class="no-products">${tomTekst}</li>`;
        return;
    }
    container.innerHTML = liste.map(lavKort).join("");
}

// ===== 4) Dialogboksen =====
const dialog = document.getElementById("product-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogMinutter = document.getElementById("dialog-minutter");
const dialogCategory = document.getElementById("dialog-category");
const dialogRating = document.getElementById("dialog-rating");

function visSpilDialog(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    dialogImage.src = product.image;
    dialogImage.alt = product.title;
    dialogTitle.textContent = product.title;
    dialogDescription.textContent = product.description;
    dialogMinutter.textContent = product.minutter + " minutter";
    dialogCategory.textContent = product.category;
    dialogRating.innerHTML = lavStjerner(product.rating);

    tilfoejSidstSet(id); // husk, at spillet er set (bruges til "Du spillede sidst")
    dialog.showModal();
}

// Klik på baggrunden uden for dialogen lukker den
dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
});

// ===== 5) Klik på kort og hjerter =====
// ÉN lytter til hele siden (event delegation). Den virker også på kort, der først bliver
// lavet senere af JavaScript.
document.addEventListener("click", (e) => {
    // Klik på kortet (den usynlige knap, der dækker hele kortet) => åbn dialog
    const kortKnap = e.target.closest(".kort-knap");
    if (kortKnap) {
        visSpilDialog(Number(kortKnap.dataset.id));
        return;
    }

    // Klik på hjertet => skift favorit
    const hjerteKnap = e.target.closest(".favorit-knap");
    if (hjerteKnap) {
        const id = Number(hjerteKnap.dataset.id);
        const erFavorit = skiftFavorit(id);

        // Samme spil kan stå flere steder på forsiden, så alle dets hjerter opdateres
        document.querySelectorAll(`.favorit-knap[data-id="${id}"]`).forEach((knap) => {
            knap.setAttribute("aria-pressed", erFavorit);
        });

        // "Råb" til resten af siden, at favoritterne er ændret (forsiden lytter til dette)
        document.dispatchEvent(new CustomEvent("favoritterAendret"));
    }
});