// ---------- Obrázky (SVG) pro 1. ročník ----------
// Načítá se PO algebra9.js a PŘED souhrn.js. Používá: geoReg, nahodneCislo, vyber,
// slovniPodleTematu, slovniPodleZnamenka, vytvorRamecky.

const obBunka = 24;   // velikost jednoho políčka ve skupině

const obTvary = [
  { id: "kruh", gen: "kroužků" },
  { id: "ctverec", gen: "čtverečků" },
  { id: "trojuhelnik", gen: "trojúhelníčků" },
  { id: "hvezda", gen: "hvězdiček" },
  { id: "kosoctverec", gen: "kosočtverců" }
];

// ---------- Kreslení ----------

function obTvar(id, cx, cy, r, vypln) {
  const atr = ' stroke="#000" stroke-width="1.8" fill="' + vypln + '"';
  if (id === "kruh") {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + atr + '/>';
  }
  if (id === "ctverec") {
    return '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '"' + atr + '/>';
  }

  let body = [];
  if (id === "trojuhelnik") {
    body = [[cx, cy - r], [cx + r, cy + r], [cx - r, cy + r]];
  } else if (id === "kosoctverec") {
    body = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
  } else {
    for (let i = 0; i < 10; i++) {
      const uhel = -Math.PI / 2 + i * Math.PI / 5;
      const polomer = i % 2 === 0 ? r * 1.15 : r * 0.5;
      body.push([cx + polomer * Math.cos(uhel), cy + polomer * Math.sin(uhel)]);
    }
  }
  const body2 = body.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
  return '<polygon points="' + body2 + '"' + atr + '/>';
}

function obKriz(cx, cy, r) {
  const d = r + 2;
  return '<line x1="' + (cx - d) + '" y1="' + (cy - d) + '" x2="' + (cx + d) + '" y2="' + (cy + d) + '" stroke="#000" stroke-width="2.4"/>' +
         '<line x1="' + (cx - d) + '" y1="' + (cy + d) + '" x2="' + (cx + d) + '" y2="' + (cy - d) + '" stroke="#000" stroke-width="2.4"/>';
}

function obText(t, x, y, velikost) {
  return '<text x="' + x + '" y="' + y + '" font-size="' + (velikost || 24) + '" font-weight="700" text-anchor="middle" fill="#000" font-family="Arial, sans-serif">' + t + '</text>';
}

function obSvg(w, h, kod) {
  const W = w + 8, H = h + 8;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" ' +
    'style="width:100%;max-width:' + Math.round(W * 1.5) + 'px;height:auto;display:block;margin:0 auto">' +
    '<g transform="translate(4,4)">' + kod + '</g></svg>';
}

// Rozměry skupiny po pěti v řadě (po dvou řadách je malá mezera = desítka)
function obRozm(n) {
  const radku = Math.ceil(n / 5);
  return { w: Math.min(n, 5) * obBunka, h: radku * obBunka + (Math.ceil(radku / 2) - 1) * 6 };
}

// Skupina n tvarů; posledních "prekriznuto" je přeškrtnutých
function obSkupina(n, tvar, x, y, vypln, prekriznuto) {
  let kod = "";
  for (let i = 0; i < n; i++) {
    const sloupec = i % 5, rada = Math.floor(i / 5);
    const cx = x + sloupec * obBunka + obBunka / 2;
    const cy = y + rada * obBunka + Math.floor(rada / 2) * 6 + obBunka / 2;
    kod += obTvar(tvar, cx, cy, 9, vypln);
    if (i >= n - (prekriznuto || 0)) kod += obKriz(cx, cy, 9);
  }
  return kod;
}

// Jedna řada tvarů vedle sebe (menší políčka)
function obRada(n, tvar, y, vypln) {
  let kod = "";
  for (let i = 0; i < n; i++) {
    kod += obTvar(tvar, i * 20 + 10, y + 10, 8, vypln);
  }
  return kod;
}

function obDvaTvary() {
  const a = vyber(obTvary);
  let b;
  do { b = vyber(obTvary); } while (b.id === a.id);
  return [a, b];
}

// ---------- Počítání ----------

function obPocitani(max) {
  const n = nahodneCislo(1, max);
  const t = vyber(obTvary);
  const r = obRozm(n);
  return {
    text: "Kolik jich je?",
    vysledek: n,
    obrazek: obSvg(r.w, r.h, obSkupina(n, t.id, 0, 0, "#fff", 0))
  };
}

// ---------- Sčítání ----------

