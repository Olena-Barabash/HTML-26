function naytaLaatausindikaatori(nayta = true) {
    let laatausindikaatori = document.getElementById("laataus");

    if (!nayta) {
        laatausindikaatori?.remove();
        return;
    }

    // laatausindikaatori = document.createElement("img");
    // laatausindikaatori.src = "";
    laatausindikaatori = document.createElement("p");
    laatausindikaatori.textContent = "Ladataan...";
    laatausindikaatori.id = "laataus";
}

function naytaVirhe(virheViesti, paivita) {
    let virheSailio = document.getElementById("virhe-sailio");

    if (!virheViesti) {
        virheSailio?.replaceChildren();
        virheSailio?.remove();
        return;
    }

    virheSailio = document.createElement("div");
    virheSailio.id = "virhe-sailio";

    const virhe = document.createElement("span");
    virhe.textContent = virheViesti;

    const paivitaPainike = document.createElement("button");
    paivitaPainike.textContent = "Yritä uudelleen";
    paivitaPainike.classList.add("paivita");
    paivitaPainike.addEventListener("click", paivita);

    virheSailio.append(virhe, paivitaPainike);
}

function luoElain(elain) {
    const figure = document.createElement("figure");
    figure.classList.add("kortti");
    
    const img = document.createElement("img");
    img.src = elain.kuva.src;
    img.alt = elain.kuva.alt;
    img.width = "100";
    img.height = "100";

    const figcaption = document.createElement("figcaption");
    figcaption.textContent = elain.nimi;

    const audio = document.createElement("audio");
    audio.src = elain["ääni"].src;

    figure.append(img, figcaption, audio);

    figure.addEventListener("click", () => audio.play());

    return figure;
}

function naytaElaimet(elaimet) {
    const kortit = document.getElementById("kortit");
    kortit.replaceChildren();

    if (!elaimet || !Array.isArray(elaimet)) {
        naytaVirhe("");
        return;
    }

    console.log(elaimet)
    elaimet.forEach(elain => kortit.append(luoElain(elain)));
}

export { naytaLaatausindikaatori, naytaVirhe, naytaElaimet };
