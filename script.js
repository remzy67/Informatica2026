// ==================== GLOBALE VARIABELEN ====================
let huidigeGebruiker = localStorage.getItem('gebruikerNaam') || 'Leerling';
let scores = {
    nederlands: {
        goed: parseInt(localStorage.getItem('nederlandsGoed')) || 0,
        totaal: parseInt(localStorage.getItem('nederlandsTotaal')) || 0
    },
    wiskunde: {
        goed: parseInt(localStorage.getItem('wiskundeGoed')) || 0,
        totaal: parseInt(localStorage.getItem('wiskundeTotaal')) || 0
    },
    engels: {
        goed: parseInt(localStorage.getItem('engelsGoed')) || 0,
        totaal: parseInt(localStorage.getItem('engelsTotaal')) || 0
    }
};

// ==================== VRAGEN DATABASE ====================
const vragenDatabase = {
    nederlands: [
        {
            vraag: "Wat is de juiste spelling?",
            antwoorden: ["Hij word", "Hij wordt", "Hij wort", "Hij worddt"],
            correct: 1
        },
        {
            vraag: "Wat is het meervoud van 'museum'?",
            antwoorden: ["Musea", "Museums", "Museum's", "Musea's"],
            correct: 0
        },
        {
            vraag: "Kies de juiste zin:",
            antwoorden: ["Hij fietst naar school", "Hij fiets naar school", "Hij fietst na school", "Hij fietst nar school"],
            correct: 0
        },
        {
            vraag: "Wat is de verleden tijd van 'lopen'?",
            antwoorden: ["Loopte", "Lopte", "Liep", "Lopen"],
            correct: 2
        },
        {
            vraag: "Wat is een synoniem voor 'mooi'?",
            antwoorden: ["Lelijk", "Prachtig", "Groot", "Klein"],
            correct: 1
        },
        {
            vraag: "Wat is het bijvoeglijk naamwoord in de zin: 'De rode auto rijdt snel'?",
            antwoorden: ["rode", "auto", "rijdt", "snel"],
            correct: 0
        },
        {
            vraag: "Welk woord is goed gespeld?",
            antwoorden: ["Politie", "Politie", "Politsie", "Politie"],
            correct: 0
        },
        {
            vraag: "Wat is het voltooid deelwoord van 'werken'?",
            antwoorden: ["werkt", "werk", "gewerkt", "werken"],
            correct: 2
        },
        {
            vraag: "Wat is de juiste spelling van het meervoud van 'baby'?",
            antwoorden: ["Baby's", "Babys", "Baby's", "Babies"],
            correct: 0
        },
        {
            vraag: "Kies de juiste spelling van het Engelse leenwoord:",
            antwoorden: ["Computer", "Komputer", "Computer", "Kompjoeter"],
            correct: 0
        }
    ],
    wiskunde: [
        {
            vraag: "Los op: 3x² - 12 = 0",
            antwoorden: ["x = 2", "x = -2", "x = 2 of x = -2", "x = 4"],
            correct: 2
        },
        {
            vraag: "Wat is de afgeleide van f(x) = 5x⁴?",
            antwoorden: ["20x³", "4x⁵", "20x⁴", "5x³"],
            correct: 0
        },
        {
            vraag: "Bereken de oppervlakte van een cirkel met straal 6 cm. (π ≈ 3,14)",
            antwoorden: ["37,68 cm²", "113,04 cm²", "18,84 cm²", "452,16 cm²"],
            correct: 1
        },
        {
            vraag: "Los op: 2(x + 3) = 14",
            antwoorden: ["x = 4", "x = 5,5", "x = 8", "x = 11"],
            correct: 0
        },
        {
            vraag: "Wat is de helling van de lijn door de punten (2,3) en (4,7)?",
            antwoorden: ["1", "2", "4", "0,5"],
            correct: 1
        },
        {
            vraag: "Bereken sin(30°)",
            antwoorden: ["0", "0,5", "1", "√2/2"],
            correct: 1
        },
        {
            vraag: "Een fiets kost €500 met 21% BTW. Wat is de prijs exclusief BTW?",
            antwoorden: ["€395", "€413,22", "€421,05", "€605"],
            correct: 1
        },
        {
            vraag: "Wat is de kans dat je met één dobbelsteen 6 gooit?",
            antwoorden: ["1/2", "1/3", "1/6", "1/12"],
            correct: 2
        },
        {
            vraag: "Hoeveel graden is een rechte hoek?",
            antwoorden: ["45°", "90°", "180°", "360°"],
            correct: 1
        },
        {
            vraag: "Los op: 5 - 2x = 3x + 10",
            antwoorden: ["x = -1", "x = 1", "x = 3", "x = -3"],
            correct: 0
        }
    ],
    engels: [
        {
            vraag: "What is the correct translation of 'hond'?",
            antwoorden: ["Cat", "Dog", "Bird", "Fish"],
            correct: 1
        },
        {
            vraag: "How do you say 'ik ben 12 jaar oud' in English?",
            antwoorden: ["I am 12 years old", "I is 12 years old", "I are 12 years old", "I am 12 year old"],
            correct: 0
        },
        {
            vraag: "What does 'apple' mean?",
            antwoorden: ["Peer", "Banaan", "Appel", "Sinaasappel"],
            correct: 2
        },
        {
            vraag: "Fill in: 'I ___ to school every day'",
            antwoorden: ["go", "goes", "going", "went"],
            correct: 0
        },
        {
            vraag: "What is the past tense of 'eat'?",
            antwoorden: ["eated", "ate", "eaten", "eats"],
            correct: 1
        },
        {
            vraag: "Choose the correct sentence:",
            antwoorden: ["She don't like pizza", "She doesn't likes pizza", "She doesn't like pizza", "She don't likes pizza"],
            correct: 2
        },
        {
            vraag: "What is the English word for 'fiets'?",
            antwoorden: ["Car", "Bike", "Train", "Bus"],
            correct: 1
        },
        {
            vraag: "Complete: 'This is ___ book'",
            antwoorden: ["a", "an", "the", "-"],
            correct: 0
        },
        {
            vraag: "What is the plural of 'child'?",
            antwoorden: ["childs", "children", "childrens", "childes"],
            correct: 1
        },
        {
            vraag: "Choose the correct spelling:",
            antwoorden: ["recieve", "receive", "receeve", "receave"],
            correct: 1
        }
    ]
};

