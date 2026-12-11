// ---------- 7. ročník: poměr a úměrnost ----------
// Načítá se PO cisla8.js a PŘED souhrn.js. Používá geoReg, zlNsd, desFmtT, sklon, osoby.

function umNesoudelna(maxA, maxB) {
  let a, b;
  do {
    a = nahodneCislo(1, maxA);
    b = nahodneCislo(1, maxB);
  } while (a === b || zlNsd(a, b) !== 1);
  return [a, b];
}

// ---------- Poměr ----------

function umKraceni() {
  const k = nahodneCislo(2, 9);
  if (Math.random() < 0.3) {
    let a, b, c;
    do {
      a = nahodneCislo(1, 9); b = nahodneCislo(1, 9); c = nahodneCislo(1, 9);
    } while (zlNsd(zlNsd(a, b), c) !== 1 || (a === b && b === c));
    return { text: (a * k) + " : " + (b * k) + " : " + (c * k) + " =", vysledek: a + " : " + b + " : " + c, siroka: true };
  }
  const p = umNesoudelna(12, 12);
  return { text: (p[0] * k) + " : " + (p[1] * k) + " =", vysledek: p[0] + " : " + p[1], siroka: true };
}

function umRozsireni() {
  const p = umNesoudelna(9, 9);
  const k = nahodneCislo(2, 9);
  if (Math.random() < 0.5) {
    return { text: p[0] + " : " + p[1] + " = □ : " + (p[1] * k), vysledek: p[0] * k };
  }
  return { text: p[0] + " : " + p[1] + " = " + (p[0] * k) + " : □", vysledek: p[1] * k };
}

// Poměr veličin s různými jednotkami (40 cm : 2 m)
function umPomerJednotky() {
  const t = vyber([["m", "cm", 100], ["kg", "g", 1000], ["h", "min", 60], ["km", "m", 1000], ["m", "dm", 10]]);
  let a, b, g;
  do {
    a = nahodneCislo(2, 20) * Math.max(1, t[2] / 10);
    b = nahodneCislo(1, 6) * t[2];
    g = zlNsd(a, b);
  } while (a / g === 1 && b / g === 1);
  return {
    text: a + " " + t[1] + " : " + (b / t[2]) + " " + t[0] + " =",
    vysledek: (a / g) + " : " + (b / g),
    siroka: true
  };
}

function umRozdeleni() {
  const k = nahodneCislo(2, 20);
  if (Math.random() < 0.7) {
    const p = umNesoudelna(9, 9);
    const N = (p[0] + p[1]) * k;
    return {
      text: "Rozděl číslo " + formatuj(N) + "\nv poměru " + p[0] + " : " + p[1] + ".",
      vysledek: formatuj(p[0] * k) + " a " + formatuj(p[1] * k),
      siroka: true
    };
  }
  const a = nahodneCislo(1, 6), b = nahodneCislo(1, 6), c = nahodneCislo(1, 6);
  const N = (a + b + c) * k;
  return {
    text: "Rozděl číslo " + formatuj(N) + "\nv poměru " + a + " : " + b + " : " + c + ".",
    vysledek: formatuj(a * k) + ", " + formatuj(b * k) + " a " + formatuj(c * k),
    siroka: true
  };
}

// Zvětšení nebo zmenšení v daném poměru (zvětši v poměru 3 : 2 = vynásob 3/2)
function umZmena() {
  const zvetsit = Math.random() < 0.5;
  let p, q;
  do {
    p = nahodneCislo(1, 9);
    q = nahodneCislo(1, 9);
  } while (p === q || zlNsd(p, q) !== 1 || (zvetsit ? p < q : p > q));
  const x = q * nahodneCislo(2, 12);
  return {
    text: (zvetsit ? "Zvětši " : "Zmenši ") + x + "\nv poměru " + p + " : " + q + ".",
    vysledek: (x / q) * p,
    siroka: true
  };
}

// Měřítko mapy
function umMeritko() {
  const M = vyber([100, 500, 1000, 2000, 10000, 25000, 50000, 100000, 200000]);
  const km = M >= 25000;
  const d = nahodneCislo(km ? Math.max(2, Math.ceil(100000 / M)) : 2, 20);
  const metry = d * M / 100;
  const skut = km ? desFmtT(metry, 3) + " km" : formatuj(metry) + " m";

  if (Math.random() < 0.5) {
    return {
      text: "Měřítko 1 : " + formatuj(M) + "\n" + d + " cm na mapě =",
      vysledek: skut,
      jednotka: km ? "km" : "m",
      siroka: true
    };
  }
  return {
    text: "Měřítko 1 : " + formatuj(M) + "\nSkutečnost: " + skut + "\nNa mapě =",
    vysledek: d + " cm",
    jednotka: "cm",
    siroka: true
  };
}

