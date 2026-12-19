// ---------- Dělení desetinným číslem, rovnice se zlomky, aritmetický průměr ----------
// Načítá se PO slovni-zlomky.js a PŘED souhrn.js.
// Používá: geoReg, zsZaradPo, a8Rov, a8Poly, a8Z, a8Nenul, a9Lom, zlNsd, desFmt, desFmtT, formatuj,
//          nahodneCislo, vyber, sklon, osoby, a8SlovniRovnice, slovniPodleTematu, slovniUlohaDruh.

// ====================== Dělení desetinným číslem ======================

function zdU(text, vysledek) {
  return { text: text, vysledek: vysledek, mistoPod: 3, siroka: true };
}

function zdDesetiny() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const d = nahodneCislo(2, 49), q = nahodneCislo(2, 30);
    if (d % 10 === 0) return zdDesetiny();
    return zdU(desFmtT(d * q, 1) + " : " + desFmtT(d, 1) + " =", String(q));
  }

  if (druh === 2) {
    for (let t = 0; t < 500; t++) {
      const d = vyber([2, 3, 4, 5, 6, 8, 9]), N = nahodneCislo(1, 30);
      if ((10 * N) % d !== 0) continue;
      return zdU(N + " : " + desFmt(d, 1) + " =", formatuj(10 * N / d));
    }
    return zdU("6 : 0,3 =", "20");
  }

  for (let t = 0; t < 1000; t++) {
    const d = nahodneCislo(2, 9), qT = nahodneCislo(11, 99);
    if (qT % 10 === 0 || (d * qT) % 10 !== 0) continue;
    return zdU(desFmtT(d * qT / 10, 1) + " : " + desFmt(d, 1) + " =", desFmt(qT, 1));
  }
  return zdU("0,7 : 0,5 =", "1,4");
}

function zdSetiny() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    let d;
    do { d = nahodneCislo(2, 49); } while (d % 10 === 0);
    const q = nahodneCislo(2, 30);
    return zdU(desFmtT(d * q, 2) + " : " + desFmt(d, 2) + " =", String(q));
  }

  if (druh === 2) {
    for (let t = 0; t < 500; t++) {
      const d = vyber([2, 4, 5, 8, 10, 20, 25, 40, 50]), N = nahodneCislo(1, 20);
      if ((100 * N) % d !== 0) continue;
      return zdU(N + " : " + desFmtT(d, 2) + " =", formatuj(100 * N / d));
    }
    return zdU("3 : 0,25 =", "12");
  }

  for (let t = 0; t < 1000; t++) {
    const d = nahodneCislo(2, 9), qT = nahodneCislo(11, 99);
    if (qT % 10 === 0 || (d * qT) % 10 !== 0) continue;
    return zdU(desFmtT(d * qT / 10, 2) + " : " + desFmt(d, 2) + " =", desFmt(qT, 1));
  }
  return zdU("0,36 : 0,08 =", "4,5");
}

function zdMix() { return vyber([zdDesetiny, zdSetiny])(); }

// ---------- Slovní úlohy ----------

const zdDelky = [
  { n: "Provázek", adj: "dlouhý" },
  { n: "Stuha", adj: "dlouhá" },
  { n: "Lano", adj: "dlouhé" }
];

function zdSlovniDelka() {
  const v = vyber(zdDelky);
  const dT = vyber([2, 3, 4, 5, 6, 8]), q = nahodneCislo(3, 30), celkem = dT * q;
  return {
    text: v.n + " " + v.adj + " " + desFmtT(celkem, 1) + " m rozdělíme na stejné kousky dlouhé " + desFmt(dT, 1) + " m. Kolik kousků vznikne?",
    vypocet: desFmtT(celkem, 1) + " : " + desFmt(dT, 1) + " = " + q,
    odpoved: "Je to " + sklon(q, ["kousek", "kousky", "kousků"]) + "."
  };
}

function zdSlovniObjem() {
  const dH = vyber([20, 25, 30, 40, 50]), q = nahodneCislo(4, 30), celkem = dH * q;
  return {
    text: "Džbán má objem " + desFmtT(celkem, 2) + " l. Kolik sklenic o objemu " + desFmtT(dH, 2) + " l z něj naplníme?",
    vypocet: desFmtT(celkem, 2) + " : " + desFmtT(dH, 2) + " = " + q,
    odpoved: "Naplníme " + sklon(q, ["sklenici", "sklenice", "sklenic"]) + "."
  };
}

