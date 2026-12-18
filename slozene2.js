// ---------- Složitější složené zlomky a název S_pl ----------
// Načítá se PO slozene-zlomky.js a PŘED souhrn.js.
// Používá: geoReg, zsR, zsPlus, zsMinus, zsKrat, zsDel, zsZ, zsSm, zsProper, zsVnitrek, zsZaradPo,
//          zlTvar, vyber, nahodneCislo, generatory, temata, naplnTemata.
// Zápis vnořených zlomků: «čitatel¦jmenovatel»

// ---------- Části výrazů ----------

function zxLeaf(maxB) {
  const x = zsProper(maxB);
  return { t: zsZ(x[0], x[1]), v: zsR(x[0], x[1]), typ: "l" };
}

function zxSum(maxB) {
  for (let t = 0; t < 300; t++) {
    const x = zsProper(maxB), y = zsProper(maxB), plus = Math.random() < 0.5;
    const a = zsR(x[0], x[1]), b = zsR(y[0], y[1]);
    const v = plus ? zsPlus(a, b) : zsMinus(a, b);
    if (v.n > 0) {
      return { t: zsZ(x[0], x[1]) + (plus ? " + " : " − ") + zsZ(y[0], y[1]), v: v, typ: "s" };
    }
  }
  return { t: "1∕2 + 1∕3", v: zsR(5, 6), typ: "s" };
}

function zxProd(maxB) {
  const x = zsProper(maxB), y = zsProper(maxB);
  return {
    t: zsZ(x[0], x[1]) + " · " + zsZ(y[0], y[1]),
    v: zsKrat(zsR(x[0], x[1]), zsR(y[0], y[1])),
    typ: "p"
  };
}

function zxMix() {
  const b = nahodneCislo(2, 5), a = nahodneCislo(1, b - 1), w = nahodneCislo(1, 3);
  return { t: zsSm(w, a, b), v: zsR(w * b + a, b), typ: "m" };
}

function zxVyber() {
  return vyber([
    function () { return zxLeaf(6); },
    function () { return zxSum(6); },
    function () { return zxProd(5); },
    zxMix
  ])();
}

function zxPriklad(text, v) {
  return {
    text: text + " =",
    vysledek: zlTvar(v.n, v.d),
    mistoPod: 4,
    celaSirka: true,
    siroka: true
  };
}

function zxMeze(v, m) { return v.n > 0 && v.n <= m && v.d <= m; }

// ---------- Typy příkladů ----------

// Složený zlomek, kde je v čitateli i jmenovateli výraz
function zxDvoj() {
  for (let t = 0; t < 800; t++) {
    const c = zxVyber(), j = zxVyber();
    if (c.typ === "l" && j.typ === "l") continue;
    const v = zsDel(c.v, j.v);
    if (!zxMeze(v, 150)) continue;
    return zxPriklad("«" + c.t + "¦" + j.t + "»", v);
  }
  return zxPriklad("«1∕2 + 1∕3¦3∕4 − 1∕6»", zsR(10, 7));
}

// Složený zlomek je sám v čitateli nebo ve jmenovateli
function zxVnorene() {
  for (let t = 0; t < 800; t++) {
    const A = zxVyber(), B = zxVyber(), C = zxVyber();
    const vnitrni = zsDel(A.v, B.v);
    if (!zxMeze(vnitrni, 60)) continue;
    const nahore = Math.random() < 0.5;
    const v = nahore ? zsDel(vnitrni, C.v) : zsDel(C.v, vnitrni);
    if (!zxMeze(v, 150)) continue;
    const vnitrniT = "«" + A.t + "¦" + B.t + "»";
    return zxPriklad(nahore ? "«" + vnitrniT + "¦" + C.t + "»" : "«" + C.t + "¦" + vnitrniT + "»", v);
  }
  return zxPriklad("««2∕3¦4∕5»¦3∕10»", zsR(25, 9));
}

// Dva složené zlomky vedle sebe
function zxDvaSlozene() {
  function cast() {
    const c = vyber([function () { return zxLeaf(6); }, function () { return zxSum(6); }])();
    const j = zxLeaf(6);
    return { t: "«" + c.t + "¦" + j.t + "»", v: zsDel(c.v, j.v) };
  }
  for (let t = 0; t < 800; t++) {
    const L = cast(), R = cast();
    const op = vyber(["+", "−", "·", ":"]);
    let v;
    if (op === "+") v = zsPlus(L.v, R.v);
    else if (op === "−") v = zsMinus(L.v, R.v);
    else if (op === "·") v = zsKrat(L.v, R.v);
    else v = zsDel(L.v, R.v);
    if (!zxMeze(v, 200)) continue;
    return zxPriklad(L.t + " " + op + " " + R.t, v);
  }
  return zxPriklad("«1∕2¦3∕4» + «2∕3¦1∕6»", zsR(14, 3));
}

