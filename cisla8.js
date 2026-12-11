// ---------- Celá čísla (7. ročník, do 1 000) a racionální čísla (8. ročník) ----------
// Načítá se PO cisla7.js a PŘED souhrn.js.
// Používá: geoReg, cz, czZ, nenulove, rd, rdZ, rdV, raZlomekText, raZlomky, zlNsd, zlTvar, desFmtT, ceSlovni.

const c8Max = 1000;   // největší číslo v zadání (7. ročník)

// Nenulové číslo s absolutní hodnotou aspoň 2 a nejvýš 12
function c8Mala() {
  let x;
  do { x = nenulove(-12, 12); } while (Math.abs(x) < 2);
  return x;
}

// Nenulové číslo, které nekončí nulou (aby se nezapsalo 3,0)
function c8D1(m) {
  let x;
  do { x = nenulove(-m, m); } while (x % 10 === 0);
  return x;
}

// ---------- 7. ročník: celá čísla do 1 000 ----------

function c8Abs() {
  const druh = nahodneCislo(1, 3);
  const a = nenulove(-c8Max, c8Max);
  if (druh === 1) return { text: "Opačné číslo k " + cz(a) + " je", vysledek: cz(-a), siroka: true };
  if (druh === 2) return { text: "|" + cz(a) + "| =", vysledek: formatuj(Math.abs(a)) };
  const k = nahodneCislo(1, c8Max);
  return { text: "Která čísla mají\nabsolutní hodnotu " + formatuj(k) + "?", vysledek: "−" + formatuj(k) + " a " + formatuj(k), siroka: true };
}

function c8Porovnani() {
  const a = nahodneCislo(-c8Max, c8Max);
  let b = Math.random() < 0.5 ? nahodneCislo(-c8Max, c8Max) : a + nahodneCislo(-30, 30);
  b = Math.max(-c8Max, Math.min(c8Max, b));
  const znak = a < b ? "<" : a > b ? ">" : "=";
  return { text: cz(a) + " □ " + cz(b), vysledek: znak, siroka: true };
}

function c8Osa() {
  if (Math.random() < 0.5) {
    const a = nahodneCislo(-c8Max, c8Max - 2);
    const maxK = Math.min(300, Math.floor((c8Max - a) / 2));
    const b = a + 2 * nahodneCislo(1, maxK);
    return { text: "Které číslo leží uprostřed\nmezi " + cz(a) + " a " + cz(b) + "?", vysledek: cz((a + b) / 2), siroka: true };
  }
  const a = nahodneCislo(-c8Max, -1), b = nahodneCislo(1, c8Max);
  return { text: "Vzdálenost čísel " + cz(a) + " a " + cz(b) + "\nna číselné ose =", vysledek: formatuj(b - a), siroka: true };
}

function c8PorovnaniOsa() {
  return Math.random() < 0.65 ? c8Porovnani() : c8Osa();
}

function c8Scitani() {
  let a, b, v, plus;
  do {
    a = nenulove(-c8Max, c8Max);
    b = nenulove(-c8Max, c8Max);
    plus = Math.random() < 0.5;
    v = plus ? a + b : a - b;
  } while (Math.abs(v) > c8Max);
  return { text: cz(a) + (plus ? " + " : " − ") + czZ(b) + " =", vysledek: cz(v), siroka: true };
}

function c8Nasobeni() {
  const b = c8Mala();
  const lim = Math.floor(c8Max / Math.abs(b));
  if (Math.random() < 0.5) {
    const a = nenulove(-lim, lim);
    return { text: cz(a) + " · " + czZ(b) + " =", vysledek: cz(a * b), siroka: true };
  }
  const q = nenulove(-lim, lim);
  return { text: cz(q * b) + " : " + czZ(b) + " =", vysledek: cz(q), siroka: true };
}

