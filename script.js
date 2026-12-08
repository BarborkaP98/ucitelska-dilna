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
    "Písemné sčítání a odčítání do 1 000",
    "Písemné sčítání bez přechodu do 1 000",
    "Písemné sčítání s přechodem do 1 000",
    "Písemné odčítání bez přechodu do 1 000",
    "Písemné odčítání s přechodem do 1 000",
    "Základní geometrické konstrukce a měření"
  ],
  "4": [
    "Přirozená čísla do 1 000 000",
    "Zaokrouhlování na tisíce",
    "Písemné sčítání a odčítání do 1 000 000",
    "Písemné sčítání bez přechodu do 1 000 000",
    "Písemné sčítání s přechodem do 1 000 000",
    "Písemné odčítání bez přechodu do 1 000 000",
    "Písemné odčítání s přechodem do 1 000 000",
    "Písemné násobení jednomístným číslem",
    "Písemné násobení dvojmístným číslem",
    "Písemné dělení jednomístným číslem",
    "Jednotky a jejich převody",
    "Obvod čtverce a obdélníku",
    "Obsah čtverce a obdélníku",
    "Zlomky – základní seznámení"
  ],
  "5": [
    "Písemné dělení dvojmístným číslem",
    "Písemné dělení trojmístným číslem",
    "Zlomky a desetinná čísla",
    "Slovní úlohy a praktické využití matematiky",
    "Jednotky a jejich převody",
    "Obvod čtverce, obdélníku a trojúhelníku",
    "Obsah čtverce a obdélníku (různé jednotky)",
    "Obvod a obsah čtverce a obdélníku dohromady",
    "Obvod a obsah: výpočet strany",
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

// Zapíše číslo s mezerami po tisících: 345678 -> 345 678
function formatuj(cislo) {
  return String(cislo).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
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
  return { text: a + " □ " + b, vysledek: znak };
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

// Zaokrouhlení na zadaný řád (10, 100, 1000, ...). Polovina se zaokrouhluje nahoru.
function zaokrouhleni(rad, max) {
  let a;
  do {
    a = nahodneCislo(rad + 1, max);
  } while (a % rad === 0);
  return { text: a + " ≈", vysledek: Math.round(a / rad) * rad };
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
    return { text: a + " □ " + b, vysledek: znak };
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

// Přechod při písemném sčítání: některý sloupec dá 10 a víc (např. 5 + 7)
function jePrechodPisemneScitani(a, b) {
  while (a > 0 || b > 0) {
    if ((a % 10) + (b % 10) >= 10) return true;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return false;
}

// Přechod při písemném odčítání: v některém sloupci je třeba půjčit (např. 3 − 8)
function jePrechodPisemneOdcitani(a, b) {
  while (b > 0) {
    if ((a % 10) < (b % 10)) return true;
    a = Math.floor(a / 10);
    b = Math.floor(b / 10);
  }
  return false;
}

// Písemné sčítání a odčítání (čísla pod sebou)
// max = 1000 nebo 1000000, operace = "+" nebo "−", prechod = "ano" nebo "ne"
function pisemneScitaniOdcitani(max, operace, prechod) {
  const dolni = max / 10;
  let a, b, vysledek;

  for (let pokus = 0; pokus < 5000; pokus++) {
    a = nahodneCislo(dolni, max - 1);
    b = nahodneCislo(dolni, max - 1);
    let maPrechod;

    if (operace === "+") {
      if (a + b >= max) continue;
      vysledek = a + b;
      maPrechod = jePrechodPisemneScitani(a, b);
    } else {
      if (a <= b) continue;
      vysledek = a - b;
      maPrechod = jePrechodPisemneOdcitani(a, b);
    }

    if (maPrechod === (prechod === "ano")) break;
  }

  return {
    text: a + " " + operace + " " + b + " =",
    vysledek: formatuj(vysledek),
    pisemne: { a: a, b: b, znak: operace }
  };
}

// Sčítání a odčítání dohromady: náhodně operace, s přechodem i bez
function pisemneSmisene(max) {
  const operace = Math.random() < 0.5 ? "+" : "−";
  const prechod = Math.random() < 0.5 ? "ano" : "ne";
  return pisemneScitaniOdcitani(max, operace, prechod);
}

// Přirozená čísla do 1 000 000: porovnávání, číslo před a po, skládání z řádů
function ciselnyObor1000000() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = nahodneCislo(100000, 999999);
    const b = Math.random() < 0.5 ? nahodneCislo(100000, 999999) : a + nahodneCislo(-2000, 2000);
    let znak = "=";
    if (a < b) znak = "<";
    if (a > b) znak = ">";
    return { text: formatuj(a) + " □ " + formatuj(b), vysledek: znak };
  }

  if (druh === 2) {
    const a = nahodneCislo(100001, 999998);
    if (Math.random() < 0.5) {
      return { text: "Před " + formatuj(a) + ":", vysledek: formatuj(a - 1) };
    }
    return { text: "Po " + formatuj(a) + ":", vysledek: formatuj(a + 1) };
  }

  // skládání ze tří různých řádů, např. 300 000 + 40 000 + 2
  const rady = [100000, 10000, 1000, 100, 10, 1];
  const vybrane = [];
  while (vybrane.length < 3) {
    const rad = rady[nahodneCislo(0, rady.length - 1)];
    if (!vybrane.includes(rad)) vybrane.push(rad);
  }
  vybrane.sort(function (x, y) { return y - x; });

  let soucet = 0;
  const casti = vybrane.map(function (rad) {
    const hodnota = nahodneCislo(1, 9) * rad;
    soucet += hodnota;
    return formatuj(hodnota);
  });

  return {
    text: casti[0] + "\n+ " + casti[1] + "\n+ " + casti[2] + " =",
    vysledek: formatuj(soucet)
  };
}

// Písemné násobení: cinitel = "jedno" (např. 3 847 · 6) nebo "dvou" (např. 358 · 47)
function pisemneNasobeni(cinitel) {
  let a, b, mista;
  if (cinitel === "jedno") {
    a = nahodneCislo(100, 9999);
    b = nahodneCislo(2, 9);
    mista = 1;
  } else {
    a = nahodneCislo(100, 999);
    b = nahodneCislo(11, 99);
    mista = 3;   // místo na dva dílčí součiny a výsledek
  }
  return {
    text: formatuj(a) + " · " + b + " =",
    vysledek: formatuj(a * b),
    pisemne: { a: a, b: b, znak: "·", mista: mista }
  };
}

// Písemné dělení jednomístným číslem, polovina příkladů se zbytkem
function pisemneDeleni() {
  const delitel = nahodneCislo(2, 9);
  const podil = nahodneCislo(100, 2999);
  const zbytek = Math.random() < 0.5 ? 0 : nahodneCislo(1, delitel - 1);
  const delenec = delitel * podil + zbytek;
  return {
    text: formatuj(delenec) + " : " + delitel + " =",
    vysledek: formatuj(podil) + (zbytek > 0 ? " zb. " + zbytek : ""),
    siroka: true
  };
}

// Písemné dělení vícemístným dělitelem; polovina příkladů vyjde se zbytkem
// delitelMin/Max = rozsah dělitele, podilMin/Max = rozsah podílu
function pisemneDeleniViceMistnym(delitelMin, delitelMax, podilMin, podilMax) {
  const delitel = nahodneCislo(delitelMin, delitelMax);
  const podil = nahodneCislo(podilMin, podilMax);
  const zbytek = Math.random() < 0.5 ? 0 : nahodneCislo(1, delitel - 1);   // zbytek je vždy menší než dělitel
  const delenec = delitel * podil + zbytek;
  return {
    text: formatuj(delenec) + " : " + delitel + " =",
    vysledek: formatuj(podil) + (zbytek > 0 ? " zb. " + zbytek : ""),
    siroka: true
  };
}

// Převody jednotek: velká -> malá (3 km = 3 000 m) i malá -> velká (4 000 m = 4 km)
function jednotky() {
  const prevody = [
    ["km", "m", 1000], ["m", "dm", 10], ["m", "cm", 100], ["dm", "cm", 10], ["cm", "mm", 10],
    ["kg", "g", 1000], ["t", "kg", 1000],
    ["l", "ml", 1000], ["hl", "l", 100],
    ["h", "min", 60], ["min", "s", 60]
  ];
  const p = prevody[nahodneCislo(0, prevody.length - 1)];
  const velka = p[0];
  const mala = p[1];
  const koef = p[2];
  const n = nahodneCislo(2, 20);

  if (Math.random() < 0.5) {
    return { text: n + " " + velka + " =", vysledek: formatuj(n * koef) + " " + mala, jednotka: mala, siroka: true };
  }
  return { text: formatuj(n * koef) + " " + mala + " =", vysledek: n + " " + velka, jednotka: velka, siroka: true };
}

// Obvod čtverce a obdélníku (zadání textem na víc řádků)
function obvodCtverceObdelniku() {
  if (Math.random() < 0.5) {
    const a = nahodneCislo(2, 20);
    return { text: "Čtverec\na = " + a + " cm\no =", vysledek: (4 * a) + " cm", jednotka: "cm" };
  }
  const a = nahodneCislo(3, 20);
  let b = nahodneCislo(2, 20);
  while (b === a) { b = nahodneCislo(2, 20); }
  return {
    text: "Obdélník\na = " + a + " cm\nb = " + b + " cm\no =",
    vysledek: (2 * (a + b)) + " cm",
    jednotka: "cm"
  };
}

// Obsah čtverce a obdélníku
function obsahCtverceObdelniku() {
  if (Math.random() < 0.5) {
    const a = nahodneCislo(2, 12);
    return { text: "Čtverec\na = " + a + " cm\nS =", vysledek: (a * a) + " cm²", jednotka: "cm²" };
  }
  const a = nahodneCislo(3, 12);
  let b = nahodneCislo(2, 12);
  while (b === a) { b = nahodneCislo(2, 12); }
  return {
    text: "Obdélník\na = " + a + " cm\nb = " + b + " cm\nS =",
    vysledek: (a * b) + " cm²",
    jednotka: "cm²"
  };
}
// ---------- Obvod a obsah, 5. ročník ----------

// Obvod čtverce, obdélníku a trojúhelníku; jednotka se losuje (mm, cm, m)
function obvodRovinnych() {
  const j = vyber(["mm", "cm", "m"]);
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = nahodneCislo(5, 60);
    return { text: "Čtverec\na = " + a + " " + j + "\no =", vysledek: (4 * a) + " " + j, jednotka: j };
  }

  if (druh === 2) {
    const a = nahodneCislo(5, 60);
    let b = nahodneCislo(5, 60);
    while (b === a) { b = nahodneCislo(5, 60); }
    return {
      text: "Obdélník\na = " + a + " " + j + "\nb = " + b + " " + j + "\no =",
      vysledek: (2 * (a + b)) + " " + j,
      jednotka: j
    };
  }

  // trojúhelník: součet dvou stran musí být vždy větší než třetí strana
  let a, b, c;
  do {
    a = nahodneCislo(5, 40);
    b = nahodneCislo(5, 40);
    c = nahodneCislo(5, 40);
  } while (a + b <= c || a + c <= b || b + c <= a);
  return {
    text: "Trojúhelník\na = " + a + " " + j + "\nb = " + b + " " + j + "\nc = " + c + " " + j + "\no =",
    vysledek: (a + b + c) + " " + j,
    jednotka: j
  };
}

// Obsah čtverce a obdélníku; jednotka obsahu podle jednotky délky
function obsahRovinnych() {
  const j = vyber(["mm", "cm", "m"]);
  const j2 = j + "²";

  if (Math.random() < 0.5) {
    const a = nahodneCislo(3, 25);
    return { text: "Čtverec\na = " + a + " " + j + "\nS =", vysledek: (a * a) + " " + j2, jednotka: j2 };
  }

  const a = nahodneCislo(3, 30);
  let b = nahodneCislo(3, 30);
  while (b === a) { b = nahodneCislo(3, 30); }
  return {
    text: "Obdélník\na = " + a + " " + j + "\nb = " + b + " " + j + "\nS =",
    vysledek: (a * b) + " " + j2,
    jednotka: j2
  };
}

// Obvod a obsah dohromady: každý příklad se ptá buď na obvod, nebo na obsah
function obvodAObsah() {
  return Math.random() < 0.5 ? obvodRovinnych() : obsahRovinnych();
}

// Výpočet strany z obvodu nebo z obsahu
function stranaZObvoduObsahu() {
  const j = vyber(["cm", "m"]);
  const j2 = j + "²";
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    // obvod čtverce -> strana
    const a = nahodneCislo(3, 30);
    return { text: "Čtverec\no = " + (4 * a) + " " + j + "\na =", vysledek: a + " " + j, jednotka: j };
  }

  if (druh === 2) {
    // obvod obdélníku a jedna strana -> druhá strana
    const a = nahodneCislo(4, 25);
    let b = nahodneCislo(3, 25);
    while (b === a) { b = nahodneCislo(3, 25); }
    return {
      text: "Obdélník\no = " + (2 * (a + b)) + " " + j + "\na = " + a + " " + j + "\nb =",
      vysledek: b + " " + j,
      jednotka: j
    };
  }

  if (druh === 3) {
    // obsah čtverce -> strana
    const a = nahodneCislo(2, 15);
    return { text: "Čtverec\nS = " + (a * a) + " " + j2 + "\na =", vysledek: a + " " + j, jednotka: j };
  }

  // obsah obdélníku a jedna strana -> druhá strana
  const a = nahodneCislo(3, 15);
  let b = nahodneCislo(3, 15);
  while (b === a) { b = nahodneCislo(3, 15); }
  return {
    text: "Obdélník\nS = " + (a * b) + " " + j2 + "\na = " + a + " " + j + "\nb =",
    vysledek: b + " " + j,
    jednotka: j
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
  "Písemné sčítání a odčítání do 1 000": function () { return pisemneSmisene(1000); },
  "Písemné sčítání bez přechodu do 1 000": function () { return pisemneScitaniOdcitani(1000, "+", "ne"); },
  "Písemné sčítání s přechodem do 1 000": function () { return pisemneScitaniOdcitani(1000, "+", "ano"); },
  "Písemné odčítání bez přechodu do 1 000": function () { return pisemneScitaniOdcitani(1000, "−", "ne"); },
  "Písemné odčítání s přechodem do 1 000": function () { return pisemneScitaniOdcitani(1000, "−", "ano"); },

  // 4. ročník
  "Přirozená čísla do 1 000 000": ciselnyObor1000000,
  "Zaokrouhlování na tisíce": function () { return zaokrouhleni(1000, 9999); },
  "Písemné sčítání a odčítání do 1 000 000": function () { return pisemneSmisene(1000000); },
  "Písemné sčítání bez přechodu do 1 000 000": function () { return pisemneScitaniOdcitani(1000000, "+", "ne"); },
  "Písemné sčítání s přechodem do 1 000 000": function () { return pisemneScitaniOdcitani(1000000, "+", "ano"); },
  "Písemné odčítání bez přechodu do 1 000 000": function () { return pisemneScitaniOdcitani(1000000, "−", "ne"); },
  "Písemné odčítání s přechodem do 1 000 000": function () { return pisemneScitaniOdcitani(1000000, "−", "ano"); },
  "Písemné násobení jednomístným číslem": function () { return pisemneNasobeni("jedno"); },
  "Písemné násobení dvojmístným číslem": function () { return pisemneNasobeni("dvou"); },
  "Písemné dělení jednomístným číslem": pisemneDeleni,
  "Jednotky a jejich převody": jednotky,
  "Obvod čtverce a obdélníku": obvodCtverceObdelniku,
  "Obsah čtverce a obdélníku": obsahCtverceObdelniku,

  // 5. ročník
  "Písemné dělení dvojmístným číslem": function () { return pisemneDeleniViceMistnym(11, 99, 100, 999); },
  "Písemné dělení trojmístným číslem": function () { return pisemneDeleniViceMistnym(101, 999, 10, 99); },
  "Obvod čtverce, obdélníku a trojúhelníku": obvodRovinnych,
  "Obsah čtverce a obdélníku (různé jednotky)": obsahRovinnych,
  "Obvod a obsah čtverce a obdélníku dohromady": obvodAObsah,
  "Obvod a obsah: výpočet strany": stranaZObvoduObsahu
};

// ---------- Slovní úlohy ----------

// k = koncovka minulého času: "měl" + "" nebo "měl" + "a"
const osoby = [
  { jmeno: "Lukáš", k: "" }, { jmeno: "Bára", k: "a" },
  { jmeno: "Martin", k: "" }, { jmeno: "Kačka", k: "a" },
  { jmeno: "Petr", k: "" }, { jmeno: "Anička", k: "a" },
  { jmeno: "František", k: "" }, { jmeno: "Maruška", k: "a" }
];

// tvary: 1 (4. pád), 2–4, 5 a více
const predmety = [
  ["jablko", "jablka", "jablek"],
  ["autíčko", "autíčka", "autíček"],
  ["nálepku", "nálepky", "nálepek"],
  ["pastelku", "pastelky", "pastelek"],
  ["bonbon", "bonbony", "bonbonů"],
  ["sešit", "sešity", "sešitů"],
  ["kytku", "kytky", "kytek"]
];

function vyber(pole) {
  return pole[nahodneCislo(0, pole.length - 1)];
}

// Správný tvar podstatného jména: 1 jablko, 3 jablka, 5 jablek
function sklon(n, tvary) {
  const cislo = formatuj(n);
  if (n === 1) return cislo + " " + tvary[0];
  if (n >= 2 && n <= 4) return cislo + " " + tvary[1];
  return cislo + " " + tvary[2];
}

// Sčítání nebo odčítání; min = nejmenší povolené číslo v zadání
function slovniScitaniOdcitani(max, min = 1) {
  const o = vyber(osoby);
  const p = vyber(predmety);

  if (Math.random() < 0.5) {
    const a = nahodneCislo(min, max - min);
    const b = nahodneCislo(min, max - a);
    return {
      text: o.jmeno + " měl" + o.k + " " + sklon(a, p) + ". Dostal" + o.k + " ještě " + sklon(b, p) + ". Kolik jich má teď?",
      vypocet: formatuj(a) + " + " + formatuj(b) + " = " + formatuj(a + b),
      odpoved: o.jmeno + " má teď " + sklon(a + b, p) + "."
    };
  }

  const a = nahodneCislo(2 * min, max);
  const b = nahodneCislo(min, a - min);
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(a, p) + ". Rozdal" + o.k + " " + sklon(b, p) + ". Kolik jich teď má?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: o.jmeno + " má teď " + sklon(a - b, p) + "."
  };
}

