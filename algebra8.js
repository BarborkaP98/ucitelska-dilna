// ---------- 8. ročník: mocniny, odmocniny, výrazy a rovnice ----------
// Načítá se PO umernost7.js a PŘED souhrn.js.
// Používá: geoReg, formatuj, nahodneCislo, vyber, sklon, osoby, suPlochy, desFmt, desFmtT.
// Volné místo na postup (mistoPod) vykresluje desetinna6.js.

// ---------- Pomocné funkce ----------

const a8Horni = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function a8Mocnitel(n) {
  return String(n).split("").map(function (c) {
    return c === "-" ? "⁻" : a8Horni[Number(c)];
  }).join("");
}

function a8Z(n) { return n < 0 ? "−" + formatuj(-n) : formatuj(n); }

function a8Nenul(lo, hi) {
  let x;
  do { x = nahodneCislo(lo, hi); } while (x === 0);
  return x;
}

function a8Nsd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a;
}

function a8Des(x) {
  return (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
}

// Mnohočlen z koeficientů od nejvyššího stupně: [2, -3, 5], "x" -> 2x² − 3x + 5
function a8Poly(koefs, p) {
  p = p || "x";
  const st = koefs.length - 1;
  let s = "";
  koefs.forEach(function (k, i) {
    if (k === 0) return;
    const stupen = st - i;
    const abs = Math.abs(k);
    let clen;
    if (stupen === 0) {
      clen = formatuj(abs);
    } else {
      clen = (abs === 1 ? "" : formatuj(abs)) + p + (stupen > 1 ? a8Mocnitel(stupen) : "");
    }
    if (s === "") s = (k < 0 ? "−" : "") + clen;
    else s += (k < 0 ? " − " : " + ") + clen;
  });
  return s === "" ? "0" : s;
}

function a8Vyraz(text, vysledek) {
  return { text: text, vysledek: vysledek, mistoPod: 3, siroka: true };
}

function a8Rov(text, x) {
  return { text: text, vysledek: "x = " + a8Z(x), mistoPod: 4, siroka: true };
}

// ---------- Mocniny ----------

function a8Mocniny() {
  const druh = nahodneCislo(1, 5);

  if (druh === 1) {
    const n = nahodneCislo(2, 5);
    const z = nahodneCislo(2, n === 2 ? 20 : n === 3 ? 10 : n === 4 ? 6 : 4);
    return { text: z + a8Mocnitel(n) + " =", vysledek: formatuj(Math.pow(z, n)), siroka: true };
  }

  if (druh === 2) {
    const n = nahodneCislo(2, 4);
    const z = nahodneCislo(2, n === 2 ? 12 : n === 3 ? 6 : 4);
    return { text: "(−" + z + ")" + a8Mocnitel(n) + " =", vysledek: a8Z(Math.pow(-z, n)), siroka: true };
  }

  if (druh === 3) {
    const n = nahodneCislo(2, 4);
    const z = nahodneCislo(2, n === 4 ? 4 : 6);
    return { text: "−" + z + a8Mocnitel(n) + " =", vysledek: a8Z(-Math.pow(z, n)), siroka: true };
  }

  if (druh === 4) {
    const n = nahodneCislo(2, 6);
    return { text: "10" + a8Mocnitel(n) + " =", vysledek: formatuj(Math.pow(10, n)), siroka: true };
  }

  const t = nahodneCislo(1, 4);
  const z = nahodneCislo(2, 25);
  const n = nahodneCislo(2, 9);
  if (t === 1) return { text: z + "⁰ =", vysledek: 1, siroka: true };
  if (t === 2) return { text: z + "¹ =", vysledek: z, siroka: true };
  if (t === 3) return { text: "1" + a8Mocnitel(n) + " =", vysledek: 1, siroka: true };
  return { text: "0" + a8Mocnitel(n) + " =", vysledek: 0, siroka: true };
}

function a8Pravidla() {
  const druh = nahodneCislo(1, 6);
  const x = vyber(["x", "a", "y", "m"]);

  if (druh === 1) {
    const a = nahodneCislo(2, 8), b = nahodneCislo(2, 8);
    return { text: x + a8Mocnitel(a) + " · " + x + a8Mocnitel(b) + " =", vysledek: x + a8Mocnitel(a + b), siroka: true };
  }

  if (druh === 2) {
    const b = nahodneCislo(2, 6), a = b + nahodneCislo(1, 6);
    return {
      text: x + a8Mocnitel(a) + " : " + x + a8Mocnitel(b) + " =",
      vysledek: a - b === 1 ? x : x + a8Mocnitel(a - b),
      siroka: true
    };
  }

  if (druh === 3) {
    const a = nahodneCislo(2, 5), b = nahodneCislo(2, 4);
    return { text: "(" + x + a8Mocnitel(a) + ")" + a8Mocnitel(b) + " =", vysledek: x + a8Mocnitel(a * b), siroka: true };
  }

  if (druh === 4) {
    const z = nahodneCislo(2, 3);
    const a = nahodneCislo(2, 4), b = nahodneCislo(2, 4);
    return { text: z + a8Mocnitel(a) + " · " + z + a8Mocnitel(b) + " =", vysledek: formatuj(Math.pow(z, a + b)), siroka: true };
  }

  if (druh === 5) {
    const z = nahodneCislo(2, 5), n = nahodneCislo(2, 3);
    return { text: "(" + z + x + ")" + a8Mocnitel(n) + " =", vysledek: formatuj(Math.pow(z, n)) + x + a8Mocnitel(n), siroka: true };
  }

  const a = nahodneCislo(2, 6), b = nahodneCislo(2, 5);
  return { text: x + a8Mocnitel(a) + " · " + x + "□ = " + x + a8Mocnitel(a + b), vysledek: b, siroka: true };
}

// ---------- Odmocniny ----------

const a8Trojice = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];

