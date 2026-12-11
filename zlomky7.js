// ---------- 7. ročník: zlomky a procenta ----------
// Načítá se PO geometrie.js a PŘED souhrn.js. Používá funkci geoReg z geometrie.js.

function zlNsd(a, b) {
  while (b) { const t = a % b; a = b; b = t; }
  return a;
}

// Základní tvar; nepravý zlomek se zapíše jako smíšené číslo (17/5 -> 3 2/5)
function zlTvar(c, j) {
  const g = zlNsd(c, j);
  c = c / g;
  j = j / g;
  if (j === 1) return String(c);
  if (c > j) return Math.floor(c / j) + " " + (c % j) + "/" + j;
  return c + "/" + j;
}

// Dvojice různých jmenovatelů (jeden bývá násobkem druhého, nebo jsou nesoudělné)
const zlPary = [[2, 3], [2, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 6], [2, 6], [4, 6], [5, 6], [4, 8], [5, 10], [6, 12], [3, 9], [4, 12], [2, 8]];

function zlJmenovatele(stejny) {
  if (stejny) { const b = nahodneCislo(4, 12); return [b, b]; }
  const p = vyber(zlPary);
  return Math.random() < 0.5 ? [p[0], p[1]] : [p[1], p[0]];
}

// ---------- Zlomky ----------

function zlRozsirovani() {
  const b = nahodneCislo(2, 9);
  const a = nahodneCislo(1, b - 1);
  const k = nahodneCislo(2, 9);
  const druh = nahodneCislo(1, 3);

  if (druh === 1) return { text: a + "/" + b + " = □/" + (b * k), vysledek: a * k };
  if (druh === 2) return { text: a + "/" + b + " = " + (a * k) + "/□", vysledek: b * k };
  return { text: "Rozšiř číslem " + k + ":\n" + a + "/" + b + " =", vysledek: (a * k) + "/" + (b * k), siroka: true };
}

function zlKraceni() {
  if (Math.random() < 0.65) {
    let p, q;
    do {
      q = nahodneCislo(2, 12);
      p = nahodneCislo(1, q - 1);
    } while (zlNsd(p, q) !== 1);
    const k = nahodneCislo(2, Math.min(9, Math.floor(100 / q)));
    return { text: (p * k) + "/" + (q * k) + " =", vysledek: p + "/" + q, siroka: true };
  }
  const d = nahodneCislo(2, 9);
  const y = nahodneCislo(2, 10);
  const x = nahodneCislo(1, y - 1);
  return { text: "Zkrať číslem " + d + ":\n" + (x * d) + "/" + (y * d) + " =", vysledek: x + "/" + y, siroka: true };
}

function zlPorovnani() {
  const jm = [2, 3, 4, 5, 6, 8, 10, 12];
  const b = vyber(jm), d = vyber(jm);
  const a = nahodneCislo(1, b - 1), c = nahodneCislo(1, d - 1);
  const l = a * d, r = c * b;
  const znak = l < r ? "<" : l > r ? ">" : "=";
  return { text: a + "/" + b + " □ " + c + "/" + d, vysledek: znak };
}

function zlSmisena() {
  const j = nahodneCislo(2, 9);
  const cele = nahodneCislo(1, 6);
  const c = nahodneCislo(1, j - 1);
  if (Math.random() < 0.5) {
    return { text: "Na nepravý zlomek:\n" + cele + " " + c + "/" + j + " =", vysledek: (cele * j + c) + "/" + j, siroka: true };
  }
  return { text: "Na smíšené číslo:\n" + (cele * j + c) + "/" + j + " =", vysledek: cele + " " + c + "/" + j, siroka: true };
}

function zlScitaniOdcitani(stejny) {
  const jm = zlJmenovatele(stejny);
  const b = jm[0], d = jm[1];
  const n = b * d / zlNsd(b, d);
  const soucet = Math.random() < 0.5;
  let a, c, A, C, pokusy = 0;

  do {
    a = nahodneCislo(1, b - 1);
    c = nahodneCislo(1, d - 1);
    A = a * n / b;
    C = c * n / d;
    pokusy++;
  } while (!soucet && A <= C && pokusy < 200);   // u odčítání musí vyjít kladný rozdíl

  return {
    text: a + "/" + b + (soucet ? " + " : " − ") + c + "/" + d + " =",
    vysledek: zlTvar(soucet ? A + C : A - C, n),
    siroka: true
  };
}

