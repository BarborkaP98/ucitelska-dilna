// ---------- 9. ročník: soustavy rovnic, lomené výrazy, funkce, finanční matematika ----------
// Načítá se PO algebra8.js a PŘED souhrn.js.
// Používá: geoReg, a8Z, a8Nenul, a8Poly, a8Nsd, a8Vyraz, a8Rov, zlNsd, formatuj,
//          nahodneCislo, vyber, sklon, osoby, slovniPodleTematu, slovniUlohaDruh, vytvorRamecky.

// ---------- Pomocné funkce ----------

// a·p + b·q (např. 2x − 3y)
function a9Lin(a, b, p, q) {
  p = p || "x"; q = q || "y";
  let s = "";
  [[a, p], [b, q]].forEach(function (t) {
    const k = t[0];
    if (k === 0) return;
    const abs = Math.abs(k);
    const clen = (abs === 1 ? "" : abs) + t[1];
    if (s === "") s = (k < 0 ? "−" : "") + clen;
    else s += (k < 0 ? " − " : " + ") + clen;
  });
  return s === "" ? "0" : s;
}

// Zlomek ve vlastním zápisu ⟦čitatel|jmenovatel⟧; jmenovatel 1 = jen čitatel
function a9Lom(ci, jm) {
  return String(jm) === "1" ? String(ci) : "⟦" + ci + "|" + jm + "⟧";
}

function a9Kc(n) { return formatuj(n) + " Kč"; }
function a9Proc(n) { return n + "\u00A0%"; }

// ---------- Soustavy rovnic ----------

function a9SoustData(typ) {
  for (let t = 0; t < 3000; t++) {
    const x = a8Nenul(-6, 8), y = a8Nenul(-6, 8);
    let e1, e2;

    if (typ === "scitaci") {
      const a1 = nahodneCislo(1, 4), b1 = a8Nenul(-4, 4);
      const a2 = a8Nenul(-4, 4), b2 = -b1;
      if (a1 + a2 === 0) continue;
      e1 = a9Lin(a1, b1) + " = " + a8Z(a1 * x + b1 * y);
      e2 = a9Lin(a2, b2) + " = " + a8Z(a2 * x + b2 * y);
    } else if (typ === "dosazovaci") {
      const k = a8Nenul(-3, 4), q = y - k * x;
      if (Math.abs(q) > 12) continue;
      const a = nahodneCislo(1, 4), b = a8Nenul(-3, 3);
      if (a + b * k === 0) continue;
      e1 = "y = " + a8Poly([k, q]);
      e2 = a9Lin(a, b) + " = " + a8Z(a * x + b * y);
    } else {
      const a1 = nahodneCislo(1, 5), b1 = a8Nenul(-5, 5);
      const a2 = nahodneCislo(1, 5), b2 = a8Nenul(-5, 5);
      if (a1 * b2 - a2 * b1 === 0) continue;
      e1 = a9Lin(a1, b1) + " = " + a8Z(a1 * x + b1 * y);
      e2 = a9Lin(a2, b2) + " = " + a8Z(a2 * x + b2 * y);
    }
    return { e1: e1, e2: e2, x: x, y: y };
  }
  return { e1: "x + y = 5", e2: "x − y = 1", x: 3, y: 2 };
}

function a9Soustava(typ) {
  const d = a9SoustData(typ);
  const rovnice = Math.random() < 0.5 ? [d.e1, d.e2] : [d.e2, d.e1];
  return {
    text: rovnice[0] + "\n" + rovnice[1] + "\nŘešení:",
    vysledek: "x = " + a8Z(d.x) + ", y = " + a8Z(d.y),
    mistoPod: 5,
    siroka: true
  };
}

function a9SoustZkouska() {
  const d = a9SoustData("obecna");
  const ano = Math.random() < 0.5;
  const x = ano ? d.x : d.x + vyber([-2, -1, 1, 2]);
  return {
    text: d.e1 + "\n" + d.e2 + "\nJe dvojice [" + a8Z(x) + "; " + a8Z(d.y) + "]\nřešením soustavy?",
    vysledek: ano ? "ano" : "ne",
    siroka: true
  };
}