function c8Poradi() {
  let text, v;
  do {
    const druh = nahodneCislo(1, 4);
    const a = nenulove(-200, 200), b = c8Mala(), c = c8Mala();
    if (druh === 1) {
      text = cz(a) + " + " + czZ(b) + " · " + czZ(c) + " ="; v = a + b * c;
    } else if (druh === 2) {
      text = "(" + cz(a) + " + " + czZ(b) + ") · " + czZ(c) + " ="; v = (a + b) * c;
    } else if (druh === 3) {
      text = cz(a) + " − " + czZ(b) + " · " + czZ(c) + " ="; v = a - b * c;
    } else {
      text = cz(b * c) + " : " + czZ(c) + " + " + czZ(a) + " ="; v = b + a;
    }
  } while (Math.abs(v) > c8Max);
  return { text: text, vysledek: cz(v), siroka: true };
}

function c8Mix() {
  return vyber([c8Abs, c8Porovnani, c8Osa, c8Scitani, c8Nasobeni, c8Poradi])();
}

// ---------- 8. ročník: racionální čísla ----------

// Desetinná čísla: sčítání a odčítání
function c8DesScitani() {
  const p = nahodneCislo(1, 2);
  const m = vyber([10, 100, 999]) * Math.pow(10, p) - 1;
  const a = c8D1(m), b = c8D1(m);
  const plus = Math.random() < 0.5;
  return {
    text: rd(a, p) + (plus ? " + " : " − ") + rdZ(b, p) + " =",
    vysledek: rdV(plus ? a + b : a - b, p),
    siroka: true
  };
}

// Desetinná čísla: násobení a dělení
function c8DesNasobeni() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = c8D1(99), b = c8Mala();
    return { text: rd(a, 1) + " · " + rdZ(b, 0) + " =", vysledek: rdV(a * b, 1), siroka: true };
  }
  if (druh === 2) {
    const a = c8D1(99), b = c8D1(59);
    return { text: rd(a, 1) + " · " + rdZ(b, 1) + " =", vysledek: rdV(a * b, 2), siroka: true };
  }
  const q = c8D1(99), d = c8Mala();
  return { text: rdV(q * d, 1) + " : " + rdZ(d, 0) + " =", vysledek: rdV(q, 1), siroka: true };
}

// Zlomky: násobení a dělení se znaménkem
function c8ZlNasobeni() {
  const b = nahodneCislo(2, 9), a = nahodneCislo(1, b - 1);
  const d = nahodneCislo(2, 9), c = nahodneCislo(1, d - 1);
  const sa = Math.random() < 0.5 ? -1 : 1;
  const sc = Math.random() < 0.5 ? -1 : 1;
  const nasob = Math.random() < 0.5;
  const vc = nasob ? a * c : a * d;
  const vj = nasob ? b * d : b * c;
  const druhy = raZlomekText(sc, c, d);
  return {
    text: raZlomekText(sa, a, b) + (nasob ? " · " : " : ") + (sc < 0 ? "(" + druhy + ")" : druhy) + " =",
    vysledek: (sa * sc < 0 ? "−" : "") + zlTvar(vc, vj),
    siroka: true
  };
}

// Převody zlomek ↔ desetinné číslo
function c8Prevod() {
  const b = vyber([2, 4, 5, 8, 10, 20, 25, 50]);
  const a = nahodneCislo(1, b - 1);
  const s = Math.random() < 0.5 ? -1 : 1;
  const znam = s < 0 ? "−" : "";
  const tis = a * 1000 / b;   // hodnota v tisícinách

  if (Math.random() < 0.5) {
    return { text: "Zapiš desetinným číslem:\n" + raZlomekText(s, a, b) + " =", vysledek: znam + desFmtT(tis, 3), siroka: true };
  }
  return { text: "Zapiš zlomkem v základním tvaru:\n" + znam + desFmtT(tis, 3) + " =", vysledek: znam + zlTvar(a, b), siroka: true };
}

// Porovnávání: zlomek a desetinné číslo, nebo dva zlomky
function c8RaPorovnani() {
  if (Math.random() < 0.5) return raPorovnani();

  const b = vyber([2, 4, 5, 8, 10, 20, 25, 50]);
  const a = nahodneCislo(1, b - 1);
  const s = Math.random() < 0.6 ? -1 : 1;
  const tis = a * 1000 / b;
  let y = tis + vyber([-20, -5, 0, 5, 20]);
  if (y <= 0) y = tis + 5;
  const l = s * tis, r = s * y;
  const znak = l < r ? "<" : l > r ? ">" : "=";
  return { text: raZlomekText(s, a, b) + " □ " + (s < 0 ? "−" : "") + desFmtT(y, 3), vysledek: znak, siroka: true };
}

