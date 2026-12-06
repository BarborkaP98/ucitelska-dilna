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
    "Násobení 2, 3, 5, 10",
    "Dělení 2, 3, 5, 10",
    "Zaokrouhlování na desítky",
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
// ---------- Pomocné funkce ----------

function nahodneCislo(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Sčítání: přechod nastává, když jednotky dají víc než 10 (8 + 5, 7 + 6)
function jePrechodScitani(a, b) {
  return (a % 10) + (b % 10) > 10;
}

// Odčítání: přechod nastává, když jednotky menšence jsou menší než menšitele (13 − 5)
function jePrechodOdcitani(a, b) {
  return (a % 10) < (b % 10);
}

// ---------- Generátory ----------

// max = horní hranice (10 nebo 20), prechod = "ano" nebo "ne"
function scitaniOdcitani(max, prechod) {
  let a, b, text, vysledek, prechodJe;

  for (let pokus = 0; pokus < 1000; pokus++) {
    const scitani = Math.random() < 0.5;

    if (scitani) {
      a = nahodneCislo(1, max - 1);
      b = nahodneCislo(1, max - a);
      vysledek = a + b;
      text = a + " + " + b + " =";
      prechodJe = jePrechodScitani(a, b);
    } else {
      a = nahodneCislo(2, max);
      b = nahodneCislo(1, a - 1);
      vysledek = a - b;
      text = a + " − " + b + " =";
      prechodJe = jePrechodOdcitani(a, b);
    }

    // do 10 se přechod neřeší, jinak musí příklad sedět na zvolený přepínač
    if (max <= 10 || (prechod === "ano") === prechodJe) {
      break;
    }
  }

  return { text: text, vysledek: vysledek };
}

function porovnavani() {
  const a = nahodneCislo(0, 20);
  const b = nahodneCislo(0, 20);
  let znak = "=";
  if (a < b) znak = "<";
  if (a > b) znak = ">";
  return { text: a + " ○ " + b, vysledek: znak };
}

// Které téma používá který generátor (názvy musí přesně sedět s temata)
const generatory = {
  "Sčítání a odčítání do 10": function () { return scitaniOdcitani(10, "ne"); },
  "Sčítání a odčítání do 20": function () { return scitaniOdcitani(20, "ne"); },
  "Sčítání a odčítání do 20 s přechodem přes desítku": function () { return scitaniOdcitani(20, "ano"); },
  "Porovnávání čísel": porovnavani
};

// ---------- Zobrazení na stránce ----------

const tlacitko = document.getElementById("vygenerovat");
const vystup = document.getElementById("vystup");

tlacitko.addEventListener("click", function () {
  const generator = generatory[tema.value];

  vystup.innerHTML = "";

  if (!generator) {
    vystup.textContent = "Pro toto téma zatím generátor nemáme.";
    return;
  }

  const priklady = [];
  for (let i = 0; i < 10; i++) {
    priklady.push(generator());
  }

  const nadpisUloh = document.createElement("h2");
  nadpisUloh.textContent = "Příklady";
  vystup.appendChild(nadpisUloh);

vystup.appendChild(vytvorRamecky(priklady, false));
  const nadpisReseni = document.createElement("h2");
  nadpisReseni.textContent = "Řešení";
  vystup.appendChild(nadpisReseni);

vystup.appendChild(vytvorRamecky(priklady, true));
});

function vytvorRamecky(polozky, jeReseni) {
  const mrizka = document.createElement("div");
  mrizka.className = "mrizka";

  polozky.forEach(function (p, i) {
    const ramecek = document.createElement("div");
    ramecek.className = "ramecek";

    const cislo = document.createElement("span");
    cislo.className = "cislo";
    cislo.textContent = i + 1;

    const obsah = document.createElement("span");
    obsah.textContent = jeReseni ? p.vysledek : p.text;

    ramecek.appendChild(cislo);
    ramecek.appendChild(obsah);

    // místo na odpověď jen u příkladů, které končí rovnítkem
    if (!jeReseni && p.text.endsWith("=")) {
      const mezera = document.createElement("span");
      mezera.className = "mezera";
      ramecek.appendChild(mezera);
    }

    mrizka.appendChild(ramecek);
  });

  return mrizka;
}
