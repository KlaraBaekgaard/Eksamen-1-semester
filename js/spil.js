// -------------- Javascript til spilsiden (spil.html) -----------------
// Finder spillet ud fra id'et i URL'en og fylder siden ud med data fra data.js og spildetaljer.js.

// Henter alle de HTML-elementer, der skal fyldes ud, så de kun skal findes én gang
const spilIndhold = document.getElementById("spil-indhold");
const ikkeFundet = document.getElementById("ikke-fundet");
const spilBillede = document.getElementById("spil-billede");
const spilTitel = document.getElementById("spil-titel");
const tagKategori = document.getElementById("tag-kategori");
const tagSpillere = document.getElementById("tag-spillere");
const tagTid = document.getElementById("tag-tid");
const tagBgg = document.getElementById("tag-bgg");
const tagBggVaerdi = document.getElementById("tag-bgg-vaerdi");
const tagSvaerhed = document.getElementById("tag-svaerhed");
const tagSvaerhedTekst = document.getElementById("tag-svaerhed-tekst");
const favoritKnap = document.getElementById("favorit-knap");
const stjerneKnapper = document.querySelectorAll(".stjerne-knap");
const vennerKnap = document.getElementById("venner-knap");
const vennerSektion = document.getElementById("venner");
const vennerListe = document.getElementById("venner-liste");
const beskrivelse = document.getElementById("beskrivelse");
const forberedelseSektion = document.getElementById("forberedelse-sektion");
const forberedelseListe = document.getElementById("forberedelse-liste");
const reglerSektion = document.getElementById("regler-sektion");
const reglerListe = document.getElementById("regler-liste");
const ideerSektion = document.getElementById("ideer-sektion");
const ideerTitel = document.getElementById("ideer-titel");
const ideerListe = document.getElementById("ideer-liste");
const videoSektion = document.getElementById("video-sektion");
const videoLink = document.getElementById("video-link");
const videoQr = document.getElementById("video-qr");

// Laver en tekst med fyldte og tomme stjerner, fx 3 → "★★★☆☆"
function stjerneTekst(antal) {
    return "★".repeat(antal) + "☆".repeat(5 - antal);
}

// Henter brugerens egne ratings fra localStorage, fx { 3: 4, 8: 5 } (spil-id: antal stjerner).
// try/catch: hvis det gemte er ødelagt, får vi et tomt objekt i stedet for en fejl
function hentMinRatings() {
    try {
        return JSON.parse(localStorage.getItem("minRatings")) || {};
    } catch {
        return {};
    }
}

// Laver et <li> for hvert punkt og viser sektionen. Er der ingen punkter, forbliver sektionen skjult
function fyldListe(sektion, liste, punkter) {
    if (!punkter || punkter.length === 0) return;
    liste.innerHTML = punkter.map((punkt) => `<li>${punkt}</li>`).join("");
    sektion.hidden = false;
}

function visSpil() {
    // Læser id'et fra URL'en (spil.html?id=3 → 3) og finder spillet i data.js
    const id = Number(new URLSearchParams(location.search).get("id"));
    const spil = products.find((p) => p.id === id);

    // Findes spillet ikke, skjules indholdet og fejlbeskeden vises
    if (!spil) {
        spilIndhold.hidden = true;
        ikkeFundet.hidden = false;
        return;
    }

    // Spillets ekstra detaljer. "|| {}" giver et tomt objekt, hvis spillet ingen detaljer har
    const d = spilDetaljer[id] || {};

    // Fylder titel, billede og tags ud. Findes en værdi i spildetaljer, bruges den – ellers den fra data.js
    document.title = `${spil.title} – Spilhjørnet`;
    spilBillede.src = spil.image;
    spilBillede.alt = spil.title;
    spilTitel.textContent = spil.title;
    tagKategori.textContent = spil.category;
    tagSpillere.textContent = d.spillere || spil.spillere.replace(" per.", "");
    tagTid.textContent = d.tid || `${spil.minutter} min`;

    // BGG-tagget vises kun, hvis spillet har en BGG-rating
    if (d.bgg) {
        tagBggVaerdi.textContent = d.bgg;
        tagBgg.hidden = false;
    }

    // Sværhedsgraden laves om til et tal (1-3), som CSS bruger til at gøre søjlerne svage
    if (d.svaerhed) {
    const niveauer = { "let": 1, "middel": 2, "svær": 3 };
    tagSvaerhedTekst.textContent = d.svaerhed;
    tagSvaerhed.dataset.niveau = niveauer[d.svaerhed.toLowerCase()] || 1;
    tagSvaerhed.hidden = false;
}

    // Gør hjerte-knappen klar. Klik på den håndteres i kort.js (via data-id)
    favoritKnap.dataset.id = id;
    favoritKnap.setAttribute("aria-label", `Gem ${spil.title} som favorit`);
    favoritKnap.setAttribute("aria-pressed", hentListe("favoritter").includes(id));

    // Fylder stjernerne ud: alle stjerner op til den valgte rating bliver fyldte
    function visMinRating() {
        const rating = hentMinRatings()[id] || 0;
        stjerneKnapper.forEach((knap) => {
            knap.textContent = Number(knap.dataset.vaerdi) <= rating ? "★" : "☆";
        });
    }

    // Klik på en stjerne gemmer ratingen. Klikker man på den samme igen, nulstilles den (0)
    stjerneKnapper.forEach((knap) => {
        knap.addEventListener("click", () => {
            const valgt = Number(knap.dataset.vaerdi);
            const alle = hentMinRatings();
            alle[id] = alle[id] === valgt ? 0 : valgt;
            localStorage.setItem("minRatings", JSON.stringify(alle));
            visMinRating();
        });
    });
    visMinRating();

    // Laver listen med vennernes ratings – eller skjuler både listen og pil-knappen, hvis der ingen venner er
    if (d.venner && d.venner.length > 0) {
        vennerListe.innerHTML = d.venner
            .map(
                (ven) => `
                <li>${ven.navn}s rating:
                    <span role="img" aria-label="${ven.rating} ud af 5">${stjerneTekst(ven.rating)}</span>
                </li>`
            )
            .join("");
    } else {
        vennerSektion.hidden = true;
        vennerKnap.hidden = true;
    }

    // Pil-knappen viser/skjuler vennerne og opdaterer aria-attributterne til skærmlæsere
    vennerKnap.addEventListener("click", () => {
        vennerSektion.hidden = !vennerSektion.hidden;
        vennerKnap.setAttribute("aria-expanded", !vennerSektion.hidden);
        vennerKnap.setAttribute(
            "aria-label",
            vennerSektion.hidden ? "Vis vennernes ratings" : "Skjul vennernes ratings"
        );
    });

    // Fylder forberedelse, regler og ideer ud (kun dem spillet har)
   fyldListe(forberedelseSektion, forberedelseListe, d.forberedelse);
    fyldListe(reglerSektion, reglerListe, d.regler);

    if (d.ideer) {
        ideerTitel.textContent = d.ideer.titel;
        fyldListe(ideerSektion, ideerListe, d.ideer.punkter);
    }

    // Har spillet hverken forberedelse, regler eller ideer, vises den korte beskrivelse fra data.js i stedet
    if (forberedelseSektion.hidden && reglerSektion.hidden && ideerSektion.hidden) {
        beskrivelse.textContent = spil.description;
        beskrivelse.hidden = false;
    }

    // Udskifter QR-kode og videolink, hvis spillet har sine egne
    if (d.qr) {
        videoQr.src = d.qr;
    }

    if (d.video) {
        videoLink.href = d.video;
    }
}

// Kører funktionen, når siden indlæses
visSpil();