function zdSlovniCena() {
  for (let t = 0; t < 500; t++) {
    const dT = vyber([2, 4, 5, 8]), per = 5 * nahodneCislo(4, 80);
    if ((dT * per) % 10 !== 0) continue;
    const celkem = dT * per / 10;
    const zbozi = vyber(["sýra", "třešní", "oříšků", "másla"]);
    return {
      text: "Za " + desFmt(dT, 1) + " kg " + zbozi + " zaplatíme " + formatuj(celkem) + " Kč. Kolik korun stojí 1 kg?",
      vypocet: formatuj(celkem) + " : " + desFmt(dT, 1) + " = " + formatuj(per),
      odpoved: "1 kg stojí " + formatuj(per) + " Kč."
    };
  }
  return zdSlovniDelka();
}

function zdSlovniVse() { return vyber([zdSlovniDelka, zdSlovniObjem, zdSlovniCena])(); }

// ====================== Rovnice se zlomky ======================

function zrMod(v, a) { return ((v % a) + a) % a; }
function zrCl(c) { return c === 0 ? "" : (c < 0 ? " − " : " + ") + Math.abs(c); }

function zrJednoduchy() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = nahodneCislo(2, 9), x = a * a8Nenul(-9, 9), c = a8Nenul(-12, 12);
    return a8Rov(a9Lom("x", a) + zrCl(c) + " = " + a8Z(x / a + c), x);
  }

  for (let t = 0; t < 1000; t++) {
    const a = nahodneCislo(2, 6), b = nahodneCislo(2, 6);
    if (a === b) continue;
    const L = a * b / zlNsd(a, b), x = L * a8Nenul(-3, 3);
    if (Math.abs(x) > 60) continue;

    if (druh === 2) {
      const plus = Math.random() < 0.5;
      const S = x / a + (plus ? x / b : -x / b);
      if (S === 0) continue;
      return a8Rov(a9Lom("x", a) + (plus ? " + " : " − ") + a9Lom("x", b) + " = " + a8Z(S), x);
    }

    const c = a8Nenul(-9, 9), d = x / a + c - x / b;
    if (Math.abs(d) > 25) continue;
    return a8Rov(a9Lom("x", a) + zrCl(c) + " = " + a9Lom("x", b) + zrCl(d), x);
  }
  return a8Rov(a9Lom("x", 2) + " + " + a9Lom("x", 3) + " = 5", 6);
}

function zrDvojclen() {
  for (let t = 0; t < 3000; t++) {
    const x = a8Nenul(-10, 12);
    const a = nahodneCislo(2, 6), b = nahodneCislo(2, 6);
    const p = nahodneCislo(1, 3), q = nahodneCislo(1, 3);
    const plus = Math.random() < 0.6;
    if (p * b + (plus ? 1 : -1) * q * a === 0) continue;

    const ms = [], ns = [];
    for (let m = -9; m <= 9; m++) {
      if (m !== 0 && zrMod(p * x + m, a) === 0) ms.push(m);
      if (m !== 0 && zrMod(q * x + m, b) === 0) ns.push(m);
    }
    if (!ms.length || !ns.length) continue;
    const m = vyber(ms), n = vyber(ns);
    const S = (p * x + m) / a + (plus ? 1 : -1) * (q * x + n) / b;

    return a8Rov(a9Lom(a8Poly([p, m]), a) + (plus ? " + " : " − ") + a9Lom(a8Poly([q, n]), b) + " = " + a8Z(S), x);
  }
  return a8Rov(a9Lom("x + 3", 2) + " + " + a9Lom("x + 2", 3) + " = 5", 3);
}

function zrObe() {
  for (let t = 0; t < 3000; t++) {
    const x = a8Nenul(-10, 12);
    const a = nahodneCislo(2, 6), b = nahodneCislo(2, 6);
    const p = nahodneCislo(1, 3), q = nahodneCislo(1, 3);
    if (a === b || p * b === q * a) continue;

    const ms = [];
    for (let m = -9; m <= 9; m++) {
      if (m !== 0 && zrMod(p * x + m, a) === 0) ms.push(m);
    }
    if (!ms.length) continue;
    const m = vyber(ms), v = (p * x + m) / a;
    const n = v * b - q * x;
    if (n === 0 || Math.abs(n) > 15) continue;

    return a8Rov(a9Lom(a8Poly([p, m]), a) + " = " + a9Lom(a8Poly([q, n]), b), x);
  }
  return a8Rov(a9Lom("x + 1", 2) + " = " + a9Lom("x − 1", 3), -5);
}

