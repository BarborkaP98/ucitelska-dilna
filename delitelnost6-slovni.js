// ---------- 6. ročník: slovní úlohy na dělitelnost ----------
// Načítá se PO delitelnost6.js a PŘED souhrn.js.

// --- D: největší společný dělitel ---
function dlSlovniD() {
  const g = nahodneCislo(3, 12);
  let x, y;
  do {
    x = nahodneCislo(2, 9);
    y = nahodneCislo(2, 9);
  } while (x === y || dlNsdF(x, y) !== 1);
  const a = Math.min(g * x, g * y);
  const b = Math.max(g * x, g * y);
  const skupiny = ["skupina", "skupiny", "skupin"];
  const druh = nahodneCislo(1, 3);

  if (druh === 1) {
    const d = ["děvče", "děvčata", "děvčat"];
    const ch = ["chlapec", "chlapci", "chlapců"];
    return {
      text: "Ve třídě je " + sklon(a, d) + " a " + sklon(b, ch) + ". Učitelka je chce rozdělit do co nejvíce skupin tak, aby v každé skupině bylo stejně děvčat a stejně chlapců. Kolik skupin bude?",
      vypocet: "D(" + a + ", " + b + ") = " + g,
      odpoved: "Bude " + sklon(g, skupiny) + ". V každé bude " + sklon(a / g, d) + " a " + sklon(b / g, ch) + "."
    };
  }

  if (druh === 2) {
    return {
      text: "Máme dva provázky. Jeden je dlouhý " + a + " m a druhý " + b + " m. Chceme je rozstřihnout na stejně dlouhé kusy tak, aby byly co nejdelší a nic nezbylo. Kolik metrů bude měřit jeden kus?",
      vypocet: "D(" + a + ", " + b + ") = " + g,
      odpoved: "Jeden kus bude měřit " + g + " m."
    };
  }

  const p1 = vyber([["jablko", "jablka", "jablek"], ["bonbon", "bonbony", "bonbonů"], ["mandarinka", "mandarinky", "mandarinek"]]);
  const p2 = vyber([["hruška", "hrušky", "hrušek"], ["sušenka", "sušenky", "sušenek"], ["banán", "banány", "banánů"]]);
  return {
    text: "Máme " + sklon(a, p1) + " a " + sklon(b, p2) + ". Chceme z nich vyrobit co nejvíce stejných balíčků tak, aby v každém bylo stejně " + p1[2] + " a stejně " + p2[2] + ". Kolik balíčků vyrobíme?",
    vypocet: "D(" + a + ", " + b + ") = " + g,
    odpoved: "Vyrobíme " + sklon(g, ["balíček", "balíčky", "balíčků"]) + ". V každém bude " + sklon(a / g, p1) + " a " + sklon(b / g, p2) + "."
  };
}

// --- n: nejmenší společný násobek ---
function dlSlovniN() {
  const druh = nahodneCislo(1, 3);
  const minA = druh === 3 ? 3 : 4;
  const maxA = druh === 3 ? 12 : 15;
  let a, b, v;
  do {
    a = nahodneCislo(minA, maxA);
    b = nahodneCislo(minA, maxA);
    v = a * b / dlNsdF(a, b);
  } while (a === b || v > 120 || v === Math.max(a, b));   // žádný interval není násobkem druhého

  if (druh === 1) {
    const cisla = [3, 5, 7, 12, 22, 31];
    const c1 = vyber(cisla);
    let c2 = vyber(cisla);
    while (c2 === c1) { c2 = vyber(cisla); }
    return {
      text: "Autobus č. " + c1 + " jede každých " + a + " minut, autobus č. " + c2 + " každých " + b + " minut. Poprvé vyjely ze zastávky společně. Za kolik minut vyjedou společně znovu?",
      vypocet: "n(" + a + ", " + b + ") = " + v,
      odpoved: "Znovu vyjedou společně za " + sklon(v, ["minuta", "minuty", "minut"]) + "."
    };
  }

  if (druh === 2) {
    const dvojice = vyber([["Párky", "rohlíky"], ["Tužky", "gumy"], ["Sešity", "pera"], ["Bonbony", "lízátka"]]);
    return {
      text: dvojice[0] + " se prodávají po " + a + " kusech, " + dvojice[1] + " po " + b + " kusech. Kolik nejméně kusů od každého musíme koupit, aby jich bylo stejně?",
      vypocet: "n(" + a + ", " + b + ") = " + v,
      odpoved: "Od každého musíme koupit nejméně " + sklon(v, ["kus", "kusy", "kusů"]) + "."
    };
  }

  return {
    text: "Dva majáky blikají. První bliká každých " + a + " sekund, druhý každých " + b + " sekund. Teď blikly společně. Za kolik sekund budou blikat společně znovu?",
    vypocet: "n(" + a + ", " + b + ") = " + v,
    odpoved: "Znovu budou blikat společně za " + sklon(v, ["sekunda", "sekundy", "sekund"]) + "."
  };
}

