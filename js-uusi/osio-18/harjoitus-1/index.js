function laskeIka(syntymaaika, tanaan = new Date()) {
  // pilko syntymaaika: split("-").map(Number)
  // muodosta paikallinen Date ja tarkista osat
  // vertaa vuosia sekä kuukautta ja päivää

  try {
    const syntymapaiva = new Date(syntymaaika);
    const vuosi = syntymapaiva.getFullYear();
    const kuukausi = syntymapaiva.getMonth();
    const paiva = syntymapaiva.getDate();

    const paikallinenAika = new Date(vuosi, kuukausi, paiva).toLocaleDateString("fi-FI");
    console.log(paikallinenAika);

    if (vuosi < 1900 || vuosi > 9999) {
        throw new Error("Syntymävuoden on oltava välillä 1900 - 9999.");
    }

    if (vuosi > tanaan) {
        throw new Error("Syntymäaika ei voi olla tuleva päivä.");
    }
    
    const tanaanVuosi = tanaan.getFullYear();
    let vuosienErotus = tanaanVuosi - vuosi;

    const ensiSyntymapaiva = new Date(tanaanVuosi, kuukausi, paiva);
    

    if (tanaan < ensiSyntymapaiva) {
        vuosienErotus--;
        console.log(`Jäljellä olevat kalenteripäivät: ${(ensiSyntymapaiva - tanaan)
        }`);
    }

    console.log(`Ensi syntymäpäivä: ${ensiSyntymapaiva.toLocaleDateString()}`);
    
    return vuosienErotus;
  } catch (error) {
    console.error(` : ${error}`);
    return null;
  }
}

const testi = new Date(2026, 7, 7);
console.log(laskeIka("2000-08-07", testi)); // 26
console.log(laskeIka("2000-08-08", testi)); // 25