function a9SoustMix() {
  return vyber([
    function () { return a9Soustava("scitaci"); },
    function () { return a9Soustava("dosazovaci"); },
    function () { return a9Soustava("obecna"); },
    a9SoustZkouska
  ])();
}

// ---------- Lomené výrazy ----------

function a9V(text, vysledek) {
  return a8Vyraz(text, vysledek);
}

function a9Podminky() {
  if (Math.random() < 0.5) {
    const x0 = a8Nenul(-8, 9), a = nahodneCislo(1, 3), c = nahodneCislo(2, 9);
    return {
      text: a9Lom(c, a8Poly([a, -a * x0])) + "\nPodmínka:",
      vysledek: "x ≠ " + a8Z(x0),
      siroka: true
    };
  }
  const r1 = a8Nenul(-6, 8);
  let r2;
  do { r2 = a8Nenul(-6, 8); } while (r2 === r1);
  const c = nahodneCislo(1, 9);
  return {
    text: a9Lom(c, "(" + a8Poly([1, -r1]) + ")(" + a8Poly([1, -r2]) + ")") + "\nPodmínky:",
    vysledek: "x ≠ " + a8Z(r1) + ", x ≠ " + a8Z(r2),
    siroka: true
  };
}

function a9Kraceni() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    let a, b;
    do { a = nahodneCislo(1, 6); b = nahodneCislo(1, 6); } while (a8Nsd(a, b) !== 1);
    const g = nahodneCislo(1, 4);
    return a9V(a9Lom(a8Poly([g * a, 0, 0]), a8Poly([g * b, 0])) + " =", a9Lom(a8Poly([a, 0]), b));
  }

  if (druh === 2) {
    let g, k1, k2, q;
    do {
      g = nahodneCislo(2, 5); k1 = nahodneCislo(1, 4); k2 = a8Nenul(-6, 6); q = nahodneCislo(1, 6);
    } while (a8Nsd(a8Nsd(k1, k2), q) !== 1);
    return a9V(a9Lom(a8Poly([g * k1, g * k2]), g * q) + " =", a9Lom(a8Poly([k1, k2]), q));
  }

  const b = nahodneCislo(2, 9);
  if (Math.random() < 0.5) {
    return a9V(a9Lom(a8Poly([1, 0, -b * b]), a8Poly([1, b])) + " =", a8Poly([1, -b]));
  }
  return a9V(a9Lom(a8Poly([1, 0, -b * b]), a8Poly([1, -b])) + " =", a8Poly([1, b]));
}

function a9Operace() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const m = a8Nenul(-7, 7), jm = a8Poly([1, m]);
    let a = nahodneCislo(1, 9), b = nahodneCislo(1, 9);
    const plus = Math.random() < 0.5;
    if (!plus) {
      if (a === b) a = b + 1;
      if (a < b) { const t = a; a = b; b = t; }
    }
    return a9V(a9Lom(a, jm) + (plus ? " + " : " − ") + a9Lom(b, jm) + " =", a9Lom(plus ? a + b : a - b, jm));
  }

  if (druh === 2) {
    const k = nahodneCislo(2, 5), a = nahodneCislo(1, 8);
    let b;
    do { b = nahodneCislo(1, 9); } while (a8Nsd(b, k) !== 1);
    let plus = Math.random() < 0.5;
    if (!plus && k * a <= b) plus = true;
    return a9V(
      a9Lom(a, "x") + (plus ? " + " : " − ") + a9Lom(b, a8Poly([k, 0])) + " =",
      a9Lom(plus ? k * a + b : k * a - b, a8Poly([k, 0]))
    );
  }

  if (druh === 3) {
    const p = nahodneCislo(1, 9), q = nahodneCislo(1, 6), r = nahodneCislo(1, 9), s = nahodneCislo(1, 6);
    const g = zlNsd(p * r, q * s);
    return a9V(
      a9Lom(p, a8Poly([q, 0])) + " · " + a9Lom(a8Poly([r, 0]), s) + " =",
      a9Lom((p * r) / g, (q * s) / g)
    );
  }

  const a = nahodneCislo(1, 7), b = nahodneCislo(1, 7), c = nahodneCislo(1, 7), d = nahodneCislo(1, 7);
  const g = zlNsd(a * d, b * c);
  return a9V(
    a9Lom(a8Poly([a, 0]), b) + " : " + a9Lom(a8Poly([c, 0]), d) + " =",
    a9Lom((a * d) / g, (b * c) / g)
  );
}

