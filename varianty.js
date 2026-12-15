// ---------- Varianta B se stejnou úrovní jako varianta A ----------
// Načítá se úplně POSLEDNÍ (po pokyny.js).
// Přepisuje: vygenerujPriklady, vygenerujSlovni, souhrnPriklady, souhrnSlovni.

function vaCislice(s) {
  return String(s).replace(/\u00A0/g, "").replace(/\d+/g, function (m) { return "#" + m.length; });
}

// Přísný profil příkladu
function vaPodpisPriklad(p) {
  let s = vaCislice(p.text);

  const m = String(p.text).replace(/\u00A0/g, "").match(/^(\d+) ([+−]) (\d+) =$/);
  if (m && typeof jePrechodPisemneScitani === "function") {
    const a = Number(m[1]), b = Number(m[3]);
    s += m[2] === "+" ? "|p" + jePrechodPisemneScitani(a, b) : "|p" + jePrechodPisemneOdcitani(a, b);
  }

  const v = String(p.vysledek);
  s += "|" + (/\d/.test(v) ? vaCislice(v) : v);
  if (p.pisemne) s += "|pis" + (p.pisemne.mista || 1);
  return s;
}

// Volnější profil: jen operace a počet číslic
function vaVolnyPriklad(p) {
  return vaCislice(p.text).replace(/[A-Za-zěščřžýáíéúůďťňó]/g, "_");
}

function vaPodpisSlovni(u) {
  const kw = (String(u.text).match(/o kolik|kolikrát|dohromady|Kč|zbyl|chyb|každý|rovným dílem|polovinu|třetinu|procent|%|obvod|obsah/gi) || [])
    .map(function (x) { return x.toLowerCase(); }).sort().join(",");
  return vaCislice(u.vypocet).replace(/[A-Za-zěščřžýáíéúůďťňó]/g, "_") + "|" + kw;
}

function vaVolnySlovni(u) {
  return vaCislice(u.vypocet).replace(/[A-Za-zěščřžýáíéúůďťňó]/g, "_");
}

// Pro každou pozici v A vyrobí B se stejným profilem, ale jinými čísly
function vaZrcadli(reference, generatorNaPozici, pouzite, podpis, volny) {
  const vysledek = [];

  reference.forEach(function (ref, i) {
    const g = generatorNaPozici(i);
    const cil = podpis(ref), cilVolny = volny(ref);
    let shoda = null, aspon = null, nejaky = null;

    for (let pokus = 0; pokus < 400; pokus++) {
      const p = g();
      if (!p) break;
      if (pouzite.has(p.text)) continue;
      if (!nejaky) nejaky = p;
      if (podpis(p) === cil) { shoda = p; break; }
      if (!aspon && volny(p) === cilVolny) aspon = p;
    }

    const volba = shoda || aspon || nejaky || g();
    if (volba) {
      pouzite.add(volba.text);
      vysledek.push(volba);
    }
  });

  return vysledek;
}

// ---------- Obyčejný test ----------

const vaPuvodniPriklady = vygenerujPriklady;
const vaMapaPriklady = new WeakMap();

vygenerujPriklady = function (generator, pocet, pouzite) {
  const A = vaMapaPriklady.get(pouzite);
  if (!A) {
    const prvni = vaPuvodniPriklady(generator, pocet, pouzite);
    vaMapaPriklady.set(pouzite, prvni);
    return prvni;
  }
  return vaZrcadli(A, function () { return generator; }, pouzite, vaPodpisPriklad, vaVolnyPriklad);
};

const vaPuvodniSlovni = vygenerujSlovni;
const vaMapaSlovni = new WeakMap();

vygenerujSlovni = function (pocet, druh, pouzite) {
  const A = vaMapaSlovni.get(pouzite);
  if (!A) {
    const prvni = vaPuvodniSlovni(pocet, druh, pouzite);
    vaMapaSlovni.set(pouzite, prvni);
    return prvni;
  }
  return vaZrcadli(A, function () { return function () { return jednaSlovniUloha(druh); }; }, pouzite, vaPodpisSlovni, vaVolnySlovni);
};

// ---------- Souhrnný test ----------

const vaPuvodniSouhrnPriklady = souhrnPriklady;
const vaMapaSouhrnPriklady = new WeakMap();

souhrnPriklady = function (prirazene, pouzite) {
  const A = vaMapaSouhrnPriklady.get(pouzite);
  if (!A) {
    const prvni = vaPuvodniSouhrnPriklady(prirazene, pouzite);
    vaMapaSouhrnPriklady.set(pouzite, prvni);
    return prvni;
  }
  return vaZrcadli(A, function (i) { return generatory[prirazene[i]]; }, pouzite, vaPodpisPriklad, vaVolnyPriklad);
};

const vaPuvodniSouhrnSlovni = souhrnSlovni;
const vaMapaSouhrnSlovni = new WeakMap();

souhrnSlovni = function (plan, druh, pouzite) {
  const A = vaMapaSouhrnSlovni.get(pouzite);
  if (!A) {
    const prvni = vaPuvodniSouhrnSlovni(plan, druh, pouzite);
    vaMapaSouhrnSlovni.set(pouzite, prvni);
    return prvni;
  }
  return vaZrcadli(A, function (i) {
    const nazev = plan[i];
    return function () { return nazev ? slovniPodleTematu[nazev]() : slovniUlohaDruh(druh); };
  }, pouzite, vaPodpisSlovni, vaVolnySlovni);
};