// ---------- Slovní úlohy na násobení ----------

const slovaKrat = ["", "", "dvakrát", "třikrát", "čtyřikrát", "pětkrát", "šestkrát", "sedmkrát", "osmkrát", "devětkrát", "desetkrát"];

// 1) Stejné skupiny
const skupiny = [
  { kde: "Na každém talíři", sloveso: "je", vsech: "talířích", vec: ["jablko", "jablka", "jablek"] },
  { kde: "Na každé polici", sloveso: "stojí", vsech: "policích", vec: ["kniha", "knihy", "knih"] },
  { kde: "Na každém stole", sloveso: "leží", vsech: "stolech", vec: ["pastelka", "pastelky", "pastelek"] },
  { kde: "Na každé lavici", sloveso: "sedí", vsech: "lavicích", vec: ["žák", "žáci", "žáků"] }
];

function nasobeniSkupiny(n, k) {
  const s = vyber(skupiny);
  return {
    text: s.kde + " " + s.sloveso + " " + sklon(n, s.vec) + ". Kolik jich je dohromady na " + k + " " + s.vsech + "?",
    vypocet: k + " · " + n + " = " + (k * n),
    odpoved: "Dohromady " + s.sloveso + " " + sklon(k * n, s.vec) + "."
  };
}

// 2) Cena
const zbozi = [
  { nazev: "Zmrzlina", vec: ["zmrzlinu", "zmrzliny", "zmrzlin"] },
  { nazev: "Rohlík", vec: ["rohlík", "rohlíky", "rohlíků"] },
  { nazev: "Tužka", vec: ["tužku", "tužky", "tužek"] },
  { nazev: "Lízátko", vec: ["lízátko", "lízátka", "lízátek"] }
];