// Opačné číslo a absolutní hodnota u racionálních čísel
function c8RaAbs() {
  const druh = nahodneCislo(1, 4);
  if (druh === 1) {
    const b = nahodneCislo(2, 9), a = nahodneCislo(1, b - 1);
    const s = Math.random() < 0.5 ? -1 : 1;
    return { text: "Opačné číslo k " + raZlomekText(s, a, b) + " je", vysledek: raZlomekText(-s, a, b), siroka: true };
  }
  if (druh === 2) {
    const p = nahodneCislo(1, 2);
    const a = c8D1(99 * Math.pow(10, p - 1) + 9);
    return { text: "Opačné číslo k " + rd(a, p) + " je", vysledek: rd(-a, p), siroka: true };
  }
  if (druh === 3) {
    const p = nahodneCislo(1, 2);
    const a = c8D1(999 * Math.pow(10, p) - 1);
    return { text: "|" + rd(a, p) + "| =", vysledek: rd(Math.abs(a), p), siroka: true };
  }
  const b = nahodneCislo(2, 9), a = nahodneCislo(1, b - 1);
  const s = Math.random() < 0.5 ? -1 : 1;
  return { text: "|" + raZlomekText(s, a, b) + "| =", vysledek: raZlomekText(1, a, b), siroka: true };
}

// Pořadí operací s desetinnými čísly
function c8RaPoradi() {
  const druh = nahodneCislo(1, 3);
  const a = c8D1(99), b = c8D1(99), c = c8Mala();
  let text, v;
  if (druh === 1) {
    text = rd(a, 1) + " + " + rdZ(b, 1) + " · " + rdZ(c, 0) + " ="; v = a + b * c;
  } else if (druh === 2) {
    text = "(" + rd(a, 1) + " + " + rdZ(b, 1) + ") · " + rdZ(c, 0) + " ="; v = (a + b) * c;
  } else {
    text = rd(a, 1) + " − " + rdZ(b, 1) + " · " + rdZ(c, 0) + " ="; v = a - b * c;
  }
  return { text: text, vysledek: rdV(v, 1), siroka: true };
}

function c8RaMix() {
  return vyber([c8DesScitani, c8DesNasobeni, raZlomky, c8ZlNasobeni, c8Prevod, c8RaPorovnani, c8RaAbs, c8RaPoradi])();
}

// ---------- Slovní úlohy: racionální čísla ----------

function c8Slovni() {
  const druh = nahodneCislo(1, 3);
  const o = vyber(osoby);

  if (druh === 1) {
    let a, b;
    do { a = -nahodneCislo(11, 149); } while (a % 10 === 0);
    do { b = nahodneCislo(11, 99); } while (b % 10 === 0);
    return {
      text: "Ráno bylo " + rd(a, 1) + " °C. Do poledne se oteplilo o " + rd(b, 1) + " °C. Jaká byla teplota v poledne?",
      vypocet: rd(a, 1) + " + " + rd(b, 1) + " = " + rdV(a + b, 1),
      odpoved: "V poledne bylo " + rdV(a + b, 1) + " °C."
    };
  }

  if (druh === 2) {
    let x, y;
    do { x = nahodneCislo(10001, 99999); } while (x % 10 === 0);
    do { y = x + nahodneCislo(1001, 50000); } while (y % 10 === 0);
    return {
      text: o.jmeno + " měl" + o.k + " na účtu " + rd(x, 2) + " Kč. Platba kartou byla " + rd(y, 2) + " Kč. Jaký je zůstatek na účtu?",
      vypocet: rd(x, 2) + " − " + rd(y, 2) + " = " + rd(x - y, 2),
      odpoved: "Zůstatek na účtu je " + rd(x - y, 2) + " Kč (dluh " + rd(y - x, 2) + " Kč)."
    };
  }

  let a, b;
  do { a = nahodneCislo(21, 99); } while (a % 10 === 0);
  do { b = nahodneCislo(11, a - 1); } while (b % 10 === 0);
  return {
    text: "Potápěč byl v hloubce " + desFmt(a, 1) + " m pod hladinou, tedy ve výšce " + rd(-a, 1) + " m. Vystoupal o " + desFmt(b, 1) + " m. V jaké výšce je teď?",
    vypocet: rd(-a, 1) + " + " + desFmt(b, 1) + " = " + rdV(-a + b, 1),
    odpoved: "Je ve výšce " + rdV(-a + b, 1) + " m."
  };
}

