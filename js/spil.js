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

function stjerneTekst(antal) {
    return "★".repeat(antal) + "☆".repeat(5 - antal);
}

function hentMinRatings() {
    try {
        return JSON.parse(localStorage.getItem("minRatings")) || {};
    } catch {
        return {};
    }
}

function fyldListe(sektion, liste, punkter) {
    if (!punkter || punkter.length === 0) return;
    liste.innerHTML = punkter.map((punkt) => `<li>${punkt}</li>`).join("");
    sektion.hidden = false;
}

function visSpil() {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const spil = products.find((p) => p.id === id);

    if (!spil) {
        spilIndhold.hidden = true;
        ikkeFundet.hidden = false;
        return;
    }

    const d = spilDetaljer[id] || {};

    document.title = `${spil.title} – Spilhjørnet`;
    spilBillede.src = spil.image;
    spilBillede.alt = spil.title;
    spilTitel.textContent = spil.title;
    tagKategori.textContent = spil.category;
    tagSpillere.textContent = d.spillere || spil.spillere.replace(" per.", "");
    tagTid.textContent = d.tid || `${spil.minutter} min`;

    if (d.bgg) {
        tagBggVaerdi.textContent = d.bgg;
        tagBgg.hidden = false;
    }

    if (d.svaerhed) {
    const niveauer = { "let": 1, "middel": 2, "svær": 3 };
    tagSvaerhedTekst.textContent = d.svaerhed;
    tagSvaerhed.dataset.niveau = niveauer[d.svaerhed.toLowerCase()] || 1;
    tagSvaerhed.hidden = false;
}

    favoritKnap.dataset.id = id;
    favoritKnap.setAttribute("aria-label", `Gem ${spil.title} som favorit`);
    favoritKnap.setAttribute("aria-pressed", hentListe("favoritter").includes(id));

    function visMinRating() {
        const rating = hentMinRatings()[id] || 0;
        stjerneKnapper.forEach((knap) => {
            knap.textContent = Number(knap.dataset.vaerdi) <= rating ? "★" : "☆";
        });
    }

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

    vennerKnap.addEventListener("click", () => {
        vennerSektion.hidden = !vennerSektion.hidden;
        vennerKnap.setAttribute("aria-expanded", !vennerSektion.hidden);
        vennerKnap.setAttribute(
            "aria-label",
            vennerSektion.hidden ? "Vis vennernes ratings" : "Skjul vennernes ratings"
        );
    });

   fyldListe(forberedelseSektion, forberedelseListe, d.forberedelse);
    fyldListe(reglerSektion, reglerListe, d.regler);

    if (d.ideer) {
        ideerTitel.textContent = d.ideer.titel;
        fyldListe(ideerSektion, ideerListe, d.ideer.punkter);
    }

    if (forberedelseSektion.hidden && reglerSektion.hidden && ideerSektion.hidden) {
        beskrivelse.textContent = spil.description;
        beskrivelse.hidden = false;
    }

    if (d.qr) {
        videoQr.src = d.qr;
    }

    if (d.video) {
        videoLink.href = d.video;
    }
}

visSpil();