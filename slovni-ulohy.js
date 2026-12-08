// ---------- Rozšířené slovní úlohy ----------
// Tento soubor se načítá PO script.js a nahrazuje některé jeho funkce bohatší verzí.

// Pomocné funkce
function suRod(o, muzsky, zensky) {
  return o.k === "a" ? zensky : muzsky;
}

function suJemu(o) {
  return o.k === "a" ? "jí" : "mu";
}

function suDvaRuzni() {
  const o1 = vyber(osoby);
  let o2 = vyber(osoby);
  while (o2.jmeno === o1.jmeno) { o2 = vyber(osoby); }
  return [o1, o2]; 
}

// Věci, které se dají koupit (4. pád)
const suVeciKoupit = ["sešit", "míč", "knížku", "penál", "puzzle", "pastelky", "svačinu", "zmrzlinu"];

// ---------- Sčítání ----------

const suSlovesaPridat = [["Dostal", "Dostala"], ["Koupil", "Koupila"], ["Našel", "Našla"]];

function suDostal(max, min = 1) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const s = vyber(suSlovesaPridat);
  const a = nahodneCislo(min, max - min);
  const b = nahodneCislo(min, max - a);
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(a, p) + ". " + suRod(o, s[0], s[1]) + " ještě " + sklon(b, p) + ". Kolik jich má teď?",
    vypocet: formatuj(a) + " + " + formatuj(b) + " = " + formatuj(a + b),
    odpoved: o.jmeno + " má teď " + sklon(a + b, p) + "."
  };
}

function suDohromady(max, min = 1) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const a = nahodneCislo(min, max - min);
  const b = nahodneCislo(min, max - a);
  return {
    text: os[0].jmeno + " má " + sklon(a, p) + ". " + os[1].jmeno + " má " + sklon(b, p) + ". Kolik " + p[2] + " mají dohromady?",
    vypocet: formatuj(a) + " + " + formatuj(b) + " = " + formatuj(a + b),
    odpoved: "Dohromady mají " + sklon(a + b, p) + "."
  };
}

// Dva nákupy a součet cen (jen pro menší čísla)
function suNakupDohromady(max, min = 1) {
  const o = vyber(osoby);
  const horni = Math.min(max, 2000);
  const dolni = Math.min(min, 50);
  const a = nahodneCislo(dolni, Math.floor(horni / 2));
  const b = nahodneCislo(dolni, Math.floor(horni / 2));
  const v1 = vyber(suVeciKoupit);
  let v2 = vyber(suVeciKoupit);
  while (v2 === v1) { v2 = vyber(suVeciKoupit); }
  return {
    text: o.jmeno + " koupil" + o.k + " si " + v1 + " za " + formatuj(a) + " Kč a " + v2 + " za " + formatuj(b) + " Kč. Kolik korun zaplatil" + o.k + " celkem?",
    vypocet: formatuj(a) + " + " + formatuj(b) + " = " + formatuj(a + b),
    odpoved: "Celkem zaplatil" + o.k + " " + formatuj(a + b) + " Kč."
  };
}

// ---------- Odčítání ----------

const suSlovesaOdebrat = [["Rozdal", "Rozdala"], ["Prodal", "Prodala"], ["Ztratil", "Ztratila"]];

function suOdebral(max, min = 1) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const s = vyber(suSlovesaOdebrat);
  const a = nahodneCislo(2 * min, max);
  const b = nahodneCislo(min, a - min);
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(a, p) + ". " + suRod(o, s[0], s[1]) + " " + sklon(b, p) + ". Kolik jich má teď?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: o.jmeno + " má teď " + sklon(a - b, p) + "."
  };
}

// O kolik méně
function suRozdilMin(max, min = 1) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const a = nahodneCislo(2 * min, max);
  const b = nahodneCislo(min, a - min);
  return {
    text: os[0].jmeno + " má " + sklon(a, p) + ". " + os[1].jmeno + " má " + sklon(b, p) + ". O kolik " + p[2] + " má " + os[1].jmeno + " méně?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: os[1].jmeno + " má o " + sklon(a - b, p) + " méně."
  };
}

