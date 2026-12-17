// ---------- Složené zlomky (7. ročník) a delší příklady s absolutní hodnotou (8. ročník) ----------
// Načítá se PO telesa.js a PŘED souhrn.js.
// Používá: geoReg, a8Nsd, zlTvar, vyber, nahodneCislo, formatuj, temata, naplnTemata.

// ---------- Přesný počet se zlomky ----------

function zsR(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = a8Nsd(n, d) || 1;
  return { n: n / g, d: d / g };
}
function zsPlus(a, b) { return zsR(a.n * b.d + b.n * a.d, a.d * b.d); }
function zsMinus(a, b) { return zsR(a.n * b.d - b.n * a.d, a.d * b.d); }
function zsKrat(a, b) { return zsR(a.n * b.n, a.d * b.d); }
function zsDel(a, b) { return zsR(a.n * b.d, a.d * b.n); }

function zsNenul(lo, hi) {
  let x;
  do { x = nahodneCislo(lo, hi); } while (x === 0);
  return x;
}

// ---------- Složené zlomky ----------
// Uvnitř složeného zlomku se zlomková čára píše jako ∕ (ta se kreslí až při zobrazení)

function zsZ(c, d) { return d === 1 ? String(c) : c + "∕" + d; }
function zsSm(w, c, d) { return w + " " + c + "∕" + d; }
function zsSlozeny(cit, jm) { return "⟪" + cit + "‖" + jm + "⟫"; }

function zsPriklad(cit, jm, v) {
  return { text: zsSlozeny(cit, jm) + " =", vysledek: zlTvar(v.n, v.d), mistoPod: 3, siroka: true };
}

// Vlastní zlomek [čitatel, jmenovatel]
function zsProper(maxB) {
  const b = nahodneCislo(2, maxB);
  return [nahodneCislo(1, b - 1), b];
}

function zsZaklad() {
  for (let t = 0; t < 500; t++) {
    const x = zsProper(9), y = zsProper(9);
    const v = zsDel(zsR(x[0], x[1]), zsR(y[0], y[1]));
    if (v.n > 60 || v.d > 60) continue;
    return zsPriklad(zsZ(x[0], x[1]), zsZ(y[0], y[1]), v);
  }
  return zsPriklad(zsZ(2, 3), zsZ(4, 5), zsR(5, 6));
}

function zsCele() {
  const n = nahodneCislo(2, 12), x = zsProper(9);
  if (Math.random() < 0.5) {
    return zsPriklad(String(n), zsZ(x[0], x[1]), zsDel(zsR(n, 1), zsR(x[0], x[1])));
  }
  return zsPriklad(zsZ(x[0], x[1]), String(n), zsDel(zsR(x[0], x[1]), zsR(n, 1)));
}

function zsSoucet() {
  for (let t = 0; t < 500; t++) {
    const x = zsProper(6), y = zsProper(6), z = zsProper(6);
    const plus = Math.random() < 0.5;
    const s = plus ? zsPlus(zsR(x[0], x[1]), zsR(y[0], y[1])) : zsMinus(zsR(x[0], x[1]), zsR(y[0], y[1]));
    if (s.n <= 0) continue;

    const sT = zsZ(x[0], x[1]) + (plus ? " + " : " − ") + zsZ(y[0], y[1]);
    const f = zsR(z[0], z[1]);
    const druh = nahodneCislo(1, 3);
    let cit, jm, v;

    if (druh === 1) { cit = sT; jm = zsZ(z[0], z[1]); v = zsDel(s, f); }
    else if (druh === 2) { cit = zsZ(z[0], z[1]); jm = sT; v = zsDel(f, s); }
    else { cit = "1"; jm = sT; v = zsDel(zsR(1, 1), s); }

    if (v.n > 80 || v.d > 80) continue;
    return zsPriklad(cit, jm, v);
  }
  return zsPriklad("1", "1∕2 + 1∕3", zsR(6, 5));
}

function zsSmisena() {
  for (let t = 0; t < 500; t++) {
    const b = nahodneCislo(2, 6), a = nahodneCislo(1, b - 1), w = nahodneCislo(1, 4);
    const sm = zsR(w * b + a, b), smT = zsSm(w, a, b);
    const y = zsProper(6), yr = zsR(y[0], y[1]);
    const druh = nahodneCislo(1, 3);
    let cit, jm, v;

    if (druh === 1) { cit = smT; jm = zsZ(y[0], y[1]); v = zsDel(sm, yr); }
    else if (druh === 2) { cit = zsZ(y[0], y[1]); jm = smT; v = zsDel(yr, sm); }
    else { const n = nahodneCislo(2, 9); cit = smT; jm = String(n); v = zsDel(sm, zsR(n, 1)); }

    if (v.n > 80 || v.d > 80) continue;
    return zsPriklad(cit, jm, v);
  }
  return zsPriklad(zsSm(1, 1, 2), zsZ(3, 4), zsR(2, 1));
}

function zsVse() {
  return vyber([zsZaklad, zsCele, zsSoucet, zsSmisena])();
}

// ---------- Vykreslení složeného zlomku ----------