// ==================== CHATBOT DATABASE (UITGEBREID) ====================
const chatbotAntwoorden = {
    // BASIS
    "hallo": "👋 Hallo! Hoe kan ik je helpen met school vandaag?",
    "hi": "👋 Hoi! Wat wil je weten?",
    "hey": "👋 Hey! Stel gerust je vraag!",
    "hoi": "👋 Hoi! Ik help je graag met Nederlands, Wiskunde of Engels.",
    "goedemorgen": "☀️ Goedemorgen! Klaar om te leren?",
    "goedemiddag": "☀️ Goedemiddag! Waar kan ik je mee helpen?",
    "goedenavond": "🌙 Goedenavond! Nog aan het studeren?",
    
    // HULP
    "help": "🆘 Ik kan je helpen met:\n• 📚 Nederlands (spelling, grammatica)\n• 📐 Wiskunde (rekenen, formules)\n• 🇬🇧 Engels (vertalingen, grammatica)\n• 📝 Oefeningen maken\n\nStel gewoon je vraag!",
    "wat kan jij": "Ik kan je helpen met Nederlands, Wiskunde en Engels! Stel een vraag of maak oefeningen op de oefeningenpagina.",
    "wie ben jij": "Ik ben DigiBuddy, jouw persoonlijke digitale mentor! Ik help je met schoolwerk, vooral met Nederlands, Wiskunde en Engels.",
    
    // NEDERLANDS
    "nederlands": "📚 Bij Nederlands kan ik helpen met spelling, grammatica, werkwoorden en woordenschat. Stel een vraag!",
    "spelling": "✏️ Spellingtips: Schrijf het woord zoals je het hoort, maar pas op voor uitzonderingen! Twijfel je? Gebruik een woordenboek of vraag het mij.",
    "grammatica": "📖 Grammatica gaat over zinsbouw en woordsoorten. Bijvoorbeeld: onderwerp, persoonsvorm, lidwoorden, bijvoeglijk naamwoord. Waar wil je meer over weten?",
    "werkwoord": "🔤 Werkwoorden kun je vervoegen. Tegenwoordige tijd: ik word, jij wordt, hij wordt. Verleden tijd: ik werd, wij werden. Voltooid deelwoord: ik ben geworden.",
    "dt": "⚠️ De D of T regel: Bij 'jij' of 'hij' achter de ik-vorm komt een T. Voorbeeld: ik word → jij wordt. Maar als de ik-vorm al op D eindigt, schrijf je DT? Nee! 'Ik vind' → 'hij vindt' (dus wel DT).",
    "meervoud": "Meervouden maak je vaak met -en (boek→boeken) of -s (tafel→tafels). Soms uitzonderingen: museum→musea, kind→kinderen.",
    "synoniem": "Een synoniem is een woord met dezelfde betekenis. Bijvoorbeeld: mooi = prachtig, blij = vrolijk, snel = vlug.",
    "antoniem": "Een antoniem is een tegenstelling. Bijvoorbeeld: groot ≠ klein, warm ≠ koud, blij ≠ verdrietig.",
    
    // WISKUNDE
    "wiskunde": "📐 Bij wiskunde kan ik helpen met rekenen, formules, vergelijkingen, meetkunde en kansberekening. Wat wil je weten?",
    "rekenen": "🧮 Rekenen: optellen (+), aftrekken (-), vermenigvuldigen (×) en delen (÷). Heb je een som voor mij?",
    "som": "Om een som op te lossen, schrijf je de getallen onder elkaar en reken je van rechts naar links. Vergeet niet te lenen bij aftrekken!",
    "formule": "Een formule is een wiskundige regel, zoals y = ax + b (lineaire formule) of y = x² (kwadratische formule). Welke formule bedoel je?",
    "vergelijking": "Een vergelijking los je op door de x te vinden. Bijvoorbeeld: 3x + 5 = 20 → 3x = 15 → x = 5.",
    "kwadraat": "Een kwadraat is een getal keer zichzelf: 5² = 5 × 5 = 25. Worteltrekken is het omgekeerde: √25 = 5.",
    "wortel": "De wortel van een getal is het getal dat je met jezelf vermenigvuldigt. √16 = 4, want 4 × 4 = 16.",
    "breuk": "Een breuk is een deel van een geheel, zoals ½ (een half) of ¾ (driekwart). Rekenen met breuken: gelijknamig maken, teller optellen, noemer blijft.",
    "procent": "Procent betekent 'per honderd'. 50% = 50 van de 100 = de helft. Berekenen: deel ÷ totaal × 100%.",
    "btw": "BTW is belasting. In Nederland is het 21% (hoog) of 9% (laag). Prijs exclusief BTW × 1,21 = prijs inclusief BTW.",
    "kans": "Kans bereken je met: gunstige uitkomsten ÷ totale uitkomsten. Bij een dobbelsteen is de kans op 6: 1/6.",
    "oppervlakte": "Oppervlakte berekenen: vierkant = lengte × breedte, driehoek = (basis × hoogte) ÷ 2, cirkel = π × straal².",
    "omtrek": "Omtrek is de afstand eromheen: vierkant = 4 × zijde, cirkel = 2 × π × straal.",
    "driehoek": "Een driehoek heeft 3 zijden en de hoeken zijn samen 180°. Soorten: rechthoekig, gelijkbenig, gelijkzijdig.",
    "pythagoras": "In een rechthoekige driehoek: a² + b² = c². c is de langste zijde (schuine zijde).",
    
    // ENGELS
    "engels": "🇬🇧 Bij Engels kan ik helpen met vertalingen, grammatica, werkwoorden en woordjes. Ask your question!",
    "english": "🇬🇧 I can help you with English grammar, translations, verbs, and vocabulary. What do you need?",
    "translation": "Welk woord wil je vertalen? Ik help je graag! Bijvoorbeeld: 'hond' = 'dog', 'kat' = 'cat', 'huis' = 'house'.",
    "translate": "What word would you like to translate? For example: 'dog' = 'hond', 'cat' = 'kat', 'house' = 'huis'.",
    "grammar": "English grammar: Present Simple (I go), Past Simple (I went), Present Perfect (I have gone). What do you want to know?",
    "werkwoorden engels": "English verbs: to be (am/is/are, was/were, been), to have (have/has, had, had), to do (do/does, did, done).",
    "past tense": "Past tense (verleden tijd): Regular verbs add -ed (walk → walked). Irregular verbs change (go → went, eat → ate).",
    "plural": "Plurals (meervoud): Most words add -s (cat → cats). Words ending in -y become -ies (baby → babies). Exceptions: child → children.",
    "vertaling": "Welk woord wil je vertalen? Ik help je graag!",
    
    // GESPREKSONDERWERPEN
    "hoe gaat het": "Met mij gaat het goed! 👍 Hoe gaat het met jou?",
    "goed": "Fijn om te horen! 😊 Waar kan ik je mee helpen?",
    "slecht": "Oh no! 😟 Hopelijk kan ik je helpen om je dag beter te maken. Wil je een oefening maken of een vraag stellen?",
    "leuk": "Leuk! 😄 Laten we aan de slag gaan!",
    "saai": "Saai? Laten we dan iets leuks doen! Wil je een quiz doen?",
    "moe": "😴 Tijd voor een pauze? Je kunt later verder met leren!",
    "zin in": "💪 Goed zo! Laten we beginnen!",
    "verveel me": "Tijd om te leren! 😄 Kies een vak: Nederlands, Wiskunde of Engels.",
    "grappig": "Haha! 😂 Leren kan ook leuk zijn, hoor!",
    "lol": "😄 Fijn dat je plezier hebt! Wil je ook nog wat leren?",
    
    // AFSLUITING
    "bedankt": "Graag gedaan! 😊 Als je nog meer vragen hebt, stel ze gerust.",
    "thanks": "You're welcome! 😊 Feel free to ask more questions.",
    "dank je": "Graag gedaan! 😊",
    "doei": "Doei! 👋 Succes met leren en kom gerust terug als je meer hulp nodig hebt!",
    "doeg": "Doeg! 👋 Veel succes!",
    "later": "Tot later! 👋",
    "bye": "Bye! 👋 Good luck with your studies!",
    "succes": "Dank je! Jij ook succes met leren! 💪",
    
    // STANDARD (als niets anders past)
    "standaard": "Hmm, dat weet ik nog niet precies. 🤔 Kun je het anders vragen? Ik kan je helpen met:\n• 📚 Nederlands (spelling, grammatica)\n• 📐 Wiskunde (rekenen, formules)\n• 🇬🇧 Engels (vertalingen, grammatica)\n\nOf typ 'help' voor meer informatie!"
};