// --- Prvočísla ---
function dlSlovniPrvocislo() {
  let n;
  if (Math.random() < 0.5) {
    n = vyber(dlPrvocisla.filter(function (p) { return p >= 11 && p <= 61; }));
  } else {
    do { n = nahodneCislo(12, 60); } while (dlJePrvocislo(n));
  }

  const text = "Chceme rozdělit " + n + " žáků do stejně velkých skupin. V každé skupině mají být alespoň 2 žáci a skupin má být alespoň 2. Půjde to?";

  if (dlJePrvocislo(n)) {
    return {
      text: text,
      vypocet: n + " je prvočíslo, má jen dělitele 1 a " + n,
      odpoved: "Ne, nepůjde to, protože " + n + " je prvočíslo."
    };
  }

  let d = 2;
  while (n % d !== 0) d++;
  return {
    text: text,
    vypocet: n + " = " + d + " · " + (n / d),
    odpoved: "Ano, například " + sklon(d, ["skupina", "skupiny", "skupin"]) + " po " + (n / d) + " žácích."
  };
}

// --- Znaky dělitelnosti ---
function dlSlovniZnaky() {
  const o = vyber(osoby);
  const d = vyber([2, 3, 4, 5, 6, 9, 10]);
  let n = nahodneCislo(100, 999);
  if (Math.random() < 0.5) {
    n = n - (n % d);
    if (n < 100) n += d;
  }
  const podil = Math.floor(n / d);
  const zbytek = n % d;

  return {
    text: o.jmeno + " má " + n + " Kč. Chce je rozdělit rovným dílem mezi " + sklon(d, ["kamaráda", "kamarády", "kamarádů"]) + " tak, aby nezbyla žádná koruna. Půjde to?",
    vypocet: n + " : " + d + " = " + podil + (zbytek > 0 ? " zb. " + zbytek : ""),
    odpoved: zbytek === 0
      ? "Ano, každý dostane " + podil + " Kč."
      : "Ne, zbylo by " + zbytek + " Kč."
  };
}

// --- Napojení na témata ---
const dlSlovniVse = function () {
  return vyber([dlSlovniD, dlSlovniN, dlSlovniPrvocislo, dlSlovniZnaky])();
};

slovniPodleTematu["Největší společný dělitel – D(a, b)"] = dlSlovniD;
slovniPodleTematu["Nejmenší společný násobek – n(a, b)"] = dlSlovniN;
slovniPodleTematu["Prvočísla a čísla složená"] = dlSlovniPrvocislo;
slovniPodleTematu["Znaky dělitelnosti"] = dlSlovniZnaky;
slovniPodleTematu["Násobky a dělitelé"] = function () { return vyber([dlSlovniD, dlSlovniN])(); };

// Nový druh pro ruční výběr: "delitelnost"
const dlPuvodniDruh = slovniUlohaDruh;
slovniUlohaDruh = function (druh) {
  if (druh === "delitelnost") return dlSlovniVse();
  return dlPuvodniDruh(druh);
};