// Řetězový zlomek: a + 1/(b + 1/c)
function zxRetez(hloubka) {
  if (hloubka === 0) {
    const c = nahodneCislo(2, 4);
    return { t: String(c), v: zsR(c, 1) };
  }
  const vnitrek = zxRetez(hloubka - 1);
  const a = nahodneCislo(1, 4);
  return {
    t: a + " + «1¦" + vnitrek.t + "»",
    v: zsPlus(zsR(a, 1), zsDel(zsR(1, 1), vnitrek.v))
  };
}

function zxRetezovy() {
  for (let t = 0; t < 200; t++) {
    const r = zxRetez(nahodneCislo(1, 3));
    if (zxMeze(r.v, 500)) return zxPriklad(r.t, r.v);
  }
  return zxPriklad("2 + «1¦3 + «1¦4»»", zsR(30, 13));
}

function zxSlozitejsi() {
  return vyber([zxDvoj, zxDvoj, zxVnorene, zxDvaSlozene])();
}

// ---------- Vykreslení vnořených zlomků ----------

const zxStyl = document.createElement("style");
zxStyl.textContent =
  ".zl-slozeny{display:inline-grid !important;grid-template-columns:auto;justify-items:stretch;align-items:start;vertical-align:middle;margin:0 .3em}" +
  ".zs-cit,.zs-jm{display:block;text-align:center;white-space:nowrap}" +
  ".zs-cit .zl-slozeny,.zs-jm .zl-slozeny{font-size:.9em;margin:0 .15em}" +
  ".zs-cit .zl-slozeny .zs-cit,.zs-jm .zl-slozeny .zs-cit{border-bottom-width:1.5px}";
document.head.appendChild(zxStyl);

function zxFrac(cit, jm) {
  const z = document.createElement("span");
  z.className = "zl-slozeny";
  const c = document.createElement("span");
  c.className = "zs-cit";
  c.appendChild(cit);
  const j = document.createElement("span");
  j.className = "zs-jm";
  j.appendChild(jm);
  z.appendChild(c);
  z.appendChild(j);
  return z;
}

function zxBuild(s) {
  let pos = 0;
  function seq(stop) {
    const frag = document.createDocumentFragment();
    let buf = "";
    const flush = function () {
      if (buf) { zsVnitrek(buf, frag); buf = ""; }
    };
    while (pos < s.length) {
      const c = s[pos];
      if (c === "«") {
        flush();
        pos++;
        const cit = seq("¦");
        pos++;
        const jm = seq("»");
        pos++;
        frag.appendChild(zxFrac(cit, jm));
      } else if (c === stop) {
        break;
      } else {
        buf += c;
        pos++;
      }
    }
    flush();
    return frag;
  }
  return seq(null);
}

function zxPrevedNested(uzel) {
  const walker = document.createTreeWalker(uzel, NodeFilter.SHOW_TEXT);
  const uzly = [];
  while (walker.nextNode()) uzly.push(walker.currentNode);
  uzly.forEach(function (t) {
    if (t.nodeValue.indexOf("«") === -1) return;
    t.parentNode.replaceChild(zxBuild(t.nodeValue), t);
  });
}

const zxPuvodniRamecky = vytvorRamecky;
vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = zxPuvodniRamecky(polozky, jeReseni);
  mrizka.querySelectorAll(".ramecek").forEach(zxPrevedNested);
  return mrizka;
};

// ---------- Napojení na témata ----------

const zxPokyn = "Vypočítej. Výsledek zapiš v základním tvaru.";

geoReg("7", "Složené zlomky: složitější", zxSlozitejsi, zxPokyn);
geoReg("7", "Složené zlomky: řetězové", zxRetezovy, zxPokyn);

zsZaradPo("7", ["Složené zlomky: složitější", "Složené zlomky: řetězové"], "Složené zlomky: smíšená čísla");

// Souhrnné téma míchá jednoduché i složitější
generatory["Složené zlomky"] = function () {
  return vyber([zsVse, zxSlozitejsi, zxRetezovy])();
};

// ---------- Obsah pláště se všude zobrazí jako S_pl ----------
// (S_pl se při zobrazení převede na S s dolním indexem pl; to dělá telesa.js)

Object.keys(generatory).forEach(function (nazev) {
  const puvodni = generatory[nazev];
  generatory[nazev] = function () {
    const p = puvodni();
    if (p && typeof p.text === "string") {
      p.text = p.text.replace(/Obsah pláště/g, "S_pl");
    }
    return p;
  };
});

naplnTemata();
