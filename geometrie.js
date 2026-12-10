// ---------- Geometrie 1.–9. ročník (zadání textem, bez obrázků) ----------
// Načítá se PO delitelnost6-slovni.js a PŘED souhrn.js. Potřebuje desFmtT z desetinna.js.

window.pokynyGeometrie = {};

// Zaregistruje téma: generátor, pokyn a (u nových témat) zařazení do seznamu ročníku
function geoReg(rocnikKlic, nazev, generator, pokyn) {
  generatory[nazev] = generator;
  window.pokynyGeometrie[nazev] = pokyn;
  const seznam = temata[rocnikKlic];
  if (seznam.indexOf(nazev) !== -1) return;
  const i = seznam.findIndex(function (n) { return !generatory[n]; });
  if (i === -1) seznam.push(nazev); else seznam.splice(i, 0, nazev);
}

// ---------- Pomocné funkce ----------

function geoDes(x) {
  return (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
}

function geoMichej(pole) {
  return pole.slice().sort(function () { return Math.random() - 0.5; });
}

// Tři strany trojúhelníku; ruzne = všechny strany různé
function geoTrojuhelnik(lo, hi, ruzne) {
  let a, b, c;
  do {
    a = nahodneCislo(lo, hi);
    b = nahodneCislo(lo, hi);
    c = nahodneCislo(lo, hi);
  } while (a + b <= c || a + c <= b || b + c <= a || (ruzne && (a === b || b === c || a === c)));
  return [a, b, c];
}

// Převody jednotek: tab = [[velká, malá, koeficient], ...]
function geoPrevody(tab) {
  const p = vyber(tab);
  const n = nahodneCislo(2, 20);
  if (Math.random() < 0.5) {
    return { text: n + " " + p[0] + " =", vysledek: formatuj(n * p[2]) + " " + p[1], jednotka: p[1], siroka: true };
  }
  return { text: formatuj(n * p[2]) + " " + p[1] + " =", vysledek: n + " " + p[0], jednotka: p[0], siroka: true };
}

const geoDelky = [["m", "dm", 10], ["dm", "cm", 10], ["m", "cm", 100], ["cm", "mm", 10]];

// ---------- 1. ročník: tvary a tělesa ----------

const geoTvary = [
  { nazev: "trojúhelník", pl: "trojúhelníky", n: 3 },
  { nazev: "čtverec", pl: "čtverce", n: 4 },
  { nazev: "obdélník", pl: "obdélníky", n: 4 }
];

function geoTelesa(sJehlanem) {
  const telesa = [{ nazev: "krychle", s: 6, h: 12, v: 8 }, { nazev: "kvádr", s: 6, h: 12, v: 8 }];
  if (sJehlanem) telesa.push({ nazev: "čtyřboký jehlan", s: 5, h: 8, v: 5 });
  const t = vyber(telesa);
  const co = vyber([["stěn", "s"], ["hran", "h"], ["vrcholů", "v"]]);
  return { text: "Kolik " + co[0] + " má " + t.nazev + "?", vysledek: t[co[1]] };
}

function geoTvaryTelesa1() {
  const druh = nahodneCislo(1, 3);
  if (druh === 1) {
    const t = vyber(geoTvary);
    return { text: "Kolik vrcholů má " + t.nazev + "?", vysledek: t.n };
  }
  if (druh === 2) {
    const t = vyber(geoTvary);
    const k = nahodneCislo(2, 4);
    return { text: "Kolik stran mají dohromady " + k + " " + t.pl + "?", vysledek: k * t.n };
  }
  return geoTelesa(false);
}

// ---------- 2.–3. ročník: úsečky, měření ----------

function geoUsecky() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const a = nahodneCislo(2, 9), b = nahodneCislo(2, 9);
    return { text: "Bod B leží na úsečce AC.\n|AB| = " + a + " cm\n|BC| = " + b + " cm\n|AC| =", vysledek: (a + b) + " cm", jednotka: "cm" };
  }

  if (druh === 2) {
    const a = nahodneCislo(2, 8);
    const c = nahodneCislo(a + 2, 16);
    return { text: "Bod B leží na úsečce AC.\n|AC| = " + c + " cm\n|AB| = " + a + " cm\n|BC| =", vysledek: (c - a) + " cm", jednotka: "cm" };
  }

  if (druh === 3) return geoPrevody(geoDelky);

  const u = vyber([["úsečka", 2], ["polopřímka", 1], ["přímka", 0]]);
  return { text: "Kolik krajních bodů má " + u[0] + "?", vysledek: u[1] };
}

// Obvod čtverce, obdélníku nebo trojúhelníku v cm
function geoObvod(lo, hi) {
  const druh = nahodneCislo(1, 3);
  if (druh === 1) {
    const a = nahodneCislo(lo, hi);
    return { text: "Čtverec\na = " + a + " cm\no =", vysledek: (4 * a) + " cm", jednotka: "cm" };
  }
  if (druh === 2) {
    const a = nahodneCislo(lo, hi);
    let b = nahodneCislo(lo, hi);
    while (b === a) { b = nahodneCislo(lo, hi); }
    return { text: "Obdélník\na = " + a + " cm\nb = " + b + " cm\no =", vysledek: (2 * (a + b)) + " cm", jednotka: "cm" };
  }
  const t = geoTrojuhelnik(lo, hi, false);
  return { text: "Trojúhelník\na = " + t[0] + " cm\nb = " + t[1] + " cm\nc = " + t[2] + " cm\no =", vysledek: (t[0] + t[1] + t[2]) + " cm", jednotka: "cm" };
}