const zsStyl = document.createElement("style");
zsStyl.textContent =
  ".zl-slozeny{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .3em;line-height:1.2}" +
  ".zs-cit{border-bottom:2px solid currentColor;padding:.1em .35em .2em}" +
  ".zs-jm{padding:.2em .35em 0}" +
  ".zl-slozeny .zlomek{font-size:.9em;margin:0 .1em}";
document.head.appendChild(zsStyl);

// Text s jednoduchými zlomky (n∕d, w n∕d) -> zlomky pod sebou
function zsVnitrek(text, cil) {
  const re = /(?:(\d+) )?(\d+)∕(\d+)/g;
  let posledni = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > posledni) cil.appendChild(document.createTextNode(text.slice(posledni, m.index)));

    if (m[1]) {
      const cele = document.createElement("span");
      cele.className = "zl-cele";
      cele.textContent = m[1];
      cil.appendChild(cele);
    }

    const z = document.createElement("span");
    z.className = "zlomek";
    const c = document.createElement("span");
    c.className = "zl-cit";
    c.textContent = m[2];
    const j = document.createElement("span");
    j.className = "zl-jm";
    j.textContent = m[3];
    z.appendChild(c);
    z.appendChild(j);
    cil.appendChild(z);

    posledni = m.index + m[0].length;
  }
  if (posledni < text.length) cil.appendChild(document.createTextNode(text.slice(posledni)));
}

function zsPrevedSlozene(uzel) {
  const walker = document.createTreeWalker(uzel, NodeFilter.SHOW_TEXT);
  const uzly = [];
  while (walker.nextNode()) uzly.push(walker.currentNode);

  const re = /⟪([^‖⟫]*)‖([^⟫]*)⟫/g;

  uzly.forEach(function (t) {
    const s = t.nodeValue;
    if (s.indexOf("⟪") === -1) return;

    const frag = document.createDocumentFragment();
    let posledni = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(s)) !== null) {
      if (m.index > posledni) frag.appendChild(document.createTextNode(s.slice(posledni, m.index)));

      const z = document.createElement("span");
      z.className = "zl-slozeny";
      const cit = document.createElement("span");
      cit.className = "zs-cit";
      zsVnitrek(m[1], cit);
      const jm = document.createElement("span");
      jm.className = "zs-jm";
      zsVnitrek(m[2], jm);
      z.appendChild(cit);
      z.appendChild(jm);
      frag.appendChild(z);

      posledni = m.index + m[0].length;
    }
    if (posledni < s.length) frag.appendChild(document.createTextNode(s.slice(posledni)));
    t.parentNode.replaceChild(frag, t);
  });
}

const zsPuvodniRamecky = vytvorRamecky;
vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = zsPuvodniRamecky(polozky, jeReseni);
  mrizka.querySelectorAll(".ramecek").forEach(zsPrevedSlozene);
  return mrizka;
};

// ---------- 8. ročník: absolutní hodnota a závorky ----------

function zsDes(t) {
  const a = Math.abs(t), c = Math.floor(a / 10), z = a % 10;
  return (t < 0 ? "−" : "") + formatuj(c) + (z ? "," + z : "");
}

const zsRezimy = {
  cela: {
    nova: function () { return zsR(zsNenul(-40, 40), 1); },
    txt: function (v) { return (v.n < 0 ? "−" : "") + formatuj(Math.abs(v.n)); },
    ok: function (v) { return v.d === 1 && Math.abs(v.n) <= 1000; },
    vysl: function (v) { return (v.n < 0 ? "−" : "") + formatuj(Math.abs(v.n)); }
  },
  des: {
    nova: function () {
      let x;
      do { x = zsNenul(-99, 99); } while (x % 10 === 0);
      return zsR(x, 10);
    },
    txt: function (v) { return zsDes(v.n * 10 / v.d); },
    ok: function (v) { return 10 % v.d === 0 && Math.abs(v.n / v.d) <= 300; },
    vysl: function (v) { return zsDes(v.n * 10 / v.d); }
  },
  zl: {
    nova: function () {
      const b = vyber([2, 3, 4, 5, 6, 8]), a = nahodneCislo(1, b - 1);
      return zsR(Math.random() < 0.5 ? -a : a, b);
    },
    txt: function (v) { return (v.n < 0 ? "−" : "") + Math.abs(v.n) + "/" + v.d; },
    ok: function (v) { return v.d <= 60 && Math.abs(v.n / v.d) <= 25; },
    vysl: function (v) { return v.n === 0 ? "0" : (v.n < 0 ? "−" : "") + zlTvar(Math.abs(v.n), v.d); }
  }
};

function zsLeaf(v, r) { return { t: r.txt(v), v: v, lneg: v.n < 0 }; }

// Záporné číslo za operací je vždy v závorce (dvě znaménka vedle sebe se nepíšou)
function zsOp(op, A, B) {
  const v = op === "+" ? zsPlus(A.v, B.v) : op === "−" ? zsMinus(A.v, B.v) : zsKrat(A.v, B.v);
  return { t: A.t + " " + op + " " + (B.lneg ? "(" + B.t + ")" : B.t), v: v, lneg: false };
}
function zsPar(A) { return { t: "(" + A.t + ")", v: A.v, lneg: false }; }
function zsBrk(A) { return { t: "[" + A.t + "]", v: A.v, lneg: false }; }
function zsAbs(A) { return { t: "|" + A.t + "|", v: { n: Math.abs(A.v.n), d: A.v.d }, lneg: false }; }