function zlSmisenaOperace() {
  const jm = zlJmenovatele(Math.random() < 0.3);
  const b = jm[0], d = jm[1];
  const n = b * d / zlNsd(b, d);
  const soucet = Math.random() < 0.5;
  let w1, w2, a, c, V1, V2, pokusy = 0;

  do {
    w1 = nahodneCislo(1, 6);
    w2 = nahodneCislo(1, 5);
    a = nahodneCislo(1, b - 1);
    c = nahodneCislo(1, d - 1);
    V1 = (w1 * b + a) * (n / b);
    V2 = (w2 * d + c) * (n / d);
    pokusy++;
  } while (!soucet && V1 <= V2 && pokusy < 200);

  return {
    text: w1 + " " + a + "/" + b + (soucet ? " + " : " − ") + w2 + " " + c + "/" + d + " =",
    vysledek: zlTvar(soucet ? V1 + V2 : V1 - V2, n),
    siroka: true
  };
}

function zlNasobeni() {
  const b = nahodneCislo(2, 9), a = nahodneCislo(1, b - 1);
  if (Math.random() < 0.6) {
    const d = nahodneCislo(2, 9), c = nahodneCislo(1, d - 1);
    return { text: a + "/" + b + " · " + c + "/" + d + " =", vysledek: zlTvar(a * c, b * d), siroka: true };
  }
  const n = nahodneCislo(2, 12);
  return { text: a + "/" + b + " · " + n + " =", vysledek: zlTvar(a * n, b), siroka: true };
}

function zlCastZCisla() {
  const b = nahodneCislo(2, 10), a = nahodneCislo(1, b - 1), k = nahodneCislo(2, 12);
  return { text: a + "/" + b + " z " + (b * k) + " =", vysledek: a * k };
}

function zlDeleni() {
  const druh = nahodneCislo(1, 3);
  const b = nahodneCislo(2, 9), a = nahodneCislo(1, b - 1);

  if (druh === 1) {
    const d = nahodneCislo(2, 9), c = nahodneCislo(1, d - 1);
    return { text: a + "/" + b + " : " + c + "/" + d + " =", vysledek: zlTvar(a * d, b * c), siroka: true };
  }
  if (druh === 2) {
    const n = nahodneCislo(2, 9);
    return { text: a + "/" + b + " : " + n + " =", vysledek: zlTvar(a, b * n), siroka: true };
  }
  const n = nahodneCislo(2, 12);
  return { text: n + " : " + a + "/" + b + " =", vysledek: zlTvar(n * b, a), siroka: true };
}

function zlMix() {
  return vyber([
    function () { return zlScitaniOdcitani(true); },
    function () { return zlScitaniOdcitani(false); },
    zlSmisenaOperace,
    zlNasobeni,
    zlDeleni
  ])();
}

// ---------- Procenta ----------

function zlP(N, p) { return N * p / 100; }

const zlProcenta = [1, 2, 5, 10, 12, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90];

// Základ tak, aby p % z něj vyšlo celé číslo
function zlZaklad(p, lo, hi) {
  const krok = 100 / zlNsd(100, p);
  const od = Math.ceil(lo / krok);
  const doK = Math.floor(hi / krok);
  if (doK < od) return krok * nahodneCislo(1, 3);
  return krok * nahodneCislo(od, doK);
}

const zlPct = "\u00A0%";

function zlProcentoZCisla() {
  const p = vyber(zlProcenta);
  const N = zlZaklad(p, 20, 600);
  return { text: p + zlPct + " z " + formatuj(N) + " =", vysledek: formatuj(zlP(N, p)) };
}

function zlZakladOtazka() {
  const p = vyber([5, 10, 20, 25, 30, 40, 50, 60, 75]);
  const N = zlZaklad(p, 20, 600);
  return { text: p + zlPct + " je " + formatuj(zlP(N, p)) + ".\n100" + zlPct + " =", vysledek: formatuj(N) };
}

function zlKolikProcent() {
  const p = vyber([5, 10, 20, 25, 30, 40, 50, 60, 75, 80]);
  const N = zlZaklad(p, 20, 400);
  return {
    text: "Kolik procent je " + formatuj(zlP(N, p)) + " z " + formatuj(N) + "?",
    vysledek: p + zlPct,
    jednotka: "%"
  };
}