function a9RovniceLomene() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const k = nahodneCislo(2, 9), x0 = nahodneCislo(2, 12);
    return a8Rov(a9Lom(k * x0, "x") + " = " + k, x0);
  }

  if (druh === 2) {
    for (let t = 0; t < 2000; t++) {
      const c = nahodneCislo(2, 4), x0 = nahodneCislo(2, 10), n = nahodneCislo(1, 6);
      if (x0 === n) continue;
      const m = c * (x0 - n) - x0;
      if (Math.abs(m) > 20) continue;
      return a8Rov(a9Lom(a8Poly([1, m]), a8Poly([1, -n])) + " = " + c, x0);
    }
  }

  for (let t = 0; t < 2000; t++) {
    const a = nahodneCislo(2, 6), b = nahodneCislo(2, 6);
    if (a === b) continue;
    const l = a * b / zlNsd(a, b);
    if (l > 30) continue;
    const x0 = l * nahodneCislo(1, 3);
    return a8Rov(a9Lom("x", a) + " + " + a9Lom("x", b) + " = " + (x0 / a + x0 / b), x0);
  }
  return a8Rov(a9Lom(12, "x") + " = 3", 4);
}

function a9LomeneMix() {
  return vyber([a9Podminky, a9Kraceni, a9Operace, a9RovniceLomene])();
}

// ---------- Funkce (bez grafů) ----------

function a9FHodnota() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = a8Nenul(-5, 6), b = a8Nenul(-9, 9), x = a8Nenul(-6, 8);
    return { text: "f: y = " + a8Poly([a, b]) + "\nf(" + a8Z(x) + ") =", vysledek: a8Z(a * x + b), siroka: true };
  }
  if (druh === 2) {
    const a = a8Nenul(-5, 6), b = a8Nenul(-9, 9), x = a8Nenul(-6, 8);
    return { text: "f: y = " + a8Poly([a, b]) + "\ny = " + a8Z(a * x + b) + ", x =", vysledek: a8Z(x), siroka: true };
  }
  const a = nahodneCislo(1, 2), c = a8Nenul(-9, 9), x = a8Nenul(-4, 4);
  return { text: "f: y = " + a8Poly([a, 0, c]) + "\nf(" + a8Z(x) + ") =", vysledek: a8Z(a * x * x + c), siroka: true };
}

function a9FNepr() {
  const d = nahodneCislo(2, 6), q = nahodneCislo(1, 12);
  return { text: "y = " + a9Lom(d * q, "x") + "\nx = " + d + ", y =", vysledek: q, siroka: true };
}

function a9FBod() {
  const a = a8Nenul(-5, 6), b = a8Nenul(-9, 9), x = a8Nenul(-5, 6);
  const ano = Math.random() < 0.5;
  const y = a * x + b + (ano ? 0 : vyber([-3, -2, -1, 1, 2, 3]));
  return {
    text: "Leží bod A[" + a8Z(x) + "; " + a8Z(y) + "]\nna grafu funkce y = " + a8Poly([a, b]) + "?",
    vysledek: ano ? "ano" : "ne",
    siroka: true
  };
}

function a9FRustu() {
  const druh = nahodneCislo(1, 3);
  const b = a8Nenul(-9, 9);
  if (druh === 1) { const a = nahodneCislo(1, 6); return { text: "Funkce y = " + a8Poly([a, b]) + " je", vysledek: "rostoucí", siroka: true }; }
  if (druh === 2) { const a = -nahodneCislo(1, 6); return { text: "Funkce y = " + a8Poly([a, b]) + " je", vysledek: "klesající", siroka: true }; }
  return { text: "Funkce y = " + a8Z(b) + " je", vysledek: "konstantní", siroka: true };
}