// L = nové číslo, M = malý násobitel (2 až 5)
const zsSablony = [
  function (L, M) { return zsOp("−", zsAbs(zsOp("+", L(), L())), zsPar(zsOp("−", L(), L()))); },
  function (L, M) { return zsOp("·", zsPar(zsOp("−", L(), zsAbs(L()))), M()); },
  function (L, M) { return zsOp("−", zsAbs(L()), zsOp("·", zsAbs(zsOp("−", L(), L())), M())); },
  function (L, M) { return zsOp("−", zsBrk(zsOp("+", L(), zsPar(zsOp("−", L(), L())))), zsAbs(L())); },
  function (L, M) { return zsAbs(zsOp("+", zsOp("·", zsPar(zsOp("−", L(), L())), M()), L())); },
  function (L, M) { return zsOp("−", L(), zsBrk(zsOp("−", L(), zsPar(zsOp("+", L(), zsAbs(L())))))); },
  function (L, M) { return zsOp("−", zsOp("+", zsAbs(zsOp("−", L(), L())), zsAbs(zsOp("+", L(), L()))), L()); },
  function (L, M) { return zsOp("−", zsAbs(zsOp("·", zsPar(zsOp("+", L(), L())), M())), zsBrk(zsOp("+", L(), zsAbs(L())))); },
  function (L, M) { return zsOp("+", zsBrk(zsOp("−", zsPar(zsOp("+", L(), L())), zsAbs(zsOp("−", L(), L())))), zsOp("·", M(), zsPar(zsOp("−", L(), L())))); }
];

function zsDlouhy(rezim) {
  if (rezim === "dohromady") rezim = vyber(["cela", "des", "zl"]);
  const r = zsRezimy[rezim];
  const L = function () { return zsLeaf(r.nova(), r); };
  const M = function () { const m = nahodneCislo(2, 5); return { t: String(m), v: zsR(m, 1), lneg: false }; };

  for (let t = 0; t < 800; t++) {
    const uzel = vyber(zsSablony)(L, M);
    if (!r.ok(uzel.v)) continue;
    return { text: uzel.t + " =", vysledek: r.vysl(uzel.v), mistoPod: 4, celaSirka: true, siroka: true };
  }
  return { text: "|−3 + 5| − (2 − 6) =", vysledek: "6", mistoPod: 4, celaSirka: true, siroka: true };
}

// ---------- Napojení na témata ----------

function zsZaradPo(rocnikKlic, nazvy, po) {
  const s = temata[rocnikKlic];
  nazvy.forEach(function (n) {
    const i = s.indexOf(n);
    if (i !== -1) s.splice(i, 1);
  });
  const p = s.indexOf(po);
  Array.prototype.splice.apply(s, [p === -1 ? s.length : p + 1, 0].concat(nazvy));
}

const zsPokyn = "Vypočítej. Výsledek zapiš v základním tvaru.";

geoReg("7", "Složené zlomky: zlomek ve zlomku", zsZaklad, zsPokyn);
geoReg("7", "Složené zlomky: celé číslo a zlomek", zsCele, zsPokyn);
geoReg("7", "Složené zlomky: součet a rozdíl", zsSoucet, zsPokyn);
geoReg("7", "Složené zlomky: smíšená čísla", zsSmisena, zsPokyn);
geoReg("7", "Složené zlomky", zsVse, zsPokyn);

zsZaradPo("7", [
  "Složené zlomky: zlomek ve zlomku",
  "Složené zlomky: celé číslo a zlomek",
  "Složené zlomky: součet a rozdíl",
  "Složené zlomky: smíšená čísla",
  "Složené zlomky"
], "Zlomky a početní operace s nimi");

geoReg("8", "Racionální čísla: absolutní hodnota a závorky (celá čísla)", function () { return zsDlouhy("cela"); }, "Vypočítej.");
geoReg("8", "Racionální čísla: absolutní hodnota a závorky (desetinná čísla)", function () { return zsDlouhy("des"); }, "Vypočítej.");
geoReg("8", "Racionální čísla: absolutní hodnota a závorky (zlomky)", function () { return zsDlouhy("zl"); }, "Vypočítej. Výsledek zapiš v základním tvaru.");
geoReg("8", "Racionální čísla: absolutní hodnota a závorky (dohromady)", function () { return zsDlouhy("dohromady"); }, "Vypočítej.");

zsZaradPo("8", [
  "Racionální čísla: absolutní hodnota a závorky (celá čísla)",
  "Racionální čísla: absolutní hodnota a závorky (desetinná čísla)",
  "Racionální čísla: absolutní hodnota a závorky (zlomky)",
  "Racionální čísla: absolutní hodnota a závorky (dohromady)"
], "Racionální čísla dohromady");

naplnTemata();
