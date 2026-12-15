// ---------- 8. ročník: vytýkání s opačnými závorkami (x − 1 a 1 − x) ----------
// Načítá se PO vytykani.js a PŘED souhrn.js.
// Používá: geoReg, a8Vyraz, vtSoucet, vtSlozitejsi, generatory, temata, slovniPodleTematu, a8SlovniVyrazy.

function vtOpacne() {
  // dvojice opačných závorek: [první, druhá]
  let u, v;
  if (Math.random() < 0.5) {
    const m = nahodneCislo(1, 9);
    u = "x − " + m;
    v = m + " − x";
  } else {
    u = "x − y";
    v = "y − x";
  }
  if (Math.random() < 0.4) { const t = u; u = v; v = t; }

  // násobky před závorkami: dva různé z {číslo, a, b}
  const monos = [{}, { a: 1 }, { b: 1 }];
  const i = nahodneCislo(0, 2);
  let j;
  do { j = nahodneCislo(0, 2); } while (j === i);
  const m1 = monos[i], m2 = monos[j];
  const c1 = nahodneCislo(1, 6), c2 = nahodneCislo(1, 6);
  const t = Math.random() < 0.5 ? 1 : -1;     // znaménko před druhým členem

  function mult(c, m) {
    const ms = vtMono(m);
    return ms === "" ? (c === 1 ? "" : String(c)) : (c === 1 ? "" : String(c)) + ms;
  }

  const zadani = mult(c1, m1) + "(" + u + ")" +
                 (t < 0 ? " − " : " + ") + mult(c2, m2) + "(" + v + ") =";
  const vnitrek = vtSoucet([[c1, m1], [-t * c2, m2]]);

  return a8Vyraz(zadani, "(" + vnitrek + ")(" + u + ")");
}

function vtSlozitejsiPlus() {
  return Math.random() < 0.3 ? vtOpacne() : vtSlozitejsi();
}

// ---------- Napojení na témata ----------

geoReg("8", "Vytýkání: opačné závorky", vtOpacne,
  "Vytkni mínus jedničku, aby byly závorky stejné, a pak vytkni závorku.");

// Složitější vytýkání teď zahrnuje i opačné závorky
generatory["Vytýkání: složitější"] = vtSlozitejsiPlus;

// Řazení: hned za složitější vytýkání
(function () {
  const s = temata["8"];
  const nove = "Vytýkání: opačné závorky";
  const i = s.indexOf(nove);
  if (i !== -1) s.splice(i, 1);
  const p = s.indexOf("Vytýkání: složitější");
  s.splice(p === -1 ? s.length : p + 1, 0, nove);
})();

slovniPodleTematu["Vytýkání: opačné závorky"] = a8SlovniVyrazy;
// ---------- Stejné závorky v jiném pořadí: (x + 3) a (3 + x) ----------

function vtKomutativni() {
  let u, v;
  if (Math.random() < 0.5) {
    const m = nahodneCislo(1, 9);
    u = "x + " + m;
    v = m + " + x";
  } else {
    u = "x + y";
    v = "y + x";
  }
  if (Math.random() < 0.4) { const t = u; u = v; v = t; }

  // násobky před závorkami: dva různé z {číslo, a, b}
  const monos = [{}, { a: 1 }, { b: 1 }];
  const i = nahodneCislo(0, 2);
  let j;
  do { j = nahodneCislo(0, 2); } while (j === i);
  const m1 = monos[i], m2 = monos[j];

  let c1, c2;
  do { c1 = nahodneCislo(1, 6); c2 = nahodneCislo(1, 6); } while (a8Nsd(c1, c2) !== 1);
  const t = Math.random() < 0.5 ? 1 : -1;   // znaménko před druhým členem

  function mult(c, m) {
    return (c === 1 ? "" : String(c)) + vtMono(m);
  }

  const zadani = mult(c1, m1) + "(" + u + ")" +
                 (t < 0 ? " − " : " + ") + mult(c2, m2) + "(" + v + ") =";
  const vnitrek = vtSoucet([[c1, m1], [t * c2, m2]]);

  return a8Vyraz(zadani, "(" + vnitrek + ")(" + u + ")");
}

// Složitější vytýkání: opačné závorky a stejné závorky v jiném pořadí
generatory["Vytýkání: složitější"] = function () {
  const r = Math.random();
  if (r < 0.2) return vtOpacne();
  if (r < 0.4) return vtKomutativni();
  return vtSlozitejsi();
};

geoReg("8", "Vytýkání: stejné závorky (jiné pořadí)", vtKomutativni,
  "Vypočítej.");

// Řazení: hned za opačné závorky
(function () {
  const s = temata["8"];
  const nove = "Vytýkání: stejné závorky (jiné pořadí)";
  const i = s.indexOf(nove);
  if (i !== -1) s.splice(i, 1);
  const p = s.indexOf("Vytýkání: opačné závorky");
  s.splice(p === -1 ? s.length : p + 1, 0, nove);
})();

slovniPodleTematu["Vytýkání: stejné závorky (jiné pořadí)"] = a8SlovniVyrazy;
naplnTemata();
