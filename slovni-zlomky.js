// ---------- 7. ročník: slovní úlohy se zlomky (části celku, metrový klacek) ----------
// Načítá se PO slozene2.js a PŘED souhrn.js.
// Používá: zlNsd, zlTvar, zlSlovniZlomky, sklon, vyber, nahodneCislo, formatuj, desFmtT,
//          slovniPodleTematu, slovniUlohaDruh.
// Pozor: zlomek nesmí v textu stát hned za číslem a mezerou (zobrazilo by se jako smíšené číslo).

const szPary = [[2, 3], [2, 4], [3, 4], [2, 5], [3, 5], [4, 5], [2, 6], [3, 6], [4, 6], [5, 6]];

function szLcm(a, b) { return a * b / zlNsd(a, b); }

// Dvě různé části celku (a/b a c/d); součet je menší než celek
function szDveCasti() {
  for (let t = 0; t < 500; t++) {
    let p = vyber(szPary);
    if (Math.random() < 0.5) p = [p[1], p[0]];
    const b = p[0], d = p[1];
    const a = nahodneCislo(1, Math.min(2, b - 1)), c = nahodneCislo(1, Math.min(2, d - 1));
    if (zlNsd(a, b) !== 1 || zlNsd(c, d) !== 1) continue;
    if (a * d + c * b >= b * d) continue;
    return { a: a, b: b, c: c, d: d, l: szLcm(b, d) };
  }
  return { a: 1, b: 2, c: 1, d: 3, l: 6 };
}

function szNasobek(l, lo, hi) {
  const k = [];
  for (let n = l; n <= hi; n += l) { if (n >= lo) k.push(n); }
  return k.length ? vyber(k) : l * 2;
}

// ---------- Části skupiny nebo celku ----------

function szSkupina() {
  const p = szDveCasti();
  const sc = vyber(["trida", "cesta", "nadrz"]);
  const lo = sc === "trida" ? 12 : sc === "cesta" ? 12 : 60;
  const hi = sc === "trida" ? 40 : sc === "cesta" ? 60 : 120;
  const N = szNasobek(p.l, lo, hi);
  const x = N * p.a / p.b, y = N * p.c / p.d, z = N - x - y;
  const cast = zlTvar(p.b * p.d - p.a * p.d - p.c * p.b, p.b * p.d);
  const frac = p.a + "/" + p.b + " + " + p.c + "/" + p.d;
  const ptaCast = Math.random() < 0.4;
  const deti = ["dítě", "děti", "dětí"];

  let text, odp, vyp;

  if (sc === "trida") {
    text = "Ve třídě je " + sklon(N, deti) + ". Na výlet jela " + p.a + "/" + p.b + " třídy a " + p.c + "/" + p.d +
      " třídy zůstala doma. " + (ptaCast ? "Jakou část třídy tvoří děti, které jsou ve škole?" : "Kolik dětí je ve škole?");
    odp = ptaCast ? "Ve škole je " + cast + " třídy." : "Ve škole je " + sklon(z, deti) + ".";
  } else if (sc === "cesta") {
    text = "Turisté mají ujít " + N + " km. První den ušli " + p.a + "/" + p.b + " cesty a druhý den " + p.c + "/" + p.d +
      " cesty. " + (ptaCast ? "Jakou část cesty ještě mají ujít?" : "Kolik kilometrů jim ještě zbývá?");
    odp = ptaCast ? "Zbývá ujít " + cast + " cesty." : "Zbývá jim ujít " + z + " km.";
  } else {
    text = "Nádrž má objem " + N + " l. V pondělí se spotřebovala " + p.a + "/" + p.b + " vody a v úterý " + p.c + "/" + p.d +
      " vody. " + (ptaCast ? "Jakou část vody zbývá v nádrži?" : "Kolik litrů vody v nádrži zůstalo?");
    odp = ptaCast ? "V nádrži zůstává " + cast + " vody." : "V nádrži zůstalo " + z + " l vody.";
  }

  if (ptaCast) {
    vyp = "1 − (" + frac + ") = 1 − " + zlTvar(p.a * p.d + p.c * p.b, p.b * p.d) + " = " + cast;
  } else {
    vyp = frac + ";  " + p.a + "/" + p.b + " z " + N + " = " + x + ";  " + p.c + "/" + p.d + " z " + N + " = " + y +
      ";  " + N + " − " + x + " − " + y + " = " + z;
  }

  return { text: text, vypocet: vyp, odpoved: odp };
}

