javascript:(function() {
    // Pomocná funkcia na vyčistenie textu na čisté číslo (odstráni meny, medzery atď.)
    function parsePrice(text) {
        if (!text) return null;
        // Nahradí čiarku bodkou a odstráni všetko okrem čísiel a bodky
        let cleaned = text.replace(/\s/g, '').replace(',', '.');
        let match = cleaned.match(/[\d.]+/);
        return match ? parseFloat(match[0]) : null;
    }

    // Získanie označeného textu na stránke
    let selection = window.getSelection().toString().trim();
    let pvodnaCena, zlavnenaCena;

    // Pokus o parsovanie dvoch cien z výberu myšou
    if (selection) {
        // Rozdelenie textu podľa riadkov alebo medzier
        let parts = selection.split(/[\n\r\t]+|\s{2,}/).map(p => p.trim()).filter(p => p.length > 0);
        
        // Ak nenašlo rozdelenie podľa riadkov, skúsi bežné medzery (ak sú ceny s menou oddelené)
        if (parts.length < 2) {
            parts = selection.split(' ').map(p => p.trim()).filter(p => p.length > 0);
        }

        if (parts.length >= 2) {
            // Predpokladáme, že väčšia cena je pôvodná, menšia je zľavnená
            let c1 = parsePrice(parts[0]);
            let c2 = parsePrice(parts[1]);

            if (c1 && c2) {
                pvodnaCena = Math.max(c1, c2);
                zlavnenaCena = Math.min(c1, c2);
            }
        }
    }

    // Ak sa ceny nepodarilo získať z výberu, vyžiadame si ich manuálne
    if (!pvodnaCena || !zlavnenaCena) {
        let manualOld = prompt("Nepodarilo sa detegovať ceny z výberu.\nZadajte PÔVODNÚ cenu (napr. 99.90):");
        let manualNew = prompt("Zadajte ZĽAVNENÚ cenu (napr. 49.90):");
        
        pvodnaCena = parsePrice(manualOld);
        zlavnenaCena = parsePrice(manualNew);
    }

    // Ak stále nemáme validné ceny, ukončíme skript
    if (!pvodnaCena || !zlavnenaCena || pvodnaCena <= 0) {
        alert("Chyba: Nepodarilo sa zadať alebo rozpoznať platné ceny.");
        return;
    }

    // Výpočet reálnej percentuálnej zľavy
    let realnaZlava = ((pvodnaCena - zlavnenaCena) / pvodnaCena) * 100;

    // Vyžiadanie deklarovanej zľavy od používateľa
    let zadanaZlavaInput = prompt(`Detegované ceny:\nPôvodná: ${pvodnaCena.toFixed(2)} €\nZľavnená: ${zlavnenaCena.toFixed(2)} €\n\nZadajte uvádzanú zľavu v % (iba číslo):`);
    let zadanaZlava = parseFloat(zadanaZlavaInput);

    if (isNaN(zadanaZlava)) {
        alert("Chyba: Nezadáte platné číslo pre percento zľavy.");
        return;
    }

    // Kontrola pravdivosti (tolerancia ±1% kvôli matematickému zaokrúhľovaniu na weboch)
    let jePravdiva = Math.abs(realnaZlava - zadanaZlava) <= 1.0;

    // Výstupný výsledok pre používateľa
    let vysledokText = `--- VÝSLEDOK OVERENIA ---\n\n`;
    vysledokText += `Pôvodná cena: ${pvodnaCena.toFixed(2)} €\n`;
    vysledokText += `Zľavnená cena: ${zlavnenaCena.toFixed(2)} €\n`;
    vysledokText += `Skutočná zľava: ${realnaZlava.toFixed(1)} %\n`;
    vysledokText += `Uvádzaná zľava: ${zadanaZlava} %\n\n`;

    if (jePravdiva) {
        alert(vysledokText + "✅ Zľava je PRAVDIVÁ (sedí s toleranciou zaokrúhľovania).");
    } else {
        alert(vysledokText + "❌ Zľava je NEPRAVDIVÁ!");
    }
})();
