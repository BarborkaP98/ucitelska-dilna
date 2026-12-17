// ---------- Tělesa: výška v_t a dopočítávání rozměrů ----------
// Načítá se PO vytykani2.js a PŘED souhrn.js.
// Používá: geoReg, desFmtT, nahodneCislo, vyber, formatuj, slovniPodleTematu, slovniUlohaDruh,
//          geoSlovniObjem, geoSlovniPyth, geoSlovniKruh, geoKrychleKvadr, geoKruh, geoObsahy.

function teF(setiny) { return desFmtT(setiny, 2); }

function teU(text, vysledek, jed) {
  return { text: text, vysledek: vysledek, jednotka: jed, siroka: true };
}

// ---------- 6. ročník: krychle a kvádr, dopočítání rozměru ----------

function teKvadrDop() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const a = nahodneCislo(2, 10);
    return teU("Krychle\nV = " + formatuj(a * a * a) + " cm³\na =", a + " cm", "cm");
  }
  if (druh === 2) {
    const a = nahodneCislo(2, 12);
    return teU("Krychle\nS = " + formatuj(6 * a * a) + " cm²\na =", a + " cm", "cm");
  }

  let a, b, c;
  do {
    a = nahodneCislo(2, 12); b = nahodneCislo(2, 12); c = nahodneCislo(2, 12);
  } while (a === b && b === c);

  if (druh === 3) {
    return teU("Kvádr\na = " + a + " cm\nb = " + b + " cm\nV = " + formatuj(a * b * c) + " cm³\nc =", c + " cm", "cm");
  }
  return teU("Kvádr\na = " + a + " cm\nb = " + b + " cm\nS = " + formatuj(2 * (a * b + b * c + a * c)) + " cm²\nc =", c + " cm", "cm");
}

// ---------- 7. ročník: hranol ----------