function geoMereni3() {
  return Math.random() < 0.5 ? geoPrevody(geoDelky) : geoObvod(2, 15);
}

// ---------- Rýsování ----------
// Rámeček přes celou šířku s prázdným místem; vysledek je krátká kontrola pro učitele

function geoR(text, kontrola, vyska) {
  return { text: text, vysledek: kontrola, mistoPod: 6, vyskaCm: vyska, celaSirka: true };
}

function geoRSss(lo, hi, vyska) {
  const t = geoTrojuhelnik(lo, hi, false);
  return geoR("Trojúhelník ABC\n|AB| = " + t[0] + " cm\n|BC| = " + t[1] + " cm\n|AC| = " + t[2] + " cm", "obvod " + (t[0] + t[1] + t[2]) + " cm", vyska);
}

function geoRSus() {
  const c = nahodneCislo(4, 7), b = nahodneCislo(3, 6);
  const al = vyber([40, 50, 55, 60, 65, 70, 75]);
  const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(al * Math.PI / 180));
  return geoR("Trojúhelník ABC\n|AB| = " + c + " cm\n|∠BAC| = " + al + "°\n|AC| = " + b + " cm", "|BC| ≈ " + geoDes(a) + " cm", 7);
}

function geoRUsu() {
  const uhly = [40, 45, 50, 55, 60, 65, 70, 75];
  const c = nahodneCislo(4, 7);
  let al, be;
  do { al = vyber(uhly); be = vyber(uhly); } while (al + be >= 150);
  return geoR("Trojúhelník ABC\n|AB| = " + c + " cm\n|∠BAC| = " + al + "°\n|∠ABC| = " + be + "°", "|∠ACB| = " + (180 - al - be) + "°", 7);
}

const geoRUrovne = {
  // 2. ročník
  1: [
    function () { const n = nahodneCislo(2, 9); return geoR("Úsečka AB\n|AB| = " + n + " cm", "|AB| = " + n + " cm", 2.5); },
    function () { const n = vyber([25, 35, 45, 55, 65, 75]); return geoR("Úsečka CD\n|CD| = " + n + " mm", Math.floor(n / 10) + " cm 5 mm", 2.5); },
    function () { return geoR("Přímka p a bod A,\nkterý na ní leží", "A ∈ p", 3); },
    function () { return geoR("Polopřímka AB\ns počátkem A", "počátek A", 3); }
  ],
  // 3. ročník
  2: [
    function () { const a = nahodneCislo(2, 5); return geoR("Čtverec ABCD\na = " + a + " cm", "o = " + (4 * a) + " cm", 6); },
    function () { const a = nahodneCislo(3, 6); let b = nahodneCislo(2, 5); while (b === a) { b = nahodneCislo(2, 5); } return geoR("Obdélník ABCD\na = " + a + " cm\nb = " + b + " cm", "o = " + (2 * (a + b)) + " cm", 6); },
    function () { const r = nahodneCislo(2, 4); return geoR("Kružnice k\nstřed S, r = " + r + " cm", "d = " + (2 * r) + " cm", 6); },
    function () { const n = vyber([25, 35, 45, 55, 65, 75]); return geoR("Úsečka EF\n|EF| = " + n + " mm", Math.floor(n / 10) + " cm 5 mm", 2.5); }
  ],
  // 4. ročník
  3: [
    function () { return geoR("Přímka p a bod A mimo ni.\nVeď bodem A kolmici q k přímce p.", "q ⊥ p", 5); },
    function () { return geoR("Přímka p a bod A mimo ni.\nVeď bodem A rovnoběžku r s přímkou p.", "r ∥ p", 5); },
    function () { return geoRSss(3, 6, 6); },
    function () { const d = 2 * nahodneCislo(2, 4); return geoR("Kružnice k\nprůměr d = " + d + " cm", "r = " + (d / 2) + " cm", 6); }
  ],
  // 5. ročník
  4: [
    function () { return geoRSss(3, 6, 6); },
    function () { const t = vyber([[3, 4, 5], [6, 8, 10]]); return geoR("Pravoúhlý trojúhelník ABC\npravý úhel při vrcholu C\n|AC| = " + t[0] + " cm\n|BC| = " + t[1] + " cm", "|AB| = " + t[2] + " cm", 7); },
    function () { const n = 2 * nahodneCislo(2, 4); return geoR("Úsečka AB\n|AB| = " + n + " cm\nSestroj osu o úsečky AB.", "|AS| = " + (n / 2) + " cm", 5); },
    function () { const z = nahodneCislo(3, 6); const r = nahodneCislo(Math.floor(z / 2) + 1, 7); return geoR("Rovnoramenný trojúhelník ABC\nzákladna |AB| = " + z + " cm\nramena |AC| = |BC| = " + r + " cm", "obvod " + (z + 2 * r) + " cm", 6); }
  ],
  // 6. ročník
  5: [
    function () { const u = vyber([30, 40, 50, 55, 70, 110, 120, 130, 145]); return geoR("Úhel α\n|α| = " + u + "°", u < 90 ? "ostrý úhel" : "tupý úhel", 4); },
    function () { const u = 2 * vyber([30, 35, 40, 45, 50, 60]); return geoR("Úhel velikosti " + u + "°\nSestroj jeho osu.", "každý úhel " + (u / 2) + "°", 5); },
    geoRSss.bind(null, 3, 7, 7),
    geoRSus,
    geoRUsu
  ],
  // 7. ročník
  6: [
    geoRSss.bind(null, 3, 7, 7),
    geoRSus,
    geoRUsu,
    function () { const a = nahodneCislo(3, 7); return geoR("Rovnostranný trojúhelník ABC\na = " + a + " cm", "všechny úhly 60°", 6); },
    function () { const z = nahodneCislo(3, 7); const r = nahodneCislo(Math.floor(z / 2) + 1, 8); return geoR("Rovnoramenný trojúhelník ABC\nzákladna |AB| = " + z + " cm\nramena |AC| = |BC| = " + r + " cm", "obvod " + (z + 2 * r) + " cm", 7); }
  ]
};

