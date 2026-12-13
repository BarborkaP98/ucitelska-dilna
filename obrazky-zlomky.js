// ---------- Obrázky: zlomky v 4. a 5. ročníku ----------
// Načítá se PO obrazky-deleni.js a PŘED souhrn.js.
// Používá: obSvg, obTvar, obText, obTvary, geoReg, vyber, nahodneCislo, vytvorRamecky.

const zoSed = "#b5b5b5";

const zoSlova = { 2: "polovinu", 3: "třetinu", 4: "čtvrtinu", 5: "pětinu", 6: "šestinu", 8: "osminu", 10: "desetinu" };
const zoSlovaPl = { 2: "poloviny", 3: "třetiny", 4: "čtvrtiny", 5: "pětiny", 6: "šestiny", 8: "osminy", 10: "desetiny" };

function zoRozsah(k) {
  const a = [];
  for (let i = 0; i < k; i++) a.push(i);
  return a;
}

// ---------- Kreslení ----------

// Kruh rozdělený na n stejných výsečí; vyb = pole indexů vybarvených dílů
function zoKruh(n, vyb, cx, cy, r) {
  let kod = "";
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / n;
    const a1 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n;
    const x0 = (cx + r * Math.cos(a0)).toFixed(1), y0 = (cy + r * Math.sin(a0)).toFixed(1);
    const x1 = (cx + r * Math.cos(a1)).toFixed(1), y1 = (cy + r * Math.sin(a1)).toFixed(1);
    const vypln = vyb.indexOf(i) !== -1 ? zoSed : "#fff";
    kod += '<path d="M' + cx + ',' + cy + ' L' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 0,1 ' + x1 + ',' + y1 +
           ' Z" fill="' + vypln + '" stroke="#000" stroke-width="2" stroke-linejoin="round"/>';
  }
  return kod;
}

// Pruh rozdělený na n stejných dílů
function zoPruh(n, vyb, w, h, y) {
  const s = w / n;
  let kod = "";
  for (let i = 0; i < n; i++) {
    const vypln = vyb.indexOf(i) !== -1 ? zoSed : "#fff";
    kod += '<rect x="' + (i * s).toFixed(1) + '" y="' + (y || 0) + '" width="' + s.toFixed(1) + '" height="' + h +
           '" fill="' + vypln + '" stroke="#000" stroke-width="2"/>';
  }
  return kod;
}

// typ = "kruh" nebo "pruh"; deleno = false nakreslí prázdný tvar bez dílů
function zoNakresli(typ, n, vyb, deleno) {
  if (typ === "kruh") {
    if (!deleno) return obSvg(92, 92, '<circle cx="46" cy="46" r="46" fill="#fff" stroke="#000" stroke-width="2"/>');
    return obSvg(92, 92, zoKruh(n, vyb, 46, 46, 46));
  }
  if (!deleno) return obSvg(240, 44, '<rect x="0" y="0" width="240" height="44" fill="#fff" stroke="#000" stroke-width="2"/>');
  return obSvg(240, 44, zoPruh(n, vyb, 240, 44, 0));
}

function zoTyp(n) {
  return (n <= 10 && Math.random() < 0.5) ? "kruh" : "pruh";
}

// Množina tvarů v řadách; vyb = kolik prvních je vybarvených
function zoSloupce(N) {
  const c = [6, 5, 4, 8, 3, 10].filter(function (x) { return N % x === 0; });
  return c.length ? c[0] : Math.min(N, 8);
}

function zoMnozinaSvg(N, vyb, tvar) {
  const c = zoSloupce(N), bunka = 28, radku = Math.ceil(N / c);
  let kod = "";
  for (let i = 0; i < N; i++) {
    kod += obTvar(tvar, (i % c) * bunka + bunka / 2, Math.floor(i / c) * bunka + bunka / 2, 10, i < vyb ? zoSed : "#fff");
  }
  return obSvg(c * bunka, radku * bunka, kod);
}

// ---------- Jaká část je vybarvená ----------

function zoCast(jm) {
  const n = vyber(jm), k = nahodneCislo(1, n - 1);
  return {
    text: "Jaká část obrázku je vybarvená?\nVybarveno:",
    vysledek: k + "/" + n,
    zoObr: zoNakresli(zoTyp(n), n, zoRozsah(k), true)
  };
}

// ---------- Vybarvi zadanou část ----------

// slovy = true: u jedné části se použije slovo (třetinu), jinak vždy zlomek
function zoVybarvi(jm, slovy) {
  const n = vyber(jm);
  const k = slovy ? nahodneCislo(1, Math.min(3, n - 1)) : nahodneCislo(1, n - 1);
  const typ = zoTyp(n);

  let co;
  if (slovy && k === 1 && zoSlova[n]) co = (n === 2 ? "" : "jednu ") + zoSlova[n];
  else co = k + "/" + n;

  return {
    text: "Vybarvi " + co + ".",
    vysledek: k + "/" + n,
    bezOdpovedi: true,
    zoObr: zoNakresli(typ, n, [], true),
    zoReseni: zoNakresli(typ, n, zoRozsah(k), true)
  };
}