function a8Odmocniny() {
  const druh = nahodneCislo(1, 7);

  if (druh === 1) {
    const a = nahodneCislo(2, 25);
    return { text: "√" + formatuj(a * a) + " =", vysledek: a, siroka: true };
  }

  if (druh === 2) {
    const t = vyber(a8Trojice);
    if (Math.random() < 0.5) {
      return { text: "√(" + (t[0] * t[0]) + " + " + (t[1] * t[1]) + ") =", vysledek: t[2], siroka: true };
    }
    return { text: "√(" + (t[2] * t[2]) + " − " + (t[0] * t[0]) + ") =", vysledek: t[1], siroka: true };
  }

  if (druh === 3) {
    const p = nahodneCislo(2, 12), q = nahodneCislo(2, 12);
    return { text: "√" + (p * p) + " · √" + (q * q) + " =", vysledek: p * q, siroka: true };
  }

  if (druh === 4) {
    const a = nahodneCislo(2, 10);
    return { text: "∛" + formatuj(a * a * a) + " =", vysledek: a, siroka: true };
  }

  if (druh === 5) {
    let n;
    do { n = nahodneCislo(2, 200); } while (Number.isInteger(Math.sqrt(n)));
    const a = Math.floor(Math.sqrt(n));
    return { text: "Mezi která dvě celá čísla\nleží √" + n + "?", vysledek: a + " a " + (a + 1), siroka: true };
  }

  if (druh === 6) {
    let a;
    do { a = nahodneCislo(1, 19); } while (a === 10);
    return { text: "√" + desFmt(a * a, 2) + " =", vysledek: desFmt(a, 1), siroka: true };
  }

  let n;
  do { n = nahodneCislo(2, 150); } while (Number.isInteger(Math.sqrt(n)));
  return { text: "Zaokrouhli na desetiny (kalkulačka):\n√" + n + " ≈", vysledek: a8Des(Math.sqrt(n)), siroka: true };
}

// ---------- Čísla ve tvaru a · 10ⁿ ----------

function a8Vedecky() {
  const n = nahodneCislo(3, 9);
  let m;
  do { m = nahodneCislo(11, 99); } while (m % 10 === 0);
  const cislo = m * Math.pow(10, n - 1);
  const zapis = desFmt(m, 1) + " · 10" + a8Mocnitel(n);

  if (Math.random() < 0.5) {
    return { text: "Zapiš ve tvaru a · 10ⁿ:\n" + formatuj(cislo) + " =", vysledek: zapis, siroka: true };
  }
  return { text: "Zapiš bez mocniny:\n" + zapis + " =", vysledek: formatuj(cislo), siroka: true };
}

