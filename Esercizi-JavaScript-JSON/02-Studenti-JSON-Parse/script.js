
const jsonStudenti = `[
    {
        "nome": "Mario",
        "cognome": "Rossi",
        "eta": 18,
        "materie": ["Matematica", "Informatica"],
        "promosso": true,
        "voti": [7, 8, 9]
    },
    {
        "nome": "Laura",
        "cognome": "Bianchi",
        "eta": 17,
        "materie": ["Italiano", "Storia"],
        "promosso": false,
        "voti": [7, 8, 9]
    },
    {
        "nome": "Giuseppe",
        "cognome": "Serravalle",
        "eta": 18,
        "materie": ["Informatica", "Tpsit"],
        "promosso": true,
        "voti": [7, 8, 9]
    }
]`;

const studenti = JSON.parse(jsonStudenti);


studenti.forEach(studente => {
    console.log(`${studente.nome} ${studente.cognome} (${studente.eta} anni) studia ${studente.materie.join(", ")}.`);
});