// Nákup a kolik zbylo (jen pro menší čísla)
function suNakupZbytek(max, min = 1) {
  const o = vyber(osoby);
  const horni = Math.min(max, 2000);
  const dolni = Math.min(min, 50);
  const a = nahodneCislo(2 * dolni, horni);
  const b = nahodneCislo(dolni, a - dolni);
  const v = vyber(suVeciKoupit);
  return {
    text: o.jmeno + " měl" + o.k + " " + formatuj(a) + " Kč. Koupil" + o.k + " si " + v + " za " + formatuj(b) + " Kč. Kolik korun " + suJemu(o) + " zbylo?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: "Zbylo " + suJemu(o) + " " + formatuj(a - b) + " Kč."
  };
}

// Kolik peněz ještě chybí (jen pro menší čísla)
function suChybiPenize(max, min = 1) {
  const o = vyber(osoby);
  const horni = Math.min(max, 2000);
  const dolni = Math.min(min, 50);
  const a = nahodneCislo(2 * dolni, horni);
  const b = nahodneCislo(dolni, a - dolni);
  const v = vyber(suVeciKoupit);
  return {
    text: o.jmeno + " chce koupit " + v + " za " + formatuj(a) + " Kč. Má našetřeno " + formatuj(b) + " Kč. Kolik korun " + suJemu(o) + " ještě chybí?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: "Ještě " + suJemu(o) + " chybí " + formatuj(a - b) + " Kč."
  };
}

// ---------- Dvoukroková (sčítání a pak odčítání) ----------

function suDvoukrokova(max, min = 1) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  const tretina = Math.floor(max / 3);
  const a = nahodneCislo(min, tretina);
  const b = nahodneCislo(min, tretina);
  const c = nahodneCislo(min, a + b - min);
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(a, p) + ". Pak dostal" + o.k + " ještě " + sklon(b, p) + ". Potom " + suRod(o, "rozdal", "rozdala") + " " + sklon(c, p) + ". Kolik jich má teď?",
    vypocet: formatuj(a) + " + " + formatuj(b) + " − " + formatuj(c) + " = " + formatuj(a + b - c),
    odpoved: o.jmeno + " má teď " + sklon(a + b - c, p) + "."
  };
}

// ---------- Seznamy typů a napojení ----------

function suPlusTypy(max) {
  const t = [suDostal, suDohromady];
  if (max <= 10000) t.push(suNakupDohromady);
  return t;
}

function suMinusTypy(max) {
  const t = [suOdebral, slovniOdcitaniRozdil, suRozdilMin, slovniOdcitaniChybi];
  if (max <= 10000) t.push(suNakupZbytek, suChybiPenize);
  return t;
}

// Přepisuje funkci ze script.js: slovní úloha jen na sčítání ("+") nebo jen na odčítání ("−")
function slovniPodleZnamenka(znak, max, min) {
  const typy = znak === "+" ? suPlusTypy(max) : suMinusTypy(max);
  return vyber(typy)(max, min);
}

// Přepisuje funkci ze script.js: sčítání i odčítání dohromady
function slovniScitaniOdcitaniVice(max, min = 1) {
  const typy = suPlusTypy(max).concat(suMinusTypy(max));
  if (max >= 20) typy.push(suDvoukrokova);
  return vyber(typy)(max, min);
}

// ---------- Násobení ----------

const suRady = [
  { vec: ["stromek", "stromky", "stromků"], loc: "stromcích" },
  { vec: ["keř", "keře", "keřů"], loc: "keřích" },
  { vec: ["květinu", "květiny", "květin"], loc: "květinách" }
];

// Řady po několika kusech
function suNasobeniRady(n, k) {
  const o = vyber(osoby);
  const r = vyber(suRady);
  return {
    text: o.jmeno + " vysadil" + o.k + " " + sklon(k, ["řadu", "řady", "řad"]) + " po " + n + " " + r.loc + ". Kolik " + r.vec[2] + " vysadil" + o.k + " celkem?",
    vypocet: k + " · " + n + " = " + (k * n),
    odpoved: "Celkem vysadil" + o.k + " " + sklon(k * n, r.vec) + "."
  };
}

