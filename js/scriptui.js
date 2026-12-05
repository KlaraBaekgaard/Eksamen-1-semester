// -------------- Filterpanelet (åbn/luk) og visning af kort på spiloversigten -----------------
// Kortenes udseende og dialogboksen ligger i kort.js, så forsiden kan bruge dem også.


const filterPanel = document.getElementById("filter-panel");
const overlay = document.getElementById("overlay");
const filterToggle = document.getElementById("filter-toggle");
const closeFilter = document.getElementById("close-filter");
const productsContainer = document.getElementById("products-container");


function displayProducts(productsToDisplay) {
    visKort(
        productsContainer,
        productsToDisplay,
        "Ingen produkter fundet. Prøv at justere dine filtre."
    );
}


function setFilterPanel(open) {
    filterPanel.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
    filterToggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "auto";

    
    (open ? closeFilter : filterToggle).focus();
}

function closeFilterPanel() {
    setFilterPanel(false);
}


filterToggle.addEventListener("click", () => {
    setFilterPanel(!filterPanel.classList.contains("active"));
});
closeFilter.addEventListener("click", closeFilterPanel);
overlay.addEventListener("click", closeFilterPanel);


window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && filterPanel.classList.contains("active")) {
        closeFilterPanel();
    }
});


displayProducts(products);