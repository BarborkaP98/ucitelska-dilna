// ---------- 5. ročník: početní operace ----------
// Načítá se PO script.js a slovni-ulohy.js. Přidává generátory a přepisuje seznam témat 5. ročníku.

// --- Pořadí operací bez závorek ---
function poradiBezZavorek() {
  const druh = nahodneCislo(1, 7);
  let text, v;

  if (druh === 1) {
    const a = nahodneCislo(2, 60), b = nahodneCislo(2, 9), c = nahodneCislo(2, 9);
    text = a + " + " + b + " · " + c; v = a + b * c;
  } else if (druh === 2) {
    const b = nahodneCislo(2, 9), c = nahodneCislo(2, 9);
    const a = b * c + nahodneCislo(1, 40);
    text = a + " − " + b + " · " + c; v = a - b * c;
  } else if (druh === 3) {
    const a = nahodneCislo(2, 9), b = nahodneCislo(3, 12), c = nahodneCislo(2, 50);
    text = a + " · " + b + " + " + c; v = a * b + c;
  } else if (druh === 4) {
    const a = nahodneCislo(3, 12), b = nahodneCislo(3, 12);
    const c = nahodneCislo(1, Math.min(50, a * b - 1));
    text = a + " · " + b + " − " + c; v = a * b - c;
  } else if (druh === 5) {
    const c = nahodneCislo(2, 9), k = nahodneCislo(2, 12), a = nahodneCislo(2, 60);
    text = a + " + " + (c * k) + " : " + c; v = a + k;
  } else if (druh === 6) {
    const c = nahodneCislo(2, 9), k = nahodneCislo(2, 12);
    const a = k + nahodneCislo(1, 50);
    text = a + " − " + (c * k) + " : " + c; v = a - k;
  } else {
    const b = nahodneCislo(2, 9), k = nahodneCislo(2, 12), c = nahodneCislo(2, 50);
    text = (b * k) + " : " + b + " + " + c; v = k + c;
  }
  return { text: text + " =", vysledek: v };
}

// --- Pořadí operací se závorkami ---
function poradiSeZavorkami() {
  const druh = nahodneCislo(1, 8);
  let text, v;

  if (druh === 1) {
    const a = nahodneCislo(2, 40), b = nahodneCislo(2, 40), c = nahodneCislo(2, 9);
    text = "(" + a + " + " + b + ") · " + c; v = (a + b) * c;
  } else if (druh === 2) {
    const b = nahodneCislo(2, 40), a = b + nahodneCislo(2, 40), c = nahodneCislo(2, 9);
    text = "(" + a + " − " + b + ") · " + c; v = (a - b) * c;
  } else if (druh === 3) {
    const c = nahodneCislo(2, 9), k = nahodneCislo(2, 12), s = c * k;
    const a = nahodneCislo(1, s - 1), b = s - a;
    text = "(" + a + " + " + b + ") : " + c; v = k;
  } else if (druh === 4) {
    const c = nahodneCislo(2, 9), k = nahodneCislo(2, 12);
    const b = nahodneCislo(2, 40), a = b + c * k;
    text = "(" + a + " − " + b + ") : " + c; v = k;
  } else if (druh === 5) {
    const a = nahodneCislo(2, 9), b = nahodneCislo(2, 30), c = nahodneCislo(2, 30);
    text = a + " · (" + b + " + " + c + ")"; v = a * (b + c);
  } else if (druh === 6) {
    const c = nahodneCislo(2, 30), b = c + nahodneCislo(2, 30), a = nahodneCislo(2, 9);
    text = a + " · (" + b + " − " + c + ")"; v = a * (b - c);
  } else if (druh === 7) {
    const b = nahodneCislo(1, 9), c = nahodneCislo(1, 9), s = b + c;
    const k = nahodneCislo(2, 12);
    text = (s * k) + " : (" + b + " + " + c + ")"; v = k;
  } else {
    const a = nahodneCislo(2, 15), b = nahodneCislo(2, 15);
    const d = nahodneCislo(1, 9), c = d + nahodneCislo(1, 9);
    text = "(" + a + " + " + b + ") · (" + c + " − " + d + ")"; v = (a + b) * (c - d);
  }
  return { text: text + " =", vysledek: v };
}