function obScitani(max) {
  const a = nahodneCislo(1, max - 1), b = nahodneCislo(1, max - a);
  const t = obDvaTvary();
  const ra = obRozm(a), rb = obRozm(b);
  const H = Math.max(ra.h, rb.h);
  const xB = ra.w + 36;

  const kod = obSkupina(a, t[0].id, 0, (H - ra.h) / 2, "#fff", 0) +
              obText("+", ra.w + 18, H / 2 + 8, 26) +
              obSkupina(b, t[1].id, xB, (H - rb.h) / 2, "#bdbdbd", 0);
  const obrazek = obSvg(xB + rb.w, H, kod);

  if (Math.random() < 0.6) {
    return { text: a + " + " + b + " =", vysledek: a + b, obrazek: obrazek };
  }
  return { text: "Příklad:", vysledek: a + " + " + b + " = " + (a + b), siroka: true, obrazek: obrazek };
}

// ---------- Odčítání ----------
function obOdcitani(max) {
  const a = nahodneCislo(2, max), b = nahodneCislo(1, a - 1);
  const t = vyber(obTvary);
  const r = obRozm(a);
  // všechny tvary jsou čisté, dítě si samo přeškrtne b z nich
  const obrazek = obSvg(r.w, r.h, obSkupina(a, t.id, 0, 0, "#fff", 0));
  return { text: a + " − " + b + " =", vysledek: a - b, obrazek: obrazek };
}
function obScitaniOdcitani(max) {
  return Math.random() < 0.5 ? obScitani(max) : obOdcitani(max);
}
// ---------- O kolik víc / méně ----------

function obVicMin() {
  const t = obDvaTvary();
  const a = nahodneCislo(2, 10);
  let b;
  do { b = nahodneCislo(1, 10); } while (b === a);

  const kod = obRada(a, t[0].id, 0, "#fff") + obRada(b, t[1].id, 28, "#bdbdbd");
  const obrazek = obSvg(200, 48, kod);

  const velka = a > b ? t[0] : t[1];
  const mala = a > b ? t[1] : t[0];
  const text = Math.random() < 0.5
    ? "O kolik je víc\n" + velka.gen + " než " + mala.gen + "?"
    : "O kolik je méně\n" + mala.gen + " než " + velka.gen + "?";

  return { text: text, vysledek: Math.abs(a - b), obrazek: obrazek };
}

// ---------- Porovnávání skupin ----------

function obPorovnani() {
  const a = nahodneCislo(1, 10);
  const b = Math.random() < 0.15 ? a : nahodneCislo(1, 10);
  const t = vyber(obTvary);
  const ra = obRozm(a), rb = obRozm(b);
  const H = Math.max(ra.h, rb.h, 28);

  const kod = obSkupina(a, t.id, 0, 0, "#fff", 0) +
              '<rect x="126" y="' + (H / 2 - 14) + '" width="28" height="28" fill="#fff" stroke="#000" stroke-width="2"/>' +
              obSkupina(b, t.id, 160, 0, "#fff", 0);

  return {
    text: "obrázky □",
    vysledek: a < b ? "<" : a > b ? ">" : "=",
    bezTextu: true,
    obrazek: obSvg(280, H, kod)
  };
}

// ---------- Desítkový rámeček ----------

function obRamecek10(x, y, pocet) {
  let kod = '<rect x="' + x + '" y="' + y + '" width="110" height="44" fill="#fff" stroke="#000" stroke-width="2"/>';
  kod += '<line x1="' + x + '" y1="' + (y + 22) + '" x2="' + (x + 110) + '" y2="' + (y + 22) + '" stroke="#000" stroke-width="1.5"/>';
  for (let i = 1; i < 5; i++) {
    kod += '<line x1="' + (x + i * 22) + '" y1="' + y + '" x2="' + (x + i * 22) + '" y2="' + (y + 44) + '" stroke="#000" stroke-width="1.5"/>';
  }
  for (let i = 0; i < pocet; i++) {
    const cx = x + (i % 5) * 22 + 11, cy = y + Math.floor(i / 5) * 22 + 11;
    kod += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#000"/>';
  }
  return kod;
}

function obDesetinny() {
  const druh = nahodneCislo(1, 3);
  let n, text, v;

  if (druh === 1) { n = nahodneCislo(1, 20); text = "Kolik je teček?"; v = n; }
  else if (druh === 2) { n = nahodneCislo(1, 9); text = "Kolik teček chybí\ndo 10?"; v = 10 - n; }
  else { n = nahodneCislo(11, 19); text = "Kolik teček chybí\ndo 20?"; v = 20 - n; }

  const ramecku = n > 10 ? 2 : 1;
  let kod = "";
  for (let k = 0; k < ramecku; k++) {
    kod += obRamecek10(k * 124, 0, Math.min(10, n - 10 * k));
  }
  return { text: text, vysledek: v, obrazek: obSvg(ramecku === 2 ? 234 : 110, 44, kod) };
}