// ---------- Přímá úměrnost ----------

const umKontexty = [
  ["kg jablek", "stojí", "Kč"],
  ["m látky", "stojí", "Kč"],
  ["l mléka", "stojí", "Kč"],
  ["ks pastelek", "stojí", "Kč"],
  ["l benzínu", "stojí", "Kč"]
];

function umPrima() {
  const n1 = nahodneCislo(2, 9);
  let n2;
  do { n2 = nahodneCislo(2, 12); } while (n2 === n1);

  if (Math.random() < 0.7) {
    const c = vyber(umKontexty);
    const u = nahodneCislo(3, 40);
    return {
      text: n1 + " " + c[0] + " " + c[1] + " " + (n1 * u) + " " + c[2] + ".\n" + n2 + " " + c[0] + " " + c[1],
      vysledek: (n2 * u) + " " + c[2],
      jednotka: c[2],
      siroka: true
    };
  }
  const v = nahodneCislo(8, 30);
  const hod = ["hodinu", "hodiny", "hodin"];
  return {
    text: "Za " + sklon(n1, hod) + " ujede cyklista " + (n1 * v) + " km.\nZa " + sklon(n2, hod) + " ujede",
    vysledek: (n2 * v) + " km",
    jednotka: "km",
    siroka: true
  };
}

function umKoeficient() {
  const druh = nahodneCislo(1, 3);
  if (druh === 1) {
    const k = nahodneCislo(2, 12), x = nahodneCislo(2, 12);
    return { text: "Přímá úměrnost\ny = " + k + " · x\nx = " + x + "\ny =", vysledek: k * x };
  }
  if (druh === 2) {
    const k = nahodneCislo(2, 12), x = nahodneCislo(2, 12);
    return { text: "Přímá úměrnost\nx = " + x + ", y = " + (k * x) + "\nk =", vysledek: k };
  }
  const x = vyber([2, 3, 4, 5, 6]), K = vyber([60, 120]);
  return { text: "Nepřímá úměrnost\ny = " + K + " : x\nx = " + x + "\ny =", vysledek: K / x };
}

// ---------- Nepřímá úměrnost ----------

const umDny = ["den", "dny", "dní"];
const umDelnici = ["dělník", "dělníci", "dělníků"];

function umVykopat(n) { return n <= 4 ? "vykopají" : "vykopá"; }

// Dvě různé hodnoty, kterými se dá číslo T beze zbytku vydělit
function umDva(T, lo, hi) {
  const d = [];
  for (let i = lo; i <= hi; i++) { if (T % i === 0) d.push(i); }
  const a = vyber(d);
  const b = vyber(d.filter(function (x) { return x !== a; }));
  return [a, b];
}

function umNepr() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const T = vyber([12, 24, 36, 48, 60, 72]);
    const w = umDva(T, 2, 12);
    return {
      text: "Jámu " + umVykopat(w[0]) + " " + sklon(w[0], umDelnici) + " za " + sklon(T / w[0], umDny) + ".\nJámu " + umVykopat(w[1]) + " " + sklon(w[1], umDelnici) + " za",
      vysledek: sklon(T / w[1], umDny),
      siroka: true
    };
  }

  if (druh === 2) {
    const S = vyber([120, 180, 240, 360, 480, 600]);
    const V = [30, 40, 45, 50, 60, 80, 90, 100, 120].filter(function (v) { return S % v === 0 && S / v <= 10; });
    const v1 = vyber(V);
    const v2 = vyber(V.filter(function (v) { return v !== v1; }));
    return {
      text: "Rychlostí " + v1 + " km/h trvá cesta " + (S / v1) + " h.\nRychlostí " + v2 + " km/h trvá cesta",
      vysledek: (S / v2) + " h",
      jednotka: "h",
      siroka: true
    };
  }

  const T = vyber([24, 30, 36, 48, 60, 72, 120]);
  const p = umDva(T, 2, 15);
  return {
    text: "Zásoby vystačí " + p[0] + " lidem na " + sklon(T / p[0], umDny) + ".\nZásoby vystačí " + p[1] + " lidem na",
    vysledek: sklon(T / p[1], umDny),
    siroka: true
  };
}

// ---------- Rozpoznání úměrnosti z tabulky ----------