function nasobeniCena(n, k) {
  const z = vyber(zbozi);
  return {
    text: z.nazev + " stojí " + n + " Kč. Kolik korun zaplatíme za " + sklon(k, z.vec) + "?",
    vypocet: k + " · " + n + " = " + (k * n),
    odpoved: "Za " + sklon(k, z.vec) + " zaplatíme " + (k * n) + " Kč."
  };
}

// 3) Kolikrát víc
function nasobeniKolikrat(n, k) {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }
  const p = vyber(predmety);
  return {
    text: o1.jmeno + " má " + sklon(n, p) + ". " + o2.jmeno + " jich má " + slovaKrat[k] + " víc. Kolik " + p[2] + " má " + o2.jmeno + "?",
    vypocet: n + " · " + k + " = " + (n * k),
    odpoved: o2.jmeno + " má " + sklon(n * k, p) + "."
  };
}

// 4) Dny
const cinnosti = [
  { sloveso: "čte", vysledek: "přečte", vec: ["stranu", "strany", "stran"] },
  { sloveso: "sbírá", vysledek: "nasbírá", vec: ["známku", "známky", "známek"] }
];

function nasobeniDny(n, k) {
  const o = vyber(osoby);
  const c = vyber(cinnosti);
  const dny = ["den", "dny", "dní"];
  return {
    text: o.jmeno + " " + c.sloveso + " každý den " + sklon(n, c.vec) + ". Kolik " + c.vec[2] + " " + c.vysledek + " " + o.jmeno + " za " + sklon(k, dny) + "?",
    vypocet: k + " · " + n + " = " + (k * n),
    odpoved: "Za " + sklon(k, dny) + " " + c.vysledek + " " + o.jmeno + " " + sklon(k * n, c.vec) + "."
  };
}