function a9FPrusecik() {
  let a, x0, b;
  do { a = a8Nenul(-5, 6); x0 = a8Nenul(-6, 7); b = -a * x0; } while (Math.abs(b) > 24);
  return {
    text: "Funkce y = " + a8Poly([a, b]) + "\nPrůsečíky s osami:",
    vysledek: "s osou x: [" + a8Z(x0) + "; 0], s osou y: [0; " + a8Z(b) + "]",
    mistoPod: 2.5,
    siroka: true
  };
}

function a9FPredpis() {
  const a = a8Nenul(-5, 5), b = a8Nenul(-9, 9);
  const x1 = a8Nenul(-3, 4), x2 = x1 + nahodneCislo(1, 3);
  return a8Vyraz(
    "Přímka prochází body\nA[" + a8Z(x1) + "; " + a8Z(a * x1 + b) + "] a B[" + a8Z(x2) + "; " + a8Z(a * x2 + b) + "].\nPředpis funkce: y =",
    "y = " + a8Poly([a, b])
  );
}

function a9FunkceMix() {
  return vyber([a9FHodnota, a9FNepr, a9FBod, a9FRustu, a9FPrusecik, a9FPredpis])();
}

// ---------- Finanční matematika ----------

const a9KList = [1000, 2000, 4000, 5000, 8000, 10000, 16000, 20000, 40000, 50000];

function a9Urok() {
  const K = vyber(a9KList);
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const p = nahodneCislo(1, 8);
    return { text: "Vklad " + a9Kc(K) + ", úrok " + a9Proc(p) + " ročně.\nÚrok za 1 rok =", vysledek: a9Kc(K * p / 100), siroka: true };
  }
  if (druh === 2) {
    const p = nahodneCislo(1, 8);
    return { text: "Vklad " + a9Kc(K) + ",\núrok za rok " + a9Kc(K * p / 100) + ".\nÚroková sazba =", vysledek: a9Proc(p), siroka: true };
  }
  if (druh === 3) {
    const p = nahodneCislo(1, 6), n = nahodneCislo(2, 5);
    return {
      text: "Vklad " + a9Kc(K) + ", úrok " + a9Proc(p) + " ročně,\n" + sklon(n, ["rok", "roky", "let"]) + " (jednoduché úročení).\nÚrok celkem =",
      vysledek: a9Kc(K * p * n / 100),
      siroka: true
    };
  }
  const U = 20 * nahodneCislo(10, 150);
  return {
    text: "Úrok " + a9Kc(U) + ", srážková daň " + a9Proc(15) + ".\nČistý úrok =",
    vysledek: a9Kc(U - U * 15 / 100),
    siroka: true
  };
}

// Složené úročení: výsledek musí vyjít na celé koruny
function a9Slozene() {
  for (let t = 0; t < 3000; t++) {
    const K = vyber(a9KList), p = vyber([2, 4, 5, 10, 20, 25]), n = nahodneCislo(2, 3);
    const citatel = K * Math.pow(100 + p, n), jmenovatel = Math.pow(100, n);
    if (citatel % jmenovatel !== 0) continue;
    return {
      text: "Vklad " + a9Kc(K) + ", úrok " + a9Proc(p) + " ročně\n(složené úročení).\nČástka po " + n + (n === 2 ? " letech =" : " letech ="),
      vysledek: a9Kc(citatel / jmenovatel),
      mistoPod: 2.5,
      siroka: true
    };
  }
  return { text: "Vklad " + a9Kc(10000) + ", úrok " + a9Proc(10) + " ročně\n(složené úročení).\nČástka po 2 letech =", vysledek: a9Kc(12100), mistoPod: 2.5, siroka: true };
}