function zlPromile() {
  const p = vyber([2, 5, 10, 20, 25]);
  const krok = 1000 / zlNsd(1000, p);
  const N = krok * nahodneCislo(Math.ceil(300 / krok), Math.floor(4000 / krok));
  const cast = N * p / 1000;

  if (Math.random() < 0.6) {
    return { text: p + "\u00A0‰ z " + formatuj(N) + " =", vysledek: formatuj(cast) };
  }
  return { text: "Kolik promile je " + formatuj(cast) + " z " + formatuj(N) + "?", vysledek: p + "\u00A0‰", jednotka: "‰" };
}

function zlSleva() {
  const N = vyber([200, 300, 400, 500, 600, 800, 1000, 1200, 2000]);
  const p = vyber([10, 20, 25, 30, 40, 50]);
  const zlev = Math.random() < 0.5;
  const zmena = zlP(N, p);
  const nova = zlev ? N - zmena : N + zmena;
  return {
    text: (zlev ? "Zlevnění" : "Zdražení") + " o " + p + zlPct + "\nPůvodní cena " + formatuj(N) + " Kč\nNová cena =",
    vysledek: formatuj(nova) + " Kč",
    jednotka: "Kč"
  };
}

function zlProcentaMix() {
  return vyber([zlProcentoZCisla, zlZakladOtazka, zlKolikProcent, zlPromile])();
}

// ---------- Slovní úlohy: zlomky ----------

function zlSlovniCast() {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const b = nahodneCislo(3, 10), a = nahodneCislo(1, b - 1), k = nahodneCislo(2, 8);
  const N = b * k, x = a * k;
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(N, p) + ". " + a + "/" + b + " z nich daroval" + o.k + ". Kolik jich daroval" + o.k + "?",
    vypocet: a + "/" + b + " z " + N + " = " + N + " : " + b + " · " + a + " = " + x,
    odpoved: o.jmeno + " daroval" + o.k + " " + sklon(x, p) + "."
  };
}

function zlSlovniPizza() {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }

  let a, b, c, d, n, A, C, pokusy = 0;
  do {
    const p = vyber(zlPary);
    b = p[0]; d = p[1];
    if (Math.random() < 0.5) { const t = b; b = d; d = t; }
    a = nahodneCislo(1, b - 1);
    c = nahodneCislo(1, d - 1);
    n = b * d / zlNsd(b, d);
    A = a * n / b;
    C = c * n / d;
    pokusy++;
  } while (A + C >= n && pokusy < 200);   // dohromady nesmí sníst víc než celou pizzu

  const vysl = zlTvar(A + C, n);
  return {
    text: o1.jmeno + " snědl" + o1.k + " " + a + "/" + b + " pizzy a " + o2.jmeno + " snědl" + o2.k + " " + c + "/" + d + " pizzy. Jakou část pizzy snědli dohromady?",
    vypocet: a + "/" + b + " + " + c + "/" + d + " = " + A + "/" + n + " + " + C + "/" + n + " = " + vysl,
    odpoved: "Dohromady snědli " + vysl + " pizzy."
  };
}

function zlSlovniZlomky() {
  return vyber([zlSlovniCast, zlSlovniPizza])();
}

// ---------- Slovní úlohy: procenta ----------

const zlVeci = [
  { n: "Bunda", s: "a" }, { n: "Kolo", s: "o" }, { n: "Batoh", s: "" },
  { n: "Mikina", s: "a" }, { n: "Míč", s: "" }, { n: "Kniha", s: "a" }
];