// Balení
function suNasobeniBaleni(n, k) {
  const o = vyber(osoby);
  const p = vyber(predmety);
  return {
    text: "Jedno balení obsahuje " + sklon(n, p) + ". " + o.jmeno + " koupil" + o.k + " " + sklon(k, ["balení", "balení", "balení"]) + ". Kolik " + p[2] + " koupil" + o.k + " celkem?",
    vypocet: k + " · " + n + " = " + (k * n),
    odpoved: "Celkem koupil" + o.k + " " + sklon(k * n, p) + "."
  };
}

// Přepisuje funkci ze script.js
function slovniNasobeni(tabulka) {
  const n = vyber(tabulka.filter(function (c) { return c > 1; }));
  const k = nahodneCislo(2, 10);
  const druhy = [nasobeniSkupiny, nasobeniCena, nasobeniKolikrat, nasobeniDny, suNasobeniRady, suNasobeniBaleni];
  return vyber(druhy)(n, k);
}

// ---------- Dělení ----------

// Kolikrát méně
function suKolikratMin(d, podil) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const celkem = d * podil;
  return {
    text: os[0].jmeno + " má " + sklon(celkem, p) + ". " + os[1].jmeno + " jich má " + slovaKrat[d] + " méně. Kolik " + p[2] + " má " + os[1].jmeno + "?",
    vypocet: formatuj(celkem) + " : " + d + " = " + podil,
    odpoved: os[1].jmeno + " má " + sklon(podil, p) + "."
  };
}

// Polovina, třetina, čtvrtina (jen když je dělitel 2, 3 nebo 4)
const suZlomky = { 2: "Polovinu", 3: "Třetinu", 4: "Čtvrtinu" };

const suJidlo = [
  ["jablko", "jablka", "jablek"],
  ["bonbon", "bonbony", "bonbonů"],
  ["rohlík", "rohlíky", "rohlíků"],
  ["sušenku", "sušenky", "sušenek"]
];

function suCast(d, podil) {
  if (!suZlomky[d]) return slovniDeleniRovnym(d, podil);
  const o = vyber(osoby);
  const j = vyber(suJidlo);
  const celkem = d * podil;
  return {
    text: o.jmeno + " měl" + o.k + " " + sklon(celkem, j) + ". " + suZlomky[d] + " z nich snědl" + o.k + ". Kolik jich snědl" + o.k + "?",
    vypocet: formatuj(celkem) + " : " + d + " = " + podil,
    odpoved: "Snědl" + o.k + " " + sklon(podil, j) + "."
  };
}

// Společný dárek: každý zaplatí stejně
function suSpolecnyDarek(d, podil) {
  const kus = podil * 5;
  const celkem = d * kus;
  return {
    text: "Společný dárek stojí " + celkem + " Kč. Zaplatí ho rovným dílem " + sklon(d, ["kamarád", "kamarádi", "kamarádů"]) + ". Kolik korun zaplatí každý?",
    vypocet: celkem + " : " + d + " = " + kus,
    odpoved: "Každý zaplatí " + kus + " Kč."
  };
}

// Přepisuje funkci ze script.js
function slovniDeleni(tabulka) {
  const d = vyber(tabulka.filter(function (c) { return c > 1; }));
  const podil = nahodneCislo(2, 10);
  const druhy = [slovniDeleniRovnym, slovniDeleniPo, slovniDeleniCena, slovniDeleniDny, suKolikratMin, suCast, suSpolecnyDarek];
  return vyber(druhy)(d, podil);
}
// ---------- O kolik / kolikrát víc a méně ----------

// O kolik víc: je zadaný rozdíl, hledá se větší počet (sčítání)
function suOKolikVic(max, min = 1) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const a = nahodneCislo(min, max - min);
  const b = nahodneCislo(min, max - a);
  return {
    text: os[0].jmeno + " má " + sklon(a, p) + ". " + os[1].jmeno + " má o " + sklon(b, p) + " víc. Kolik " + p[2] + " má " + os[1].jmeno + "?",
    vypocet: formatuj(a) + " + " + formatuj(b) + " = " + formatuj(a + b),
    odpoved: os[1].jmeno + " má " + sklon(a + b, p) + "."
  };
}