// Hlavní funkce: z tabulky se vybere číslo z násobilky a náhodně jeden z druhů úloh
function slovniNasobeni(tabulka) {
  const n = vyber(tabulka.filter(function (c) { return c > 1; }));
  const k = nahodneCislo(2, 10);
  const druhy = [nasobeniSkupiny, nasobeniCena, nasobeniKolikrat, nasobeniDny];
  return vyber(druhy)(n, k);
}

// ---------- Slovní úloha na násobení pro 4. ročník (velká čísla) ----------

const velkeVeci = [
  ["šroub", "šrouby", "šroubů"],
  ["cihla", "cihly", "cihel"],
  ["knoflík", "knoflíky", "knoflíků"],
  ["korálek", "korálky", "korálků"]
];

function slovniNasobeniVelka() {
  const n = nahodneCislo(120, 999);   // kusů v jedné krabici
  const k = nahodneCislo(2, 9);       // počet krabic
  const v = vyber(velkeVeci);
  return {
    text: "V jedné krabici je " + sklon(n, v) + ". Kolik " + v[2] + " je dohromady v " + k + " krabicích?",
    vypocet: formatuj(n) + " · " + k + " = " + formatuj(n * k),
    odpoved: "Dohromady je " + sklon(n * k, v) + "."
  };
}