// ---------- 7. ročník: přepis témat ----------

temata["7"] = temata["7"].map(function (n) {
  return n === "Celá a racionální čísla" ? "Celá čísla" : n;
}).filter(function (n) {
  return !/^Racionální čísla:/.test(n);
});

delete generatory["Celá a racionální čísla"];
delete slovniPodleTematu["Celá a racionální čísla"];

geoReg("7", "Celá čísla", c8Mix, "Vypočítej nebo odpověz podle zadání.");
geoReg("7", "Opačné číslo a absolutní hodnota", c8Abs, "Vypiš nebo vypočítej.");
geoReg("7", "Porovnávání celých čísel a číselná osa", c8PorovnaniOsa, "Doplň znaménko <, > nebo =, nebo odpověz.");
geoReg("7", "Sčítání a odčítání celých čísel", c8Scitani, "Vypočítej.");
geoReg("7", "Násobení a dělení celých čísel", c8Nasobeni, "Vypočítej.");
geoReg("7", "Pořadí operací s celými čísly", c8Poradi, "Vypočítej a dodržuj pořadí operací.");

slovniPodleTematu["Celá čísla"] = ceSlovni;

// ---------- 8. ročník: racionální čísla ----------

const c8Pokyn = "Vypočítej. Zlomky zapiš v základním tvaru.";

geoReg("8", "Racionální čísla: sčítání a odčítání desetinných čísel", c8DesScitani, "Vypočítej.");
geoReg("8", "Racionální čísla: násobení a dělení desetinných čísel", c8DesNasobeni, "Vypočítej.");
geoReg("8", "Racionální čísla: sčítání a odčítání zlomků", raZlomky, c8Pokyn);
geoReg("8", "Racionální čísla: násobení a dělení zlomků", c8ZlNasobeni, c8Pokyn);
geoReg("8", "Racionální čísla: zlomek a desetinné číslo", c8Prevod, "Převeď podle zadání.");
geoReg("8", "Racionální čísla: porovnávání", c8RaPorovnani, "Doplň znaménko <, > nebo =.");
geoReg("8", "Racionální čísla: opačné číslo a absolutní hodnota", c8RaAbs, "Vypiš nebo vypočítej.");
geoReg("8", "Racionální čísla: pořadí operací", c8RaPoradi, "Vypočítej a dodržuj pořadí operací.");
geoReg("8", "Racionální čísla dohromady", c8RaMix, c8Pokyn);

const c8Poradi8 = [
  "Racionální čísla: sčítání a odčítání desetinných čísel",
  "Racionální čísla: násobení a dělení desetinných čísel",
  "Racionální čísla: sčítání a odčítání zlomků",
  "Racionální čísla: násobení a dělení zlomků",
  "Racionální čísla: zlomek a desetinné číslo",
  "Racionální čísla: porovnávání",
  "Racionální čísla: opačné číslo a absolutní hodnota",
  "Racionální čísla: pořadí operací",
  "Racionální čísla dohromady"
];
temata["8"] = c8Poradi8.concat(temata["8"].filter(function (n) { return c8Poradi8.indexOf(n) === -1; }));

c8Poradi8.forEach(function (n) { slovniPodleTematu[n] = c8Slovni; });

// Nový druh slovních úloh pro ruční výběr
const c8PuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "racionalni") return c8Slovni();
  return c8PuvodniDruh(druh);
};

naplnTemata();