function a9Dph() {
  const X = 100 * nahodneCislo(2, 50), s = vyber([12, 21]);
  const S = X * (100 + s) / 100;
  if (Math.random() < 0.5) {
    return { text: "Cena bez DPH " + a9Kc(X) + ", DPH " + a9Proc(s) + ".\nCena s DPH =", vysledek: a9Kc(S), siroka: true };
  }
  return { text: "Cena s DPH " + a9Kc(S) + ", DPH " + a9Proc(s) + ".\nCena bez DPH =", vysledek: a9Kc(X), siroka: true };
}

function a9Pujcka() {
  for (let t = 0; t < 3000; t++) {
    const P = vyber([20000, 30000, 50000, 60000, 100000]), p = vyber([10, 20, 30]);
    const m = vyber([10, 12, 20, 24, 25, 30, 36]);
    const celkem = P * (100 + p) / 100;
    if (celkem % m !== 0) continue;
    return {
      text: "Půjčka " + a9Kc(P) + ", vrátit se má o " + a9Proc(p) + " víc,\nv " + m + " stejných měsíčních splátkách.\nSplátka =",
      vysledek: a9Kc(celkem / m),
      mistoPod: 2.5,
      siroka: true
    };
  }
  return { text: "Půjčka " + a9Kc(60000) + ", vrátit se má o " + a9Proc(10) + " víc,\nv 12 stejných měsíčních splátkách.\nSplátka =", vysledek: a9Kc(5500), mistoPod: 2.5, siroka: true };
}

function a9FinanceMix() {
  return vyber([a9Urok, a9Slozene, a9Dph, a9Pujcka])();
}

// ---------- Slovní úlohy: soustavy rovnic ----------

function a9SlovniSoucetRozdil() {
  const a = nahodneCislo(12, 70), b = nahodneCislo(2, a - 2);
  const S = a + b, R = a - b;
  return {
    text: "Součet dvou čísel je " + S + " a jejich rozdíl je " + R + ". Která čísla to jsou?",
    vypocet: "x + y = " + S + ";  x − y = " + R + ";  2x = " + (S + R) + ";  x = " + a + ",  y = " + b,
    odpoved: "Jsou to čísla " + a + " a " + b + "."
  };
}

function a9SlovniCeny() {
  const s = nahodneCislo(8, 40), p = nahodneCislo(5, 30);
  let c1, d1, c2, d2;
  do {
    c1 = nahodneCislo(1, 4); d1 = nahodneCislo(1, 4); c2 = nahodneCislo(1, 4); d2 = nahodneCislo(1, 4);
  } while (c1 * d2 - c2 * d1 === 0);
  const T1 = c1 * s + d1 * p, T2 = c2 * s + d2 * p;
  const sesit = ["sešit", "sešity", "sešitů"], pero = ["pero", "pera", "per"];
  return {
    text: sklon(c1, sesit) + " a " + sklon(d1, pero) + " stojí " + T1 + " Kč. " + sklon(c2, sesit) + " a " + sklon(d2, pero) + " stojí " + T2 + " Kč. Kolik korun stojí jeden sešit a kolik jedno pero?",
    vypocet: a9Lin(c1, d1, "s", "p") + " = " + T1 + ";  " + a9Lin(c2, d2, "s", "p") + " = " + T2 + ";  s = " + s + ",  p = " + p,
    odpoved: "Sešit stojí " + s + " Kč a pero " + p + " Kč."
  };
}

function a9SlovniZvirata() {
  let s, k;
  do { s = nahodneCislo(3, 15); k = nahodneCislo(3, 15); } while (s === k);
  const H = s + k, N = 2 * s + 4 * k;
  return {
    text: "Na dvoře jsou slepice a králíci. Dohromady mají " + H + " hlav a " + N + " nohou. Kolik je slepic a kolik králíků?",
    vypocet: "s + k = " + H + ";  2s + 4k = " + N + ";  2k = " + N + " − " + (2 * H) + " = " + (2 * k) + ";  k = " + k + ",  s = " + s,
    odpoved: "Je tam " + sklon(s, ["slepice", "slepice", "slepic"]) + " a " + sklon(k, ["králík", "králíci", "králíků"]) + "."
  };
}