// ==================== FUNCTIES VOOR DASHBOARD ====================
function updateDashboard() {
    // Update percentages en scores op dashboard
    const vakken = ['nederlands', 'wiskunde', 'engels'];
    
    vakken.forEach(vak => {
        const procentElement = document.getElementById(`${vak}-procent`);
        const voortgangElement = document.getElementById(`${vak}-voortgang`);
        const scoreElement = document.getElementById(`${vak}-score`);
        
        if (procentElement && voortgangElement && scoreElement) {
            const totaal = scores[vak].totaal;
            const goed = scores[vak].goed;
            const percentage = totaal > 0 ? Math.round((goed / totaal) * 100) : 0;
            
            procentElement.textContent = `${percentage}%`;
            voortgangElement.style.width = `${percentage}%`;
            scoreElement.textContent = `${goed}/${totaal} vragen goed`;
        }
    });
}

// ==================== FUNCTIES VOOR OEFENINGEN ====================
let huidigVak = 'nederlands';
let huidigeVraagIndex = 0;
let totaalVragenPerVak = {
    nederlands: vragenDatabase.nederlands.length,
    wiskunde: vragenDatabase.wiskunde.length,
    engels: vragenDatabase.engels.length
};
let geselecteerdAntwoord = null;
let antwoordGecontroleerd = false;