function geoRysovani(u) {
  return vyber(geoRUrovne[u])();
}

// ---------- 6. ročník: úhly, trojúhelníky, souměrnost ----------

function geoUhly() {
  const druh = nahodneCislo(1, 7);

  if (druh === 1) {
    let a;
    do { a = 5 * nahodneCislo(4, 32); } while (a === 90);
    return { text: "α = " + a + "°\nvedlejší úhel β =", vysledek: (180 - a) + "°", jednotka: "°" };
  }
  if (druh === 2) {
    const a = 5 * nahodneCislo(4, 32);
    return { text: "α = " + a + "°\nvrcholový úhel α' =", vysledek: a + "°", jednotka: "°" };
  }
  if (druh === 3) {
    const a = 5 * nahodneCislo(6, 16), b = 5 * nahodneCislo(6, 16);
    return { text: "α = " + a + "°\nβ = " + b + "°\nγ =", vysledek: (180 - a - b) + "°", jednotka: "°" };
  }
  if (druh === 4) {
    const a = 5 * nahodneCislo(4, 16);
    return { text: "Pravoúhlý trojúhelník\nα = " + a + "°\nβ =", vysledek: (90 - a) + "°", jednotka: "°" };
  }
  if (druh === 5) {
    const v = 2 * nahodneCislo(10, 40);
    return { text: "Rovnoramenný trojúhelník\núhel při vrcholu " + v + "°\núhel při základně =", vysledek: ((180 - v) / 2) + "°", jednotka: "°" };
  }
  if (druh === 6) {
    const u = vyber([30, 45, 60, 75, 90, 100, 120, 135, 150, 180]);
    const nazev = u < 90 ? "ostrý" : u === 90 ? "pravý" : u < 180 ? "tupý" : "přímý";
    return { text: "Úhel " + u + "° je", vysledek: nazev, siroka: true };
  }
  const a = 5 * nahodneCislo(12, 22), b = 5 * nahodneCislo(12, 22), c = 5 * nahodneCislo(12, 22);
  return { text: "Čtyřúhelník\nα = " + a + "°, β = " + b + "°, γ = " + c + "°\nδ =", vysledek: (360 - a - b - c) + "°", jednotka: "°" };
}

function geoDruhyTrojuhelniku() {
  if (Math.random() < 0.5) {
    const t = nahodneCislo(1, 3);
    let s, v;
    if (t === 1) {
      const a = nahodneCislo(3, 9);
      s = [a, a, a]; v = "rovnostranný";
    } else if (t === 2) {
      const a = nahodneCislo(3, 9);
      let b;
      do { b = nahodneCislo(2, 9); } while (b === a || b >= 2 * a);
      s = geoMichej([a, a, b]); v = "rovnoramenný";
    } else {
      s = geoMichej(geoTrojuhelnik(3, 9, true)); v = "různostranný";
    }
    return { text: "Strany: " + s.join(" cm, ") + " cm\nJe to trojúhelník", vysledek: v, siroka: true };
  }

  const t = nahodneCislo(1, 3);
  let u, v;
  if (t === 1) {
    const a = 5 * nahodneCislo(4, 14);
    u = [90, a, 90 - a]; v = "pravoúhlý";
  } else if (t === 2) {
    let a, b;
    do { a = 5 * nahodneCislo(8, 16); b = 5 * nahodneCislo(8, 16); } while (180 - a - b >= 90 || 180 - a - b <= 0);
    u = [a, b, 180 - a - b]; v = "ostroúhlý";
  } else {
    const a = 5 * nahodneCislo(20, 27);
    const b = 5 * nahodneCislo(2, Math.floor((180 - a) / 5) - 2);
    u = [a, b, 180 - a - b]; v = "tupoúhlý";
  }
  return { text: "Úhly: " + geoMichej(u).join("°, ") + "°\nJe to trojúhelník", vysledek: v, siroka: true };
}