function zrDvojObe() { return Math.random() < 0.5 ? zrDvojclen() : zrObe(); }
function zrMix() { return vyber([zrJednoduchy, zrDvojclen, zrObe])(); }

// ====================== Aritmetický průměr ======================

function prCisla(n, lo, hi) {
  for (let t = 0; t < 1000; t++) {
    const mu = nahodneCislo(lo + 2, hi - 2);
    const arr = [];
    let s = 0;
    for (let i = 0; i < n - 1; i++) { const x = nahodneCislo(lo, hi); arr.push(x); s += x; }
    const last = mu * n - s;
    if (last < lo || last > hi) continue;
    arr.push(last);
    if (arr.every(function (x) { return x === arr[0]; })) continue;
    arr.sort(function () { return Math.random() - 0.5; });
    return { cisla: arr, mu: mu };
  }
  return { cisla: [4, 6, 8, 10], mu: 7 };
}

function prVypis(a) {
  return a.length === 1 ? String(a[0]) : a.slice(0, -1).join(", ") + " a " + a[a.length - 1];
}

function prVypocet() {
  const n = nahodneCislo(3, 6), r = prCisla(n, 2, vyber([20, 50, 100]));
  return { text: "Průměr čísel\n" + r.cisla.join(", ") + " =", vysledek: String(r.mu), siroka: true };
}

const prCislovky = { 3: ["tří", "Dvě", "Třetí"], 4: ["čtyř", "Tři", "Čtvrté"], 5: ["pěti", "Čtyři", "Páté"] };

function prDopocti() {
  const n = nahodneCislo(3, 5), r = prCisla(n, 2, vyber([20, 50, 100]));
  const skryte = r.cisla[n - 1], zname = r.cisla.slice(0, n - 1), c = prCislovky[n];
  return {
    text: "Průměr " + c[0] + " čísel je " + r.mu + ".\n" + c[1] + " z nich jsou " + prVypis(zname) + ".\n" + c[2] + " číslo =",
    vysledek: String(skryte),
    siroka: true
  };
}

function prDesetinna() {
  const n = nahodneCislo(3, 5);
  for (let t = 0; t < 1000; t++) {
    const muT = nahodneCislo(15, 90), arr = [];
    let s = 0;
    for (let i = 0; i < n - 1; i++) { const x = nahodneCislo(5, 120); arr.push(x); s += x; }
    const last = muT * n - s;
    if (last < 5 || last > 120) continue;
    arr.push(last);
    arr.sort(function () { return Math.random() - 0.5; });
    return {
      text: "Průměr čísel\n" + arr.map(function (x) { return desFmtT(x, 1); }).join("; ") + " =",
      vysledek: desFmtT(muT, 1),
      siroka: true
    };
  }
  return { text: "Průměr čísel\n1,5; 2,5; 3,5 =", vysledek: "2,5", siroka: true };
}

function prMix() { return vyber([prVypocet, prDopocti])(); }

// ---------- Slovní úlohy ----------

const prBod = ["bod", "body", "bodů"];

function prSlovniTeploty() {
  const n = nahodneCislo(4, 6), r = prCisla(n, 6, 28);
  return {
    text: "V " + n + " po sobě jdoucích dnech byla v poledne naměřena teplota " + r.cisla.join(", ") + " °C. Jaká byla průměrná polední teplota?",
    vypocet: "(" + r.cisla.join(" + ") + ") : " + n + " = " + (r.mu * n) + " : " + n + " = " + r.mu,
    odpoved: "Průměrná polední teplota byla " + r.mu + " °C."
  };
}

function prSlovniBody() {
  const o = vyber(osoby), n = nahodneCislo(3, 6), r = prCisla(n, 40, 100);
  return {
    text: o.jmeno + " získal" + o.k + " v " + n + " testech tyto počty bodů: " + r.cisla.join(", ") + ". Kolik bodů získal" + o.k + " v průměru?",
    vypocet: "(" + r.cisla.join(" + ") + ") : " + n + " = " + (r.mu * n) + " : " + n + " = " + r.mu,
    odpoved: o.jmeno + " získal" + o.k + " v průměru " + sklon(r.mu, prBod) + "."
  };
}

