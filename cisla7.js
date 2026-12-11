// ---------- 7. ročník: celá a racionální čísla ----------
// Načítá se PO zlomky7.js a PŘED souhrn.js. Používá geoReg, zlNsd, zlTvar, zlJmenovatele, desFmt, desFmtT.

// Zápis celého čísla se znaménkem minus a se závorkou, když je záporné
function cz(n) { return n < 0 ? "−" + formatuj(-n) : formatuj(n); }
function czZ(n) { return n < 0 ? "(" + cz(n) + ")" : cz(n); }

function nenulove(lo, hi) {
  let x;
  do { x = nahodneCislo(lo, hi); } while (x === 0);
  return x;
}

// ---------- Opačné číslo a absolutní hodnota ----------
function ceOpacneAbs() {
  const druh = nahodneCislo(1, 3);
  const a = nenulove(-20, 20);
  if (druh === 1) return { text: "Opačné číslo k " + cz(a) + " je", vysledek: cz(-a), siroka: true };
  if (druh === 2) return { text: "|" + cz(a) + "| =", vysledek: formatuj(Math.abs(a)) };
  const k = nahodneCislo(1, 15);
  return { text: "Která čísla mají\nabsolutní hodnotu " + k + "?", vysledek: "−" + k + " a " + k, siroka: true };
}

// ---------- Porovnávání a číselná osa ----------
function cePorovnani() {
  const a = nahodneCislo(-20, 20);
  let b = nahodneCislo(-20, 20);
  if (Math.random() < 0.7) { while (b === a) { b = nahodneCislo(-20, 20); } }
  const znak = a < b ? "<" : a > b ? ">" : "=";
  return { text: cz(a) + " □ " + cz(b), vysledek: znak };
}

function ceOsa() {
  if (Math.random() < 0.5) {
    const a = nahodneCislo(-12, 4);
    const b = a + 2 * nahodneCislo(2, 8);
    return { text: "Které číslo leží uprostřed\nmezi " + cz(a) + " a " + cz(b) + "?", vysledek: cz((a + b) / 2), siroka: true };
  }
  const a = nahodneCislo(-15, -1), b = nahodneCislo(1, 15);
  return { text: "Vzdálenost čísel " + cz(a) + " a " + cz(b) + "\nna číselné ose =", vysledek: formatuj(b - a), siroka: true };
}

// ---------- Sčítání a odčítání ----------
function ceScitani() {
  const a = nenulove(-20, 20);
  const b = nenulove(-15, 15);
  const plus = Math.random() < 0.5;
  return {
    text: cz(a) + (plus ? " + " : " − ") + czZ(b) + " =",
    vysledek: cz(plus ? a + b : a - b),
    siroka: true
  };
}

// ---------- Násobení a dělení ----------
function ceNasobeni() {
  if (Math.random() < 0.5) {
    const a = nenulove(-9, 9), b = nenulove(-9, 9);
    return { text: cz(a) + " · " + czZ(b) + " =", vysledek: cz(a * b), siroka: true };
  }
  const q = nenulove(-9, 9), d = nenulove(-9, 9);
  return { text: cz(q * d) + " : " + czZ(d) + " =", vysledek: cz(q), siroka: true };
}

// ---------- Pořadí operací ----------
function cePoradi() {
  const druh = nahodneCislo(1, 4);
  const a = nenulove(-9, 9), b = nenulove(-9, 9), c = nenulove(-9, 9);

  if (druh === 1) return { text: cz(a) + " + " + czZ(b) + " · " + czZ(c) + " =", vysledek: cz(a + b * c), siroka: true };
  if (druh === 2) return { text: "(" + cz(a) + " + " + czZ(b) + ") · " + czZ(c) + " =", vysledek: cz((a + b) * c), siroka: true };
  if (druh === 3) return { text: cz(a) + " − " + czZ(b) + " · " + czZ(c) + " =", vysledek: cz(a - b * c), siroka: true };
  const d = nenulove(-9, 9);
  return { text: cz(c * d) + " : " + czZ(d) + " + " + czZ(a) + " =", vysledek: cz(c + a), siroka: true };
}

function ceMix() {
  return vyber([ceOpacneAbs, cePorovnani, ceOsa, ceScitani, ceNasobeni, cePoradi])();
}

// ---------- Racionální čísla: desetinná ----------
function rd(n, p) { return n < 0 ? "−" + desFmt(-n, p) : desFmt(n, p); }
function rdZ(n, p) { return n < 0 ? "(" + rd(n, p) + ")" : rd(n, p); }
function rdV(n, p) { return n < 0 ? "−" + desFmtT(-n, p) : desFmtT(n, p); }

function raDesetinna() {
  const p = nahodneCislo(1, 2);
  const m = 40 * Math.pow(10, p - 1) * 2;
  const a = nenulove(-m, m), b = nenulove(-m, m);
  const plus = Math.random() < 0.5;
  return {
    text: rd(a, p) + (plus ? " + " : " − ") + rdZ(b, p) + " =",
    vysledek: rdV(plus ? a + b : a - b, p),
    siroka: true
  };
}

// ---------- Racionální čísla: zlomky ----------
function raZlomekText(znamenko, c, j) { return (znamenko < 0 ? "−" : "") + c + "/" + j; }