function a9SlovniKino() {
  const p1 = vyber([100, 120, 140, 150, 160]), p2 = vyber([50, 60, 70, 80, 90]);
  let d, c;
  do { d = nahodneCislo(5, 30); c = nahodneCislo(5, 30); } while (d === c);
  const N = d + c, T = p1 * d + p2 * c;
  return {
    text: "Do kina přišlo " + N + " lidí. Vstupenka pro dospělého stála " + p1 + " Kč, pro dítě " + p2 + " Kč. Celkem se vybralo " + formatuj(T) + " Kč. Kolik bylo dospělých a kolik dětí?",
    vypocet: "d + c = " + N + ";  " + p1 + "d + " + p2 + "c = " + formatuj(T) + ";  d = " + d + ",  c = " + c,
    odpoved: "Bylo " + sklon(d, ["dospělý", "dospělí", "dospělých"]) + " a " + sklon(c, ["dítě", "děti", "dětí"]) + "."
  };
}

function a9SlovniSoustavy() {
  return vyber([a9SlovniSoucetRozdil, a9SlovniCeny, a9SlovniZvirata, a9SlovniKino])();
}

// ---------- Slovní úlohy: finanční matematika ----------

function a9SlovniVklad() {
  const o = vyber(osoby);
  const K = vyber(a9KList), p = vyber([2, 3, 4, 5, 6]);
  const U = K * p / 100;
  return {
    text: o.jmeno + " vložil" + o.k + " na spořicí účet " + a9Kc(K) + " s úrokem " + a9Proc(p) + " ročně. Kolik korun bude mít na účtu po roce?",
    vypocet: formatuj(K) + " · " + p + " : 100 = " + formatuj(U) + ";  " + formatuj(K) + " + " + formatuj(U) + " = " + formatuj(K + U),
    odpoved: "Po roce bude mít na účtu " + a9Kc(K + U) + "."
  };
}

function a9SlovniSlozene() {
  const o = vyber(osoby);
  for (let t = 0; t < 3000; t++) {
    const K = vyber(a9KList), p = vyber([5, 10, 20]);
    const z1 = K * (100 + p) / 100;
    if (z1 % 1 !== 0) continue;
    const z2 = z1 * (100 + p) / 100;
    if (z2 % 1 !== 0) continue;
    return {
      text: o.jmeno + " uložil" + o.k + " " + a9Kc(K) + " s úrokem " + a9Proc(p) + " ročně. Úrok se přičítá k vkladu a úročí se i v dalším roce. Kolik korun bude na účtu po dvou letech?",
      vypocet: "po 1. roce: " + formatuj(K) + " · " + (100 + p) + " : 100 = " + formatuj(z1) + ";  po 2. roce: " + formatuj(z1) + " · " + (100 + p) + " : 100 = " + formatuj(z2),
      odpoved: "Po dvou letech bude na účtu " + a9Kc(z2) + "."
    };
  }
  return a9SlovniVklad();
}

function a9SlovniDph() {
  const zbozi = vyber(["Notebook", "Telefon", "Televize", "Kolo", "Pračka"]);
  const X = 100 * nahodneCislo(20, 200), s = vyber([12, 21]);
  const dph = X * s / 100;
  return {
    text: zbozi + " stojí " + a9Kc(X) + " bez DPH. Sazba DPH je " + a9Proc(s) + ". Kolik korun zaplatíme za " + zbozi.toLowerCase() + " s DPH?",
    vypocet: "DPH: " + formatuj(X) + " · " + s + " : 100 = " + formatuj(dph) + ";  " + formatuj(X) + " + " + formatuj(dph) + " = " + formatuj(X + dph),
    odpoved: "Zaplatíme " + a9Kc(X + dph) + "."
  };
}