function geoOsy() {
  if (Math.random() < 0.6) {
    const t = vyber([["čtverec", 4], ["obdélník", 2], ["rovnostranný trojúhelník", 3], ["rovnoramenný trojúhelník", 1], ["kosočtverec", 2], ["kružnice", "nekonečně"], ["rovnoběžník", 0]]);
    return { text: "Kolik os souměrnosti má " + t[0] + "?", vysledek: t[1] };
  }
  const a = nahodneCislo(2, 12);
  return { text: "Bod A je " + a + " cm od osy o.\nVzdálenost |AA'| =", vysledek: (2 * a) + " cm", jednotka: "cm" };
}

// ---------- 6. ročník: objem a povrch krychle a kvádru ----------

function geoKrychleKvadr(co) {
  const krychle = Math.random() < 0.4;
  const druh = co === "vse" ? vyber(["objem", "povrch"]) : co;
  let a, b, c;

  if (krychle) {
    a = nahodneCislo(2, 10); b = a; c = a;
    if (druh === "objem" && Math.random() < 0.3) {
      return { text: "Krychle\nV = " + (a * a * a) + " cm³\na =", vysledek: a + " cm", jednotka: "cm" };
    }
  } else {
    do {
      a = nahodneCislo(2, 12); b = nahodneCislo(2, 12); c = nahodneCislo(2, 12);
    } while (a === b && b === c);
  }

  const zad = krychle
    ? "Krychle\na = " + a + " cm\n"
    : "Kvádr\na = " + a + " cm\nb = " + b + " cm\nc = " + c + " cm\n";

  if (druh === "objem") return { text: zad + "V =", vysledek: (a * b * c) + " cm³", jednotka: "cm³" };
  return { text: zad + "S =", vysledek: (2 * (a * b + b * c + a * c)) + " cm²", jednotka: "cm²" };
}

function geoPrevodyObjem() {
  return geoPrevody([["m²", "dm²", 100], ["dm²", "cm²", 100], ["cm²", "mm²", 100], ["m³", "dm³", 1000], ["dm³", "cm³", 1000], ["l", "dm³", 1], ["l", "ml", 1000], ["hl", "l", 100]]);
}

// ---------- 7. ročník: shodnost, obsahy, hranoly ----------

function geoShodnost() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const v = vyber([["všechny tři strany", "sss"], ["dvě strany a úhel jimi sevřený", "sus"], ["jednu stranu a dva úhly k ní přilehlé", "usu"], ["dvě strany a úhel proti větší z nich", "Ssu"]]);
    return { text: "Trojúhelníky se shodují v\n" + v[0] + ".\nPlatí věta", vysledek: v[1] };
  }

  if (druh === 2) {
    const s = [nahodneCislo(2, 12), nahodneCislo(2, 12), nahodneCislo(2, 12)];
    const existuje = s[0] + s[1] > s[2] && s[0] + s[2] > s[1] && s[1] + s[2] > s[0];
    return { text: "Existuje trojúhelník\ns délkami stran\n" + s.join(" cm, ") + " cm?", vysledek: existuje ? "ano" : "ne" };
  }

  const a = 5 * nahodneCislo(4, 16), b = 5 * nahodneCislo(4, 16);
  const c = Math.random() < 0.5 ? 180 - a - b : 180 - a - b + 10 * vyber([-1, 1, 2]);
  return { text: "Existuje trojúhelník\ns úhly " + a + "°, " + b + "°, " + c + "°?", vysledek: (a + b + c === 180 && c > 0) ? "ano" : "ne" };
}

function geoObsahy() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    let a, v;
    do { a = nahodneCislo(3, 16); v = nahodneCislo(2, 12); } while ((a * v) % 2 !== 0);
    return { text: "Trojúhelník\na = " + a + " cm\nv = " + v + " cm\nS =", vysledek: (a * v / 2) + " cm²", jednotka: "cm²" };
  }
  if (druh === 2) {
    const a = nahodneCislo(3, 15), v = nahodneCislo(2, 10);
    return { text: "Rovnoběžník\na = " + a + " cm\nv = " + v + " cm\nS =", vysledek: (a * v) + " cm²", jednotka: "cm²" };
  }
  if (druh === 3) {
    let a, c, v;
    do { a = nahodneCislo(4, 14); c = nahodneCislo(2, 10); v = nahodneCislo(2, 10); } while (a === c || ((a + c) * v) % 2 !== 0);
    return { text: "Lichoběžník\na = " + a + " cm\nc = " + c + " cm\nv = " + v + " cm\nS =", vysledek: ((a + c) * v / 2) + " cm²", jednotka: "cm²" };
  }
  let a, v;
  do { a = nahodneCislo(4, 16); v = nahodneCislo(2, 12); } while ((a * v) % 2 !== 0);
  return { text: "Trojúhelník\nS = " + (a * v / 2) + " cm²\na = " + a + " cm\nv =", vysledek: v + " cm", jednotka: "cm" };
}