function zlSlovniProcenta() {
  const druh = nahodneCislo(1, 5);
  const o = vyber(osoby);
  const zaci = ["žák", "žáci", "žáků"];

  if (druh === 1) {
    const p = vyber([10, 20, 25, 40, 50, 60, 75]);
    const N = zlZaklad(p, 20, 40);
    const x = zlP(N, p);
    return {
      text: "Ve třídě je " + sklon(N, zaci) + ". " + p + zlPct + " z nich jsou chlapci. Kolik chlapců je ve třídě?",
      vypocet: p + " % z " + N + " = " + x,
      odpoved: "Ve třídě je " + sklon(x, ["chlapec", "chlapci", "chlapců"]) + "."
    };
  }

  if (druh === 2) {
    const v = vyber(zlVeci);
    const N = vyber([200, 300, 400, 500, 600, 800, 1000, 1200]);
    const p = vyber([10, 20, 25, 30, 40, 50]);
    const zlev = Math.random() < 0.5;
    const zmena = zlP(N, p);
    const nova = zlev ? N - zmena : N + zmena;
    return {
      text: v.n + " stál" + v.s + " " + formatuj(N) + " Kč. " + (zlev ? "Zlevnil" : "Zdražil") + v.s + " o " + p + zlPct + ". Kolik stojí nyní?",
      vypocet: p + " % z " + formatuj(N) + " = " + formatuj(zmena) + ";  " + formatuj(N) + (zlev ? " − " : " + ") + formatuj(zmena) + " = " + formatuj(nova) + " Kč",
      odpoved: v.n + " nyní stojí " + formatuj(nova) + " Kč."
    };
  }

  if (druh === 3) {
    const N = vyber([20, 25, 50]);
    const cast = nahodneCislo(6, N - 1);
    const p = cast * 100 / N;
    const bod = ["bod", "body", "bodů"];
    return {
      text: "V testu bylo možné získat " + sklon(N, bod) + ". " + o.jmeno + " získal" + o.k + " " + sklon(cast, bod) + ". Kolik procent to je?",
      vypocet: "(" + cast + " : " + N + ") · 100 = " + p + " %",
      odpoved: o.jmeno + " získal" + o.k + " " + p + " % bodů."
    };
  }

  if (druh === 4) {
    const N = vyber([400, 600, 800, 1000, 1200, 2000]);
    const p = vyber([10, 20, 25, 50]);
    const cast = zlP(N, p);
    return {
      text: "Sleva " + p + zlPct + " činí " + formatuj(cast) + " Kč. Jaká byla původní cena?",
      vypocet: "1 % = " + formatuj(cast) + " : " + p + " = " + (cast / p) + " Kč;  100 % = " + formatuj(N) + " Kč",
      odpoved: "Původní cena byla " + formatuj(N) + " Kč."
    };
  }

  const N = vyber([200, 300, 400, 500, 800, 1000]);
  const p = vyber([5, 10, 15, 20, 25, 35, 40, 45]);
  const x = zlP(N, p);
  return {
    text: "Školu navštěvuje " + sklon(N, zaci) + ". Na výlet jede " + p + zlPct + " z nich. Kolik žáků jede na výlet?",
    vypocet: p + " % z " + formatuj(N) + " = " + formatuj(x),
    odpoved: "Na výlet jede " + sklon(x, zaci) + "."
  };
}

// ---------- Zlomky v rámečcích: stojí pod sebou s čárou ----------

const zlRegex = /(?:(\d+)[ \u00A0])?(\d+|□)\/(\d+|□)/g;

function zlPrevedZlomky(uzel) {
  const walker = document.createTreeWalker(uzel, NodeFilter.SHOW_TEXT);
  const uzly = [];
  while (walker.nextNode()) uzly.push(walker.currentNode);

  uzly.forEach(function (t) {
    const s = t.nodeValue;
    zlRegex.lastIndex = 0;
    if (!zlRegex.test(s)) return;
    zlRegex.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let posledni = 0, m;
    while ((m = zlRegex.exec(s)) !== null) {
      if (m.index > posledni) frag.appendChild(document.createTextNode(s.slice(posledni, m.index)));

      if (m[1]) {
        const cele = document.createElement("span");
        cele.className = "zl-cele";
        cele.textContent = m[1];
        frag.appendChild(cele);
      }

      const z = document.createElement("span");
      z.className = "zlomek";
      const cit = document.createElement("span");
      cit.className = "zl-cit";
      cit.textContent = m[2];
      const jm = document.createElement("span");
      jm.className = "zl-jm";
      jm.textContent = m[3];
      z.appendChild(cit);
      z.appendChild(jm);
      frag.appendChild(z);

      posledni = m.index + m[0].length;
    }
    if (posledni < s.length) frag.appendChild(document.createTextNode(s.slice(posledni)));
    t.parentNode.replaceChild(frag, t);
  });
}