function teHranol() {
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    const sp = nahodneCislo(4, 30), v = nahodneCislo(2, 12);
    return teU("Hranol\nSp = " + sp + " cm²\nv_t = " + v + " cm\nV =", (sp * v) + " cm³", "cm³");
  }
  if (druh === 2) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return teU("Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nv_t = " + v + " cm\nV =", (a * a * v) + " cm³", "cm³");
  }
  if (druh === 3) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return teU("Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nv_t = " + v + " cm\nS =", (2 * a * a + 4 * a * v) + " cm²", "cm²");
  }
  const t = vyber([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const v = nahodneCislo(2, 10);
  return teU("Trojboký hranol, podstava pravoúhlý\ntrojúhelník o stranách " + t[0] + ", " + t[1] + ", " + t[2] + " cm\nv_t = " + v + " cm\nS =",
    (t[0] * t[1] + (t[0] + t[1] + t[2]) * v) + " cm²", "cm²");
}

function teHranolDop() {
  const druh = nahodneCislo(1, 6);

  if (druh === 1) {
    const sp = nahodneCislo(4, 30), v = nahodneCislo(2, 12);
    return teU("Hranol\nSp = " + sp + " cm²\nV = " + formatuj(sp * v) + " cm³\nv_t =", v + " cm", "cm");
  }
  if (druh === 2) {
    const sp = nahodneCislo(4, 30), v = nahodneCislo(2, 12);
    return teU("Hranol\nV = " + formatuj(sp * v) + " cm³\nv_t = " + v + " cm\nSp =", sp + " cm²", "cm²");
  }
  if (druh === 3) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return teU("Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nV = " + formatuj(a * a * v) + " cm³\nv_t =", v + " cm", "cm");
  }
  if (druh === 4) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return teU("Čtyřboký hranol, podstava čtverec\nv_t = " + v + " cm\nV = " + formatuj(a * a * v) + " cm³\na =", a + " cm", "cm");
  }
  if (druh === 5) {
    const a = nahodneCislo(2, 9), v = nahodneCislo(2, 12);
    return teU("Čtyřboký hranol, podstava čtverec\na = " + a + " cm\nS = " + formatuj(2 * a * a + 4 * a * v) + " cm²\nv_t =", v + " cm", "cm");
  }
  const t = vyber([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  const v = nahodneCislo(2, 10);
  const sp = t[0] * t[1] / 2;
  return teU("Trojboký hranol, podstava pravoúhlý\ntrojúhelník s odvěsnami " + t[0] + " cm a " + t[1] + " cm\nV = " + formatuj(sp * v) + " cm³\nv_t =", v + " cm", "cm");
}

// ---------- 8. ročník: válec (π = 3,14) ----------

function teValec() {
  const r = nahodneCislo(2, 10), v = nahodneCislo(2, 12);
  const druh = nahodneCislo(1, 3);
  const zad = "Válec\nr = " + r + " cm\nv_t = " + v + " cm\n";

  if (druh === 1) return teU(zad + "V =", teF(314 * r * r * v) + " cm³", "cm³");
  if (druh === 2) return teU(zad + "S =", teF(628 * r * (r + v)) + " cm²", "cm²");
  return teU(zad + "Obsah pláště =", teF(628 * r * v) + " cm²", "cm²");
}

function teValecDop() {
  const r = nahodneCislo(2, 10), v = nahodneCislo(2, 12);
  const druh = nahodneCislo(1, 4);

  if (druh === 1) {
    return teU("Válec\nr = " + r + " cm\nV = " + teF(314 * r * r * v) + " cm³\nv_t =", v + " cm", "cm");
  }
  if (druh === 2) {
    return teU("Válec\nv_t = " + v + " cm\nV = " + teF(314 * r * r * v) + " cm³\nr =", r + " cm", "cm");
  }
  if (druh === 3) {
    return teU("Válec\nr = " + r + " cm\nS = " + teF(628 * r * (r + v)) + " cm²\nv_t =", v + " cm", "cm");
  }
  return teU("Válec\nr = " + r + " cm\nObsah pláště = " + teF(628 * r * v) + " cm²\nv_t =", v + " cm", "cm");
}

// ---------- 9. ročník: kužel, jehlan, koule ----------

function teTelesa9() {
  const druh = nahodneCislo(1, 6);

  if (druh === 1) {
    const r = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return teU("Kužel\nr = " + r + " cm\nv_t = " + v + " cm\nV =", teF(314 * r * r * v / 3) + " cm³", "cm³");
  }
  if (druh === 2) {
    const r = nahodneCislo(2, 9), s = nahodneCislo(r + 1, r + 8);
    return teU("Kužel\nr = " + r + " cm\ns = " + s + " cm (strana)\nS =", teF(314 * r * (r + s)) + " cm²", "cm²");
  }
  if (druh === 3) {
    const r = vyber([3, 6, 9]);
    return teU("Koule\nr = " + r + " cm\nV =", teF(1256 * r * r * r / 3) + " cm³", "cm³");
  }
  if (druh === 4) {
    const r = nahodneCislo(2, 10);
    return teU("Koule\nr = " + r + " cm\nS =", teF(1256 * r * r) + " cm²", "cm²");
  }
  if (druh === 5) {
    const a = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return teU("Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nv_t = " + v + " cm\nV =", (a * a * v / 3) + " cm³", "cm³");
  }
  const a = nahodneCislo(2, 9), vs = nahodneCislo(3, 12);
  return teU("Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nvs = " + vs + " cm (výška stěny)\nS =", (a * a + 2 * a * vs) + " cm²", "cm²");
}

function teTelesaDop() {
  const druh = nahodneCislo(1, 7);

  if (druh === 1) {
    const r = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return teU("Kužel\nr = " + r + " cm\nV = " + teF(314 * r * r * v / 3) + " cm³\nv_t =", v + " cm", "cm");
  }
  if (druh === 2) {
    const r = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return teU("Kužel\nv_t = " + v + " cm\nV = " + teF(314 * r * r * v / 3) + " cm³\nr =", r + " cm", "cm");
  }
  if (druh === 3) {
    const r = nahodneCislo(2, 9), s = nahodneCislo(r + 1, r + 8);
    return teU("Kužel\nr = " + r + " cm\nS = " + teF(314 * r * (r + s)) + " cm²\ns =", s + " cm (strana)", "cm");
  }
  if (druh === 4) {
    const a = nahodneCislo(2, 9), v = vyber([3, 6, 9, 12]);
    return teU("Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nV = " + formatuj(a * a * v / 3) + " cm³\nv_t =", v + " cm", "cm");
  }
  if (druh === 5) {
    const a = nahodneCislo(2, 9), vs = nahodneCislo(3, 12);
    return teU("Pravidelný čtyřboký jehlan\na = " + a + " cm (podstava)\nS = " + formatuj(a * a + 2 * a * vs) + " cm²\nvs =", vs + " cm (výška stěny)", "cm");
  }
  if (druh === 6) {
    const r = vyber([3, 6, 9]);
    return teU("Koule\nV = " + teF(1256 * r * r * r / 3) + " cm³\nr =", r + " cm", "cm");
  }
  const r = nahodneCislo(2, 10);
  return teU("Koule\nS = " + teF(1256 * r * r) + " cm²\nr =", r + " cm", "cm");
}

// ---------- Slovní úlohy: dopočítání rozměru ----------

function teSlovniAkvarium() {
  const d = [30, 40, 50, 60];
  const a = vyber(d), b = vyber(d), h = vyber([20, 30, 40]);
  const V = a * b * h;
  return {
    text: "Akvárium má tvar kvádru. Jeho dno má rozměry " + a + " cm a " + b + " cm. Když je plné, vejde se do něj " + formatuj(V / 1000) + " l vody. Jak vysoké je akvárium?",
    vypocet: "V = " + formatuj(V / 1000) + " l = " + formatuj(V) + " cm³;  v_t = V : (a · b) = " + formatuj(V) + " : (" + a + " · " + b + ") = " + h + " cm",
    odpoved: "Akvárium je vysoké " + h + " cm."
  };
}

function teSlovniBazen() {
  const a = nahodneCislo(5, 10), b = nahodneCislo(3, 6), h = nahodneCislo(1, 2);
  const V = a * b * h;
  return {
    text: "Bazén má obdélníkové dno o rozměrech " + a + " m a " + b + " m. Vejde se do něj " + V + " m³ vody. Jak je bazén hluboký?",
    vypocet: "v_t = V : (a · b) = " + V + " : (" + a + " · " + b + ") = " + h + " m",
    odpoved: "Bazén je hluboký " + h + " m."
  };
}

function teSlovniValec() {
  const r = nahodneCislo(3, 8), v = nahodneCislo(5, 12);
  const V = 314 * r * r * v;
  return {
    text: "Sud tvaru válce má poloměr podstavy " + r + " dm a vejde se do něj " + teF(V) + " l vody. Jak vysoký je sud? (π = 3,14)",
    vypocet: "V = " + teF(V) + " dm³;  v_t = V : (π · r²) = " + teF(V) + " : (3,14 · " + r + " · " + r + ") = " + v + " dm",
    odpoved: "Sud je vysoký " + v + " dm."
  };
}

// ---------- Index t v zobrazení: v_t -> v s dolním indexem ----------

const teStyl = document.createElement("style");
teStyl.textContent = ".ramecek sub,.slovni-uloha sub{font-size:.7em;line-height:0}";
document.head.appendChild(teStyl);

function tePrevedIndex(uzel) {
  const walker = document.createTreeWalker(uzel, NodeFilter.SHOW_TEXT);
  const uzly = [];
  while (walker.nextNode()) uzly.push(walker.currentNode);

  const re = /(v|S)_(pl|p|t)(?![A-Za-zěščřžýáíéúůďťň])/g;

  uzly.forEach(function (t) {
    const s = t.nodeValue;
    re.lastIndex = 0;
    if (!re.test(s)) return;
    re.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let posledni = 0, m;
    while ((m = re.exec(s)) !== null) {
      if (m.index > posledni) frag.appendChild(document.createTextNode(s.slice(posledni, m.index)));
      frag.appendChild(document.createTextNode(m[1]));
      const sub = document.createElement("sub");
      sub.textContent = m[2];
      frag.appendChild(sub);
      posledni = m.index + m[0].length;
    }
    if (posledni < s.length) frag.appendChild(document.createTextNode(s.slice(posledni)));
    t.parentNode.replaceChild(frag, t);
  });
}

const tePuvodniRamecky = vytvorRamecky;
vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = tePuvodniRamecky(polozky, jeReseni);
  mrizka.querySelectorAll(".ramecek").forEach(tePrevedIndex);
  return mrizka;
};

