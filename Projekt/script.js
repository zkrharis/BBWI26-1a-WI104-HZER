const startButton = document.querySelector("#start");
const quiz = document.querySelector("#quiz");

const auswahl = document.querySelector("#auswahl");
const antwortBereich = document.querySelector(".antworten");
const antwortButtons = document.querySelectorAll(".antworten button");

function antwortenSperren(gesperrt) {
    for (const button of antwortButtons) {
        button.disabled = gesperrt;
    }
}

// Punktestand und Antwortstatus
let punkte = 0;
let beantwortet = false;
const punkteAnzeige = document.querySelector("#punkte");
let aktuelleFrage = 0;
const frageanzeige = document.querySelector("#frage");
const fortschritt = document.querySelector("#fortschritt");
const balken = document.querySelector("#balken");
const weiterButton = document.querySelector("#weiter");
const neustartButton = document.querySelector("#neustart");

// Fragen als Array mit Objekten
const fragen = [
    { land: "Schweiz", hauptstadt: "Bern", antworten: ["Bern", "Zürich", "Genf", "Basel"] },
    { land: "Deutschland", hauptstadt: "Berlin", antworten: ["Berlin", "Hamburg", "München", "Köln"] },
    { land: "Frankreich", hauptstadt: "Paris", antworten: ["Lyon", "Marseille", "Paris", "Nizza"] },
    { land: "Italien", hauptstadt: "Rom", antworten: ["Mailand", "Rom", "Neapel", "Turin"] },
    { land: "Spanien", hauptstadt: "Madrid", antworten: ["Barcelona", "Valencia", "Sevilla", "Madrid"] },
    { land: "Österreich", hauptstadt: "Wien", antworten: ["Salzburg", "Graz", "Wien", "Linz"] },
    { land: "Portugal", hauptstadt: "Lissabon", antworten: ["Porto", "Lissabon", "Braga", "Coimbra"] },
    { land: "Griechenland", hauptstadt: "Athen", antworten: ["Athen", "Thessaloniki", "Patras", "Heraklion"] },
    { land: "Norwegen", hauptstadt: "Oslo", antworten: ["Bergen", "Trondheim", "Stavanger", "Oslo"] },
    { land: "Schweden", hauptstadt: "Stockholm", antworten: ["Göteborg", "Malmö", "Stockholm", "Uppsala"] }
];

function fragenMischen() {
    // Von hinten nach vorne für jeden Platz eine zufällige Frage auswählen.
    for (let i = fragen.length - 1; i > 0; i--) {
        const zufallsIndex = Math.floor(Math.random() * (i + 1));
        const zwischenSpeicher = fragen[i];
        fragen[i] = fragen[zufallsIndex];
        fragen[zufallsIndex] = zwischenSpeicher;
    }
}

// Der Index beginnt bei 0, die sichtbare Fragennummer bei 1.
function frageAnzeigen() {
    const frage = fragen[aktuelleFrage];
    balken.max = fragen.length;
    balken.value = aktuelleFrage + 1;
    fortschritt.textContent = `Frage ${aktuelleFrage + 1} von ${fragen.length}`;
    frageanzeige.textContent = `Was ist die Hauptstadt von ${frage.land}?`;

    // Jeder Button bekommt die Antwort mit demselben Index.
    for (let i = 0; i < antwortButtons.length; i++) {
        antwortButtons[i].textContent = frage.antworten[i];
    }

    beantwortet = false;
    antwortenSperren(false);
    auswahl.textContent = "";
}
// Antwort überprüfen
function pruefeAntwort(antwort) {
    if (beantwortet === true) { return; }
    beantwortet = true;
    antwortenSperren(true);
    const loesung = fragen[aktuelleFrage].hauptstadt;
    if (antwort === loesung) {
        auswahl.textContent = "Richtig!";
        auswahl.style.color = "#136344";
        punkte += 1;
    } else {
        auswahl.textContent = `Falsch! Richtig ist ${loesung}.`;
        auswahl.style.color = "#ac3021";
    }
    punkteAnzeige.textContent = `Punkte: ${punkte}`;
}

function naechsteFrage() {
    if (beantwortet === false) {
        auswahl.textContent = "Bitte wähle zuerst eine Antwort aus.";
        auswahl.style.color = "#ac3021";
        return;
    }

    if (aktuelleFrage < fragen.length - 1) {
        aktuelleFrage += 1;
        frageAnzeigen();
    } else {
        antwortBereich.hidden = true;
        frageanzeige.textContent = "Quiz beendet!";
        const prozent = Math.round((punkte / fragen.length) * 100);
        auswahl.textContent = `Du hast ${punkte} von ${fragen.length} Punkten erreicht (${prozent} %).`;
        auswahl.style.color = "black";
        weiterButton.disabled = true;

        weiterButton.hidden = true;
        neustartButton.hidden = false;
    }
}

function quizNeuStarten() {
    fragenMischen();
    aktuelleFrage = 0;
    punkte = 0;
    punkteAnzeige.textContent = "Punkte: 0";
    antwortBereich.hidden = false;
    weiterButton.disabled = false;
    weiterButton.hidden = false;
    neustartButton.hidden = true;
    frageAnzeigen();
}

startButton.addEventListener("click", () => {
    startButton.hidden = true;
    quiz.hidden = false;
    quizNeuStarten();
});

weiterButton.addEventListener("click", naechsteFrage);
neustartButton.addEventListener("click", quizNeuStarten);

for (const button of antwortButtons) {
    button.addEventListener("click", () => pruefeAntwort(button.textContent));
}
