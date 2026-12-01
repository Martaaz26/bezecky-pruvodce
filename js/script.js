/* ==========================================================================
   BĚŽECKÝ PRŮVODCE - JAVASCRIPT
   ========================================================================== */

// 1. KALKULAČKA TEMPA (kalkulacka.html)
// Z údajů z formuláře vypočítá tempo na kilometr a průměrnou rychlost.
function calculatePace(event) {
  // Zabrání běžnému odeslání formuláře a opětovnému načtení stránky.
  event.preventDefault();

  // Načtení vstupních polí a místa, kam se vypíše výsledek.
  var distanceInput = document.getElementById("distance");
  var timeInput = document.getElementById("time");
  var resultBox = document.getElementById("calc-result");

  // Funkce se používá na více stránkách; bez prvků kalkulačky není co počítat.
  if (!distanceInput || !timeInput || !resultBox) return;

  // Hodnoty z polí jsou text, proto je převedeme na desetinná čísla.
  var distanceKm = parseFloat(distanceInput.value);
  var timeMinutes = parseFloat(timeInput.value);

  // Nulová, záporná nebo nečíselná hodnota by vedla k neplatnému výsledku.
  if (isNaN(distanceKm) || isNaN(timeMinutes) || distanceKm <= 0 || timeMinutes <= 0) {
    resultBox.style.display = "block";
    resultBox.textContent = "Zadejte prosím platná kladná čísla pro vzdálenost i čas.";
    return;
  }

  // Tempo je počet minut na jeden kilometr; výsledek rozdělíme na minuty a sekundy.
  var paceDecimal = timeMinutes / distanceKm;
  var paceMin = Math.floor(paceDecimal);
  var paceSec = Math.round((paceDecimal - paceMin) * 60);

  // Zaokrouhlení může dát 60 sekund, které převedeme na další minutu.
  if (paceSec === 60) {
    paceMin += 1;
    paceSec = 0;
  }

  // Dvě číslice u sekund a převod celkového času na rychlost v kilometrech za hodinu.
  var formattedSec = paceSec < 10 ? "0" + paceSec : paceSec;
  var speedKmH = (distanceKm / (timeMinutes / 60)).toFixed(2);

  // Zobrazíme vypočtené tempo i rychlost ve výsledkovém panelu.
  resultBox.style.display = "block";
  resultBox.innerHTML = "Průměrné tempo: <strong>" + paceMin + ":" + formattedSec + " min/km</strong><br>" +
                        "Průměrná rychlost: <strong>" + speedKmH + " km/h</strong>";
}








// 2. FILTROVÁNÍ TRÉNINKOVÝCH PLÁNŮ (plany.html)
// Zobrazí všechny plány nebo pouze plán odpovídající vybrané kategorii.
function filterPlans(category) {
  // Při změně filtru nejprve zrušíme zvýraznění všech tlačítek.
  var buttons = document.querySelectorAll(".filter-buttons button");
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].classList.remove("active");
  }

  // Zvýrazníme tlačítko odpovídající zvolené kategorii, pokud existuje.
  var activeBtn = document.getElementById("btn-filter-" + category);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }

  // Každý plán porovnáme s kategorií a podle výsledku jej zobrazíme nebo skryjeme.
  var cards = document.querySelectorAll(".plan-card");
  if (!cards.length) return;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var planCategory = card.getAttribute("data-category");

    if (category === "all" || planCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}








// 3. TLAČÍTKO PRO NÁVRAT NA ZAČÁTEK (všechny stránky)
// Tlačítko se objeví až po posunutí stránky o více než 150 pixelů.
window.addEventListener("scroll", function () {
  var topButton = document.getElementById("btn-top");
  if (!topButton) return;

  if (window.pageYOffset > 150) {
    topButton.style.display = "block";
  } else {
    topButton.style.display = "none";
  }
});

function scrollToTop() {
  // Plynulý posun místo okamžitého skoku na začátek.
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.addEventListener("DOMContentLoaded", function () {
  // Po načtení HTML připojíme obsluhu kliknutí, pokud stránka tlačítko obsahuje.
  var topButton = document.getElementById("btn-top");
  if (topButton) {
    topButton.addEventListener("click", scrollToTop);
  }
});









// 4. KONTAKTNÍ FORMULÁŘ (kontakt.html)
// Zobrazí potvrzení, vymaže formulář a zabrání opětovnému načtení stránky.
function submitContactForm(event) {
  event.preventDefault();
  // Jméno použijeme pro personalizaci potvrzovací zprávy.
  var box = document.getElementById("contact-feedback");
  var name = document.getElementById("name").value;
  if (box) {
    box.style.display = "block";
    box.textContent = "Děkujeme, " + name + ". Vaše zpráva byla v pořádku odeslána!";
  }
  // Po zobrazení potvrzení vyčistíme odeslaná pole formuláře.
  var form = document.getElementById("contact-form");
  if (form) {
    form.reset();
  }
}