// ---------- Rozděl a vybarvi ----------

function zoRozdel() {
  const n = vyber([2, 3, 4, 5, 10]);
  const typ = (n <= 4 && Math.random() < 0.5) ? "kruh" : "pruh";
  const tvar = typ === "kruh" ? "kruh" : "obdélník";
  return {
    text: "Rozděl " + tvar + " na " + zoSlovaPl[n] + " a vybarvi " + (n === 2 ? "" : "jednu ") + zoSlova[n] + ".",
    vysledek: "1/" + n,
    bezOdpovedi: true,
    zoObr: zoNakresli(typ, n, [], false),
    zoReseni: zoNakresli(typ, n, [0], true)
  };
}

// ---------- Část z množiny ----------

function zoMnozina(jm, vice) {
  const n = vyber(jm);
  const m = nahodneCislo(2, Math.max(2, Math.floor(24 / n)));
  const k = vice ? nahodneCislo(2, n - 1) : 1;
  const t = vyber(obTvary);
  const N = n * m;
  const co = vice ? k + "/" + n : zoSlova[n];
  return {
    text: "Vybarvi " + co + " " + t.gen + ".\nKolik jsi jich vybarvil(a)?",
    vysledek: k * m,
    zoObr: zoMnozinaSvg(N, 0, t.id),
    zoReseni: zoMnozinaSvg(N, k * m, t.id)
  };
}

// ---------- 5. ročník: porovnávání podle obrázku ----------

function zoPorovnani() {
  const jm = [2, 3, 4, 5, 6, 8, 10];
  let a, b, c, d;

  if (Math.random() < 0.15) {
    b = vyber([2, 3, 4, 5]);
    a = nahodneCislo(1, b - 1);
    c = a * 2; d = b * 2;
  } else {
    b = vyber(jm); a = nahodneCislo(1, b - 1);
    d = vyber(jm); c = nahodneCislo(1, d - 1);
  }

  const l = a * d, r = c * b;
  const znak = l < r ? "<" : l > r ? ">" : "=";
  const kod = zoPruh(b, zoRozsah(a), 240, 36, 0) + zoPruh(d, zoRozsah(c), 240, 36, 46);

  return {
    text: "Porovnej podle obrázku.\n" + a + "/" + b + " □ " + c + "/" + d,
    vysledek: znak,
    zoObr: obSvg(240, 82, kod)
  };
}

// ---------- 5. ročník: číselná osa ----------

function zoOsa() {
  const dve = Math.random() < 0.4;
  const n = dve ? vyber([2, 3, 4, 5]) : vyber([2, 3, 4, 5, 6, 8, 10]);
  const celk = dve ? 2 * n : n;
  let k;
  do { k = nahodneCislo(1, celk - 1); } while (dve && k === n);

  const W = 240, x0 = 10, krok = (dve ? W / 2 : W) / n, y = 26;
  let kod = '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + W) + '" y2="' + y + '" stroke="#000" stroke-width="2"/>';

  for (let i = 0; i <= celk; i++) {
    const x = (x0 + i * krok).toFixed(1);
    const velka = i % n === 0;
    const v = velka ? 8 : 5;
    kod += '<line x1="' + x + '" y1="' + (y - v) + '" x2="' + x + '" y2="' + (y + v) + '" stroke="#000" stroke-width="' + (velka ? 2 : 1.5) + '"/>';
    if (velka) kod += obText(String(i / n), x, y + 28, 16);
  }

  const xm = x0 + k * krok;
  kod += '<polygon points="' + (xm - 6).toFixed(1) + ',' + (y - 22) + ' ' + (xm + 6).toFixed(1) + ',' + (y - 22) + ' ' + xm.toFixed(1) + ',' + (y - 10) + '" fill="#000"/>';

  const vysl = (dve && k > n)
    ? k + "/" + n + " = " + Math.floor(k / n) + " " + (k % n) + "/" + n
    : k + "/" + n;

  return {
    text: "Jaký zlomek označuje šipka?\nZlomek:",
    vysledek: vysl,
    siroka: true,
    zoObr: obSvg(W + 20, 62, kod)
  };
}

// ---------- 5. ročník: smíšená čísla na obrázku ----------

