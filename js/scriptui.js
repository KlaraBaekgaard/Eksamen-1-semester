// -------------- Filterpanelet (åbn/luk) og visning af kort på spiloversigten -----------------
// Kortenes udseende ligger i kort.js, så de andre sider kan bruge det også.


const filterPanel = document.getElementById("filter-panel");
const overlay = document.getElementById("overlay");
const filterToggle = document.getElementById("filter-toggle");
const closeFilter = document.getElementById("close-filter");
const productsContainer = document.getElementById("products-container");


// Viser spillene som kort i oversigten (bruger visKort fra kort.js)
function displayProducts(productsToDisplay) {
    visKort(
        productsContainer,
        productsToDisplay,
        "Ingen produkter fundet. Prøv at justere dine filtre."
    );
}


// Åbner (open = true) eller lukker (open = false) filterpanelet
function setFilterPanel(open) {
    // toggle med true/false tilføjer eller fjerner klassen "active", som CSS bruger til at vise panelet
    filterPanel.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
    filterToggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "auto";   // siden bag panelet kan ikke scrolles


    // Flytter tastaturfokus: til luk-knappen når panelet åbner, tilbage til filter-knappen når det lukker
    (open ? closeFilter : filterToggle).focus();
}

function closeFilterPanel() {
    setFilterPanel(false);
}


// Filter-knappen åbner panelet, hvis det er lukket, og lukker det, hvis det er åbent
filterToggle.addEventListener("click", () => {
    setFilterPanel(!filterPanel.classList.contains("active"));
});
// Krydset og klik på det mørke lag lukker panelet
closeFilter.addEventListener("click", closeFilterPanel);
overlay.addEventListener("click", closeFilterPanel);


// Escape-tasten lukker også panelet
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && filterPanel.classList.contains("active")) {
        closeFilterPanel();
    }
});


// Viser alle spil, når siden indlæses
displayProducts(products);