const tePuvodniSlovni = vykresliSlovniUlohu;
vykresliSlovniUlohu = function (u, jeReseni) {
  const box = tePuvodniSlovni(u, jeReseni);
  tePrevedIndex(box);
  return box;
};

// ---------- Napojení na témata ----------

// Funkce z geometrie.js, které volají jiné generátory podle jména, se nahradí novými
geoHranol = teHranol;
geoValec = teValec;
geoTelesa9 = teTelesa9;

const tePokDop = "Dopočítej neznámý rozměr.";
const tePokPi = "Vypočítej. Použij π = 3,14.";

// 6. ročník
geoReg("6", "Objem a povrch krychle a kvádru: dopočítej rozměr", teKvadrDop, tePokDop);
geoReg("6", "Povrch a objem krychle a kvádru", function () {
  return Math.random() < 0.7 ? geoKrychleKvadr("vse") : teKvadrDop();
}, "Vypočítej objem nebo povrch, nebo dopočítej rozměr.");

// 7. ročník
geoReg("7", "Objem a povrch hranolu", teHranol, "Vypočítej objem nebo povrch hranolu.");
geoReg("7", "Hranol: dopočítej výšku nebo stranu", teHranolDop, tePokDop);
geoReg("7", "Obvod a obsah rovinných útvarů, hranoly", function () {
  if (Math.random() < 0.6) return geoObsahy();
  return Math.random() < 0.5 ? teHranol() : teHranolDop();
}, "Vypočítej obsah, objem, povrch, nebo dopočítej rozměr.");

