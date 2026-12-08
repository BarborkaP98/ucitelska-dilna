// ---------- Desetinná čísla (5. a 6. ročník) ----------
// Načítá se PO doplnovani.js a PŘED souhrn.js.

// Zápis: n = číslo v jednotkách 10^-mist (např. 345 a mist 2 = 3,45)
function desFmt(n, mist) {
  if (mist <= 0) return formatuj(n);
  const s = String(n).padStart(mist + 1, "0");
  return formatuj(s.slice(0, -mist)) + "," + s.slice(-mist);
}

// Totéž bez zbytečných nul na konci (3,40 -> 3,4; 3,0 -> 3)
function desFmtT(n, mist) {
  while (mist > 0 && n % 10 === 0) { n = n / 10; mist--; }
  return desFmt(n, mist);
}

function desMocnina(k) {
  return Math.pow(10, k);
}

// --- Porovnávání ---
function desPorovnani() {
  const pa = nahodneCislo(1, 2);
  const A = nahodneCislo(11, 999) * desMocnina(2 - pa);   // v setinách
  let B, pb;

  if (Math.random() < 0.5) {
    pb = nahodneCislo(1, 2);
    B = nahodneCislo(11, 999) * desMocnina(2 - pb);
  } else {
    B = Math.max(11, A + nahodneCislo(-30, 30));          // blízko prvnímu číslu
    pb = (B % 10 === 0) ? 1 : 2;
  }

  let znak = "=";
  if (A < B) znak = "<";
  if (A > B) znak = ">";
  return {
    text: desFmt(A / desMocnina(2 - pa), pa) + " □ " + desFmt(B / desMocnina(2 - pb), pb),
    vysledek: znak
  };
}

// --- Zaokrouhlování: z kolika míst na kolik (polovina nahoru) ---
function desZaokrouhleni(mistaVstup, mistaVysledek) {
  const spodek = desMocnina(mistaVstup) + 1;
  const vrsek = desMocnina(mistaVstup) * 100 - 1;
  let x;
  do {
    x = nahodneCislo(spodek, vrsek);
  } while (x % 10 === 0);
  const r = Math.floor((x + 5) / 10);
  return { text: desFmt(x, mistaVstup) + " ≈", vysledek: desFmt(r, mistaVysledek), siroka: true };
}

// --- Násobení a dělení 10, 100, 1 000 ---
function desRady() {
  const k = nahodneCislo(1, 3);
  const r = desMocnina(k);

  if (Math.random() < 0.5) {
    const p = nahodneCislo(1, 2);
    let v;
    do { v = nahodneCislo(11, 999); } while (v % 10 === 0);
    return { text: desFmt(v, p) + " · " + formatuj(r) + " =", vysledek: desFmtT(v * r, p), siroka: true };
  }

  const p = nahodneCislo(0, 2);
  let v;
  do { v = nahodneCislo(2, 999); } while (p > 0 && v % 10 === 0);
  return { text: desFmt(v, p) + " : " + formatuj(r) + " =", vysledek: desFmtT(v, p + k), siroka: true };
}

// --- Sčítání a odčítání zpaměti ---
function desScitaniOdcitani(maxCelych) {
  const p = nahodneCislo(1, 2);
  const m = maxCelych * desMocnina(p);
  const bezNuly = function (x) { return x % 10 !== 0; };
  let a, b;

  if (Math.random() < 0.5) {
    do {
      a = nahodneCislo(11, m - 11);
      b = nahodneCislo(11, m - a);
    } while (!bezNuly(a) || !bezNuly(b));
    return { text: desFmt(a, p) + " + " + desFmt(b, p) + " =", vysledek: desFmtT(a + b, p) };
  }

  do {
    a = nahodneCislo(22, m);
    b = nahodneCislo(11, a - 11);
  } while (!bezNuly(a) || !bezNuly(b));
  return { text: desFmt(a, p) + " − " + desFmt(b, p) + " =", vysledek: desFmtT(a - b, p) };
}

// --- Písemné sčítání a odčítání (čárka pod čárkou) ---
function desPisemne(operace, maxCelych, maxDes) {
  let pa = nahodneCislo(1, maxDes);
  let pb = nahodneCislo(1, maxDes);
  const P = Math.max(pa, pb);
  let a, b, A, B;

  do {
    a = nahodneCislo(desMocnina(pa), maxCelych * desMocnina(pa) - 1);
    b = nahodneCislo(desMocnina(pb), maxCelych * desMocnina(pb) - 1);
    A = a * desMocnina(P - pa);
    B = b * desMocnina(P - pb);
  } while (a % 10 === 0 || b % 10 === 0 || A === B);

  if (operace === "−" && A < B) {
    let t = a; a = b; b = t;
    t = pa; pa = pb; pb = t;
    t = A; A = B; B = t;
  }

  const vysledek = operace === "+" ? A + B : A - B;
  return {
    text: desFmt(a, pa) + " " + operace + " " + desFmt(b, pb) + " =",
    vysledek: desFmtT(vysledek, P),
    pisemne: { a: desFmt(a, pa), b: desFmt(b, pb), znak: operace, dopln: P - pa, doplnB: P - pb }
  };
}