function a8MocninyMix() {
  return vyber([a8Mocniny, a8Pravidla, a8Odmocniny, a8Vedecky])();
}

// ---------- Výrazy a mnohočleny ----------

function a8Dosazeni() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = nahodneCislo(2, 9), b = a8Nenul(-12, 12), x = a8Nenul(-5, 8);
    return { text: "Dosaď x = " + a8Z(x) + ":\n" + a8Poly([a, b]) + " =", vysledek: a8Z(a * x + b), siroka: true };
  }

  if (druh === 2) {
    const a = nahodneCislo(1, 3), b = a8Nenul(-5, 5), c = a8Nenul(-9, 9), x = a8Nenul(-4, 5);
    return { text: "Dosaď x = " + a8Z(x) + ":\n" + a8Poly([a, b, c]) + " =", vysledek: a8Z(a * x * x + b * x + c), siroka: true };
  }

  const c1 = nahodneCislo(2, 6), c2 = a8Nenul(-6, 6);
  const a = a8Nenul(-5, 6), b = a8Nenul(-5, 6);
  const vyraz = a8Poly([c1, 0], "a") + (c2 < 0 ? " − " : " + ") + (Math.abs(c2) === 1 ? "" : Math.abs(c2)) + "b";
  return { text: "Dosaď a = " + a8Z(a) + ", b = " + a8Z(b) + ":\n" + vyraz + " =", vysledek: a8Z(c1 * a + c2 * b), siroka: true };
}

function a8ScitaniMnoho() {
  const kvad = Math.random() < 0.5;
  const plus = Math.random() < 0.6;
  let A, B, C;

  do {
    A = kvad ? [a8Nenul(-6, 6), a8Nenul(-6, 6), a8Nenul(-9, 9)] : [a8Nenul(-6, 6), a8Nenul(-9, 9)];
    B = kvad ? [a8Nenul(-6, 6), a8Nenul(-6, 6), a8Nenul(-9, 9)] : [a8Nenul(-6, 6), a8Nenul(-9, 9)];
    C = A.map(function (k, i) { return plus ? k + B[i] : k - B[i]; });
  } while (C.every(function (k) { return k === 0; }));

  return a8Vyraz("(" + a8Poly(A) + ") " + (plus ? "+" : "−") + " (" + a8Poly(B) + ") =", a8Poly(C));
}

function a8NasobeniMnoho() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const p = nahodneCislo(2, 6), q = a8Nenul(-5, 5), r = a8Nenul(-9, 9);
    return a8Vyraz(p + "(" + a8Poly([q, r]) + ") =", a8Poly([p * q, p * r]));
  }

  if (druh === 2) {
    const p = nahodneCislo(2, 5), q = a8Nenul(-4, 4), r = a8Nenul(-7, 7);
    return a8Vyraz(a8Poly([p, 0]) + " · (" + a8Poly([q, r]) + ") =", a8Poly([p * q, p * r, 0]));
  }

  const m = nahodneCislo(1, 3), n = nahodneCislo(1, 3), a = a8Nenul(-7, 7), b = a8Nenul(-7, 7);
  return a8Vyraz("(" + a8Poly([m, a]) + ") · (" + a8Poly([n, b]) + ") =", a8Poly([m * n, m * b + n * a, a * b]));
}

function a8Vzorce() {
  const druh = nahodneCislo(1, 4);
  const a = nahodneCislo(1, 3), b = nahodneCislo(1, 7);
  const s = Math.random() < 0.5 ? 1 : -1;

  if (druh === 1) {
    return a8Vyraz("(" + a8Poly([a, s * b]) + ")² =", a8Poly([a * a, 2 * a * b * s, b * b]));
  }
  if (druh === 2) {
    return a8Vyraz("(" + a8Poly([a, s * b]) + ") · (" + a8Poly([a, -s * b]) + ") =", a8Poly([a * a, 0, -b * b]));
  }
  if (druh === 3) {
    return a8Vyraz(a8Poly([a * a, 0, -b * b]) + " =", "(" + a8Poly([a, b]) + ") · (" + a8Poly([a, -b]) + ")");
  }
  return a8Vyraz(a8Poly([a * a, 2 * a * b * s, b * b]) + " =", "(" + a8Poly([a, s * b]) + ")²");
}

