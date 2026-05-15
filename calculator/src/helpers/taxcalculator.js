export function taxcalculator({
    brutto,
    taxType,
    isUnder26,
}) {

    const emerytura = brutto * 0.0976;
    const renta = brutto * 0.015;
    const chorobowe = brutto * 0.0245;

    const skladkiSpoleczne = emerytura + renta + chorobowe;
    const przedPodatkiem = brutto - skladkiSpoleczne;
    let podatek = 0;
    let netto = brutto - skladkiSpoleczne;
    if (!isUnder26) {
        if (taxType === "liniowy") {
            podatek = przedPodatkiem * 0.12;
        }
        if (taxType === "podatkowy") {
            podatek = przedPodatkiem * 0.19;
        }
        //ile pieniedzy realnie dostajesz na rękę:
        netto -= podatek
    }

    return netto
}