function prSlovniChybi() {
  const o = vyber(osoby), n = nahodneCislo(4, 5);
  for (let t = 0; t < 2000; t++) {
    const arr = [];
    let s = 0;
    for (let i = 0; i < n - 1; i++) { const x = nahodneCislo(50, 100); arr.push(x); s += x; }
    const last = nahodneCislo(40, 100);
    if ((s + last) % n !== 0) continue;
    const mu = (s + last) / n;
    return {
      text: o.jmeno + " měl" + o.k + " v prvních " + (n === 4 ? "třech" : "čtyřech") + " testech " + prVypis(arr) + " bodů. Kolik bodů musí získat v " + (n === 4 ? "čtvrtém" : "pátém") + " testu, aby měl" + o.k + " průměr " + sklon(mu, prBod) + "?",
      vypocet: "celkem: " + n + " · " + mu + " = " + (mu * n) + ";  už má: " + arr.join(" + ") + " = " + s + ";  " + (mu * n) + " − " + s + " = " + last,
      odpoved: "Musí získat " + sklon(last, prBod) + "."
    };
  }
  return prSlovniBody();
}

function prSlovniSoucet() {
  const n = nahodneCislo(3, 9), mu = nahodneCislo(11, 16);
  return {
    text: "Průměrný věk " + n + " hráčů v družstvu je " + mu + " let. Jaký je součet jejich věků?",
    vypocet: n + " · " + mu + " = " + (n * mu),
    odpoved: "Součet jejich věků je " + (n * mu) + " let."
  };
}

function prSlovniVse() { return vyber([prSlovniTeploty, prSlovniBody, prSlovniChybi, prSlovniSoucet])(); }

// ====================== Napojení na témata ======================

geoReg("6", "Dělení desetinným číslem: desetiny", zdDesetiny, "Vypočítej.");
geoReg("6", "Dělení desetinným číslem: setiny", zdSetiny, "Vypočítej.");
geoReg("6", "Dělení desetinným číslem", zdMix, "Vypočítej.");
zsZaradPo("6", ["Dělení desetinným číslem: desetiny", "Dělení desetinným číslem: setiny", "Dělení desetinným číslem"],
  "Dělení desetinného čísla přirozeným");

geoReg("8", "Lineární rovnice se zlomky: neznámá ve zlomku", zrJednoduchy, "Vyřeš rovnici a proveď zkoušku.");
geoReg("8", "Lineární rovnice se zlomky: dvojčlen v čitateli", zrDvojObe, "Vyřeš rovnici a proveď zkoušku.");
geoReg("8", "Lineární rovnice se zlomky", zrMix, "Vyřeš rovnici a proveď zkoušku.");
zsZaradPo("8", ["Lineární rovnice se zlomky: neznámá ve zlomku", "Lineární rovnice se zlomky: dvojčlen v čitateli", "Lineární rovnice se zlomky"],
  "Lineární rovnice se závorkami");

geoReg("6", "Aritmetický průměr: výpočet", prVypocet, "Vypočítej aritmetický průměr.");
geoReg("6", "Aritmetický průměr: dopočítej číslo", prDopocti, "Dopočítej chybějící číslo.");
geoReg("6", "Aritmetický průměr", prMix, "Vypočítej podle zadání.");
zsZaradPo("6", ["Aritmetický průměr: výpočet", "Aritmetický průměr: dopočítej číslo", "Aritmetický průměr"], "Rozklad na součin prvočísel");

geoReg("7", "Aritmetický průměr: desetinná čísla", prDesetinna, "Vypočítej aritmetický průměr.");

// Slovní úlohy
["Dělení desetinným číslem: desetiny", "Dělení desetinným číslem: setiny", "Dělení desetinným číslem"].forEach(function (n) {
  slovniPodleTematu[n] = zdSlovniVse;
});
["Lineární rovnice se zlomky: neznámá ve zlomku", "Lineární rovnice se zlomky: dvojčlen v čitateli", "Lineární rovnice se zlomky"].forEach(function (n) {
  slovniPodleTematu[n] = a8SlovniRovnice;
});
["Aritmetický průměr: výpočet", "Aritmetický průměr: dopočítej číslo", "Aritmetický průměr", "Aritmetický průměr: desetinná čísla"].forEach(function (n) {
  slovniPodleTematu[n] = prSlovniVse;
});

// Nové druhy slovních úloh pro ruční výběr
const dalsiPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "desetinna") return zdSlovniVse();
  if (druh === "prumer") return prSlovniVse();
  return dalsiPuvodniDruh(druh);
};

naplnTemata();