// ---------- Slovní úlohy na odčítání (další druhy) ----------

// O kolik víc
function slovniOdcitaniRozdil(max, min = 1) {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }
  const p = vyber(predmety);
  const a = nahodneCislo(2 * min, max);
  const b = nahodneCislo(min, a - min);
  return {
    text: o1.jmeno + " má " + sklon(a, p) + ". " + o2.jmeno + " má " + sklon(b, p) + ". O kolik " + p[2] + " má " + o1.jmeno + " víc?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: o1.jmeno + " má o " + sklon(a - b, p) + " víc."
  };
}

// Kolik ještě chybí / se vejde
function slovniOdcitaniChybi(max, min = 1) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const m = Math.max(2, min);
  const a = nahodneCislo(Math.max(5, 2 * min), max);
  const b = nahodneCislo(m, a - m);
  return {
    text: "Krabice pojme " + sklon(a, p) + ". " + o.jmeno + " do ní dal" + o.k + " " + sklon(b, p) + ". Kolik jich ještě může dát?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: "Ještě může dát " + sklon(a - b, p) + "."
  };
}

// Sčítání a odčítání dohromady: při každém vygenerování se vybere jeden z druhů
function slovniScitaniOdcitaniVice(max, min = 1) {
  const druhy = [slovniScitaniOdcitani, slovniOdcitaniRozdil, slovniOdcitaniChybi];
  return vyber(druhy)(max, min);
}

// ---------- Slovní úlohy na dělení ----------

const nadoby = [
  { kam: "Do každého košíku", tvary: ["košík", "košíky", "košíků"] },
  { kam: "Do každé krabice", tvary: ["krabici", "krabice", "krabic"] },
  { kam: "Na každý talíř", tvary: ["talíř", "talíře", "talířů"] }
];

const minulaCinnost = [
  { sloveso: "přečetl", vec: ["stranu", "strany", "stran"] },
  { sloveso: "nasbíral", vec: ["známku", "známky", "známek"] }
];

// 1) Rozdělit rovným dílem: kolik dostane každý
function slovniDeleniRovnym(d, podil) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const celkem = d * podil;
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(celkem, p) + ". Rozdělil" + o.k + " je rovným dílem pro " + sklon(d, ["kamaráda", "kamarády", "kamarádů"]) + ". Kolik jich dostal každý?",
    vypocet: formatuj(celkem) + " : " + d + " = " + podil,
    odpoved: "Každý dostal " + sklon(podil, p) + "."
  };
}

// 2) Po kolika: kolik nádob potřebujeme
function slovniDeleniPo(d, podil) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const n = vyber(nadoby);
  const celkem = d * podil;
  return {
    text: o.jmeno + " má " + sklon(celkem, p) + ". " + n.kam + " dá " + sklon(d, p) + ". Kolik " + n.tvary[2] + " potřebuje?",
    vypocet: formatuj(celkem) + " : " + d + " = " + podil,
    odpoved: o.jmeno + " potřebuje " + sklon(podil, n.tvary) + "."
  };
}

// 3) Cena jednoho kusu
function slovniDeleniCena(d, podil) {
  const z = vyber(zbozi);
  const celkem = d * podil;
  return {
    text: sklon(d, z.vec) + " stojí " + celkem + " Kč. Kolik korun stojí jeden kus?",
    vypocet: celkem + " : " + d + " = " + podil,
    odpoved: "Jeden kus stojí " + podil + " Kč."
  };
}

