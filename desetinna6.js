// ---------- 6. ročník: sčítání a odčítání desetinných čísel nepísemně ----------
// Načítá se PO desetinna.js a PŘED souhrn.js.

// Čísla s různým počtem desetinných míst; dítě je samo seřadí pod sebe
function desNepisemne(maxCelych, maxDes) {
  const operace = Math.random() < 0.5 ? "+" : "−";
  let pa, pb, a, b, A, B, P;

  do {
    do {
      pa = nahodneCislo(0, maxDes);
      pb = nahodneCislo(0, maxDes);
    } while (pa === pb);

    a = nahodneCislo(desMocnina(pa), maxCelych * desMocnina(pa) - 1);
    b = nahodneCislo(desMocnina(pb), maxCelych * desMocnina(pb) - 1);
    P = Math.max(pa, pb);
    A = a * desMocnina(P - pa);
    B = b * desMocnina(P - pb);
  } while ((pa > 0 && a % 10 === 0) || (pb > 0 && b % 10 === 0) || A === B);

  // u odčítání je první číslo vždy větší
  if (operace === "−" && A < B) {
    let t = a; a = b; b = t;
    t = pa; pa = pb; pb = t;
    t = A; A = B; B = t;
  }

  const vysledek = operace === "+" ? A + B : A - B;
  return {
    text: desFmt(a, pa) + " " + operace + " " + desFmt(b, pb) + " =",
    vysledek: desFmtT(vysledek, P),
    siroka: true,
    mistoPod: 5   // výška volného místa na počítání (v em)
  };
}

Object.assign(generatory, {
  "Sčítání a odčítání desetinných čísel – seřaď pod sebe": function () { return desNepisemne(100, 3); }
});

// Rámeček s volným místem pod příkladem (a bez linky na odpověď)
const puvodniRameckyDes6 = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = puvodniRameckyDes6(polozky, jeReseni);
  if (jeReseni) return mrizka;

  const ramecky = mrizka.querySelectorAll(".ramecek");
  polozky.forEach(function (p, i) {
    if (!p.mistoPod) return;
    const r = ramecky[i];
    r.classList.add("ramecek-vicerad");

    const linka = r.querySelector(".mezera");
    if (linka) linka.remove();

    const misto = document.createElement("div");
    misto.className = "misto-pod";
    misto.style.height = p.mistoPod + "em";
    r.appendChild(misto);
  });

  return mrizka;
};

pridejTemata("6", ["Sčítání a odčítání desetinných čísel – seřaď pod sebe"]);
naplnTemata();
