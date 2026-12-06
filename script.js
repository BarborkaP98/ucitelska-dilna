const temata = {
 "1": [
    "Sčítání a odčítání do 10",
    "Sčítání a odčítání do 20",
    "Sčítání a odčítání do 20 s přechodem přes desítku",
    "Porovnávání čísel"
  ],
  "2": [
    "Sčítání a odčítání do 100",
    "Sčítání a odčítání do 100 s přechodem přes desítku",
    "Násobení a dělení 2, 3, 5, 10",
    "Základní geometrické útvary, přímka a úsečka"
  ],
  "3": [
    "Číselný obor 0–1 000",
    "Písemné sčítání a odčítání",
    "Násobení a dělení, dělení se zbytkem",
    "Slovní úlohy a početní operace",
    "Základní geometrické konstrukce a měření"
  ],
  "4": [
    "Přirozená čísla do 1 000 000",
    "Písemné početní operace",
    "Zlomky – základní seznámení",
    "Jednotky a jejich převody",
    "Obvod a obsah základních rovinných útvarů"
  ],
  "5": [
    "Početní operace s přirozenými čísly",
    "Zlomky a desetinná čísla",
    "Slovní úlohy a praktické využití matematiky",
    "Jednotky a jejich převody",
    "Obvod a obsah rovinných útvarů",
    "Geometrické konstrukce a souměrnost"
  ],
  "6": [
    "Desetinná čísla a početní operace",
    "Dělitelnost přirozených čísel",
    "Úhly a jejich vlastnosti",
    "Trojúhelníky a jejich konstrukce",
    "Osová souměrnost",
    "Povrch a objem krychle a kvádru"
  ],
  "7": [
    "Zlomky a početní operace s nimi",
    "Celá a racionální čísla",
    "Procenta a promile",
    "Poměr a přímá úměrnost",
    "Shodnost a konstrukce trojúhelníků",
    "Obvod a obsah rovinných útvarů, hranoly"
  ],
  "8": [
    "Mocniny a odmocniny",
    "Výrazy s proměnnou a mnohočleny",
    "Lineární rovnice",
    "Pythagorova věta",
    "Přímá a nepřímá úměrnost, procenta",
    "Kruh, kružnice a válec"
  ],
  "9": [
    "Lomené výrazy a rovnice",
    "Soustavy rovnic a slovní úlohy",
    "Funkce a jejich grafy",
    "Podobnost a goniometrické funkce",
    "Povrch a objem těles",
    "Finanční matematika"
  ]
};
const rocnik = document.getElementById("rocnik");
const tema = document.getElementById("tema");

function naplnTemata() {
  tema.innerHTML = "";
  const seznam = temata[rocnik.value];

  seznam.forEach(function (nazev) {
    const moznost = document.createElement("option");
    moznost.textContent = nazev;
    tema.appendChild(moznost);
  });
}

rocnik.addEventListener("change", naplnTemata);
naplnTemata();