function wisselVak() {
    const selector = document.getElementById('vak-selector');
    if (selector) {
        huidigVak = selector.value;
        huidigeVraagIndex = 0;
        geselecteerdAntwoord = null;
        antwoordGecontroleerd = false;
        laadVraag();
    }
}

function laadVraag() {
    const vragen = vragenDatabase[huidigVak];
    if (vragen.length === 0) return;
    
    const vraag = vragen[huidigeVraagIndex];
    
    // Update titel
    const titelElement = document.getElementById('vak-titel');
    if (titelElement) {
        titelElement.textContent = huidigVak.charAt(0).toUpperCase() + huidigVak.slice(1);
    }
    
    // Update vraag tekst
    const vraagTekst = document.getElementById('vraag-tekst');
    if (vraagTekst) {
        vraagTekst.textContent = vraag.vraag;
    }
    
    // Update antwoorden
    const antwoordenContainer = document.getElementById('antwoorden-container');
    if (antwoordenContainer) {
        antwoordenContainer.innerHTML = '';
        vraag.antwoorden.forEach((antwoord, index) => {
            const antwoordDiv = document.createElement('div');
            antwoordDiv.className = 'antwoord-optie';
            antwoordDiv.textContent = antwoord;
            antwoordDiv.onclick = () => selecteerAntwoord(index);
            antwoordDiv.id = `antwoord-${index}`;
            antwoordenContainer.appendChild(antwoordDiv);
        });
    }
    
    // Reset feedback
    const feedbackDiv = document.getElementById('feedback');
    if (feedbackDiv) {
        feedbackDiv.style.display = 'none';
        feedbackDiv.className = 'feedback';
    }
    
    // Reset knoppen
    const volgendeBtn = document.getElementById('volgendeBtn');
    if (volgendeBtn) {
        volgendeBtn.disabled = true;
    }
    
    // Update vraag teller
    const huidigeVraagSpan = document.getElementById('huidige-vraag');
    const totaalVragenSpan = document.getElementById('totaal-vragen');
    if (huidigeVraagSpan && totaalVragenSpan) {
        huidigeVraagSpan.textContent = huidigeVraagIndex + 1;
        totaalVragenSpan.textContent = vragen.length;
    }
    
    geselecteerdAntwoord = null;
    antwoordGecontroleerd = false;
}