// 4) Za kolik dní: kolik každý den
function slovniDeleniDny(d, podil) {
  const o = vyber(osoby);
  const c = vyber(minulaCinnost);
  const dny = ["den", "dny", "dní"];
  const celkem = d * podil;
  return {
    text: o.jmeno + " " + c.sloveso + o.k + " za " + sklon(d, dny) + " " + sklon(celkem, c.vec) + ". Kolik " + c.vec[2] + " " + c.sloveso + o.k + " každý den?",
    vypocet: celkem + " : " + d + " = " + podil,
    odpoved: "Každý den " + c.sloveso + o.k + " " + o.jmeno + " " + sklon(podil, c.vec) + "."
  };
}

// Hlavní funkce: číslo z tabulky je dělitel, náhodně se vybere druh úlohy
function slovniDeleni(tabulka) {
  const d = vyber(tabulka.filter(function (c) { return c > 1; }));
  const podil = nahodneCislo(2, 10);
  const druhy = [slovniDeleniRovnym, slovniDeleniPo, slovniDeleniCena, slovniDeleniDny];
  return vyber(druhy)(d, podil);
}

// Dělení se zbytkem (3. ročník)
function slovniDeleniSeZbytkem() {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const d = nahodneCislo(2, 9);
  const podil = nahodneCislo(2, 9);
  const zbytek = nahodneCislo(1, d - 1);
  const celkem = d * podil + zbytek;
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(celkem, p) + ". Rozdělil" + o.k + " je rovným dílem pro " + sklon(d, ["kamaráda", "kamarády", "kamarádů"]) + ". Kolik jich dostal každý a kolik zbylo?",
    vypocet: celkem + " : " + d + " = " + podil + " zb. " + zbytek,
    odpoved: "Každý dostal " + sklon(podil, p) + " a zbylo " + zbytek + "."
  };
}

// Dělení velkých čísel (4. ročník)
function slovniDeleniVelka() {
  const d = nahodneCislo(2, 9);
  const podil = nahodneCislo(120, 999);
  const celkem = d * podil;
  const v = vyber(velkeVeci);
  return {
    text: "V továrně vyrobili " + sklon(celkem, v) + ". Rozdělili je rovným dílem do " + d + " krabic. Kolik " + v[2] + " je v jedné krabici?",
    vypocet: formatuj(celkem) + " : " + d + " = " + podil,
    odpoved: "V jedné krabici je " + sklon(podil, v) + "."
  };
}

// ---------- Která slovní úloha patří ke kterému tématu ----------

// Slovní úloha jen na sčítání ("+") nebo jen na odčítání ("−")
function slovniPodleZnamenka(znak, max, min) {
  for (let i = 0; i < 100; i++) {
    const u = slovniScitaniOdcitani(max, min);
    if (u.vypocet.includes(" " + znak + " ")) return u;
  }
  return slovniScitaniOdcitani(max, min);
}