function a9SlovniPujcka() {
  const o = vyber(osoby);
  for (let t = 0; t < 3000; t++) {
    const P = vyber([20000, 30000, 50000, 60000, 100000]), p = vyber([10, 20, 30]);
    const m = vyber([10, 12, 20, 24, 25, 30, 36]);
    const C = P * (100 + p) / 100;
    if (C % m !== 0) continue;
    return {
      text: o.jmeno + " si půjčil" + o.k + " " + a9Kc(P) + ". Vrátit musí o " + a9Proc(p) + " víc, a to v " + m + " stejných měsíčních splátkách. Kolik korun bude činit jedna splátka a kolik korun na půjčce přeplatí?",
      vypocet: "celkem: " + formatuj(P) + " · " + (100 + p) + " : 100 = " + formatuj(C) + ";  splátka: " + formatuj(C) + " : " + m + " = " + formatuj(C / m) + ";  přeplatek: " + formatuj(C) + " − " + formatuj(P) + " = " + formatuj(C - P),
      odpoved: "Splátka je " + a9Kc(C / m) + " a přeplatí " + a9Kc(C - P) + "."
    };
  }
  return a9SlovniVklad();
}

function a9SlovniZdrazeni() {
  const N = vyber([500, 1000, 2000, 2500, 5000]), p = vyber([10, 20]);
  const nahoru = N * (100 + p) / 100;
  const dolu = nahoru * (100 - p) / 100;
  return {
    text: "Zboží za " + a9Kc(N) + " zdražilo o " + a9Proc(p) + " a poté zlevnilo o " + a9Proc(p) + ". Kolik stojí nyní? Je cena stejná jako původní?",
    vypocet: formatuj(N) + " · " + (100 + p) + " : 100 = " + formatuj(nahoru) + ";  " + formatuj(nahoru) + " · " + (100 - p) + " : 100 = " + formatuj(dolu),
    odpoved: "Nyní stojí " + a9Kc(dolu) + ". Není to stejná cena, je o " + a9Kc(N - dolu) + " nižší."
  };
}

function a9SlovniFinance() {
  return vyber([a9SlovniVklad, a9SlovniSlozene, a9SlovniDph, a9SlovniPujcka, a9SlovniZdrazeni])();
}

// ---------- Lomené výrazy: převod ⟦čitatel|jmenovatel⟧ na zlomek pod sebou ----------

const a9Regex = /⟦([^|⟧]*)\|([^⟧]*)⟧/g;

function a9PrevedLomene(uzel) {
  const walker = document.createTreeWalker(uzel, NodeFilter.SHOW_TEXT);
  const uzly = [];
  while (walker.nextNode()) uzly.push(walker.currentNode);

  uzly.forEach(function (t) {
    const s = t.nodeValue;
    if (s.indexOf("⟦") === -1) return;

    const frag = document.createDocumentFragment();
    let posledni = 0, m;
    a9Regex.lastIndex = 0;
    while ((m = a9Regex.exec(s)) !== null) {
      if (m.index > posledni) frag.appendChild(document.createTextNode(s.slice(posledni, m.index)));

      const z = document.createElement("span");
      z.className = "zlomek";
      const cit = document.createElement("span");
      cit.className = "zl-cit";
      cit.textContent = m[1];
      const jm = document.createElement("span");
      jm.className = "zl-jm";
      jm.textContent = m[2];
      z.appendChild(cit);
      z.appendChild(jm);
      frag.appendChild(z);

      posledni = m.index + m[0].length;
    }
    if (posledni < s.length) frag.appendChild(document.createTextNode(s.slice(posledni)));
    t.parentNode.replaceChild(frag, t);
  });
}

const a9PuvodniRamecky = vytvorRamecky;
vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = a9PuvodniRamecky(polozky, jeReseni);
  mrizka.querySelectorAll(".ramecek").forEach(a9PrevedLomene);
  return mrizka;
};

// ---------- Napojení na témata ----------

geoReg("9", "Soustavy rovnic: sčítací metoda", function () { return a9Soustava("scitaci"); }, "Vyřeš soustavu rovnic sčítací metodou a proveď zkoušku.");
geoReg("9", "Soustavy rovnic: dosazovací metoda", function () { return a9Soustava("dosazovaci"); }, "Vyřeš soustavu rovnic dosazovací metodou a proveď zkoušku.");
geoReg("9", "Soustavy rovnic: obecné", function () { return a9Soustava("obecna"); }, "Vyřeš soustavu rovnic libovolnou metodou a proveď zkoušku.");
geoReg("9", "Soustavy rovnic: zkouška", a9SoustZkouska, "Proveď zkoušku a napiš ano nebo ne.");
geoReg("9", "Soustavy rovnic a slovní úlohy", a9SoustMix, "Vyřeš soustavu rovnic.");

