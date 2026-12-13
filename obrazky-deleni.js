// ---------- Obrázky: skupinky, násobilka a dělení se zbytkem ----------
// Načítá se PO obrazky1.js a PŘED souhrn.js.
// Používá: obTvar, obTvary, obSvg, geoReg, vyber, nahodneCislo, slovniPodleTematu, slovniDeleniSeZbytkem.

// Hromada tvarů v řadách po deseti
function obHromada(n, tvar) {
  const bunka = 28;
  const sloupcu = Math.min(n, 10);
  const radku = Math.ceil(n / 10);
  let kod = "";
  for (let i = 0; i < n; i++) {
    const cx = (i % 10) * bunka + bunka / 2;
    const cy = Math.floor(i / 10) * bunka + bunka / 2;
    kod += obTvar(tvar, cx, cy, 10, "#fff");
  }
  return obSvg(sloupcu * bunka, radku * bunka, kod);
}

// Řešení: každá skupinka v rámečku, zbytek v čárkovaném rámečku
function obReseniSkupin(n, d, tvar) {
  const q = Math.floor(n / d), z = n % d;
  const sl = Math.min(d, 5), radk = Math.ceil(d / 5);
  const bw = sl * 22 + 10, bh = radk * 22 + 10, mezera = 10, maxW = 420;
  const naRadek = Math.max(1, Math.floor((maxW + mezera) / (bw + mezera)));
  const boxu = q + (z > 0 ? 1 : 0);
  let kod = "";

  for (let g = 0; g < boxu; g++) {
    const jeZbytek = g === q;
    const pocet = jeZbytek ? z : d;
    const x = (g % naRadek) * (bw + mezera);
    const y = Math.floor(g / naRadek) * (bh + mezera);
    kod += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="8" fill="none" stroke="#000" stroke-width="2"' +
           (jeZbytek ? ' stroke-dasharray="5,4"' : '') + '/>';
    for (let i = 0; i < pocet; i++) {
      kod += obTvar(tvar, x + 5 + (i % 5) * 22 + 11, y + 5 + Math.floor(i / 5) * 22 + 11, 8, "#fff");
    }
  }

  const radku = Math.ceil(boxu / naRadek);
  return obSvg(Math.min(boxu, naRadek) * (bw + mezera) - mezera, radku * (bh + mezera) - mezera, kod);
}

// Vylosuje počet předmětů, dělitele, podíl a zbytek
function obDelData(max, dMin, dMax, sZbytkem) {
  for (let t = 0; t < 2000; t++) {
    const d = nahodneCislo(dMin, dMax);
    const q = nahodneCislo(2, Math.floor(max / d));
    const z = (sZbytkem && Math.random() < 0.8) ? nahodneCislo(1, d - 1) : 0;
    const n = d * q + z;
    if (n <= max && n >= 8) return { n: n, d: d, q: q, z: z };
  }
  return { n: 17, d: 5, q: 3, z: 2 };
}

// Dělení se zbytkem: děti samy obkroužují skupinky
function obDeleniZbytek(max) {
  const s = obDelData(max, 2, 9, true);
  const t = vyber(obTvary);
  return {
    text: "Zakroužkuj skupinky po " + s.d + ".\n" + s.n + " : " + s.d + " =",
    vysledek: s.q + (s.z > 0 ? " zb. " + s.z : ""),
    siroka: true,
    hromada: obHromada(s.n, t.id),
    reseniObr: obReseniSkupin(s.n, s.d, t.id)
  };
}

// Násobilka: kolik skupinek vznikne
function obSkupinky(max, delitele) {
  let d, q;
  do {
    d = vyber(delitele);
    q = nahodneCislo(2, Math.max(2, Math.floor(max / d)));
  } while (d * q > max || d * q < 6);
  const t = vyber(obTvary);
  return {
    text: "Zakroužkuj skupinky po " + d + ".\nKolik je skupinek?",
    vysledek: q,
    hromada: obHromada(d * q, t.id),
    reseniObr: obReseniSkupin(d * q, d, t.id)
  };
}

// ---------- Vložení obrázku do rámečku (zadání i řešení) ----------

const obdPuvodniRamecky = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = obdPuvodniRamecky(polozky, jeReseni);
  const ramecky = mrizka.querySelectorAll(".ramecek");

  polozky.forEach(function (p, i) {
    const r = ramecky[i];
    const svg = jeReseni ? p.reseniObr : p.hromada;
    if (!svg || !r) return;

    r.classList.add("ramecek-vicerad", "ramecek-obrazek");
    r.style.gridColumn = "1 / -1";

    const misto = document.createElement("div");
    misto.className = "obrazek";
    misto.innerHTML = svg;

    if (jeReseni) {
      const spany = r.querySelectorAll("span");
      const obsah = spany[1];          // první je číslo úlohy, druhý výsledek
      if (obsah) r.insertBefore(misto, obsah); else r.appendChild(misto);
    } else {
      const radek = r.querySelector(".radek-odpovedi");
      if (radek) r.insertBefore(misto, radek); else r.appendChild(misto);
    }
  });

  return mrizka;
};

// ---------- Napojení na témata ----------

const obdPokynDel = "Podívej se na obrázek. Zakroužkuj skupinky, napiš, kolik jich vznikne a kolik zbude.";
const obdPokynSk = "Podívej se na obrázek. Zakroužkuj skupinky a spočítej je.";

geoReg("2", "Skupinky po 2, 3, 5, 10 (obrázky)", function () { return obSkupinky(30, [2, 3, 5, 10]); }, obdPokynSk);
geoReg("3", "Skupinky: celá násobilka (obrázky)", function () { return obSkupinky(40, [2, 3, 4, 5, 6, 7, 8, 9]); }, obdPokynSk);
geoReg("3", "Dělení se zbytkem do 30 (obrázky)", function () { return obDeleniZbytek(30); }, obdPokynDel);
geoReg("3", "Dělení se zbytkem do 50 (obrázky)", function () { return obDeleniZbytek(50); }, obdPokynDel);
geoReg("4", "Dělení se zbytkem do 100 (obrázky)", function () { return obDeleniZbytek(100); }, obdPokynDel);

// Slovní úlohy k dělení se zbytkem
["Dělení se zbytkem do 30 (obrázky)", "Dělení se zbytkem do 50 (obrázky)", "Dělení se zbytkem do 100 (obrázky)"].forEach(function (n) {
  slovniPodleTematu[n] = slovniDeleniSeZbytkem;
});

naplnTemata();