// 8. ročník
geoReg("8", "Válec: objem a povrch", teValec, tePokPi);
geoReg("8", "Válec: dopočítej výšku nebo poloměr", teValecDop, "Dopočítej neznámý rozměr. Použij π = 3,14.");
geoReg("8", "Kruh, kružnice a válec", function () {
  if (Math.random() < 0.6) return geoKruh();
  return Math.random() < 0.5 ? teValec() : teValecDop();
}, tePokPi);

// 9. ročník
geoReg("9", "Povrch a objem těles", teTelesa9, tePokPi);
geoReg("9", "Tělesa: dopočítej rozměr", teTelesaDop, "Dopočítej neznámý rozměr. Použij π = 3,14.");

// Slovní úlohy
const teKvadrSlovni = function () { return vyber([geoSlovniObjem, teSlovniAkvarium, teSlovniBazen])(); };
["Povrch a objem krychle a kvádru", "Objem krychle a kvádru", "Povrch krychle a kvádru",
 "Objem a povrch krychle a kvádru: dopočítej rozměr"].forEach(function (n) {
  slovniPodleTematu[n] = teKvadrSlovni;
});
["Objem a povrch hranolu", "Hranol: dopočítej výšku nebo stranu"].forEach(function (n) {
  slovniPodleTematu[n] = teSlovniBazen;
});
["Válec: objem a povrch", "Válec: dopočítej výšku nebo poloměr", "Kruh, kružnice a válec"].forEach(function (n) {
  slovniPodleTematu[n] = function () { return vyber([geoSlovniKruh, teSlovniValec])(); };
});

// Druh slovních úloh "Geometrie" teď zahrnuje i dopočítání
geoSlovniVse = function () {
  return vyber([geoSlovniObjem, geoSlovniPyth, geoSlovniKruh, teSlovniAkvarium, teSlovniBazen, teSlovniValec])();
};
// ---------- Povrch z podstavy a pláště: S = 2 · S_p + S_pl ----------

function teSplPovrch() {
  const druh = nahodneCislo(1, 4);

  if (druh <= 2) {
    // válec
    const r = nahodneCislo(2, 10), v = nahodneCislo(2, 12);
    const sp = 314 * r * r, spl = 628 * r * v;
    if (druh === 1) {
      return teU("Válec\nS_p = " + teF(sp) + " cm²\nS_pl = " + teF(spl) + " cm²\nS =", teF(2 * sp + spl) + " cm²", "cm²");
    }
    return teU("Válec\nS = " + teF(2 * sp + spl) + " cm²\nS_p = " + teF(sp) + " cm²\nS_pl =", teF(spl) + " cm²", "cm²");
  }

  // hranol
  const sp = nahodneCislo(4, 30), obvod = nahodneCislo(8, 30), v = nahodneCislo(2, 12);
  const spl = obvod * v;
  if (druh === 3) {
    return teU("Hranol\nS_p = " + sp + " cm²\nS_pl = " + spl + " cm²\nS =", (2 * sp + spl) + " cm²", "cm²");
  }
  return teU("Hranol\nS = " + (2 * sp + spl) + " cm²\nS_p = " + sp + " cm²\nS_pl =", spl + " cm²", "cm²");
}

geoReg("7", "Hranol: povrch z podstavy a pláště", function () {
  let p;
  do { p = teSplPovrch(); } while (p.text.indexOf("Válec") === 0);
  return p;
}, "Vypočítej. Povrch hranolu je S = 2 · S_p + S_pl.");

geoReg("8", "Válec: povrch z podstavy a pláště", function () {
  let p;
  do { p = teSplPovrch(); } while (p.text.indexOf("Hranol") === 0);
  return p;
}, "Vypočítej. Povrch válce je S = 2 · S_p + S_pl. Použij π = 3,14.");
naplnTemata();
