const startButton = document.querySelector("#start");

startButton.addEventListener("click", () => {
    startButton.textContent = "Quiz gestartet!";});

const bern = document.querySelector("#bern");
const zuerich = document.querySelector("#zuerich");
const genf = document.querySelector("#genf");
const basel = document.querySelector("#basel");
const auswahl = document.querySelector("#auswahl");

//Punktestand und Antwortstatus
let punkte = 0;
let beantwortet = false;
const punkteAnzeige = document.querySelector("#punkte");

//Fragen als Array mit Objekten
const fragen = [
    { land: "Schweiz", hauptstadt: "Bern" },
    { land: "Deutschland", hauptstadt: "Berlin" }
];

//Antwort überprüfen
function pruefeAntwort(antwort) {
    if (beantwortet === true) { return; }
    beantwortet = true;
    if (antwort === fragen[0].hauptstadt) { auswahl.textContent = "Richtig! Bern ist die Hauptstadt."; auswahl.style.color = "green"; punkte+= 1; }
    else { auswahl.textContent = "Falsch! Die richtige Antwort ist Bern."; auswahl.style.color = "red"; }

    punkteAnzeige.textContent = `Punkte: ${punkte}`;
}

//Die vier EventListener verwenden jetzt die Funktion
bern.addEventListener("click", () => {
    pruefeAntwort("Bern");});

zuerich.addEventListener("click", () => {
    pruefeAntwort("Zürich");});

genf.addEventListener("click", () => {
    pruefeAntwort("Genf");});

basel.addEventListener("click", () => {
    pruefeAntwort("Basel");});