function zoSmisena() {
  const n = vyber([2, 3, 4, 5, 6, 8]);
  const w = nahodneCislo(1, 2), c = nahodneCislo(1, n - 1);
  const K = w * n + c;
  const kruhu = w + 1;
  let kod = "";

  for (let j = 0; j < kruhu; j++) {
    const vyb = Math.min(n, Math.max(0, K - j * n));
    kod += zoKruh(n, zoRozsah(vyb), j * 84 + 36, 36, 36);
  }

  return {
    text: "Zapiš vybarvenou část\nsmíšeným číslem a nepravým zlomkem.\nVybarveno:",
    vysledek: w + " " + c + "/" + n + " = " + K + "/" + n,
    siroka: true,
    zoObr: obSvg(kruhu * 84 - 12, 72, kod)
  };
}

// ---------- Mixy ----------

const zoJm4 = [2, 3, 4, 5, 6, 8, 10];
const zoJm5 = [3, 4, 5, 6, 7, 8, 9, 10, 12];

function zoMix4() {
  return vyber([
    function () { return zoCast(zoJm4); },
    function () { return zoVybarvi(zoJm4, true); },
    zoRozdel,
    function () { return zoMnozina([2, 3, 4, 5, 10], false); }
  ])();
}

function zoMix5() {
  return vyber([
    function () { return zoCast(zoJm5); },
    function () { return zoVybarvi(zoJm5, false); },
    zoPorovnani,
    zoOsa,
    zoSmisena,
    function () { return zoMnozina([3, 4, 5, 6, 8], true); }
  ])();
}

// ---------- Vložení obrázku do rámečku (zadání i řešení) ----------

const zoPuvodniRamecky = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = zoPuvodniRamecky(polozky, jeReseni);
  const ramecky = mrizka.querySelectorAll(".ramecek");

  polozky.forEach(function (p, i) {
    const r = ramecky[i];
    const svg = jeReseni ? p.zoReseni : p.zoObr;
    if (!svg || !r) return;

    r.classList.add("ramecek-vicerad", "ramecek-obrazek");

    const misto = document.createElement("div");
    misto.className = "obrazek";
    misto.innerHTML = svg;

    if (jeReseni) {
      const spany = r.querySelectorAll("span");
      const obsah = spany[1];          // první je číslo úlohy, druhý je výsledek
      if (obsah) r.insertBefore(misto, obsah); else r.appendChild(misto);
      return;
    }

    const radek = r.querySelector(".radek-odpovedi");
    if (p.bezOdpovedi) {
      // zadání nahoře, pod ním obrázek, bez linky na odpověď
      if (radek) {
        const linka = radek.querySelector(".mezera");
        if (linka) linka.remove();
        r.insertBefore(misto, radek.nextSibling);
      } else {
        r.appendChild(misto);
      }
    } else if (radek) {
      r.insertBefore(misto, radek);    // zadání, obrázek, řádek s odpovědí
    } else {
      r.appendChild(misto);
    }
  });

  return mrizka;
};

// ---------- Napojení na témata ----------

const zoPokCast = "Podívej se na obrázek a napiš zlomek, který označuje vybarvenou část.";
const zoPokVyb = "Vybarvi část obrázku podle zadání.";
const zoPokMn = "Vybarvi část podle zadání a spočítej.";

// 4. ročník
geoReg("4", "Zlomky: jaká část je vybarvená (jednoduché)", function () { return zoCast(zoJm4); }, zoPokCast);
geoReg("4", "Zlomky: vybarvi zadanou část (jednoduché)", function () { return zoVybarvi(zoJm4, true); }, zoPokVyb);
geoReg("4", "Zlomky: rozděl a vybarvi", zoRozdel, "Rozděl obrázek na stejné díly a vybarvi část podle zadání.");
geoReg("4", "Zlomky: část z množiny (jednoduché)", function () { return zoMnozina([2, 3, 4, 5, 10], false); }, zoPokMn);
geoReg("4", "Zlomky – základní seznámení", zoMix4, "Podívej se na obrázek a splň zadání.");

// 5. ročník
geoReg("5", "Zlomky: jaká část je vybarvená (obecné zlomky)", function () { return zoCast(zoJm5); }, zoPokCast);
geoReg("5", "Zlomky: vybarvi zadanou část (obecné zlomky)", function () { return zoVybarvi(zoJm5, false); }, zoPokVyb);
geoReg("5", "Zlomky: porovnávání podle obrázku", zoPorovnani, "Podívej se na obrázek a doplň znaménko <, > nebo =.");
geoReg("5", "Zlomky na číselné ose", zoOsa, "Podívej se na číselnou osu a zapiš zlomek.");
geoReg("5", "Zlomky: smíšená čísla na obrázku", zoSmisena, "Podívej se na obrázek a zapiš vybarvenou část.");
geoReg("5", "Zlomky: část z množiny (obecné zlomky)", function () { return zoMnozina([3, 4, 5, 6, 8], true); }, zoPokMn);
geoReg("5", "Zlomky", zoMix5, "Podívej se na obrázek a splň zadání.");

naplnTemata();