function selecteerAntwoord(index) {
    if (antwoordGecontroleerd) return;
    
    // Deselecteer alle antwoorden
    for (let i = 0; i < 4; i++) {
        const antwoord = document.getElementById(`antwoord-${i}`);
        if (antwoord) {
            antwoord.classList.remove('selected');
        }
    }
    
    // Selecteer het gekozen antwoord
    const gekozenAntwoord = document.getElementById(`antwoord-${index}`);
    if (gekozenAntwoord) {
        gekozenAntwoord.classList.add('selected');
        geselecteerdAntwoord = index;
    }
}

function controleerAntwoord() {
    if (geselecteerdAntwoord === null) {
        alert('Selecteer eerst een antwoord!');
        return;
    }
    
    const vragen = vragenDatabase[huidigVak];
    const vraag = vragen[huidigeVraagIndex];
    const isCorrect = (geselecteerdAntwoord === vraag.correct);
    
    // Markeer antwoorden als correct/incorrect
    for (let i = 0; i < 4; i++) {
        const antwoord = document.getElementById(`antwoord-${i}`);
        if (antwoord) {
            antwoord.classList.remove('selected', 'correct', 'incorrect');
            if (i === vraag.correct) {
                antwoord.classList.add('correct');
            } else if (i === geselecteerdAntwoord && i !== vraag.correct) {
                antwoord.classList.add('incorrect');
            }
        }
    }
    
    // Toon feedback
    const feedbackDiv = document.getElementById('feedback');
    if (feedbackDiv) {
        feedbackDiv.style.display = 'block';
        if (isCorrect) {
            feedbackDiv.textContent = '✅ Goed gedaan! Dat is correct.';
            feedbackDiv.className = 'feedback correct';
            
            // Update score
            scores[huidigVak].goed++;
        } else {
            feedbackDiv.textContent = `❌ Helaas, dat is niet juist. Het juiste antwoord is: ${vraag.antwoorden[vraag.correct]}`;
            feedbackDiv.className = 'feedback incorrect';
        }
        
        // Update totaal
        scores[huidigVak].totaal++;
        
        // Sla op in localStorage
        localStorage.setItem(`${huidigVak}Goed`, scores[huidigVak].goed);
        localStorage.setItem(`${huidigVak}Totaal`, scores[huidigVak].totaal);
    }
    
    antwoordGecontroleerd = true;
    
    // Activeer volgende knop
    const volgendeBtn = document.getElementById('volgendeBtn');
    if (volgendeBtn) {
        volgendeBtn.disabled = false;
    }
}

