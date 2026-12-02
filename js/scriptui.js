// -------------- Filterpanelet (åbn/luk) og visning af kort på spiloversigten -----------------
// Kortenes udseende og dialogboksen ligger i kort.js, så forsiden kan bruge dem også.

// DOM elementer (hentes én gang)
const filterPanel = document.getElementById("filter-panel");
const overlay = document.getElementById("overlay");
const filterToggle = document.getElementById("filter-toggle");
const closeFilter = document.getElementById("close-filter");
const productsContainer = document.getElementById("products-container");

// scriptfiltrering.js kalder denne funktion med de spil, der skal vises
function displayProducts(productsToDisplay) {
    visKort(
        productsContainer,
        productsToDisplay,
        "Ingen produkter fundet. Prøv at justere dine filtre."
    );
}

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

// Initial visning
displayProducts(products);