// ---------- 8. ročník: složitější vytýkání ----------
// Načítá se PO algebra9.js a PŘED souhrn.js.
// Používá: geoReg, a8Poly, a8Nsd, a8Nenul, a8Vyraz, a8Mocnitel, a8SlovniVyrazy,
//          nahodneCislo, vyber, slovniPodleTematu, temata, naplnTemata.

// Jednočlen jako objekt, např. {a: 1, b: 2} = ab²
function vtMono(m) {
  return Object.keys(m).sort().map(function (k) {
    return k + (m[k] > 1 ? a8Mocnitel(m[k]) : "");
  }).join("");
}

function vtNas(m1, m2) {
  const r = {};
  [m1, m2].forEach(function (m) {
    Object.keys(m).forEach(function (k) { r[k] = (r[k] || 0) + m[k]; });
  });
  return r;
}

// termy = [[koeficient, jednočlen], ...] -> "6x² − 9xy + 3"
function vtSoucet(termy) {
  let s = "";
  termy.forEach(function (t) {
    const k = t[0], ms = vtMono(t[1]), abs = Math.abs(k);
    const clen = ms === "" ? String(abs) : (abs === 1 ? "" : abs) + ms;
    if (s === "") s = (k < 0 ? "−" : "") + clen;
    else s += (k < 0 ? " − " : " + ") + clen;
  });
  return s;
}

const vtSpolecne = [{}, { a: 1 }, { x: 1 }, { x: 2 }, { a: 1, b: 1 }, { b: 2 }, { x: 1, y: 1 }];

// Vnitřní členy se nesmí dát dál krátit (jejich největší společný jednočlen je 1)
const vtSady = [
  [{}, { y: 1 }],
  [{ x: 1 }, { y: 1 }],
  [{ a: 1 }, { b: 1 }],
  [{ x: 2 }, { y: 1 }],
  [{}, { x: 1 }, { y: 1 }],
  [{}, { x: 1 }, { x: 2 }],
  [{ a: 1 }, { b: 1 }, { a: 1, b: 1 }]
];

// Vytknutí čísla a proměnných ze tří nebo dvou členů
function vtMnoho() {
  for (let t = 0; t < 1000; t++) {
    const g = nahodneCislo(1, 6);
    const M = vyber(vtSpolecne);
    if (Object.keys(M).length === 0 && g === 1) continue;

    const sada = vyber(vtSady);
    const k = sada.map(function (m, i) { return i === 0 ? nahodneCislo(1, 5) : a8Nenul(-6, 6); });
    if (k.reduce(function (s, c) { return a8Nsd(s, c); }, 0) !== 1) continue;

    const neg = Math.random() < 0.25;
    const rozvinuty = sada.map(function (m, i) { return [(neg ? -1 : 1) * g * k[i], vtNas(M, m)]; });
    const vnitrek = sada.map(function (m, i) { return [k[i], m]; });
    const vysledek = (neg ? "−" : "") + (g === 1 ? "" : g) + vtMono(M) + "(" + vtSoucet(vnitrek) + ")";

    return a8Vyraz(vtSoucet(rozvinuty) + " =", vysledek);
  }
  return a8Vyraz("6x² + 9x =", "3x(2x + 3)");
}

// Vytknutí dvojčlenu: x(y + 3) − 5(y + 3) = (x − 5)(y + 3)
function vtDvojclen() {
  const m = a8Nenul(-7, 7), k1 = nahodneCislo(1, 4);
  let k2;
  do { k2 = a8Nenul(-6, 6); } while (a8Nsd(k1, k2) !== 1);
  const dv = "(" + a8Poly([1, m], "y") + ")";
  const abs = Math.abs(k2);
  return a8Vyraz(
    a8Poly([k1, 0]) + dv + (k2 < 0 ? " − " : " + ") + (abs === 1 ? "" : abs) + dv + " =",
    "(" + a8Poly([k1, k2]) + ")" + dv
  );
}

// Grupování: xy + nx + my + mn = (x + m)(y + n)
function vtGrupovani() {
  const m = a8Nenul(-7, 7), n = a8Nenul(-7, 7);
  const text = vtSoucet([[1, { x: 1, y: 1 }], [n, { x: 1 }], [m, { y: 1 }], [m * n, {}]]);
  return a8Vyraz(text + " =", "(" + a8Poly([1, m]) + ")(" + a8Poly([1, n], "y") + ")");
}

// Vytknutí a vzorec: g(x² − b²), g(x ± b)²
function vtVzorec() {
  const g = nahodneCislo(2, 5), b = nahodneCislo(2, 8);
  if (Math.random() < 0.5) {
    return a8Vyraz(a8Poly([g, 0, -g * b * b]) + " =", g + "(" + a8Poly([1, -b]) + ")(" + a8Poly([1, b]) + ")");
  }
  const s = Math.random() < 0.5 ? 1 : -1;
  return a8Vyraz(a8Poly([g, 2 * g * s * b, g * b * b]) + " =", g + "(" + a8Poly([1, s * b]) + ")²");
}

function vtSlozitejsi() {
  return vyber([vtMnoho, vtMnoho, vtDvojclen, vtGrupovani, vtVzorec])();
}

// ---------- Napojení na téma ----------

geoReg("8", "Vytýkání: složitější", vtSlozitejsi,
  "Vytkni před závorku. Kde to jde, rozlož výraz dál na součin.");

// Řazení: hned za lehčí vytýkání
(function () {
  const s = temata["8"];
  const nove = "Vytýkání: složitější";
  const i = s.indexOf(nove);
  if (i !== -1) s.splice(i, 1);
  const p = s.indexOf("Vytýkání před závorku");
  s.splice(p === -1 ? s.length : p + 1, 0, nove);
})();

slovniPodleTematu["Vytýkání: složitější"] = a8SlovniVyrazy;

naplnTemata();