function a8Vytykani() {
  let g, k1, k2;

  if (Math.random() < 0.6) {
    do {
      g = nahodneCislo(2, 6); k1 = nahodneCislo(1, 4); k2 = a8Nenul(-6, 6);
    } while (a8Nsd(k1, k2) !== 1);
    return a8Vyraz(a8Poly([g * k1, g * k2]) + " =", g + "(" + a8Poly([k1, k2]) + ")");
  }

  const h = nahodneCislo(1, 4);
  do {
    k1 = nahodneCislo(1, 4); k2 = a8Nenul(-6, 6);
  } while (a8Nsd(k1, k2) !== 1);
  return a8Vyraz(a8Poly([h * k1, h * k2, 0]) + " =", (h === 1 ? "" : h) + "x(" + a8Poly([k1, k2]) + ")");
}

function a8VyrazyMix() {
  return vyber([a8Dosazeni, a8ScitaniMnoho, a8NasobeniMnoho, a8Vzorce, a8Vytykani])();
}

// ---------- Lineární rovnice ----------

function a8RovniceJednoducha() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const x = a8Nenul(-12, 30), b = nahodneCislo(2, 20);
    return a8Rov("x + " + b + " = " + a8Z(x + b), x);
  }
  if (druh === 2) {
    const x = a8Nenul(-12, 30), b = nahodneCislo(2, 20);
    return a8Rov("x − " + b + " = " + a8Z(x - b), x);
  }
  if (druh === 3) {
    const x = a8Nenul(-12, 15), a = nahodneCislo(2, 9);
    return a8Rov(a8Poly([a, 0]) + " = " + a8Z(a * x), x);
  }
  const a = nahodneCislo(2, 9), q = a8Nenul(-12, 12);
  return a8Rov("x : " + a + " = " + a8Z(q), a * q);
}

function a8RovniceDve() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const x = a8Nenul(-10, 12), a = nahodneCislo(2, 9), b = a8Nenul(-15, 15);
    return a8Rov(a8Poly([a, b]) + " = " + a8Z(a * x + b), x);
  }

  if (druh === 2) {
    const a = nahodneCislo(2, 9), q = a8Nenul(-9, 9), b = a8Nenul(-12, 12);
    return a8Rov("x : " + a + (b < 0 ? " − " : " + ") + Math.abs(b) + " = " + a8Z(q + b), a * q);
  }

  const x = a8Nenul(-10, 12), a = nahodneCislo(2, 9), b = nahodneCislo(5, 40);
  return a8Rov(b + " − " + a + "x = " + a8Z(b - a * x), x);
}

function a8RovniceObe() {
  let a, c, b, d, x;
  do {
    a = nahodneCislo(1, 9); c = nahodneCislo(1, 9);
    b = a8Nenul(-15, 15); x = a8Nenul(-10, 12);
    d = a * x + b - c * x;
  } while (a === c || Math.abs(d) > 40);
  return a8Rov(a8Poly([a, b]) + " = " + a8Poly([c, d]), x);
}

function a8RovniceZavorky() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    let p, c, m, d, x;
    do {
      p = nahodneCislo(2, 5); c = nahodneCislo(1, 9);
      m = a8Nenul(-8, 8); x = a8Nenul(-10, 12);
      d = p * x + p * m - c * x;
    } while (c === p || Math.abs(d) > 40);
    return a8Rov(p + "(" + a8Poly([1, m]) + ") = " + a8Poly([c, d]), x);
  }

  if (druh === 2) {
    const p = nahodneCislo(2, 5), m = a8Nenul(-8, 8), x = a8Nenul(-10, 12), q = a8Nenul(-9, 9);
    const r = p * (x + m) + q;
    return a8Rov(p + "(" + a8Poly([1, m]) + ") " + (q < 0 ? "−" : "+") + " " + Math.abs(q) + " = " + a8Z(r), x);
  }

  for (let t = 0; t < 2000; t++) {
    const p = nahodneCislo(2, 5), q = nahodneCislo(2, 5);
    if (p === q) continue;
    const x = a8Nenul(-9, 12), m = a8Nenul(-8, 8);
    const V = p * (x + m);
    if (V % q !== 0) continue;
    const n = V / q - x;
    if (n === 0 || Math.abs(n) > 12) continue;
    return a8Rov(p + "(" + a8Poly([1, m]) + ") = " + q + "(" + a8Poly([1, n]) + ")", x);
  }
  return a8RovniceObe();
}