geoReg("9", "Lomené výrazy: podmínky", a9Podminky, "Zapiš, pro která x výraz nemá smysl.");
geoReg("9", "Lomené výrazy: krácení", a9Kraceni, "Zkrať lomený výraz.");
geoReg("9", "Lomené výrazy: sčítání, násobení a dělení", a9Operace, "Vypočítej a výsledek zapiš co nejjednodušeji.");
geoReg("9", "Lomené výrazy: rovnice", a9RovniceLomene, "Vyřeš rovnici a proveď zkoušku.");
geoReg("9", "Lomené výrazy a rovnice", a9LomeneMix, "Vypočítej podle zadání.");

geoReg("9", "Funkce: hodnoty a dosazení", function () { return Math.random() < 0.75 ? a9FHodnota() : a9FNepr(); }, "Dosaď a vypočítej.");
geoReg("9", "Funkce: bod na grafu, rostoucí a klesající", function () { return Math.random() < 0.5 ? a9FBod() : a9FRustu(); }, "Odpověz na otázku.");
geoReg("9", "Funkce: průsečíky a předpis", function () { return Math.random() < 0.5 ? a9FPrusecik() : a9FPredpis(); }, "Urči podle zadání.");
geoReg("9", "Funkce a jejich grafy", a9FunkceMix, "Vypočítej nebo odpověz podle zadání.");

geoReg("9", "Finanční matematika: úrok", a9Urok, "Vypočítej.");
geoReg("9", "Finanční matematika: složené úročení", a9Slozene, "Vypočítej.");
geoReg("9", "Finanční matematika: DPH", a9Dph, "Vypočítej.");
geoReg("9", "Finanční matematika: půjčka a splátky", a9Pujcka, "Vypočítej.");
geoReg("9", "Finanční matematika", a9FinanceMix, "Vypočítej podle zadání.");

// Pořadí témat v 9. ročníku
const a9Poradi = [
  "Lomené výrazy: podmínky", "Lomené výrazy: krácení", "Lomené výrazy: sčítání, násobení a dělení", "Lomené výrazy: rovnice", "Lomené výrazy a rovnice",
  "Soustavy rovnic: sčítací metoda", "Soustavy rovnic: dosazovací metoda", "Soustavy rovnic: obecné", "Soustavy rovnic: zkouška", "Soustavy rovnic a slovní úlohy",
  "Funkce: hodnoty a dosazení", "Funkce: bod na grafu, rostoucí a klesající", "Funkce: průsečíky a předpis", "Funkce a jejich grafy",
  "Finanční matematika: úrok", "Finanční matematika: složené úročení", "Finanční matematika: DPH", "Finanční matematika: půjčka a splátky", "Finanční matematika"
];
temata["9"] = a9Poradi.concat(temata["9"].filter(function (n) { return a9Poradi.indexOf(n) === -1; }));

// Slovní úlohy k tématům
["Soustavy rovnic: sčítací metoda", "Soustavy rovnic: dosazovací metoda", "Soustavy rovnic: obecné",
 "Soustavy rovnic: zkouška", "Soustavy rovnic a slovní úlohy"].forEach(function (n) {
  slovniPodleTematu[n] = a9SlovniSoustavy;
});
["Finanční matematika: úrok", "Finanční matematika: složené úročení", "Finanční matematika: DPH",
 "Finanční matematika: půjčka a splátky", "Finanční matematika"].forEach(function (n) {
  slovniPodleTematu[n] = a9SlovniFinance;
});

// Nové druhy slovních úloh pro ruční výběr
const a9PuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "soustavy") return a9SlovniSoustavy();
  if (druh === "finance") return a9SlovniFinance();
  return a9PuvodniDruh(druh);
};

naplnTemata();