function obMix() {
  return vyber([
    function () { return obPocitani(10); },
    function () { return obScitani(10); },
    function () { return obOdcitani(10); },
    obVicMin,
    obPorovnani,
    obDesetinny
  ])();
}

// ---------- Vložení obrázku do rámečku ----------

const obPuvodniRamecky = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = obPuvodniRamecky(polozky, jeReseni);
  if (jeReseni) return mrizka;

  const ramecky = mrizka.querySelectorAll(".ramecek");
  polozky.forEach(function (p, i) {
    const r = ramecky[i];
    if (!p.obrazek || !r) return;

    r.classList.add("ramecek-vicerad", "ramecek-obrazek");

    const misto = document.createElement("div");
    misto.className = "obrazek";
    misto.innerHTML = p.obrazek;
    const cislo = r.querySelector(".cislo");
    r.insertBefore(misto, cislo ? cislo.nextSibling : r.firstChild);

    if (p.bezTextu) {
      const radek = r.querySelector(".radek-odpovedi");
      if (radek) radek.remove();
    }
  });
  return mrizka;
};

// ---------- Napojení na témata ----------

const obPokynSpocitej = "Spočítej obrázky a doplň příklad.";

geoReg("1", "Počítání předmětů do 10", function () { return obPocitani(10); }, "Spočítej a napiš, kolik jich je.");
geoReg("1", "Počítání předmětů do 20", function () { return obPocitani(20); }, "Spočítej a napiš, kolik jich je.");
geoReg("1", "Sčítání do 10 s obrázky", function () { return obScitani(10); }, obPokynSpocitej);
geoReg("1", "Odčítání do 10 s obrázky", function () { return obOdcitani(10); }, "Přeškrtnuté obrázky se odečítají. Doplň příklad.");
geoReg("1", "Sčítání a odčítání do 10 s obrázky", function () { return obScitaniOdcitani(10); }, "Podle obrázku doplň příklad. Přeškrtnuté obrázky se odečítají.");
geoReg("1", "Sčítání do 20 s obrázky", function () { return obScitani(20); }, obPokynSpocitej);
geoReg("1", "Odčítání do 20 s obrázky", function () { return obOdcitani(20); }, "Přeškrtnuté obrázky se odečítají. Doplň příklad.");
geoReg("1", "Sčítání a odčítání do 20 s obrázky", function () { return obScitaniOdcitani(20); }, "Podle obrázku doplň příklad. Přeškrtnuté obrázky se odečítají.");
geoReg("1", "O kolik je víc nebo méně (obrázky)", obVicMin, "Spočítej a odpověz na otázku.");
geoReg("1", "Porovnávání skupin (obrázky)", obPorovnani, "Spočítej a doplň znaménko <, > nebo =.");
geoReg("1", "Desítkový rámeček do 20", obDesetinny, "Podívej se na rámeček s tečkami a odpověz.");
geoReg("1", "Počítání s obrázky dohromady", obMix, "Podívej se na obrázek a vypočítej nebo odpověz.");

// Slovní úlohy u sčítání a odčítání s obrázky
slovniPodleTematu["Sčítání do 10 s obrázky"] = function () { return slovniPodleZnamenka("+", 10, 1); };
slovniPodleTematu["Odčítání do 10 s obrázky"] = function () { return slovniPodleZnamenka("−", 10, 1); };
slovniPodleTematu["Sčítání a odčítání do 10 s obrázky"] = function () { return slovniScitaniOdcitaniVice(10); };
slovniPodleTematu["Sčítání do 20 s obrázky"] = function () { return slovniPodleZnamenka("+", 20, 1); };
slovniPodleTematu["Odčítání do 20 s obrázky"] = function () { return slovniPodleZnamenka("−", 20, 1); };
slovniPodleTematu["Sčítání a odčítání do 20 s obrázky"] = function () { return slovniScitaniOdcitaniVice(20); };
// Nové pokyny k odčítání: děti škrtají samy
const obPokynOdcitani = "Přeškrtni tolik obrázků, kolik odčítáš, a vypočítej.";
window.pokynyGeometrie["Odčítání do 10 s obrázky"] = obPokynOdcitani;
window.pokynyGeometrie["Odčítání do 20 s obrázky"] = obPokynOdcitani;
window.pokynyGeometrie["Sčítání a odčítání do 10 s obrázky"] = "Spočítej obrázky. U odčítání nejdřív přeškrtni, kolik odčítáš.";
window.pokynyGeometrie["Sčítání a odčítání do 20 s obrázky"] = "Spočítej obrázky. U odčítání nejdřív přeškrtni, kolik odčítáš.";
window.pokynyGeometrie["Počítání s obrázky dohromady"] = "Podívej se na obrázek a vypočítej nebo odpověz. U odčítání nejdřív přeškrtni, kolik odčítáš.";
naplnTemata();