function a8Zkouska() {
  const x = a8Nenul(-8, 10), a = nahodneCislo(2, 7), b = a8Nenul(-12, 12);
  const rov = a8Poly([a, b]) + " = " + a8Z(a * x + b);
  const ano = Math.random() < 0.5;
  const kandidat = ano ? x : x + vyber([-2, -1, 1, 2]);
  return { text: "Je x = " + a8Z(kandidat) + " řešením rovnice\n" + rov + "?", vysledek: ano ? "ano" : "ne" };
}

function a8RovniceMix() {
  return vyber([a8RovniceJednoducha, a8RovniceDve, a8RovniceObe, a8RovniceZavorky, a8RovniceZavorky])();
}

// ---------- Slovní úlohy ----------

const a8Rok = ["rok", "roky", "let"];

function a8SlovniMyslim() {
  const p = nahodneCislo(2, 9), q = nahodneCislo(2, 20), x = nahodneCislo(2, 20);
  if (Math.random() < 0.6) {
    const c = p * x + q;
    return {
      text: "Myslím si číslo. Když ho vynásobím " + p + " a přičtu " + q + ", dostanu " + c + ". Které číslo si myslím?",
      vypocet: p + "x + " + q + " = " + c + ";  " + p + "x = " + (c - q) + ";  x = " + x,
      odpoved: "Myslím si číslo " + x + "."
    };
  }
  const c = p * x - q;
  return {
    text: "Myslím si číslo. Když ho vynásobím " + p + " a odečtu " + q + ", dostanu " + c + ". Které číslo si myslím?",
    vypocet: p + "x − " + q + " = " + c + ";  " + p + "x = " + (c + q) + ";  x = " + x,
    odpoved: "Myslím si číslo " + x + "."
  };
}

function a8SlovniPoSobe() {
  const x = nahodneCislo(3, 40), S = 3 * x + 3;
  return {
    text: "Součet tří po sobě jdoucích přirozených čísel je " + S + ". Která čísla to jsou?",
    vypocet: "x + (x + 1) + (x + 2) = " + S + ";  3x + 3 = " + S + ";  x = " + x,
    odpoved: "Jsou to čísla " + x + ", " + (x + 1) + " a " + (x + 2) + "."
  };
}

function a8SlovniVek() {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }
  const x = nahodneCislo(6, 20), d = nahodneCislo(2, 8), S = 2 * x + d;
  return {
    text: o1.jmeno + " je o " + sklon(d, a8Rok) + " starší než " + o2.jmeno + ". Dohromady mají " + sklon(S, a8Rok) + ". Kolik let je každému z nich?",
    vypocet: "x + (x + " + d + ") = " + S + ";  2x + " + d + " = " + S + ";  x = " + x,
    odpoved: o2.jmeno + " má " + sklon(x, a8Rok) + " a " + o1.jmeno + " má " + sklon(x + d, a8Rok) + "."
  };
}

function a8SlovniObdelnik() {
  const x = nahodneCislo(3, 20), d = nahodneCislo(2, 10), O = 4 * x + 2 * d;
  return {
    text: "Obdélník má jednu stranu o " + d + " cm delší než druhou. Jeho obvod je " + O + " cm. Jak dlouhé jsou jeho strany?",
    vypocet: "2 · (x + (x + " + d + ")) = " + O + ";  4x + " + (2 * d) + " = " + O + ";  x = " + x,
    odpoved: "Strany jsou dlouhé " + x + " cm a " + (x + d) + " cm."
  };
}

function a8SlovniPenize() {
  const x = 5 * nahodneCislo(2, 12), d = 5 * nahodneCislo(2, 10), C = 2 * x + d;
  return {
    text: "Kniha a sešit stojí dohromady " + formatuj(C) + " Kč. Kniha je o " + d + " Kč dražší než sešit. Kolik stojí sešit a kolik kniha?",
    vypocet: "x + (x + " + d + ") = " + C + ";  2x + " + d + " = " + C + ";  x = " + x,
    odpoved: "Sešit stojí " + x + " Kč a kniha " + (x + d) + " Kč."
  };
}