function geoHranol() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const sp = nahodneCislo(4, 30), v = nahodneCislo(2, 12);
    return { text: "Hranol\nSp = " + sp + " cm²\nv = " + v + " cm\nV =", vysledek: (sp * v) + " cm³", jednotka: "cm³" };
  }
  if (druh === 2) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return { text: "Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nv = " + v + " cm\nV =", vysledek: (a * a * v) + " cm³", jednotka: "cm³" };
  }
  if (druh === 3) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return { text: "Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nv = " + v + " cm\nS =", vysledek: (2 * a * a + 4 * a * v) + " cm²", jednotka: "cm²" };
  }
  const t = vyber([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const v = nahodneCislo(2, 10);
  return { text: "Trojboký hranol, podstava pravoúhlý\ntrojúhelník o stranách " + t[0] + ", " + t[1] + ", " + t[2] + " cm\nv = " + v + " cm\nS =", vysledek: (t[0] * t[1] + (t[0] + t[1] + t[2]) * v) + " cm²", jednotka: "cm²" };
}

// ---------- 8. ročník: Pythagorova věta, kruh, válec ----------

const geoTrojice = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [5, 12, 13], [10, 24, 26], [8, 15, 17], [7, 24, 25], [15, 20, 25], [20, 21, 29]];

function geoPyth() {
  const t = vyber(geoTrojice);
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    return { text: "Pravoúhlý trojúhelník\na = " + t[0] + " cm\nb = " + t[1] + " cm\nc =", vysledek: t[2] + " cm", jednotka: "cm" };
  }
  if (druh === 2) {
    return { text: "Pravoúhlý trojúhelník\nc = " + t[2] + " cm (přepona)\na = " + t[0] + " cm\nb =", vysledek: t[1] + " cm", jednotka: "cm" };
  }
  if (druh === 3) {
    return { text: "Obdélník\na = " + t[0] + " cm\nb = " + t[1] + " cm\nu =", vysledek: t[2] + " cm", jednotka: "cm" };
  }
  const ano = Math.random() < 0.5;
  const c = ano ? t[2] : t[2] + vyber([-2, -1, 1, 2]);
  return { text: "Je trojúhelník se stranami\n" + t[0] + " cm, " + t[1] + " cm, " + c + " cm\npravoúhlý?", vysledek: ano ? "ano" : "ne" };
}

function geoPythDes() {
  let a, b;
  if (Math.random() < 0.5) {
    do { a = nahodneCislo(2, 15); b = nahodneCislo(2, 15); } while (a === b || Number.isInteger(Math.sqrt(a * a + b * b)));
    return { text: "Pravoúhlý trojúhelník\na = " + a + " cm\nb = " + b + " cm\nc ≈", vysledek: geoDes(Math.sqrt(a * a + b * b)) + " cm", jednotka: "cm" };
  }
  let c;
  do { c = nahodneCislo(6, 20); a = nahodneCislo(2, c - 1); } while (Number.isInteger(Math.sqrt(c * c - a * a)));
  return { text: "Pravoúhlý trojúhelník\nc = " + c + " cm (přepona)\na = " + a + " cm\nb ≈", vysledek: geoDes(Math.sqrt(c * c - a * a)) + " cm", jednotka: "cm" };
}

// π = 3,14; počítá se v setinách, aby nevznikaly chyby zaokrouhlení
function geoKruh() {
  const r = nahodneCislo(2, 12);
  const druh = nahodneCislo(1, 5);

  if (druh === 1) return { text: "Kružnice\nr = " + r + " cm\no =", vysledek: desFmtT(628 * r, 2) + " cm", jednotka: "cm" };
  if (druh === 2) return { text: "Kružnice\nd = " + (2 * r) + " cm\no =", vysledek: desFmtT(628 * r, 2) + " cm", jednotka: "cm" };
  if (druh === 3) return { text: "Kruh\nr = " + r + " cm\nS =", vysledek: desFmtT(314 * r * r, 2) + " cm²", jednotka: "cm²" };
  if (druh === 4) return { text: "Kružnice\no = " + desFmtT(628 * r, 2) + " cm\nr =", vysledek: r + " cm", jednotka: "cm" };
  return { text: "Kruh\nS = " + desFmtT(314 * r * r, 2) + " cm²\nr =", vysledek: r + " cm", jednotka: "cm" };
}

function geoValec() {
  const r = nahodneCislo(2, 10), v = nahodneCislo(2, 12);
  const druh = nahodneCislo(1, 3);
  const zad = "Válec\nr = " + r + " cm\nv = " + v + " cm\n";

  if (druh === 1) return { text: zad + "V =", vysledek: desFmtT(314 * r * r * v, 2) + " cm³", jednotka: "cm³" };
  if (druh === 2) return { text: zad + "S =", vysledek: desFmtT(628 * r * (r + v), 2) + " cm²", jednotka: "cm²" };
  return { text: zad + "Obsah pláště =", vysledek: desFmtT(628 * r * v, 2) + " cm²", jednotka: "cm²" };
}