// ---------- Metrový klacek ----------

const szJm = [2, 4, 5, 10, 20];

// Dva zlomky metru (v cm celé číslo) a zbytek aspoň 5 cm
function szKlacekData() {
  for (let t = 0; t < 500; t++) {
    const b = vyber(szJm), d = vyber(szJm);
    const a = nahodneCislo(1, b - 1), c = nahodneCislo(1, d - 1);
    if (zlNsd(a, b) !== 1 || zlNsd(c, d) !== 1) continue;
    const x = 100 * a / b, y = 100 * c / d;
    if (x !== Math.floor(x) || y !== Math.floor(y)) continue;
    if (x + y > 95) continue;
    return { a: a, b: b, c: c, d: d, x: x, y: y, z: 100 - x - y };
  }
  return { a: 1, b: 2, c: 1, d: 4, x: 50, y: 25, z: 25 };
}

function szKlacek() {
  const k = szKlacekData();
  const druh = nahodneCislo(1, 4);
  const f1 = k.a + "/" + k.b + " m", f2 = k.c + "/" + k.d + " m";
  const zakl = "1 m = 100 cm;  " + f1 + " = " + k.x + " cm;  ";

  if (druh === 1) {
    return {
      text: "Metrový klacek rozdělíme na tři části. První část měří " + f1 + ", druhá " + f2 + ". Kolik centimetrů měří třetí část?",
      vypocet: zakl + f2 + " = " + k.y + " cm;  100 − " + k.x + " − " + k.y + " = " + k.z + " cm",
      odpoved: "Třetí část měří " + k.z + " cm."
    };
  }

  if (druh === 2) {
    return {
      text: "K metrovému klacku přikládáme postupně kousky dlouhé " + f1 + " a " + f2 + ". Kolik centimetrů ještě chybí do celého metru?",
      vypocet: zakl + f2 + " = " + k.y + " cm;  100 − " + k.x + " − " + k.y + " = " + k.z + " cm",
      odpoved: "Do celého metru chybí " + k.z + " cm."
    };
  }

  if (druh === 3) {
    // druhá část je zadaná desetinným číslem v metrech
    const dm = desFmtT(k.y, 2) + " m";
    return {
      text: "Z metrového klacku odřízneme nejdřív " + f1 + " a potom " + dm + ". Kolik centimetrů klacku zbyde?",
      vypocet: zakl + dm + " = " + k.y + " cm;  100 − " + k.x + " − " + k.y + " = " + k.z + " cm",
      odpoved: "Zbyde " + k.z + " cm."
    };
  }

  const cast = zlTvar(k.z, 100);
  return {
    text: "Metrový klacek rozdělíme na tři části. První část měří " + f1 + ", druhá " + f2 + ". Jakou část klacku tvoří třetí část?",
    vypocet: zakl + f2 + " = " + k.y + " cm;  třetí část: 100 − " + k.x + " − " + k.y + " = " + k.z + " cm;  " + k.z + " : 100 = " + cast,
    odpoved: "Třetí část tvoří " + cast + " klacku."
  };
}

// ---------- Napojení ----------

function szCasti() { return vyber([szSkupina, szKlacek])(); }

function szVse() { return vyber([zlSlovniZlomky, szSkupina, szKlacek])(); }

[
  "Sčítání a odčítání zlomků se stejným jmenovatelem", "Sčítání a odčítání zlomků s různými jmenovateli",
  "Sčítání a odčítání smíšených čísel", "Násobení zlomků", "Zlomek z čísla", "Dělení zlomků",
  "Zlomky a početní operace s nimi"
].forEach(function (n) {
  slovniPodleTematu[n] = szVse;
});

const szPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "zlomky") return szVse();
  if (druh === "zlomkycasti") return szCasti();
  return szPuvodniDruh(druh);
};
// ---------- Řetězové zlomky se vyřazují ----------

// 1) téma zmizí z nabídky a z generátorů
delete generatory["Složené zlomky: řetězové"];
(function () {
  const s = temata["7"];
  const i = s.indexOf("Složené zlomky: řetězové");
  if (i !== -1) s.splice(i, 1);
})();

// 2) souhrnné téma "Složené zlomky" už řetězové nemíchá
generatory["Složené zlomky"] = function () {
  return vyber([zsVse, zxSlozitejsi])();
};

naplnTemata();