function a8SlovniRovnice() {
  return vyber([a8SlovniMyslim, a8SlovniPoSobe, a8SlovniVek, a8SlovniObdelnik, a8SlovniPenize])();
}

function a8SlovniVyrazObvod() {
  const d = nahodneCislo(2, 9), x = nahodneCislo(3, 12);
  const vyraz = a8Poly([4, 2 * d]);
  return {
    text: "Obdélník má jednu stranu x cm a druhou o " + d + " cm delší. Zapiš výrazem jeho obvod a vypočítej ho pro x = " + x + ".",
    vypocet: "o = 2 · (x + (x + " + d + ")) = " + vyraz + ";  pro x = " + x + ":  4 · " + x + " + " + (2 * d) + " = " + (4 * x + 2 * d) + " cm",
    odpoved: "Obvod je " + vyraz + " cm, pro x = " + x + " je to " + (4 * x + 2 * d) + " cm."
  };
}

function a8SlovniVyrazCena() {
  const a = nahodneCislo(8, 30), b = nahodneCislo(5, 25), x = nahodneCislo(3, 10);
  const vyraz = a8Poly([a, b]);
  return {
    text: "Sešit stojí " + a + " Kč a pero " + b + " Kč. Zapiš výrazem cenu x sešitů a jednoho pera a vypočítej ji pro x = " + x + ".",
    vypocet: "cena = " + vyraz + " Kč;  pro x = " + x + ":  " + a + " · " + x + " + " + b + " = " + (a * x + b) + " Kč",
    odpoved: "Cena je " + vyraz + " Kč, pro x = " + x + " je to " + (a * x + b) + " Kč."
  };
}

function a8SlovniVyrazy() {
  return vyber([a8SlovniVyrazObvod, a8SlovniVyrazCena])();
}

function a8SlovniMocniny() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1 || druh === 2) {
    const p = vyber(suPlochy);
    const a = nahodneCislo(4, 30), S = a * a;
    if (druh === 1) {
      return {
        text: "Obsah " + p.ctv + " " + p.gen + " je " + formatuj(S) + " m². Jak dlouhá je " + p.jeho + " strana?",
        vypocet: "a = √" + formatuj(S) + " = " + a + " m",
        odpoved: "Strana je dlouhá " + a + " m."
      };
    }
    return {
      text: "Obsah " + p.ctv + " " + p.gen + " je " + formatuj(S) + " m². Jaký je " + p.jeho + " obvod?",
      vypocet: "a = √" + formatuj(S) + " = " + a + " m;  o = 4 · " + a + " = " + (4 * a) + " m",
      odpoved: "Obvod je " + (4 * a) + " m."
    };
  }

  if (druh === 3) {
    const a = nahodneCislo(3, 12), V = a * a * a;
    return {
      text: "Krabice tvaru krychle má objem " + formatuj(V) + " cm³. Jak dlouhá je její hrana?",
      vypocet: "a = ∛" + formatuj(V) + " = " + a + " cm",
      odpoved: "Hrana krabice je dlouhá " + a + " cm."
    };
  }

  const a = nahodneCislo(2, 12);
  return {
    text: "Hrana krychle měří " + a + " cm. Jaký je její objem?",
    vypocet: "V = a³ = " + a + "³ = " + (a * a * a) + " cm³",
    odpoved: "Objem krychle je " + (a * a * a) + " cm³."
  };
}

// ---------- Napojení na témata ----------

geoReg("8", "Mocniny: výpočet", a8Mocniny, "Vypočítej.");
geoReg("8", "Mocniny: početní pravidla", a8Pravidla, "Zjednoduš, vypočítej, nebo doplň chybějící mocnitel.");
geoReg("8", "Druhá a třetí mocnina, odmocnina", a8Odmocniny, "Vypočítej. Kde je to uvedeno, použij kalkulačku.");
geoReg("8", "Čísla ve tvaru a · 10ⁿ", a8Vedecky, "Převeď podle zadání.");
geoReg("8", "Mocniny a odmocniny", a8MocninyMix, "Vypočítej podle zadání.");