// O kolik méně: je zadaný rozdíl, hledá se menší počet (odčítání)
function suOKolikMin(max, min = 1) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const a = nahodneCislo(2 * min, max);
  const b = nahodneCislo(min, a - min);
  return {
    text: os[0].jmeno + " má " + sklon(a, p) + ". " + os[1].jmeno + " má o " + sklon(b, p) + " méně. Kolik " + p[2] + " má " + os[1].jmeno + "?",
    vypocet: formatuj(a) + " − " + formatuj(b) + " = " + formatuj(a - b),
    odpoved: os[1].jmeno + " má " + sklon(a - b, p) + "."
  };
}

// Kolikrát víc: hledá se násobek (dělení)
function suKolikratVicOtazka(d, podil) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const celkem = d * podil;
  return {
    text: os[0].jmeno + " má " + sklon(podil, p) + ". " + os[1].jmeno + " má " + sklon(celkem, p) + ". Kolikrát víc " + p[2] + " má " + os[1].jmeno + " než " + os[0].jmeno + "?",
    vypocet: formatuj(celkem) + " : " + formatuj(podil) + " = " + d,
    odpoved: os[1].jmeno + " má " + slovaKrat[d] + " víc."
  };
}

// Kolikrát méně: hledá se, kolikrát je to méně (dělení)
function suKolikratMinOtazka(d, podil) {
  const os = suDvaRuzni();
  const p = vyber(predmety);
  const celkem = d * podil;
  return {
    text: os[0].jmeno + " má " + sklon(celkem, p) + ". " + os[1].jmeno + " má " + sklon(podil, p) + ". Kolikrát méně " + p[2] + " má " + os[1].jmeno + " než " + os[0].jmeno + "?",
    vypocet: formatuj(celkem) + " : " + formatuj(podil) + " = " + d,
    odpoved: os[1].jmeno + " má " + slovaKrat[d] + " méně."
  };
}

// Společný výběr: polovina úloh je o rozdílu (+, −), polovina o násobku (·, :)
function slovniPorovnani() {
  const r = rocnik.value;
  const rozsahy = { "1": [20, 1], "2": [100, 10], "3": [1000, 100], "4": [1000000, 10000], "5": [1000000, 10000] };
  const z = rozsahy[r] || [1000000, 10000];

  const rozdily = [suOKolikVic, suOKolikMin, slovniOdcitaniRozdil, suRozdilMin];

  // v 1. ročníku jen o kolik víc a méně, jinde se losuje i násobek
  if (r === "1" || Math.random() < 0.5) {
    return vyber(rozdily)(z[0], z[1]);
  }

  const velka = (r === "4" || r === "5");
  const tabulka = (r === "2") ? [2, 3, 5, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const d = vyber(tabulka);                                   // kolikrát
  const zaklad = velka ? nahodneCislo(15, 250) : nahodneCislo(2, 10);

  const nasobky = [
    function () { return nasobeniKolikrat(zaklad, d); },
    function () { return suKolikratMin(d, zaklad); },
    function () { return suKolikratVicOtazka(d, zaklad); },
    function () { return suKolikratMinOtazka(d, zaklad); }
  ];
  return vyber(nasobky)();
}

// Přepisuje funkci ze script.js: přidává druh "porovnani"
function slovniUlohaDruh(druh) {
  const r = rocnik.value;
  const rozsahy = { "1": [20, 1], "2": [100, 10], "3": [1000, 100], "4": [1000000, 10000], "5": [1000000, 10000] };
  const z = rozsahy[r] || [1000000, 10000];
  const velka = (r === "4" || r === "5");
  const tabulka = (r === "1" || r === "2") ? [2, 3, 5, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  if (druh === "smisene") {
    druh = vyber(["scitani", "odcitani", "nasobeni", "deleni"]);
  }

  if (druh === "porovnani") {
    return slovniPorovnani();
  }

  if (druh === "scitani") {
    return slovniPodleZnamenka("+", z[0], z[1]);
  }

  if (druh === "odcitani") {
    return slovniPodleZnamenka("−", z[0], z[1]);
  }

  if (druh === "nasobeni") {
    return velka ? slovniNasobeniVelka() : slovniNasobeni(tabulka);
  }

  if (druh === "deleni") {
    return velka ? slovniDeleniVelka() : slovniDeleni(tabulka);
  }

  return null;
}
