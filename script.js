// ---------- Témata podle ročníků ----------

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
    "Násobení (celá násobilka)",
    "Dělení (celá násobilka)",
    "Dělení se zbytkem",
    "Zaokrouhlování na stovky",
    "Číselný obor 0–1 000",
    "Písemné sčítání a odčítání",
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

// ---------- Výběr tématu podle ročníku ----------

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

// max = horní hranice, prechod = "ano" nebo "ne", min = nejmenší první číslo
function scitaniOdcitani(max, prechod, min = 1) {
  let a, b, text, vysledek, prechodJe;

  for (let pokus = 0; pokus < 1000; pokus++) {
    const scitani = Math.random() < 0.5;

    if (scitani) {
      a = nahodneCislo(min, max - 1);
      b = nahodneCislo(1, max - a);
      vysledek = a + b;
      text = a + " + " + b + " =";
      prechodJe = jePrechodScitani(a, b);
    } else {
      a = nahodneCislo(Math.max(2, min), max);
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

// Násobení: tabulka = pole čísel, z nichž se losuje (např. [2, 3, 5, 10])
function nasobeni(tabulka) {
  const n = tabulka[nahodneCislo(0, tabulka.length - 1)];
  const k = nahodneCislo(1, 10);

  // pořadí činitelů se losuje, aby se děti učily 3 · 4 i 4 · 3
  const text = Math.random() < 0.5 ? n + " · " + k + " =" : k + " · " + n + " =";
  return { text: text, vysledek: n * k };
}

// Dělení: dělí se číslem z tabulky, výsledek vyjde vždy celé číslo
function deleni(tabulka) {
  const n = tabulka[nahodneCislo(0, tabulka.length - 1)];
  const k = nahodneCislo(1, 10);
  return { text: (n * k) + " : " + n + " =", vysledek: k };
}

// Zaokrouhlení na desítky (5 se zaokrouhluje nahoru)
function zaokrouhleniNaDesitky() {
  let a;
  do {
    a = nahodneCislo(11, 99);
  } while (a % 10 === 0);   // celé desítky nezaokrouhlujeme
  return { text: a + " ≈", vysledek: Math.round(a / 10) * 10 };
}
// Dělení se zbytkem: příklad se sestavuje pozpátku, aby zbytek vyšel vždy
function deleniSeZbytkem() {
  const delitel = nahodneCislo(2, 9);
  const podil = nahodneCislo(1, 9);
  const zbytek = nahodneCislo(1, delitel - 1);
  const delenec = delitel * podil + zbytek;
  return { text: delenec + " : " + delitel + " =", vysledek: podil + " zb. " + zbytek };
}

// Zaokrouhlení na stovky (50 se zaokrouhluje nahoru)
function zaokrouhleniNaStovky() {
  let a;
  do {
    a = nahodneCislo(101, 999);
  } while (a % 100 === 0);
  return { text: a + " ≈", vysledek: Math.round(a / 100) * 100 };
}
// Číselný obor do 1 000: každý příklad je náhodně jednoho ze tří druhů
function ciselnyObor1000() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    // porovnávání; druhé číslo je často blízko prvnímu, ať to není moc snadné
    const a = nahodneCislo(100, 999);
    const b = Math.random() < 0.5 ? nahodneCislo(100, 999) : a + nahodneCislo(-20, 20);
    let znak = "=";
    if (a < b) znak = "<";
    if (a > b) znak = ">";
    return { text: a + " ○ " + b, vysledek: znak };
  }

  if (druh === 2) {
    // číslo před a po
    const a = nahodneCislo(101, 998);
    if (Math.random() < 0.5) {
      return { text: "Před " + a + ":", vysledek: a - 1 };
    }
    return { text: "Po " + a + ":", vysledek: a + 1 };
  }

  // skládání čísla ze stovek, desítek a jednotek
  const s = nahodneCislo(1, 9);
  const d = nahodneCislo(0, 9);
  const j = nahodneCislo(0, 9);
  return {
    text: (s * 100) + " + " + (d * 10) + " + " + j + " =",
    vysledek: s * 100 + d * 10 + j
  };
}
// Písemné sčítání a odčítání do 1 000 (čísla pod sebou)
function pisemneScitaniOdcitani() {
  if (Math.random() < 0.5) {
    const a = nahodneCislo(100, 899);
    const b = nahodneCislo(100, 999 - a);   // součet nikdy nepřekročí 999
    return {
      text: a + " + " + b + " =",
      vysledek: a + b,
      pisemne: { a: a, b: b, znak: "+" }
    };
  }

  const a = nahodneCislo(200, 999);
  const b = nahodneCislo(100, a - 1);       // rozdíl nikdy nevyjde záporný
  return {
    text: a + " − " + b + " =",
    vysledek: a - b,
    pisemne: { a: a, b: b, znak: "−" }
  };
}
// Které téma používá který generátor (názvy musí přesně sedět s temata)
const generatory = {
  // 1. ročník
  "Sčítání a odčítání do 10": function () { return scitaniOdcitani(10, "ne"); },
  "Sčítání a odčítání do 20": function () { return scitaniOdcitani(20, "ne"); },
  "Sčítání a odčítání do 20 s přechodem přes desítku": function () { return scitaniOdcitani(20, "ano"); },
  "Porovnávání čísel": porovnavani,

  // 2. ročník
  "Sčítání a odčítání do 100": function () { return scitaniOdcitani(100, "ne", 10); },
  "Sčítání a odčítání do 100 s přechodem přes desítku": function () { return scitaniOdcitani(100, "ano", 10); },
  "Násobení 2, 3, 5, 10": function () { return nasobeni([2, 3, 5, 10]); },
  "Dělení 2, 3, 5, 10": function () { return deleni([2, 3, 5, 10]); },
  "Zaokrouhlování na desítky": zaokrouhleniNaDesitky,
   // 3. ročník
  "Násobení (celá násobilka)": function () { return nasobeni([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
  "Dělení (celá násobilka)": function () { return deleni([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
  "Dělení se zbytkem": deleniSeZbytkem,
  "Zaokrouhlování na stovky": zaokrouhleniNaStovky,
  "Číselný obor 0–1 000": ciselnyObor1000,
  "Písemné sčítání a odčítání": pisemneScitaniOdcitani
};

// ---------- Rámečky ----------

// Čísla pod sebou: řádek s prvním číslem, řádek se znaménkem a druhým číslem, místo na výsledek
function vytvorPisemne(p) {
  const blok = document.createElement("div");
  blok.className = "pisemne";
  blok.innerHTML =
    '<div class="radek"><span></span><span>' + p.a + '</span></div>' +
    '<div class="radek"><span>' + p.znak + '</span><span>' + p.b + '</span></div>' +
    '<div class="misto-vysledku"></div>';
  return blok;
}

function vytvorRamecky(polozky, jeReseni) {
  const mrizka = document.createElement("div");
  mrizka.className = "mrizka";

  polozky.forEach(function (p, i) {
    const ramecek = document.createElement("div");
    ramecek.className = "ramecek";

    const cislo = document.createElement("span");
    cislo.className = "cislo";
    cislo.textContent = i + 1;
    ramecek.appendChild(cislo);

    if (p.pisemne && !jeReseni) {
      // písemný příklad: čísla pod sebou
      ramecek.classList.add("ramecek-pisemne");
      ramecek.appendChild(vytvorPisemne(p.pisemne));
    } else {
      const obsah = document.createElement("span");
      obsah.textContent = jeReseni ? p.vysledek : p.text;
      ramecek.appendChild(obsah);

      // linka na odpověď všude kromě porovnávání
      if (!jeReseni && !p.text.includes("○")) {
        const mezera = document.createElement("span");
        mezera.className = "mezera";
        ramecek.appendChild(mezera);
      }
    }

    mrizka.appendChild(ramecek);
  });

  return mrizka;
}

// Zmenší písmo tak, aby se nejdelší příklad vešel do rámečku na jeden řádek.
// Všechny rámečky dostanou stejnou velikost, ať list vypadá jednotně.
function prizpusobPisma(mrizka) {
  const ramecky = mrizka.querySelectorAll(".ramecek");
  let nejmensi = Infinity;

  ramecky.forEach(function (r) {
    let velikost = parseFloat(getComputedStyle(r).fontSize);
    r.style.fontSize = velikost + "px";

    // zmenšuj po 1 px, dokud obsah přesahuje rámeček
    while (r.scrollWidth > r.clientWidth && velikost > 10) {
      velikost--;
      r.style.fontSize = velikost + "px";
    }

    nejmensi = Math.min(nejmensi, velikost);
  });

  ramecky.forEach(function (r) {
    r.style.fontSize = nejmensi + "px";
  });
}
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

    const pocet = Number(document.getElementById("pocet").value);
  const priklady = [];
  for (let i = 0; i < pocet; i++) {
    priklady.push(generator());
  }

   // hlavička listu: na obrazovce je vidět nadpis, při tisku i jméno a datum
  const hlavicka = document.createElement("div");
  hlavicka.className = "hlavicka-listu";
  hlavicka.innerHTML =
    '<h2>' + tema.value + '</h2>' +
    '<div class="jmeno-radek">' +
      '<span>Jméno: <span class="linka"></span></span>' +
      '<span>Datum: <span class="linka kratka"></span></span>' +
    '</div>';
  vystup.appendChild(hlavicka);

  const mrizkaUloh = vytvorRamecky(priklady, false);
  vystup.appendChild(mrizkaUloh);
  prizpusobPisma(mrizkaUloh);

  const nadpisReseni = document.createElement("h2");
  nadpisReseni.className = "reseni-nadpis";
  nadpisReseni.textContent = "Řešení";
  vystup.appendChild(nadpisReseni);

  vystup.appendChild(vytvorRamecky(priklady, true));

  const tisk = document.createElement("button");
  tisk.type = "button";
  tisk.className = "tisk-tlacitko";
  tisk.textContent = "Vytisknout / uložit jako PDF";
  tisk.addEventListener("click", function () {
    window.print();
  });
  vystup.appendChild(tisk);
});