function volgendeVraag() {
    const vragen = vragenDatabase[huidigVak];
    
    if (huidigeVraagIndex < vragen.length - 1) {
        huidigeVraagIndex++;
        geselecteerdAntwoord = null;
        antwoordGecontroleerd = false;
        laadVraag();
    } else {
        // Alle vragen gedaan
        alert(`Gefeliciteerd! Je hebt alle ${vragen.length} vragen van ${huidigVak} gemaakt!`);
    }
}

// ==================== FUNCTIES VOOR CHAT (MET REKENMACHINE) ====================
function verstuurBericht() {
    const input = document.getElementById('userInput');
    const bericht = input.value.trim();
    
    if (bericht === '') return;
    
    // Voeg gebruikersbericht toe
    voegBerichtToe(bericht, 'user');
    input.value = '';
    
    // Simuleer AI-antwoord
    setTimeout(() => {
        const antwoord = genereerAntwoord(bericht.toLowerCase());
        voegBerichtToe(antwoord, 'bot');
    }, 500);
}

function voegBerichtToe(tekst, afzender) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${afzender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = tekst;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    const nu = new Date();
    timeDiv.textContent = `${nu.getHours().toString().padStart(2, '0')}:${nu.getMinutes().toString().padStart(2, '0')}`;
    
    contentDiv.appendChild(timeDiv);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll naar beneden
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function genereerAntwoord(bericht) {
    // Maak de bericht schoon: kleine letters, geen leestekens
    const schoonBericht = bericht.toLowerCase().replace(/[?!,.]/g, '').trim();
    const woorden = schoonBericht.split(' ');
    
    // ===== REKENMACHINE =====
    // Check voor simpele sommen (bv. "5+3", "10-4", "6*7", "20/5")
    const simpeleSom = schoonBericht.match(/^(\d+)\s*([\+\-\*\/])\s*(\d+)$/);
    if (simpeleSom) {
        const getal1 = parseFloat(simpeleSom[1]);
        const operator = simpeleSom[2];
        const getal2 = parseFloat(simpeleSom[3]);
        
        let uitkomst;
        switch(operator) {
            case '+': uitkomst = getal1 + getal2; break;
            case '-': uitkomst = getal1 - getal2; break;
            case '*': uitkomst = getal1 * getal2; break;
            case '/': 
                if (getal2 === 0) return "❌ Kan niet delen door 0!";
                uitkomst = getal1 / getal2; 
                break;
            default: return "❌ Sorry, kan deze som niet maken.";
        }
        
        // Maak het netjes (geen .0 als het een heel getal is)
        if (Number.isInteger(uitkomst)) {
            return `✅ ${getal1} ${operator} ${getal2} = ${uitkomst}`;
        } else {
            return `✅ ${getal1} ${operator} ${getal2} = ${uitkomst.toFixed(2)}`;
        }
    }
    
    // Check voor "wat is 5+3" of "hoeveel is 10-4"
    if (schoonBericht.includes('wat is') || schoonBericht.includes('hoeveel is')) {
        const deel = schoonBericht.replace('wat is', '').replace('hoeveel is', '').trim();
        const getallen = deel.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
        if (getallen) {
            const getal1 = parseFloat(getallen[1]);
            const operator = getallen[2];
            const getal2 = parseFloat(getallen[3]);
            
            let uitkomst;
            switch(operator) {
                case '+': uitkomst = getal1 + getal2; break;
                case '-': uitkomst = getal1 - getal2; break;
                case '*': uitkomst = getal1 * getal2; break;
                case '/': 
                    if (getal2 === 0) return "❌ Kan niet delen door 0!";
                    uitkomst = getal1 / getal2; 
                    break;
                default: return "❌ Sorry, kan deze som niet maken.";
            }
            
            if (Number.isInteger(uitkomst)) {
                return `✅ ${getal1} ${operator} ${getal2} = ${uitkomst}`;
            } else {
                return `✅ ${getal1} ${operator} ${getal2} = ${uitkomst.toFixed(2)}`;
            }
        }
    }
    
    // Check voor "2+2+2" (langere sommen - simpel)
    if (schoonBericht.match(/[\d\s\+\-\*\/]+/)) {
        try {
            // Alleen cijfers en operatoren, geen letters
            const alleenSom = schoonBericht.replace(/[^0-9\+\-\*\/\s]/g, '');
            if (alleenSom && alleenSom.length > 0 && !alleenSom.includes('--')) {
                // Let op: dit is een simpele evaluatie, niet voor complexe dingen
                const delen = alleenSom.split(/[\+\-\*\/]/);
                if (delen.length <= 3) { // Alleen simpele sommen
                    const uitkomst = eval(alleenSom); // alleen voor simpele sommen!
                    if (!isNaN(uitkomst)) {
                        if (Number.isInteger(uitkomst)) {
                            return `✅ ${alleenSom} = ${uitkomst}`;
                        } else {
                            return `✅ ${alleenSom} = ${uitkomst.toFixed(2)}`;
                        }
                    }
                }
            }
        } catch (e) {
            // Niet evalueren als het fout gaat
        }
    }
    
    // ===== CHATBOT =====
    // Check voor exacte matches (prioriteit)
    for (let [sleutel, antwoord] of Object.entries(chatbotAntwoorden)) {
        if (schoonBericht === sleutel || schoonBericht.includes(' ' + sleutel) || schoonBericht.includes(sleutel + ' ')) {
            return antwoord;
        }
    }
    
    // Check voor losse woorden
    for (let woord of woorden) {
        if (chatbotAntwoorden[woord]) {
            return chatbotAntwoorden[woord];
        }
    }
    
    // Check voor woorddelen (bijvoorbeeld "spelling" in "spellingsregels")
    for (let [sleutel, antwoord] of Object.entries(chatbotAntwoorden)) {
        if (sleutel !== "standaard" && schoonBericht.includes(sleutel) && sleutel.length > 3) {
            return antwoord;
        }
    }
    
    // Check voor schoolvakken
    if (schoonBericht.includes('nederlands') || schoonBericht.includes('spelling') || 
        schoonBericht.includes('grammatica') || schoonBericht.includes('werkwoord') ||
        schoonBericht.includes('dt')) {
        return chatbotAntwoorden['nederlands'];
    }
    if (schoonBericht.includes('wiskunde') || schoonBericht.includes('reken') || 
        schoonBericht.includes('som') || schoonBericht.includes('formule') ||
        schoonBericht.includes('vergelijking') || schoonBericht.includes('kwadraat')) {
        return chatbotAntwoorden['wiskunde'];
    }
    if (schoonBericht.includes('engels') || schoonBericht.includes('english') || 
        schoonBericht.includes('vertaling') || schoonBericht.includes('translate')) {
        return chatbotAntwoorden['engels'];
    }
    
    // Check voor vragen (wie, wat, waar)
    if (schoonBericht.includes('wie ben jij') || schoonBericht.includes('wat ben jij')) {
        return "Ik ben DigiBuddy, jouw persoonlijke digitale mentor voor Nederlands, Wiskunde en Engels!";
    }
    if (schoonBericht.includes('wat kan jij') || schoonBericht.includes('wat doe jij')) {
        return chatbotAntwoorden['wat kan jij'];
    }
    
    // Standaard antwoord
    return chatbotAntwoorden['standaard'];
}

// ==================== INITIALISATIE ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM geladen! Script werkt vanuit js map!");
    
    // Check op welke pagina we zijn
    const huidigePagina = window.location.pathname.split('/').pop();
    
    if (huidigePagina === 'dashboard.html') {
        updateDashboard();
    }
    
    if (huidigePagina === 'oefeningen.html') {
        laadVraag();
    }
    
    if (huidigePagina === 'chat.html') {
        // Voeg welkomstbericht toe
        voegBerichtToe('👋 Hallo! Ik ben DigiBuddy. Stel me gerust een vraag over school!', 'bot');
    }
});