function geoKruhValec() {
  return Math.random() < 0.6 ? geoKruh() : geoValec();
}

// ---------- 9. ročník: podobnost, goniometrie, tělesa ----------

function geoPodobnost() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const k = nahodneCislo(2, 5), a = nahodneCislo(2, 10);
    return { text: "Podobné trojúhelníky, k = " + k + "\n|AB| = " + a + " cm\n|A'B'| =", vysledek: (k * a) + " cm", jednotka: "cm" };
  }
  if (druh === 2) {
    const k = nahodneCislo(2, 5), a = nahodneCislo(2, 10);
    return { text: "Podobné trojúhelníky\n|AB| = " + a + " cm\n|A'B'| = " + (k * a) + " cm\nk =", vysledek: k };
  }
  if (druh === 3) {
    const d = nahodneCislo(2, 4), a = d * nahodneCislo(2, 8);
    return { text: "Podobné trojúhelníky, k = 1/" + d + "\n|AB| = " + a + " cm\n|A'B'| =", vysledek: (a / d) + " cm", jednotka: "cm" };
  }
  const k = nahodneCislo(2, 5), s = nahodneCislo(2, 12);
  return { text: "Podobné trojúhelníky, k = " + k + "\nS = " + s + " cm²\nS' =", vysledek: (k * k * s) + " cm²", jednotka: "cm²" };
}

const geoTrojice9 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];

function geoGon() {
  const t = vyber(geoTrojice9);
  const alfa = Math.random() < 0.5;
  const f = vyber(["sin", "cos", "tg"]);
  const proti = alfa ? t[0] : t[1];
  const prilehla = alfa ? t[1] : t[0];
  const znak = alfa ? "α" : "β";
  const vysl = f === "sin" ? proti + "/" + t[2] : f === "cos" ? prilehla + "/" + t[2] : proti + "/" + prilehla;
  return {
    text: "Pravoúhlý trojúhelník\na = " + t[0] + ", b = " + t[1] + ", c = " + t[2] + " (přepona)\n" + (alfa ? "α je úhel proti straně a" : "β je úhel proti straně b") + "\n" + f + " " + znak + " =",
    vysledek: vysl, siroka: true
  };
}

function geoGonVypocet() {
  const al = vyber([20, 25, 30, 35, 40, 50, 55, 60, 65, 70]);
  const c = nahodneCislo(5, 20);
  const rad = al * Math.PI / 180;
  if (Math.random() < 0.5) {
    return { text: "Pravoúhlý trojúhelník\nc = " + c + " cm (přepona)\nα = " + al + "°\na ≈", vysledek: geoDes(c * Math.sin(rad)) + " cm", jednotka: "cm" };
  }
  return { text: "Pravoúhlý trojúhelník\nc = " + c + " cm (přepona)\nα = " + al + "°\nb ≈", vysledek: geoDes(c * Math.cos(rad)) + " cm", jednotka: "cm" };
}

function geoPodobnostGon() {
  return Math.random() < 0.5 ? geoPodobnost() : geoGon();
}

function geoTelesa9() {
  const druh = nahodneCislo(1, 6);

  if (druh === 1) {
    const r = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return { text: "Kužel\nr = " + r + " cm\nv = " + v + " cm\nV =", vysledek: desFmtT(314 * r * r * v / 3, 2) + " cm³", jednotka: "cm³" };
  }
  if (druh === 2) {
    const r = nahodneCislo(2, 9), s = nahodneCislo(r + 1, r + 8);
    return { text: "Kužel\nr = " + r + " cm\ns = " + s + " cm (strana)\nS =", vysledek: desFmtT(314 * r * (r + s), 2) + " cm²", jednotka: "cm²" };
  }
  if (druh === 3) {
    const r = vyber([3, 6, 9]);
    return { text: "Koule\nr = " + r + " cm\nV =", vysledek: desFmtT(1256 * r * r * r / 3, 2) + " cm³", jednotka: "cm³" };
  }
  if (druh === 4) {
    const r = nahodneCislo(2, 10);
    return { text: "Koule\nr = " + r + " cm\nS =", vysledek: desFmtT(1256 * r * r, 2) + " cm²", jednotka: "cm²" };
  }
  if (druh === 5) {
    const a = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return { text: "Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nv = " + v + " cm\nV =", vysledek: (a * a * v / 3) + " cm³", jednotka: "cm³" };
  }
  const a = nahodneCislo(2, 9), vs = nahodneCislo(3, 12);
  return { text: "Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nvs = " + vs + " cm (výška stěny)\nS =", vysledek: (a * a + 2 * a * vs) + " cm²", jednotka: "cm²" };
}

// ---------- Slovní úlohy z geometrie ----------