const zlPuvodniRamecky = vytvorRamecky;
vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = zlPuvodniRamecky(polozky, jeReseni);
  mrizka.querySelectorAll(".ramecek").forEach(zlPrevedZlomky);
  return mrizka;
};

const zlPuvodniSlovni = vykresliSlovniUlohu;
vykresliSlovniUlohu = function (u, jeReseni) {
  const box = zlPuvodniSlovni(u, jeReseni);
  zlPrevedZlomky(box);
  return box;
};

// ---------- Napojení na témata a pokyny ----------

const zlPokynVysledek = "Vypočítej. Výsledek zapiš v základním tvaru.";

geoReg("7", "Rozšiřování zlomků", zlRozsirovani, "Rozšiř zlomek, nebo doplň chybějící číslo.");
geoReg("7", "Krácení zlomků", zlKraceni, "Zkrať zlomek na základní tvar, nebo číslem, které je uvedeno.");
geoReg("7", "Porovnávání zlomků", zlPorovnani, "Doplň znaménko <, > nebo =.");
geoReg("7", "Smíšená čísla a nepravé zlomky", zlSmisena, "Převeď podle zadání.");
geoReg("7", "Sčítání a odčítání zlomků se stejným jmenovatelem", function () { return zlScitaniOdcitani(true); }, zlPokynVysledek);
geoReg("7", "Sčítání a odčítání zlomků s různými jmenovateli", function () { return zlScitaniOdcitani(false); }, zlPokynVysledek);
geoReg("7", "Sčítání a odčítání smíšených čísel", zlSmisenaOperace, zlPokynVysledek);
geoReg("7", "Násobení zlomků", zlNasobeni, zlPokynVysledek);
geoReg("7", "Zlomek z čísla", zlCastZCisla, "Vypočítej.");
geoReg("7", "Dělení zlomků", zlDeleni, zlPokynVysledek);
geoReg("7", "Zlomky a početní operace s nimi", zlMix, zlPokynVysledek);

geoReg("7", "Procento z čísla", zlProcentoZCisla, "Vypočítej.");
geoReg("7", "Základ: kolik je 100 %", zlZakladOtazka, "Dopočítej základ.");
geoReg("7", "Kolik procent je část z celku", zlKolikProcent, "Vypočítej, kolik procent to je.");
geoReg("7", "Promile", zlPromile, "Vypočítej.");
geoReg("7", "Zdražení a zlevnění", zlSleva, "Vypočítej novou cenu.");
geoReg("7", "Procenta a promile", zlProcentaMix, "Vypočítej podle zadání.");

// Slovní úlohy k tématům
["Sčítání a odčítání zlomků se stejným jmenovatelem", "Sčítání a odčítání zlomků s různými jmenovateli",
 "Sčítání a odčítání smíšených čísel", "Násobení zlomků", "Zlomek z čísla", "Dělení zlomků",
 "Zlomky a početní operace s nimi"].forEach(function (n) {
  slovniPodleTematu[n] = zlSlovniZlomky;
});

["Procento z čísla", "Základ: kolik je 100 %", "Kolik procent je část z celku",
 "Zdražení a zlevnění", "Procenta a promile"].forEach(function (n) {
  slovniPodleTematu[n] = zlSlovniProcenta;
});

// Nové druhy slovních úloh pro ruční výběr
const zlPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "procenta") return zlSlovniProcenta();
  if (druh === "zlomky") return zlSlovniZlomky();
  return zlPuvodniDruh(druh);
};

// Pořadí témat v 7. ročníku
const zlPoradi = [
  "Rozšiřování zlomků", "Krácení zlomků", "Porovnávání zlomků", "Smíšená čísla a nepravé zlomky",
  "Sčítání a odčítání zlomků se stejným jmenovatelem", "Sčítání a odčítání zlomků s různými jmenovateli",
  "Sčítání a odčítání smíšených čísel", "Násobení zlomků", "Zlomek z čísla", "Dělení zlomků",
  "Zlomky a početní operace s nimi",
  "Procento z čísla", "Základ: kolik je 100 %", "Kolik procent je část z celku", "Promile",
  "Zdražení a zlevnění", "Procenta a promile"
];
temata["7"] = zlPoradi.concat(temata["7"].filter(function (n) { return zlPoradi.indexOf(n) === -1; }));

naplnTemata();
