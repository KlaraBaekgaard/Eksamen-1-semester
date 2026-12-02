// -------------- Javascript til håndtering af filtreringspanel -----------------
// -------------- og visning af produkt-kort og dialogboks.     -----------------

// DOM elementer (hentes én gang)
const filterPanel = document.getElementById("filter-panel");
const overlay = document.getElementById("overlay");
const filterToggle = document.getElementById("filter-toggle");
const closeFilter = document.getElementById("close-filter");
const productsContainer = document.getElementById("products-container");

const dialog = document.getElementById("product-dialog");
const dialogImage = document.getElementById("dialog-image");
const dialogTitle = document.getElementById("dialog-title");
const dialogDescription = document.getElementById("dialog-description");
const dialogMinutter = document.getElementById("dialog-minutter");
const dialogCategory = document.getElementById("dialog-category");
const dialogRating = document.getElementById("dialog-rating");

// Laver stjernerne (fx ★★★★☆) med en tekst til skærmlæsere
function lavStjerner(rating) {
    const stjerner = "★".repeat(rating) + "☆".repeat(5 - rating);
    return `<span role="img" aria-label="Vurdering: ${rating} ud af 5">${stjerner}</span>`;
}

// Viser en liste af produkter som kort
function displayProducts(productsToDisplay) {
    if (productsToDisplay.length === 0) {
        productsContainer.innerHTML =
            '<p class="no-products">Ingen produkter fundet. Prøv at justere dine filtre.</p>';
        return;
    }

    // Alle kort bygges som tekst og sættes ind i ét hug
    productsContainer.innerHTML = productsToDisplay
        .map(
            (product) => `
        <article class="product-card">
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>

                <ul class="game-tags">
                    <li class="tag">
                        <img src="../spilkort_ui/kategori_ikon.svg" alt="">
                        ${product.category}
                    </li>
                    <li class="tag">
                        <img src="../spilkort_ui/tid_ikon.svg" alt="">
                        ${product.minutter} min
                    </li>
                    <li class="tag">
                        <img src="../spilkort_ui/antal_spillere_ikon.svg" alt="">
                        ${product.spillere}
                    </li>
                </ul>

                <p class="product-description">${product.description}</p>
                <p class="product-rating">${lavStjerner(product.rating)}</p>
                <button type="button" class="product-button" data-id="${product.id}">Vis mere</button>
            </div>
        </article>
    `
        )
        .join("");
}

// Åbner dialogen og udfylder felterne med det valgte produkt
function showProductDialog(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    dialogImage.src = product.image;
    dialogImage.alt = product.title;
    dialogTitle.textContent = product.title;
    dialogDescription.textContent = product.description;
    dialogMinutter.textContent = product.minutter + " minutter";
    dialogCategory.textContent = product.category;
    dialogRating.innerHTML = lavStjerner(product.rating);

    dialog.showModal(); // åbner som modal med baggrundsdæmpning
}

// Én eventlistener til alle "Vis mere"-knapper (event delegation)
productsContainer.addEventListener("click", (e) => {
    const knap = e.target.closest(".product-button");
    if (knap) {
        showProductDialog(Number(knap.dataset.id));
    }
});

// Klik på baggrunden uden for dialogen lukker den
// (Luk-knappen i dialogen lukker via <form method="dialog"> i HTML)
dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
});

// Åbn/luk filterpanel – al logik samlet ét sted
function setFilterPanel(open) {
    filterPanel.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
    filterToggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "auto";

    // Fokus følger med, så tastaturbrugere ikke "mister" markøren
    (open ? closeFilter : filterToggle).focus();
}

function closeFilterPanel() {
    setFilterPanel(false);
}

// Event listeners til håndtering af brugergrænseflade
filterToggle.addEventListener("click", () => {
    setFilterPanel(!filterPanel.classList.contains("active"));
});
closeFilter.addEventListener("click", closeFilterPanel);
overlay.addEventListener("click", closeFilterPanel);

// Luk filterpanel med Escape-tasten
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && filterPanel.classList.contains("active")) {
        closeFilterPanel();
    }
});

// Initial visning (scripts ligger nederst i HTML, så elementerne findes allerede)
displayProducts(products);