function poradiDohromady() {
  return Math.random() < 0.5 ? poradiBezZavorek() : poradiSeZavorkami();
}

// --- Písemné násobení ---
function pisemneNasobeniVetsi(aMin, aMax, bMin, bMax, mista) {
  const a = nahodneCislo(aMin, aMax);
  const b = nahodneCislo(bMin, bMax);
  return {
    text: formatuj(a) + " · " + b + " =",
    vysledek: formatuj(a * b),
    pisemne: { a: a, b: b, znak: "·", mista: mista }
  };
}

// --- Čísla nad milion ---
function ciselnyOborVelky() {
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const a = nahodneCislo(1000000, 99999999);
    let b = Math.random() < 0.5 ? nahodneCislo(1000000, 99999999) : a + nahodneCislo(-20000, 20000);
    if (b < 1000000) b = a + 1000;
    let znak = "=";
    if (a < b) znak = "<";
    if (a > b) znak = ">";
    return { text: formatuj(a) + " □ " + formatuj(b), vysledek: znak };
  }

  if (druh === 2) {
    const a = nahodneCislo(1000001, 99999998);
    if (Math.random() < 0.5) {
      return { text: "Před " + formatuj(a) + ":", vysledek: formatuj(a - 1), siroka: true };
    }
    return { text: "Po " + formatuj(a) + ":", vysledek: formatuj(a + 1), siroka: true };
  }

  const rady = [10000000, 1000000, 100000, 10000, 1000, 100];
  const vybrane = [];
  while (vybrane.length < 3) {
    const rad = rady[nahodneCislo(0, rady.length - 1)];
    if (!vybrane.includes(rad)) vybrane.push(rad);
  }
  vybrane.sort(function (x, y) { return y - x; });

  let soucet = 0;
  const casti = vybrane.map(function (rad) {
    const hodnota = nahodneCislo(1, 9) * rad;
    soucet += hodnota;
    return formatuj(hodnota);
  });
  return {
    text: casti[0] + "\n+ " + casti[1] + "\n+ " + casti[2] + " =",
    vysledek: formatuj(soucet),
    siroka: true
  };
}

// --- Zaokrouhlování na větší řády ---
function zaokrouhleniVelke(rad, max) {
  let a;
  do {
    a = nahodneCislo(rad + 1, max);
  } while (a % rad === 0);
  return { text: formatuj(a) + " ≈", vysledek: formatuj(Math.round(a / rad) * rad), siroka: true };
}

// --- Napojení na témata ---
Object.assign(generatory, {
  "Přirozená čísla nad milion": ciselnyOborVelky,
  "Zaokrouhlování na desetitisíce": function () { return zaokrouhleniVelke(10000, 999999); },
  "Zaokrouhlování na statisíce": function () { return zaokrouhleniVelke(100000, 9999999); },
  "Písemné násobení čtyřmístného čísla dvojmístným": function () { return pisemneNasobeniVetsi(1000, 9999, 11, 99, 3); },
  "Písemné násobení trojmístným číslem": function () { return pisemneNasobeniVetsi(100, 999, 101, 999, 4); },
  "Pořadí operací bez závorek": poradiBezZavorek,
  "Pořadí operací se závorkami": poradiSeZavorkami,
  "Pořadí operací dohromady": poradiDohromady
});

// Nový seznam témat pro 5. ročník (nahrazuje ten ze script.js)
temata["5"] = [
  "Přirozená čísla nad milion",
  "Zaokrouhlování na desetitisíce",
  "Zaokrouhlování na statisíce",
  "Písemné násobení čtyřmístného čísla dvojmístným",
  "Písemné násobení trojmístným číslem",
  "Písemné dělení dvojmístným číslem",
  "Písemné dělení trojmístným číslem",
  "Pořadí operací bez závorek",
  "Pořadí operací se závorkami",
  "Pořadí operací dohromady",
  "Jednotky a jejich převody",
  "Obvod čtverce, obdélníku a trojúhelníku",
  "Obsah čtverce a obdélníku (různé jednotky)",
  "Obvod a obsah čtverce a obdélníku dohromady",
  "Obvod a obsah: výpočet strany",
  "Zlomky a desetinná čísla",
  "Slovní úlohy a praktické využití matematiky",
  "Geometrické konstrukce a souměrnost"
];

naplnTemata();
