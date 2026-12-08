// ---------- Doplňování chybějícího čísla (1.-3. ročník) ----------
// Načítá se PO script.js, slovni-ulohy.js a pocty5.js.

const fDopl = formatuj;

// Sčítání a odčítání s chybějícím číslem
// max = horní hranice, prechod = "ano" / "ne" / null, min = nejmenší číslo, krok = 1 nebo 10 (zaokrouhlená čísla)
function doplnovani(max, prechod, min = 1, krok = 1) {
  const M = max / krok;
  const mn = Math.ceil(min / krok);
  let text, v;

  for (let pokus = 0; pokus < 1000; pokus++) {
    let maPrechod;

    if (Math.random() < 0.5) {
      const a = nahodneCislo(mn, M - mn) * krok;
      const b = nahodneCislo(mn, M - a / krok) * krok;
      const c = a + b;
      maPrechod = jePrechodScitani(a, b);
      if (Math.random() < 0.5) {
        text = "□ + " + fDopl(b) + " = " + fDopl(c); v = a;
      } else {
        text = fDopl(a) + " + □ = " + fDopl(c); v = b;
      }
    } else {
      const a = nahodneCislo(Math.max(2, 2 * mn), M) * krok;
      const b = nahodneCislo(mn, a / krok - mn) * krok;
      const c = a - b;
      maPrechod = jePrechodOdcitani(a, b);
      if (Math.random() < 0.5) {
        text = "□ − " + fDopl(b) + " = " + fDopl(c); v = a;
      } else {
        text = fDopl(a) + " − □ = " + fDopl(c); v = b;
      }
    }

    if (max <= 10 || !prechod || (prechod === "ano") === maPrechod) break;
  }

  return { text: text, vysledek: fDopl(v) };
}

// Násobení a dělení s chybějícím číslem
function doplnovaniNasobeni(tabulka) {
  const n = vyber(tabulka.filter(function (c) { return c > 1; }));
  const k = nahodneCislo(2, 10);
  const c = n * k;
  const druh = nahodneCislo(1, 4);

  if (druh === 1) return { text: n + " · □ = " + c, vysledek: k };
  if (druh === 2) return { text: "□ · " + k + " = " + c, vysledek: n };
  if (druh === 3) return { text: c + " : □ = " + k, vysledek: n };
  return { text: "□ : " + n + " = " + k, vysledek: c };
}

Object.assign(generatory, {
  "Doplňování do 10": function () { return doplnovani(10, null); },
  "Doplňování do 20": function () { return doplnovani(20, "ne"); },
  "Doplňování do 20 s přechodem přes desítku": function () { return doplnovani(20, "ano"); },
  "Doplňování do 100": function () { return doplnovani(100, "ne", 10); },
  "Doplňování do 100 s přechodem přes desítku": function () { return doplnovani(100, "ano", 10); },
  "Doplňování v násobilce 2, 3, 5, 10": function () { return doplnovaniNasobeni([2, 3, 5, 10]); },
  "Doplňování v celé násobilce": function () { return doplnovaniNasobeni([2, 3, 4, 5, 6, 7, 8, 9, 10]); },
  "Doplňování do 1 000": function () { return doplnovani(1000, null, 100, 10); }
});

// Vloží nová témata před první téma, které ještě nemá generátor (např. geometrie)
function pridejTemata(rocnikKlic, nazvy) {
  const seznam = temata[rocnikKlic];
  const i = seznam.findIndex(function (n) { return !generatory[n]; });
  if (i === -1) {
    nazvy.forEach(function (n) { seznam.push(n); });
  } else {
    seznam.splice.apply(seznam, [i, 0].concat(nazvy));
  }
}

pridejTemata("1", ["Doplňování do 10", "Doplňování do 20", "Doplňování do 20 s přechodem přes desítku"]);
pridejTemata("2", ["Doplňování do 100", "Doplňování do 100 s přechodem přes desítku", "Doplňování v násobilce 2, 3, 5, 10"]);
pridejTemata("3", ["Doplňování v celé násobilce", "Doplňování do 1 000"]);

naplnTemata();