function geoSlovniObjem() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const d = [20, 30, 40, 50, 60];
    const a = vyber(d), b = vyber(d), c = vyber(d);
    const V = a * b * c;
    return {
      text: "Akvárium má tvar kvádru o rozměrech " + a + " cm, " + b + " cm a " + c + " cm. Kolik litrů vody se do něj vejde, když je zcela plné?",
      vypocet: "V = " + a + " · " + b + " · " + c + " = " + formatuj(V) + " cm³ = " + formatuj(V / 1000) + " dm³",
      odpoved: "Vejde se " + formatuj(V / 1000) + " l vody."
    };
  }
  if (druh === 2) {
    const a = vyber([10, 15, 20, 25, 30, 40, 50]);
    return {
      text: "Krabice tvaru krychle má hranu " + a + " cm. Kolik cm² papíru je potřeba na polepení krabice ze všech stran?",
      vypocet: "S = 6 · " + a + " · " + a + " = " + formatuj(6 * a * a) + " cm²",
      odpoved: "Je potřeba " + formatuj(6 * a * a) + " cm² papíru."
    };
  }
  const a = nahodneCislo(2, 5), b = nahodneCislo(2, 4), c = nahodneCislo(1, 3);
  return {
    text: "Nádrž má tvar kvádru o rozměrech " + a + " m, " + b + " m a " + c + " m. Kolik litrů vody se do ní vejde?",
    vypocet: "V = " + a + " · " + b + " · " + c + " = " + (a * b * c) + " m³ = " + formatuj(a * b * c * 1000) + " dm³",
    odpoved: "Vejde se " + formatuj(a * b * c * 1000) + " l vody."
  };
}

function geoSlovniPyth() {
  const t = vyber([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
  const k = t[2] <= 13 ? nahodneCislo(1, 3) : 1;
  const a = t[0] * k, b = t[1] * k, c = t[2] * k;

  if (Math.random() < 0.5) {
    return {
      text: "Žebřík dlouhý " + c + " m je opřený o zeď. Jeho dolní konec je " + a + " m od zdi. Do jaké výšky žebřík dosahuje?",
      vypocet: "x² = " + c + "² − " + a + "² = " + (c * c - a * a) + ";  x = " + b + " m",
      odpoved: "Žebřík dosahuje do výšky " + b + " m."
    };
  }
  return {
    text: "Hřiště má tvar obdélníku o rozměrech " + a + " m a " + b + " m. Jak dlouhá je jeho úhlopříčka?",
    vypocet: "u² = " + a + "² + " + b + "² = " + (a * a + b * b) + ";  u = " + c + " m",
    odpoved: "Úhlopříčka je dlouhá " + c + " m."
  };
}

function geoSlovniKruh() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const d = 10 * nahodneCislo(2, 8);
    return {
      text: "Kolo má průměr " + d + " cm. Jaký je jeho obvod? (π = 3,14)",
      vypocet: "o = π · d = 3,14 · " + d + " = " + desFmtT(314 * d, 2) + " cm",
      odpoved: "Obvod kola je " + desFmtT(314 * d, 2) + " cm."
    };
  }
  if (druh === 2) {
    const r = nahodneCislo(2, 10);
    return {
      text: "Kruhový záhon má poloměr " + r + " m. Kolik metrů čtverečních má záhon? (π = 3,14)",
      vypocet: "S = π · r² = 3,14 · " + r + " · " + r + " = " + desFmtT(314 * r * r, 2) + " m²",
      odpoved: "Záhon má " + desFmtT(314 * r * r, 2) + " m²."
    };
  }
  const r = nahodneCislo(3, 8), v = nahodneCislo(5, 12);
  return {
    text: "Sud tvaru válce má poloměr podstavy " + r + " dm a výšku " + v + " dm. Kolik litrů vody se do něj vejde? (π = 3,14)",
    vypocet: "V = π · r² · v = 3,14 · " + r + " · " + r + " · " + v + " = " + desFmtT(314 * r * r * v, 2) + " dm³",
    odpoved: "Vejde se " + desFmtT(314 * r * r * v, 2) + " l vody."
  };
}

function geoSlovniVse() {
  return vyber([geoSlovniObjem, geoSlovniPyth, geoSlovniKruh])();
}

["Povrch a objem krychle a kvádru", "Objem krychle a kvádru", "Povrch krychle a kvádru"].forEach(function (n) {
  slovniPodleTematu[n] = geoSlovniObjem;
});
["Pythagorova věta", "Pythagorova věta – výsledek na desetiny"].forEach(function (n) {
  slovniPodleTematu[n] = geoSlovniPyth;
});
["Kruh, kružnice a válec", "Kruh a kružnice: obvod a obsah", "Válec: objem a povrch"].forEach(function (n) {
  slovniPodleTematu[n] = geoSlovniKruh;
});

// Nový druh slovních úloh pro ruční výběr: "geometrie"
const geoPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "geometrie") return geoSlovniVse();
  return geoPuvodniDruh(druh);
};

// ---------- Rámečky přes celou šířku (rýsování) ----------

const geoPuvodniRamecky = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = geoPuvodniRamecky(polozky, jeReseni);
  if (jeReseni) return mrizka;

  const ramecky = mrizka.querySelectorAll(".ramecek");
  polozky.forEach(function (p, i) {
    if (!p.celaSirka || !ramecky[i]) return;
    ramecky[i].style.gridColumn = "1 / -1";
    const misto = ramecky[i].querySelector(".misto-pod");
    if (misto && p.vyskaCm) misto.style.height = p.vyskaCm + "cm";
  });
  return mrizka;
};