const slovniPodleTematu = {
  "Sčítání a odčítání do 10": function () { return slovniScitaniOdcitaniVice(10); },
  "Sčítání a odčítání do 20": function () { return slovniScitaniOdcitaniVice(20); },
  "Sčítání a odčítání do 20 s přechodem přes desítku": function () { return slovniScitaniOdcitaniVice(20); },
  "Sčítání a odčítání do 100": function () { return slovniScitaniOdcitaniVice(100, 10); },
  "Sčítání a odčítání do 100 s přechodem přes desítku": function () { return slovniScitaniOdcitaniVice(100, 10); },
  "Násobení 2, 3, 5, 10": function () { return slovniNasobeni([2, 3, 5, 10]); },
  "Dělení 2, 3, 5, 10": function () { return slovniDeleni([2, 3, 5, 10]); },
  "Násobení (celá násobilka)": function () { return slovniNasobeni([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
  "Dělení (celá násobilka)": function () { return slovniDeleni([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
  "Dělení se zbytkem": slovniDeleniSeZbytkem,
  "Písemné sčítání a odčítání do 1 000": function () { return slovniScitaniOdcitani(1000, 100); },
  "Písemné sčítání bez přechodu do 1 000": function () { return slovniPodleZnamenka("+", 1000, 100); },
  "Písemné sčítání s přechodem do 1 000": function () { return slovniPodleZnamenka("+", 1000, 100); },
  "Písemné odčítání bez přechodu do 1 000": function () { return slovniPodleZnamenka("−", 1000, 100); },
  "Písemné odčítání s přechodem do 1 000": function () { return slovniPodleZnamenka("−", 1000, 100); },
  "Písemné sčítání a odčítání do 1 000 000": function () { return slovniScitaniOdcitani(1000000, 10000); },
  "Písemné sčítání bez přechodu do 1 000 000": function () { return slovniPodleZnamenka("+", 1000000, 10000); },
  "Písemné sčítání s přechodem do 1 000 000": function () { return slovniPodleZnamenka("+", 1000000, 10000); },
  "Písemné odčítání bez přechodu do 1 000 000": function () { return slovniPodleZnamenka("−", 1000000, 10000); },
  "Písemné odčítání s přechodem do 1 000 000": function () { return slovniPodleZnamenka("−", 1000000, 10000); },
  "Písemné násobení jednomístným číslem": slovniNasobeniVelka,
  "Písemné dělení jednomístným číslem": slovniDeleniVelka
};

function slovniUlohaProTema() {
  const f = slovniPodleTematu[tema.value];
  return f ? f() : null;   // pro ostatní témata žádná slovní úloha
}

// Vykreslení slovní úlohy: zadání + místo na výpočet a odpověď, nebo řešení
function vykresliSlovniUlohu(u, jeReseni) {
  const box = document.createElement("div");
  box.className = "slovni-uloha";

  const nadpis = document.createElement("div");
  nadpis.className = "su-nadpis";
  nadpis.textContent = jeReseni ? "Slovní úloha – řešení" : "Slovní úloha (2 body)";
  box.appendChild(nadpis);

  if (jeReseni) {
    const vypocet = document.createElement("p");
    vypocet.textContent = "Výpočet: " + u.vypocet;
    box.appendChild(vypocet);

    const odpoved = document.createElement("p");
    odpoved.textContent = "Odpověď: " + u.odpoved;
    box.appendChild(odpoved);
    return box;
  }

  const zadani = document.createElement("p");
  zadani.className = "su-zadani";
  zadani.textContent = u.text;
  box.appendChild(zadani);

  const vypocet = document.createElement("div");
  vypocet.className = "su-vypocet";
  vypocet.textContent = "Výpočet:";
  box.appendChild(vypocet);

  const odpoved = document.createElement("div");
  odpoved.className = "su-odpoved";
  odpoved.innerHTML = 'Odpověď: <span class="linka siroka"></span>';
  box.appendChild(odpoved);

  return box;
}

// ---------- Rámečky ----------

// Čísla pod sebou: řádek s prvním číslem, řádek se znaménkem a druhým číslem, místo na výsledek
function vytvorPisemne(p) {
  const blok = document.createElement("div");
  blok.className = "pisemne";
  const vyska = (p.mista || 1) * 1.6;
  blok.innerHTML =
    '<div class="radek"><span></span><span>' + formatuj(p.a) + '</span></div>' +
    '<div class="radek"><span>' + p.znak + '</span><span>' + formatuj(p.b) + '</span></div>' +
    '<div class="misto-vysledku" style="height:' + vyska + 'em"></div>';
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

    if (jeReseni) {
      const obsah = document.createElement("span");
      obsah.textContent = p.vysledek;
      ramecek.appendChild(obsah);

    } else if (p.pisemne) {
      ramecek.classList.add("ramecek-pisemne");
      ramecek.appendChild(vytvorPisemne(p.pisemne));

    } else {
      // zadání může mít víc řádků (oddělených \n), poslední řádek je ten s linkou
      const casti = p.text.split("\n");
      const posledni = casti.pop();

      if (casti.length > 0) {
        ramecek.classList.add("ramecek-vicerad");
        const zadani = document.createElement("div");
        zadani.className = "zadani";
        zadani.textContent = casti.join("\n");
        ramecek.appendChild(zadani);
      }

      const radek = document.createElement("div");
      radek.className = "radek-odpovedi";

      const obsah = document.createElement("span");
      obsah.textContent = posledni;
      radek.appendChild(obsah);

      // linka na odpověď všude kromě porovnávání
      if (!p.text.includes("□")) {
        const mezera = document.createElement("span");
        mezera.className = "mezera";
        if (p.siroka) mezera.classList.add("siroka");
        radek.appendChild(mezera);
      }

      // jednotka za linkou (např. 3 km = ____ m)
      if (p.jednotka) {
        const jednotka = document.createElement("span");
        jednotka.className = "jednotka";
        jednotka.textContent = p.jednotka;
        radek.appendChild(jednotka);
      }

      ramecek.appendChild(radek);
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

// ---------- Slovní úlohy podle výběru učitele ----------

// Slovní úloha zvoleného druhu, s čísly podle ročníku
function slovniUlohaDruh(druh) {
  const r = rocnik.value;
  const rozsahy = { "1": [20, 1], "2": [100, 10], "3": [1000, 100], "4": [1000000, 10000], "5": [1000000, 10000] };
  const z = rozsahy[r] || [1000000, 10000];
  const velka = (r === "4" || r === "5");
  const tabulka = (r === "1" || r === "2") ? [2, 3, 5, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  if (druh === "smisene") {
    druh = vyber(["scitani", "odcitani", "nasobeni", "deleni"]);
  }

  if (druh === "scitani") {
    return slovniPodleZnamenka("+", z[0], z[1]);
  }

  if (druh === "odcitani") {
    const f = vyber([
      function () { return slovniPodleZnamenka("−", z[0], z[1]); },
      function () { return slovniOdcitaniRozdil(z[0], z[1]); },
      function () { return slovniOdcitaniChybi(z[0], z[1]); }
    ]);
    return f();
  }

  if (druh === "nasobeni") {
    return velka ? slovniNasobeniVelka() : slovniNasobeni(tabulka);
  }

  if (druh === "deleni") {
    return velka ? slovniDeleniVelka() : slovniDeleni(tabulka);
  }

  return null;
}

function jednaSlovniUloha(druh) {
  return druh === "auto" ? slovniUlohaProTema() : slovniUlohaDruh(druh);
}

// Vygeneruje daný počet slovních úloh; "pouzite" hlídá, aby se úlohy neopakovaly
function vygenerujSlovni(pocet, druh, pouzite) {
  const seznam = [];
  for (let i = 0; i < pocet; i++) {
    let u = null;
    for (let pokus = 0; pokus < 30; pokus++) {
      u = jednaSlovniUloha(druh);
      if (!u || !pouzite.has(u.text)) break;
    }
    if (!u) break;
    pouzite.add(u.text);
    seznam.push(u);
  }
  return seznam;
}

// Vygeneruje příklady; stejný příklad se nemá objevit dvakrát (ani ve variantě A a B)
function vygenerujPriklady(generator, pocet, pouzite) {
  const seznam = [];
  for (let i = 0; i < pocet; i++) {
    let p;
    for (let pokus = 0; pokus < 30; pokus++) {
      p = generator();
      if (!pouzite.has(p.text)) break;
    }
    pouzite.add(p.text);
    seznam.push(p);
  }
  return seznam;
}

// Slovní úloha s číslem, pokud jich je víc
function slovniBox(u, jeReseni, cislo, celkem) {
  const box = vykresliSlovniUlohu(u, jeReseni);
  const c = celkem > 1 ? " " + cislo : "";
  box.querySelector(".su-nadpis").textContent =
    jeReseni ? "Slovní úloha" + c + " – řešení" : "Slovní úloha" + c + " (2 body)";
  return box;
}

// Hlavička listu: nadpis, jméno, datum (u testu i třída a body)
function vytvorHlavicku(nadpis, jeTest, bodu) {
  const hlavicka = document.createElement("div");
  hlavicka.className = "hlavicka-listu";
  hlavicka.innerHTML =
    '<h2>' + nadpis + '</h2>' +
    '<div class="jmeno-radek">' +
      (jeTest
        ? '<div class="radek-hlavicky">' +
            '<span class="pole siroke">Jméno: <span class="linka"></span></span>' +
            '<span class="pole">Třída: <span class="linka"></span></span>' +
          '</div>' +
          '<div class="radek-hlavicky">' +
            '<span class="pole">Datum: <span class="linka"></span></span>' +
            '<span class="pole">Body: <span class="linka"></span> / ' + bodu + '</span>' +
          '</div>'
        : '<div class="radek-hlavicky">' +
            '<span class="pole siroke">Jméno: <span class="linka"></span></span>' +
            '<span class="pole">Datum: <span class="linka"></span></span>' +
          '</div>') +
    '</div>';
  return hlavicka;
}

// ---------- Zobrazení na stránce ----------

const tlacitko = document.getElementById("vygenerovat");
const vystup = document.getElementById("vystup");
const material = document.getElementById("material");
const testovaCast = document.getElementById("testovaCast");

function zobrazTestovouCast() {
  testovaCast.hidden = material.value !== "test";
}

material.addEventListener("change", zobrazTestovouCast);
zobrazTestovouCast();   // nastaví správný stav hned po načtení stránky
tlacitko.addEventListener("click", function () {
  const generator = generatory[tema.value];

  vystup.innerHTML = "";

  if (!generator) {
    vystup.textContent = "Pro toto téma zatím generátor nemáme.";
    return;
  }

  const jeTest = material.value === "test";
  const pocet = Number(document.getElementById("pocet").value);
  const pocetSlovnich = jeTest ? Number(document.getElementById("pocetSlovnich").value) : 0;
  const druhSlovnich = document.getElementById("druhSlovnich").value;
  const varianta = jeTest ? document.getElementById("varianta").value : "A";
  const varianty = varianta === "AB" ? ["A", "B"] : [varianta];
  const popisVarianty = function (v) {
    return (jeTest && varianta !== "A") ? " – varianta " + v : "";
  };

  // všechny listy se generují dohromady, aby se příklady v A a B neopakovaly
  const pouzite = new Set();
  const listy = varianty.map(function (v) {
    return {
      oznaceni: v,
      priklady: vygenerujPriklady(generator, pocet, pouzite),
      slovni: vygenerujSlovni(pocetSlovnich, druhSlovnich, pouzite)
    };
  });

  // poznámka jen na obrazovce, když k tématu nejsou slovní úlohy
  if (pocetSlovnich > 0 && listy[0].slovni.length === 0) {
    const poznamka = document.createElement("div");
    poznamka.className = "poznamka";
    poznamka.textContent = "K tomuto tématu zatím nemáme slovní úlohy. Zvolte druh slovních úloh ručně (sčítání, odčítání, násobení, dělení).";
    vystup.appendChild(poznamka);
  }

  // zadání
  listy.forEach(function (l, index) {
    const sekce = document.createElement("section");
    sekce.className = "list-testu" + (index > 0 ? " dalsi-varianta" : "");

    const bodu = pocet + 2 * l.slovni.length;
    const nadpis = (jeTest ? "Test: " : "") + tema.value + popisVarianty(l.oznaceni);
    sekce.appendChild(vytvorHlavicku(nadpis, jeTest, bodu));

    const mrizka = vytvorRamecky(l.priklady, false);
    sekce.appendChild(mrizka);
    vystup.appendChild(sekce);
    prizpusobPisma(mrizka);   // měří se až po vložení na stránku

    l.slovni.forEach(function (u, i) {
      sekce.appendChild(slovniBox(u, false, i + 1, l.slovni.length));
    });
  });

  // řešení (obě varianty za sebou)
  listy.forEach(function (l, index) {
    const nadpisReseni = document.createElement("h2");
    nadpisReseni.className = index === 0 ? "reseni-nadpis" : "reseni-dalsi";
    nadpisReseni.textContent = "Řešení: " + tema.value + popisVarianty(l.oznaceni);
    vystup.appendChild(nadpisReseni);

    vystup.appendChild(vytvorRamecky(l.priklady, true));

    l.slovni.forEach(function (u, i) {
      vystup.appendChild(slovniBox(u, true, i + 1, l.slovni.length));
    });
  });

  const tisk = document.createElement("button");
  tisk.type = "button";
  tisk.className = "tisk-tlacitko";
  tisk.textContent = "Vytisknout / uložit jako PDF";
  tisk.addEventListener("click", function () {
    window.print();
  });
  vystup.appendChild(tisk);
});
