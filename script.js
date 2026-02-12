const start = document.getElementById("start");
const blokgry = document.getElementById("blokgry");
let czasZielony = null;
let czasKlikniecia = null;
let losowanieczasu = null;

// Funkcja odpowiedzialna za reset gry za pomocą przycisku
document.addEventListener('keydown', function (reset) {
    if (reset.key.toLowerCase() === 'r') {
        start.classList.remove("startblokada");
        blokgry.setAttribute("disabled", "disabled");
        start.removeAttribute("disabled");
        start.classList.add("starthover");
        start.value = "START";
        blokgry.value = "Rozpocznij grę przyciskiem START";
        document.getElementById("wynik").innerHTML = "Twój czas: ... ms";
        blokgry.style.cursor = "not-allowed";
        blokgry.classList.remove("zielony");
        blokgry.classList.add("czerwony");
        // sprawdzenie czy czas nie jest losowany, aby nie zbugować gry poprzez spamienie
        if (losowanieczasu !== null) {
            clearTimeout(losowanieczasu);
            losowanieczasu = null;
        }
        czasZielony = null; // reset czasu zmiany koloru
        czasKlikniecia = null; // reset czasu kliknięcia
    }
})

// funkcja odpowiedzialna za start gry
function gra_start() {
    if (losowanieczasu !== null) {
        clearTimeout(losowanieczasu);
        losowanieczasu = null;
    }
    start.value = "Gra w toku";
    start.classList.remove("starthover");
    start.classList.add("startblokada");
    start.setAttribute("disabled", "disabled");
    blokgry.removeAttribute("disabled");
    blokgry.value = "Czekaj na zmianę koloru na zielony..."
    blokgry.classList.remove("zielony");
    blokgry.classList.add("czerwony");
    blokgry.style.cursor = "pointer";
    document.getElementById("wynik").innerHTML = "Twój czas: ... ms";
    czasZielony = null;
    czasKlikniecia = null;
    // zmiana koloru bloku na zielony
    losowanieczasu = setTimeout(() => {
        if (blokgry.classList.contains("czerwony")) {
            blokgry.classList.remove("czerwony");
            blokgry.classList.add("zielony");
            blokgry.value = "Kliknij!";
            const audio = new Audio("alert.wav");
            audio.play();
            czasZielony = new Date();
        }
        losowanieczasu = null;
    }, 5000 + Math.random() * 5000);
}

// funkcja odpowiedzialna za samą grę (czas reakcji)
function gra() {
    if (!(blokgry.hasAttribute("disabled")) && blokgry.classList.contains("czerwony")) {
        blokgry.setAttribute("disabled", "disabled");
        blokgry.value = "Kliknąłeś zbyt szybko! Zacznij od nowa!";
        start.removeAttribute("disabled");
        start.classList.add("starthover");
        start.value = "START";
        blokgry.style.cursor = "not-allowed";
        start.classList.remove("startblokada");
        blokgry.style.color = "black";
        if (losowanieczasu !== null) {
            clearTimeout(losowanieczasu);
            losowanieczasu = null;
        }
    }
    if (blokgry.classList.contains("zielony")) {
        czasKlikniecia = new Date();
        const czasReakcji = czasKlikniecia - czasZielony; // obliczanie czasu reakcji
        blokgry.value = "Kliknąłeś we właściwym momencie!";
        blokgry.setAttribute("disabled", "disabled");
        blokgry.style.cursor = "not-allowed";
        start.removeAttribute("disabled");
        start.classList.add("starthover");
        start.classList.remove("startblokada");
        start.value = "START";
        document.getElementById("wynik").innerHTML = "Twój czas: <i>" + czasReakcji + "</i> ms";
    }
}