function umRozhodni() {
  const druh = vyber(["prima", "neprima", "ani"]);
  const zac = nahodneCislo(1, 3);
  const xs = [zac, zac + 1, zac + 2, zac + 3];
  let ys, v;

  if (druh === "prima") {
    const k = nahodneCislo(2, 9);
    ys = xs.map(function (x) { return x * k; });
    v = "přímá úměrnost";
  } else if (druh === "neprima") {
    const K = vyber([60, 120]);
    ys = xs.map(function (x) { return K / x; });
    v = "nepřímá úměrnost";
  } else {
    const c = nahodneCislo(2, 9);
    const f = nahodneCislo(1, 3);
    ys = xs.map(function (x) { return f === 1 ? x + c : f === 2 ? 2 * x + c : x * x; });
    v = "žádná z nich";
  }

  return {
    text: "x:  " + xs.join("  |  ") + "\ny:  " + ys.join("  |  ") + "\nJe to",
    vysledek: v,
    siroka: true
  };
}

function umPomerMix() {
  return vyber([umKraceni, umRozsireni, umPomerJednotky, umRozdeleni, umZmena])();
}

function umPrimaMix() {
  return vyber([umPrima, umPrima, umKoeficient])();
}

function umVse() {
  return vyber([umPomerMix, umMeritko, umPrimaMix, umNepr, umRozhodni])();
}

// ---------- Slovní úlohy ----------

const umPorce = ["porci", "porce", "porcí"];

function umSlovniRecept() {
  const m = vyber([25, 50, 75, 100]);
  const p1 = nahodneCislo(2, 8);
  let p2;
  do { p2 = nahodneCislo(2, 12); } while (p2 === p1);
  return {
    text: "Podle receptu je na " + sklon(p1, umPorce) + " potřeba " + formatuj(p1 * m) + " g mouky. Kolik gramů mouky je potřeba na " + sklon(p2, umPorce) + "?",
    vypocet: "1 porce: " + formatuj(p1 * m) + " : " + p1 + " = " + m + " g;  " + p2 + " porcí: " + m + " · " + p2 + " = " + formatuj(p2 * m) + " g",
    odpoved: "Na " + sklon(p2, umPorce) + " je potřeba " + formatuj(p2 * m) + " g mouky."
  };
}

function umSlovniCyklista() {
  const hod = ["hodinu", "hodiny", "hodin"];
  const v = nahodneCislo(8, 30);
  const h1 = nahodneCislo(2, 6);
  let h2;
  do { h2 = nahodneCislo(2, 10); } while (h2 === h1);
  return {
    text: "Cyklista ujede za " + sklon(h1, hod) + " " + (v * h1) + " km. Kolik kilometrů ujede za " + sklon(h2, hod) + " stejnou rychlostí?",
    vypocet: "1 h: " + (v * h1) + " : " + h1 + " = " + v + " km;  " + h2 + " h: " + v + " · " + h2 + " = " + (v * h2) + " km",
    odpoved: "Za " + sklon(h2, hod) + " ujede " + (v * h2) + " km."
  };
}

function umPracovat(n) { return n <= 4 ? "pracovali" : "pracovalo"; }

function umSlovniDelnici() {
  const T = vyber([12, 24, 36, 48, 60, 72]);
  const w = umDva(T, 2, 12);
  const d1 = T / w[0], d2 = T / w[1];
  return {
    text: "Jámu " + umVykopat(w[0]) + " " + sklon(w[0], umDelnici) + " za " + sklon(d1, umDny) + ". Za kolik dní by ji vykopali, kdyby " + umPracovat(w[1]) + " " + sklon(w[1], umDelnici) + "?",
    vypocet: w[0] + " · " + d1 + " = " + T + ";  " + T + " : " + w[1] + " = " + d2,
    odpoved: "Jámu by vykopali za " + sklon(d2, umDny) + "."
  };
}

function umSlovniZasoby() {
  const T = vyber([24, 30, 36, 48, 60, 72, 120]);
  const p = umDva(T, 2, 15);
  const d1 = T / p[0], d2 = T / p[1];
  return {
    text: "Zásoby jídla vystačí " + p[0] + " lidem na " + sklon(d1, umDny) + ". Na kolik dní by vystačily " + p[1] + " lidem?",
    vypocet: p[0] + " · " + d1 + " = " + T + ";  " + T + " : " + p[1] + " = " + d2,
    odpoved: "Zásoby by vystačily " + p[1] + " lidem na " + sklon(d2, umDny) + "."
  };
}

function umSlovniTrasa() {
  const S = vyber([120, 180, 240, 360, 480, 600]);
  const V = [30, 40, 45, 50, 60, 80, 90, 100, 120].filter(function (v) { return S % v === 0 && S / v <= 10; });
  const v1 = vyber(V);
  const v2 = vyber(V.filter(function (v) { return v !== v1; }));
  return {
    text: "Auto ujede trasu rychlostí " + v1 + " km/h za " + (S / v1) + " h. Za jak dlouho ujede stejnou trasu rychlostí " + v2 + " km/h?",
    vypocet: v1 + " · " + (S / v1) + " = " + S + " km;  " + S + " : " + v2 + " = " + (S / v2) + " h",
    odpoved: "Trasu ujede za " + (S / v2) + " h."
  };
}

