// -------------- Fælles kode til kort, favoritter og dialogboks -----------------
// Bruges af BÅDE forsiden (index.html) og spiloversigten (spiloversigt.html).

function hentListe(noegle) {
    try {
        return JSON.parse(localStorage.getItem(noegle)) || [];
    } catch {
        return []; 
    }
}

function gemListe(noegle, liste) {
    localStorage.setItem(noegle, JSON.stringify(liste));
}


function skiftFavorit(id) {
    const favoritter = hentListe("favoritter");
    const erFavorit = favoritter.includes(id);
    const nyListe = erFavorit
        ? favoritter.filter((f) => f !== id) // fjern id'et
        : [...favoritter, id];               // tilføj id'et bagerst
    gemListe("favoritter", nyListe);
    return !erFavorit;
}



function lavStjerner(rating) {
    const stjerner = "★".repeat(rating) + "☆".repeat(5 - rating);
    return `<span role="img" aria-label="Vurdering: ${rating} ud af 5">${stjerner}</span>`;
}


function lavKort(product) {
    const erFavorit = hentListe("favoritter").includes(product.id);
    const antalSpillere = product.spillere.replace(" per.", ""); 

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


function visKort(container, liste, tomTekst) {
    if (liste.length === 0) {
        container.innerHTML = `<li class="no-products">${tomTekst}</li>`;
        return;
    }
    container.innerHTML = liste.map(lavKort).join("");
}

document.addEventListener("click", (e) => {
    const hjerteKnap = e.target.closest(".favorit-knap");
    if (hjerteKnap) {
        const id = Number(hjerteKnap.dataset.id);
        const erFavorit = skiftFavorit(id);

        document.querySelectorAll(`.favorit-knap[data-id="${id}"]`).forEach((knap) => {
            knap.setAttribute("aria-pressed", erFavorit);
        });

        document.dispatchEvent(new CustomEvent("favoritterAendret"));
    }
});