geoReg("8", "Výrazy: dosazení do výrazu", a8Dosazeni, "Dosaď a vypočítej.");
geoReg("8", "Mnohočleny: sčítání a odčítání", a8ScitaniMnoho, "Vypočítej a zapiš výsledek co nejjednodušeji.");
geoReg("8", "Mnohočleny: násobení", a8NasobeniMnoho, "Vynásob a zapiš výsledek co nejjednodušeji.");
geoReg("8", "Vzorce (a ± b)² a a² − b²", a8Vzorce, "Použij vzorec (rozvedení nebo zpětně).");
geoReg("8", "Vytýkání před závorku", a8Vytykani, "Vytkni největšího společného dělitele.");
geoReg("8", "Výrazy s proměnnou a mnohočleny", a8VyrazyMix, "Vypočítej podle zadání.");

geoReg("8", "Lineární rovnice: jednoduché", a8RovniceJednoducha, "Vyřeš rovnici.");
geoReg("8", "Lineární rovnice: dvě operace", a8RovniceDve, "Vyřeš rovnici.");
geoReg("8", "Lineární rovnice: neznámá na obou stranách", a8RovniceObe, "Vyřeš rovnici a proveď zkoušku.");
geoReg("8", "Lineární rovnice se závorkami", a8RovniceZavorky, "Vyřeš rovnici a proveď zkoušku.");
geoReg("8", "Zkouška rovnice", a8Zkouska, "Proveď zkoušku a napiš ano nebo ne.");
geoReg("8", "Lineární rovnice", a8RovniceMix, "Vyřeš rovnici.");

if (typeof umPrimaMix === "function" && typeof umNepr === "function" && typeof zlSleva === "function" && typeof zlProcentoZCisla === "function") {
  geoReg("8", "Přímá a nepřímá úměrnost, procenta", function () {
    return vyber([umPrimaMix, umNepr, zlSleva, zlProcentoZCisla])();
  }, "Vypočítej podle zadání.");
}

// Pořadí témat v 8. ročníku: racionální čísla, mocniny, výrazy, rovnice, zbytek
const a8Poradi = [
  "Mocniny: výpočet", "Mocniny: početní pravidla", "Druhá a třetí mocnina, odmocnina", "Čísla ve tvaru a · 10ⁿ", "Mocniny a odmocniny",
  "Výrazy: dosazení do výrazu", "Mnohočleny: sčítání a odčítání", "Mnohočleny: násobení", "Vzorce (a ± b)² a a² − b²", "Vytýkání před závorku", "Výrazy s proměnnou a mnohočleny",
  "Lineární rovnice: jednoduché", "Lineární rovnice: dvě operace", "Lineární rovnice: neznámá na obou stranách", "Lineární rovnice se závorkami", "Zkouška rovnice", "Lineární rovnice"
];

const a8Zbytek = temata["8"].filter(function (n) { return a8Poradi.indexOf(n) === -1; });
const a8Rac = a8Zbytek.filter(function (n) { return /^Racionální čísla/.test(n); });
const a8Ostatni = a8Zbytek.filter(function (n) { return !/^Racionální čísla/.test(n); });
temata["8"] = a8Rac.concat(a8Poradi, a8Ostatni);

// Slovní úlohy k tématům
["Mocniny: výpočet", "Mocniny: početní pravidla", "Druhá a třetí mocnina, odmocnina", "Mocniny a odmocniny"].forEach(function (n) {
  slovniPodleTematu[n] = a8SlovniMocniny;
});
["Výrazy: dosazení do výrazu", "Mnohočleny: sčítání a odčítání", "Mnohočleny: násobení", "Vzorce (a ± b)² a a² − b²",
 "Vytýkání před závorku", "Výrazy s proměnnou a mnohočleny"].forEach(function (n) {
  slovniPodleTematu[n] = a8SlovniVyrazy;
});
["Lineární rovnice: jednoduché", "Lineární rovnice: dvě operace", "Lineární rovnice: neznámá na obou stranách",
 "Lineární rovnice se závorkami", "Zkouška rovnice", "Lineární rovnice"].forEach(function (n) {
  slovniPodleTematu[n] = a8SlovniRovnice;
});

// Nové druhy slovních úloh pro ruční výběr
const a8PuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "rovnice") return a8SlovniRovnice();
  if (druh === "mocniny") return a8SlovniMocniny();
  return a8PuvodniDruh(druh);
};

naplnTemata();