function umSlovniPomer() {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }
  const p = umNesoudelna(7, 7);
  const k = nahodneCislo(2, 20) * 5;
  const N = (p[0] + p[1]) * k;
  return {
    text: o1.jmeno + " a " + o2.jmeno + " si rozdělili " + formatuj(N) + " Kč v poměru " + p[0] + " : " + p[1] + ". Kolik korun dostal každý?",
    vypocet: formatuj(N) + " : " + (p[0] + p[1]) + " = " + k + ";  " + p[0] + " · " + k + " = " + formatuj(p[0] * k) + ",  " + p[1] + " · " + k + " = " + formatuj(p[1] * k),
    odpoved: o1.jmeno + " dostal" + o1.k + " " + formatuj(p[0] * k) + " Kč a " + o2.jmeno + " dostal" + o2.k + " " + formatuj(p[1] * k) + " Kč."
  };
}

function umSlovniMeritko() {
  const M = vyber([50000, 100000, 200000, 500000]);
  const d = nahodneCislo(2, 15);
  const km = desFmtT(d * M / 100, 3);
  return {
    text: "Vzdálenost dvou měst je na mapě s měřítkem 1 : " + formatuj(M) + " rovna " + d + " cm. Jaká je skutečná vzdálenost v kilometrech?",
    vypocet: d + " · " + formatuj(M) + " = " + formatuj(d * M) + " cm = " + km + " km",
    odpoved: "Skutečná vzdálenost je " + km + " km."
  };
}

function umSlovniMix() {
  return vyber([umSlovniRecept, umSlovniCyklista, umSlovniDelnici, umSlovniZasoby, umSlovniTrasa, umSlovniPomer, umSlovniMeritko])();
}

// ---------- Napojení na témata, pokyny a slovní úlohy ----------

geoReg("7", "Poměr a přímá úměrnost", function () { return vyber([umPomerMix, umPrimaMix])(); }, "Vypočítej podle zadání.");
geoReg("7", "Krácení a rozšiřování poměru", function () { return vyber([umKraceni, umRozsireni, umPomerJednotky])(); }, "Zkrať nebo rozšiř poměr, nebo doplň chybějící číslo.");
geoReg("7", "Dělení v poměru a změna v poměru", function () { return vyber([umRozdeleni, umZmena])(); }, "Vypočítej podle zadání.");
geoReg("7", "Měřítko mapy", umMeritko, "Vypočítej pomocí měřítka mapy.");
geoReg("7", "Přímá úměrnost a trojčlenka", umPrimaMix, "Vypočítej.");
geoReg("7", "Nepřímá úměrnost", umNepr, "Vypočítej. Čím víc jednoho, tím míň druhého.");
geoReg("7", "Přímá, nepřímá, nebo žádná úměrnost?", umRozhodni, "Rozhodni, jaká závislost je v tabulce.");
geoReg("7", "Úměrnost a poměr dohromady", umVse, "Vypočítej podle zadání.");

const umNazvy = [
  "Poměr a přímá úměrnost",
  "Krácení a rozšiřování poměru",
  "Dělení v poměru a změna v poměru",
  "Měřítko mapy",
  "Přímá úměrnost a trojčlenka",
  "Nepřímá úměrnost",
  "Přímá, nepřímá, nebo žádná úměrnost?",
  "Úměrnost a poměr dohromady"
];

// Nová témata se seřadí za procenta
temata["7"] = temata["7"].filter(function (n) { return umNazvy.indexOf(n) === -1; });
const umPozice = temata["7"].indexOf("Procenta a promile");
Array.prototype.splice.apply(temata["7"], [umPozice === -1 ? temata["7"].length : umPozice + 1, 0].concat(umNazvy));

umNazvy.forEach(function (n) { slovniPodleTematu[n] = umSlovniMix; });
slovniPodleTematu["Dělení v poměru a změna v poměru"] = umSlovniPomer;
slovniPodleTematu["Měřítko mapy"] = umSlovniMeritko;
slovniPodleTematu["Nepřímá úměrnost"] = function () { return vyber([umSlovniDelnici, umSlovniZasoby, umSlovniTrasa])(); };
slovniPodleTematu["Přímá úměrnost a trojčlenka"] = function () { return vyber([umSlovniRecept, umSlovniCyklista])(); };

// Nový druh slovních úloh pro ruční výběr
const umPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "umernost") return umSlovniMix();
  return umPuvodniDruh(druh);
};

naplnTemata();
