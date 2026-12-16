import { naytaLaatausindikaatori, naytaVirhe, naytaElaimet } from "./ui.js";

async function haeElaimet() {
    naytaVirhe("");
    naytaLaatausindikaatori(true);

    try {
        const response = await fetch("../projekti-7/data/elaimet.json");
        
        if (!response.ok) {
            throw new Error(`HTTPS virhe: ${response.status}`);
        }
        
        const data = await response.json();

        if (data) {
            naytaElaimet(data["eläimet"]);
        }         
    } catch (error) {
        console.error(error);
        naytaVirhe("Jotain meni pieleen. Yritä uudelleen.", haeElaimet);
    } finally {
        naytaLaatausindikaatori(false);
    }
}

haeElaimet();