function desPisemneSmisene(maxCelych, maxDes) {
  return desPisemne(Math.random() < 0.5 ? "+" : "−", maxCelych, maxDes);
}

// --- Násobení desetinného čísla přirozeným (písemně) ---
function desNasobeniPrirozenym() {
  const p = nahodneCislo(1, 2);
  let a;
  do { a = nahodneCislo(desMocnina(p) + 1, 60 * desMocnina(p)); } while (a % 10 === 0);
  const dvoj = Math.random() < 0.3;
  const b = dvoj ? nahodneCislo(11, 29) : nahodneCislo(2, 9);
  return {
    text: desFmt(a, p) + " · " + b + " =",
    vysledek: desFmtT(a * b, p),
    pisemne: { a: desFmt(a, p), b: String(b), znak: "·", mista: dvoj ? 3 : 1 }
  };
}

// --- Násobení dvou desetinných čísel (písemně) ---
function desNasobeniDesetinnych() {
  let a, b;
  do { a = nahodneCislo(12, 99); } while (a % 10 === 0);
  do { b = nahodneCislo(12, 59); } while (b % 10 === 0);
  return {
    text: desFmt(a, 1) + " · " + desFmt(b, 1) + " =",
    vysledek: desFmtT(a * b, 2),
    pisemne: { a: desFmt(a, 1), b: desFmt(b, 1), znak: "·", mista: 3 }
  };
}

// --- Dělení desetinného čísla přirozeným (vždy beze zbytku) ---
function desDeleniPrirozenym() {
  const d = nahodneCislo(2, 9);
  const p = nahodneCislo(1, 2);
  let q;
  do { q = nahodneCislo(11, 999); } while (q % 10 === 0);
  return { text: desFmtT(q * d, p) + " : " + d + " =", vysledek: desFmt(q, p), siroka: true };
}

// --- Vykreslení písemných příkladů: umí čísla jako text a zarovná čárky ---
vytvorPisemne = function (p) {
  const blok = document.createElement("div");
  blok.className = "pisemne";
  const vyska = (p.mista || 1) * 1.6;

  const cislo = function (x, dopln) {
    let h = typeof x === "string" ? x : formatuj(x);
    for (let i = 0; i < (dopln || 0); i++) {
      h += '<span style="visibility:hidden">0</span>';   // neviditelná nula pro zarovnání čárek
    }
    return h;
  };

  blok.innerHTML =
    '<div class="radek"><span></span><span>' + cislo(p.a, p.dopln) + '</span></div>' +
    '<div class="radek"><span>' + p.znak + '</span><span>' + cislo(p.b, p.doplnB) + '</span></div>' +
    '<div class="misto-vysledku" style="height:' + vyska + 'em"></div>';
  return blok;
};

// --- Napojení na témata ---
Object.assign(generatory, {
  // 5. ročník
  "Porovnávání desetinných čísel": desPorovnani,
  "Zaokrouhlování desetinných čísel na celé": function () { return desZaokrouhleni(1, 0); },
  "Zaokrouhlování desetinných čísel na desetiny": function () { return desZaokrouhleni(2, 1); },
  "Násobení a dělení 10, 100, 1 000": desRady,
  "Sčítání a odčítání desetinných čísel zpaměti": function () { return desScitaniOdcitani(100); },
  "Písemné sčítání a odčítání desetinných čísel": function () { return desPisemneSmisene(100, 2); },

  // 6. ročník
  "Zaokrouhlování desetinných čísel na setiny": function () { return desZaokrouhleni(3, 2); },
  "Zaokrouhlování desetinných čísel na tisíciny": function () { return desZaokrouhleni(4, 3); },
  "Písemné sčítání a odčítání desetinných čísel (větší čísla)": function () { return desPisemneSmisene(1000, 3); },
  "Písemné násobení desetinného čísla přirozeným": desNasobeniPrirozenym,
  "Násobení desetinných čísel": desNasobeniDesetinnych,
  "Dělení desetinného čísla přirozeným": desDeleniPrirozenym
});

temata["5"] = temata["5"].map(function (n) {
  return n === "Zlomky a desetinná čísla" ? "Zlomky" : n;
});

temata["6"] = temata["6"].filter(function (n) {
  return n !== "Desetinná čísla a početní operace";
});

pridejTemata("5", [
  "Porovnávání desetinných čísel",
  "Zaokrouhlování desetinných čísel na celé",
  "Zaokrouhlování desetinných čísel na desetiny",
  "Násobení a dělení 10, 100, 1 000",
  "Sčítání a odčítání desetinných čísel zpaměti",
  "Písemné sčítání a odčítání desetinných čísel"
]);

pridejTemata("6", [
  "Zaokrouhlování desetinných čísel na setiny",
  "Zaokrouhlování desetinných čísel na tisíciny",
  "Písemné sčítání a odčítání desetinných čísel (větší čísla)",
  "Písemné násobení desetinného čísla přirozeným",
  "Násobení desetinných čísel",
  "Dělení desetinného čísla přirozeným"
]);

naplnTemata();
