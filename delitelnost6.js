// ---------- 6. ročník: dělitelnost ----------
// Načítá se PO desetinna6.js a PŘED souhrn.js.

const dlPrvocisla = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

function dlJePrvocislo(n) {
  return dlPrvocisla.indexOf(n) !== -1;
}

function dlNsdF(a, b) {
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

// --- Násobky a dělitelé ---
function dlNasobkyDelitele() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const n = nahodneCislo(2, 12);
    const n4 = [n, 2 * n, 3 * n, 4 * n];
    return {
      text: "První 4 násobky čísla " + n + ":",
      vysledek: n4.join(", "),
      mistoPod: 2.5
    };
  }

  if (druh === 2) {
    const n = vyber([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48]);
    const d = [];
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) d.push(i);
    }
    return {
      text: "Dělitelé čísla " + n + ":",
      vysledek: d.join(", "),
      mistoPod: 2.5
    };
  }

  const d = nahodneCislo(2, 9);
  const ano = Math.random() < 0.5;
  const m = ano ? d * nahodneCislo(2, 12) : d * nahodneCislo(2, 12) + nahodneCislo(1, d - 1);
  return {
    text: "Je " + m + " násobkem " + d + "?",
    vysledek: m % d === 0 ? "ano" : "ne"
  };
}

// --- Znaky dělitelnosti ---
function dlZnaky() {
  const d = vyber([2, 3, 4, 5, 6, 9, 10]);
  let n = nahodneCislo(100, 999);
  if (Math.random() < 0.5) {
    n = n - (n % d);
    if (n < 100) n += d;
  }
  return {
    text: "Je číslo " + n + "\ndělitelné číslem " + d + "?",
    vysledek: n % d === 0 ? "ano" : "ne"
  };
}

// --- Prvočísla a čísla složená ---
function dlPrvocislo() {
  if (Math.random() < 0.6) {
    let n;
    if (Math.random() < 0.5) {
      n = vyber(dlPrvocisla.filter(function (p) { return p > 10; }));
    } else {
      do { n = nahodneCislo(10, 99); } while (dlJePrvocislo(n));
    }
    return { text: "Je " + n + " prvočíslo?", vysledek: dlJePrvocislo(n) ? "ano" : "ne" };
  }

  const lo = 10 * nahodneCislo(0, 7);
  const hi = lo + 20;
  const p = dlPrvocisla.filter(function (x) { return x > lo && x < hi; });
  return {
    text: "Prvočísla mezi " + lo + " a " + hi + ":",
    vysledek: p.join(", "),
    mistoPod: 2.5
  };
}

// --- NSD ---
function dlNsd() {
  const g = nahodneCislo(2, 12);
  let x, y;
  do {
    x = nahodneCislo(2, 9);
    y = nahodneCislo(2, 9);
  } while (x === y || dlNsdF(x, y) !== 1);
  const a = Math.min(g * x, g * y);
  const b = Math.max(g * x, g * y);
  return { text: "D(" + a + ", " + b + ") =", vysledek: g };
}

// --- NSN ---
function dlNsn() {
  let a, b, n;
  do {
    a = nahodneCislo(2, 15);
    b = nahodneCislo(2, 15);
    n = a * b / dlNsdF(a, b);
  } while (a === b || n > 120);
  return {
    text: "n(" + Math.min(a, b) + ", " + Math.max(a, b) + ") =",
    vysledek: n
  };
}

// --- Rozklad na prvočinitele ---
function dlRozklad() {
  const zakl = [2, 3, 5, 7];
  let cinitele, n;
  do {
    const pocet = nahodneCislo(2, 4);
    cinitele = [];
    for (let i = 0; i < pocet; i++) cinitele.push(vyber(zakl));
    cinitele.sort(function (x, y) { return x - y; });
    n = cinitele.reduce(function (s, c) { return s * c; }, 1);
  } while (n > 210);
  return { text: n + " =", vysledek: cinitele.join(" · "), siroka: true };
}

// --- Napojení na témata ---
Object.assign(generatory, {
  "Násobky a dělitelé": dlNasobkyDelitele,
  "Znaky dělitelnosti": dlZnaky,
  "Prvočísla a čísla složená": dlPrvocislo,
  "Největší společný dělitel - D(a,b)": dlNsd,
  "Nejmenší společný násobek - n(a,b)": dlNsn,
  "Rozklad na součin prvočísel": dlRozklad
});

pridejTemata("6", [
  "Násobky a dělitelé",
  "Znaky dělitelnosti",
  "Prvočísla a čísla složená",
  "Největší společný dělitel - D(a,b)",
  "Nejmenší společný násobek - n(a,b)",
  "Rozklad na součin prvočísel"
]);

naplnTemata();