// ---------- Napojení na témata a pokyny ----------

const geoRys = "Narýsuj podle zadání.";
const geoRysKruz = "Narýsuj podle zadání. Použij pravítko a kružítko.";
const geoOdp = "Odpověz na otázku.";

// 1. ročník
geoReg("1", "Geometrické tvary a tělesa", geoTvaryTelesa1, geoOdp);

// 2. ročník
geoReg("2", "Základní geometrické útvary, přímka a úsečka", geoUsecky, "Vypočítej, převeď jednotky nebo odpověz na otázku.");
geoReg("2", "Rýsování úseček", function () { return geoRysovani(1); }, geoRys);

// 3. ročník
geoReg("3", "Základní geometrické konstrukce a měření", function () { return geoRysovani(2); }, geoRysKruz);
geoReg("3", "Měření a obvod: převody a sčítání stran", geoMereni3, "Vypočítej nebo převeď jednotky.");
geoReg("3", "Tělesa: stěny, hrany a vrcholy (krychle, kvádr)", function () { return geoTelesa(false); }, geoOdp);

// 4. ročník
geoReg("4", "Rýsování: kolmice, rovnoběžky a trojúhelník", function () { return geoRysovani(3); }, geoRysKruz);
geoReg("4", "Tělesa: stěny, hrany a vrcholy (i jehlan)", function () { return geoTelesa(true); }, geoOdp);

// 5. ročník
geoReg("5", "Geometrické konstrukce a souměrnost", function () { return geoRysovani(4); }, geoRysKruz);

// 6. ročník
geoReg("6", "Úhly a jejich vlastnosti", geoUhly, "Vypočítej velikost úhlu nebo urči druh úhlu.");
geoReg("6", "Trojúhelníky a jejich konstrukce", function () { return geoRysovani(5); }, geoRysKruz);
geoReg("6", "Druhy trojúhelníků", geoDruhyTrojuhelniku, "Urči druh trojúhelníku.");
geoReg("6", "Osová souměrnost", geoOsy, geoOdp);
geoReg("6", "Povrch a objem krychle a kvádru", function () { return geoKrychleKvadr("vse"); }, "Vypočítej objem nebo povrch podle zadání.");
geoReg("6", "Objem krychle a kvádru", function () { return geoKrychleKvadr("objem"); }, "Vypočítej objem.");
geoReg("6", "Povrch krychle a kvádru", function () { return geoKrychleKvadr("povrch"); }, "Vypočítej povrch.");
geoReg("6", "Převody jednotek obsahu a objemu", geoPrevodyObjem, "Převeď jednotky.");

// 7. ročník
geoReg("7", "Shodnost a konstrukce trojúhelníků", function () { return geoRysovani(6); }, "Narýsuj podle zadání a napiš stručný postup konstrukce.");
geoReg("7", "Shodnost trojúhelníků: věty a existence", geoShodnost, "Odpověz na otázku.");
geoReg("7", "Obvod a obsah rovinných útvarů, hranoly", function () { return Math.random() < 0.6 ? geoObsahy() : geoHranol(); }, "Vypočítej obsah, objem nebo povrch podle zadání.");
geoReg("7", "Obsah trojúhelníku, rovnoběžníku a lichoběžníku", geoObsahy, "Vypočítej obsah (nebo neznámou délku).");
geoReg("7", "Objem a povrch hranolu", geoHranol, "Vypočítej objem nebo povrch hranolu.");

// 8. ročník
geoReg("8", "Pythagorova věta", geoPyth, "Použij Pythagorovu větu.");
geoReg("8", "Pythagorova věta – výsledek na desetiny", geoPythDes, "Použij Pythagorovu větu. Výsledek zaokrouhli na desetiny.");
geoReg("8", "Kruh, kružnice a válec", geoKruhValec, "Vypočítej. Použij π = 3,14.");
geoReg("8", "Kruh a kružnice: obvod a obsah", geoKruh, "Vypočítej. Použij π = 3,14.");
geoReg("8", "Válec: objem a povrch", geoValec, "Vypočítej. Použij π = 3,14.");

// 9. ročník
geoReg("9", "Podobnost a goniometrické funkce", geoPodobnostGon, "Vypočítej, u goniometrických funkcí zapiš poměr zlomkem.");
geoReg("9", "Podobnost trojúhelníků", geoPodobnost, "Vypočítej v podobných trojúhelnících.");
geoReg("9", "Goniometrické funkce: poměr stran", geoGon, "Zapiš poměr stran zlomkem.");
geoReg("9", "Goniometrické funkce: výpočet strany z úhlu", geoGonVypocet, "Použij kalkulačku. Výsledek zaokrouhli na desetiny.");
geoReg("9", "Povrch a objem těles", geoTelesa9, "Vypočítej. Použij π = 3,14.");

naplnTemata();