function raZlomky() {
  let b, d, a, c, sa, sc, n, A, C, plus, v;
  do {
    const jm = zlJmenovatele(Math.random() < 0.3);
    b = jm[0]; d = jm[1];
    a = nahodneCislo(1, b - 1); c = nahodneCislo(1, d - 1);
    sa = Math.random() < 0.5 ? -1 : 1;
    sc = Math.random() < 0.5 ? -1 : 1;
    n = b * d / zlNsd(b, d);
    A = sa * a * n / b;
    C = sc * c * n / d;
    plus = Math.random() < 0.5;
    v = plus ? A + C : A - C;
  } while (v === 0);

  const druhy = raZlomekText(sc, c, d);
  return {
    text: raZlomekText(sa, a, b) + (plus ? " + " : " − ") + (sc < 0 ? "(" + druhy + ")" : druhy) + " =",
    vysledek: (v < 0 ? "−" : "") + zlTvar(Math.abs(v), n),
    siroka: true
  };
}

function raPorovnani() {
  const jm = [2, 3, 4, 5, 6, 8, 10];
  const b = vyber(jm), d = vyber(jm);
  const a = nahodneCislo(1, b - 1), c = nahodneCislo(1, d - 1);
  const sa = Math.random() < 0.6 ? -1 : 1;
  const sc = Math.random() < 0.6 ? -1 : 1;
  const l = sa * a * d, r = sc * c * b;
  const znak = l < r ? "<" : l > r ? ">" : "=";
  return { text: raZlomekText(sa, a, b) + " □ " + raZlomekText(sc, c, d), vysledek: znak };
}

function raMix() {
  return vyber([raDesetinna, raZlomky, raPorovnani])();
}

// ---------- Slovní úlohy ----------
function ceSlovni() {
  const druh = nahodneCislo(1, 5);
  const o = vyber(osoby);

  if (druh === 1) {
    const a = nahodneCislo(-15, -1), b = nahodneCislo(3, 20);
    return {
      text: "Ráno bylo " + cz(a) + " °C. Do odpoledne se oteplilo o " + b + " °C. Jaká byla odpolední teplota?",
      vypocet: cz(a) + " + " + b + " = " + cz(a + b),
      odpoved: "Odpoledne bylo " + cz(a + b) + " °C."
    };
  }
  if (druh === 2) {
    const a = nahodneCislo(0, 12), b = nahodneCislo(a + 3, a + 18);
    return {
      text: "Večer bylo " + a + " °C. V noci teplota klesla o " + b + " °C. Kolik stupňů bylo v noci?",
      vypocet: a + " − " + b + " = " + cz(a - b),
      odpoved: "V noci bylo " + cz(a - b) + " °C."
    };
  }
  if (druh === 3) {
    const hi = nahodneCislo(3, 15), lo = nahodneCislo(-15, -2);
    return {
      text: "Nejvyšší teplota dne byla " + hi + " °C, nejnižší " + cz(lo) + " °C. Jaký byl rozdíl teplot?",
      vypocet: hi + " − " + czZ(lo) + " = " + (hi - lo),
      odpoved: "Rozdíl teplot byl " + (hi - lo) + " °C."
    };
  }
  if (druh === 4) {
    const a = nahodneCislo(2, 9) * 10, b = nahodneCislo(1, 4) * 10;
    return {
      text: "Ponorka byla v hloubce " + a + " m pod hladinou, tedy v nadmořské výšce " + cz(-a) + " m. Vystoupala o " + b + " m. V jaké nadmořské výšce je teď?",
      vypocet: cz(-a) + " + " + b + " = " + cz(-a + b),
      odpoved: "Je v nadmořské výšce " + cz(-a + b) + " m."
    };
  }
  const x = nahodneCislo(2, 9) * 100, y = nahodneCislo(3, 9) * 100 + x;
  return {
    text: o.jmeno + " měl" + o.k + " na účtu " + formatuj(x) + " Kč. Zaplatil" + o.k + " " + formatuj(y) + " Kč. Kolik korun je teď na účtu?",
    vypocet: formatuj(x) + " − " + formatuj(y) + " = " + cz(x - y),
    odpoved: "Na účtu je " + cz(x - y) + " Kč (dluh " + formatuj(y - x) + " Kč)."
  };
}

// ---------- Napojení na témata, pokyny a slovní úlohy ----------
geoReg("7", "Celá a racionální čísla", ceMix, "Vypočítej nebo odpověz podle zadání.");
geoReg("7", "Opačné číslo a absolutní hodnota", ceOpacneAbs, "Vypiš nebo vypočítej.");
geoReg("7", "Porovnávání celých čísel a číselná osa", function () { return Math.random() < 0.6 ? cePorovnani() : ceOsa(); }, "Doplň znaménko <, > nebo =, nebo odpověz.");
geoReg("7", "Sčítání a odčítání celých čísel", ceScitani, "Vypočítej.");
geoReg("7", "Násobení a dělení celých čísel", ceNasobeni, "Vypočítej.");
geoReg("7", "Pořadí operací s celými čísly", cePoradi, "Vypočítej a dodržuj pořadí operací.");
geoReg("7", "Racionální čísla: desetinná čísla", raDesetinna, "Vypočítej.");
geoReg("7", "Racionální čísla: zlomky", raZlomky, "Vypočítej. Výsledek zapiš v základním tvaru.");
geoReg("7", "Racionální čísla: porovnávání", raPorovnani, "Doplň znaménko <, > nebo =.");

["Celá a racionální čísla", "Sčítání a odčítání celých čísel", "Násobení a dělení celých čísel",
 "Porovnávání celých čísel a číselná osa", "Pořadí operací s celými čísly"].forEach(function (n) {
  slovniPodleTematu[n] = ceSlovni;
});

const cePuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "zaporna") return ceSlovni();
  return cePuvodniDruh(druh);
};

naplnTemata();
