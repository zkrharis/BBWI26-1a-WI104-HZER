const startButton = document.querySelector("#start");
const quiz = document.querySelector("#quiz");

startButton.addEventListener("click", () => {
    startButton.hidden = true;
    quiz.hidden = false;
});

const antwort1 = document.querySelector("#antwort1");
const antwort2 = document.querySelector("#antwort2");
const antwort3 = document.querySelector("#antwort3");
const antwort4 = document.querySelector("#antwort4");
const auswahl = document.querySelector("#auswahl");
const antwortBereich = document.querySelector(".antworten");
const antwortButtons = document.querySelectorAll(".antworten button");

function antwortenSperren(gesperrt) {
    for (const button of antwortButtons) {
        button.disabled = gesperrt;
    }
}

//Punktestand und Antwortstatus
let punkte = 0;
let beantwortet = false;
const punkteAnzeige = document.querySelector("#punkte");
let aktuelleFrage = 0;
const frageanzeige = document.querySelector("#frage");
const fortschritt = document.querySelector("#fortschritt");
const weiterButton = document.querySelector("#weiter");
const neustartButton = document.querySelector("#neustart");

//Fragen als Array mit Objekten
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

//Antwort überprüfen
function pruefeAntwort(antwort) {
    if (beantwortet === true) { return; }
    beantwortet = true;
    antwortenSperren(true);
    if (antwort === fragen[aktuelleFrage].hauptstadt) { auswahl.textContent = "Richtig!"; auswahl.style.color = "green"; punkte+= 1; }
    else { auswahl.textContent = `Falsch! Richtig ist ${fragen[aktuelleFrage].hauptstadt}.`; auswahl.style.color = "red"; }

    punkteAnzeige.textContent = `Punkte: ${punkte}`;
}

function naechsteFrage() {
    if (beantwortet === false) {
        auswahl.textContent = "Bitte wähle zuerst eine Antwort aus.";
        auswahl.style.color = "red";
        return;
    }

    if (aktuelleFrage < fragen.length - 1) {
        aktuelleFrage += 1;
        beantwortet = false;
        antwortenSperren(false);

        // Fortschrittsanzeige aktualisieren
        fortschritt.textContent = `Frage ${aktuelleFrage + 1} von ${fragen.length}`;

        frageanzeige.textContent = `Was ist die Hauptstadt von ${fragen[aktuelleFrage].land}?`;
        antwort1.textContent = fragen[aktuelleFrage].antworten[0];
        antwort2.textContent = fragen[aktuelleFrage].antworten[1];
        antwort3.textContent = fragen[aktuelleFrage].antworten[2];
        antwort4.textContent = fragen[aktuelleFrage].antworten[3];

        auswahl.textContent = "";
    } else {
        antwortBereich.hidden = true;
        frageanzeige.textContent = "Quiz beendet!";
        auswahl.textContent = `Du hast ${punkte} von ${fragen.length} Punkten erreicht.`;
        auswahl.style.color = "black";
        weiterButton.disabled = true;

        weiterButton.hidden = true;
        neustartButton.hidden = false;
    }   
} 
weiterButton.addEventListener("click", naechsteFrage);
function quizNeuStarten() {
    aktuelleFrage = 0;
    antwortBereich.hidden = false;
    antwortenSperren(false);
    punkte = 0;
    beantwortet = false;
    fortschritt.textContent = `Frage 1 von ${fragen.length}`;

    frageanzeige.textContent = `Was ist die Hauptstadt von ${fragen[0].land}?`;

    antwort1.textContent = fragen[0].antworten[0];
    antwort2.textContent = fragen[0].antworten[1];
    antwort3.textContent = fragen[0].antworten[2];
    antwort4.textContent = fragen[0].antworten[3];

    auswahl.textContent = "";
    punkteAnzeige.textContent = "Punkte: 0";

    weiterButton.disabled = false;
    weiterButton.hidden = false;
    neustartButton.hidden = true;
}

neustartButton.addEventListener("click", quizNeuStarten);

antwort1.addEventListener("click", () => pruefeAntwort(antwort1.textContent));
antwort2.addEventListener("click", () => pruefeAntwort(antwort2.textContent));
antwort3.addEventListener("click", () => pruefeAntwort(antwort3.textContent));
antwort4.addEventListener("click", () => pruefeAntwort(antwort4.textContent));