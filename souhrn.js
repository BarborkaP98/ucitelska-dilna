// ---------- Souhrnný test z vybraných témat ----------
// Načítá se jako poslední.

// Panel se zaškrtávacími políčky, vložený do formuláře nad blok s testem
const souhrnPanel = document.createElement("div");
souhrnPanel.id = "souhrnVyber";
souhrnPanel.style.display = "none";

(function postavPanel() {
  const nadpis = document.createElement("div");
  nadpis.className = "souhrn-nadpis";
  nadpis.textContent = "Témata souhrnného testu:";
  souhrnPanel.appendChild(nadpis);

  Object.keys(temata).forEach(function (r) {
    const nazvy = temata[r].filter(function (n) { return generatory[n]; });
    if (nazvy.length === 0) return;

    const d = document.createElement("details");
    const s = document.createElement("summary");
    s.textContent = r + ". ročník";
    d.appendChild(s);

    nazvy.forEach(function (n) {
      const l = document.createElement("label");
      l.className = "souhrn-polozka";
      const c = document.createElement("input");
      c.type = "checkbox";
      c.value = n;
      l.appendChild(c);
      l.appendChild(document.createTextNode(n));
      d.appendChild(l);
    });

    souhrnPanel.appendChild(d);
  });

  testovaCast.parentNode.insertBefore(souhrnPanel, testovaCast);
})();

// Co se má kdy zobrazit
const stitekTema = document.querySelector('label[for="tema"]');

function zobrazSouhrn() {
  const jeSouhrn = material.value === "souhrn";
  const jeTest = material.value === "test";

  souhrnPanel.style.display = jeSouhrn ? "" : "none";
  testovaCast.hidden = !(jeSouhrn || jeTest);
  tema.style.display = jeSouhrn ? "none" : "";
  if (stitekTema) stitekTema.style.display = jeSouhrn ? "none" : "";
}

material.addEventListener("change", zobrazSouhrn);
zobrazSouhrn();

// Pomocné funkce
function michej(pole) {
  const kopie = pole.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = kopie[i]; kopie[i] = kopie[j]; kopie[j] = t;
  }
  return kopie;
}

// Rozdělí počet příkladů rovnoměrně mezi vybraná témata; stejná témata jsou pak za sebou
function rozdelTemata(vybrane, pocet) {
  const poradi = michej(vybrane);
  const prirazene = [];
  for (let i = 0; i < pocet; i++) prirazene.push(poradi[i % poradi.length]);
  prirazene.sort(function (a, b) { return vybrane.indexOf(a) - vybrane.indexOf(b); });
  return prirazene;
}

function souhrnPriklady(prirazene, pouzite) {
  return prirazene.map(function (nazev) {
    const g = generatory[nazev];
    let p;
    for (let pokus = 0; pokus < 30; pokus++) {
      p = g();
      if (!pouzite.has(p.text)) break;
    }
    pouzite.add(p.text);
    return p;
  });
}

// Plán slovních úloh: které téma bude na které pozici (losuje se jen jednou pro všechny varianty)
function planSlovni(pocet, druh, vybrane) {
  if (druh !== "auto") return new Array(pocet).fill(null);

  const sTemata = michej(vybrane.filter(function (n) { return slovniPodleTematu[n]; }));
  const plan = [];
  if (sTemata.length === 0) return plan;
  for (let i = 0; i < pocet; i++) plan.push(sTemata[i % sTemata.length]);
  return plan;
}

// Slovní úlohy podle plánu; null v plánu = druh zvolený ručně
function souhrnSlovni(plan, druh, pouzite) {
  const seznam = [];
  plan.forEach(function (nazev) {
    let u = null;
    for (let pokus = 0; pokus < 30; pokus++) {
      u = nazev ? slovniPodleTematu[nazev]() : slovniUlohaDruh(druh);
      if (!u || !pouzite.has(u.text)) break;
    }
    if (!u) return;
    pouzite.add(u.text);
    seznam.push(u);
  });
  return seznam;
}

// Hlavní obsluha: běží jen u materiálu "souhrnný test" a přepíše výstup obyčejného generování
tlacitko.addEventListener("click", function () {
  if (material.value !== "souhrn") return;

  const vybrane = Array.from(souhrnPanel.querySelectorAll("input:checked")).map(function (c) { return c.value; });
  vystup.innerHTML = "";

  if (vybrane.length === 0) {
    const info = document.createElement("div");
    info.className = "poznamka";
    info.textContent = "Vyberte aspoň jedno téma pro souhrnný test.";
    vystup.appendChild(info);
    return;
  }

  const pocet = Number(document.getElementById("pocet").value);
  const pocetSlovnich = Number(document.getElementById("pocetSlovnich").value);
  const druhSlovnich = document.getElementById("druhSlovnich").value;
  const varianta = document.getElementById("varianta").value;
  const varianty = varianta === "AB" ? ["A", "B"] : [varianta];
  const popis = function (v) { return varianta !== "A" ? " – varianta " + v : ""; };

   const pouzite = new Set();
  const prirazene = rozdelTemata(vybrane, pocet);                    // jednou pro všechny varianty
  const planSl = planSlovni(pocetSlovnich, druhSlovnich, vybrane);   // jednou pro všechny varianty
  const listy = varianty.map(function (v) {
    return {
      oznaceni: v,
      priklady: souhrnPriklady(prirazene, pouzite),
      slovni: souhrnSlovni(planSl, druhSlovnich, pouzite)
    };
  });

  // přehled témat (jen na obrazovce)
  const prehled = document.createElement("div");
  prehled.className = "poznamka";
  prehled.textContent = "Témata: " + vybrane.join("; ");
  vystup.appendChild(prehled);

  if (vybrane.length > pocet) {
    const upozorneni = document.createElement("div");
    upozorneni.className = "poznamka";
    upozorneni.textContent = "Témat je víc než příkladů, takže se některá téma do testu nedostala. Zvyšte počet příkladů.";
    vystup.appendChild(upozorneni);
  }

  if (pocetSlovnich > 0 && listy[0].slovni.length === 0) {
    const poznamka = document.createElement("div");
    poznamka.className = "poznamka";
    poznamka.textContent = "K vybraným tématům zatím nemáme slovní úlohy. Zvolte druh slovních úloh ručně.";
    vystup.appendChild(poznamka);
  }

  // zadání
  listy.forEach(function (l, index) {
    const sekce = document.createElement("section");
    sekce.className = "list-testu" + (index > 0 ? " dalsi-varianta" : "");

    const bodu = pocet + 2 * l.slovni.length;
    sekce.appendChild(vytvorHlavicku("Test" + popis(l.oznaceni), true, bodu));

    const mrizka = vytvorRamecky(l.priklady, false);
    sekce.appendChild(mrizka);
    vystup.appendChild(sekce);
    prizpusobPisma(mrizka);

    l.slovni.forEach(function (u, i) {
      sekce.appendChild(slovniBox(u, false, i + 1, l.slovni.length));
    });
  });

  // řešení
  listy.forEach(function (l, index) {
    const nadpisReseni = document.createElement("h2");
    nadpisReseni.className = index === 0 ? "reseni-nadpis" : "reseni-dalsi";
    nadpisReseni.textContent = "Řešení: Souhrnný test" + popis(l.oznaceni);
    vystup.appendChild(nadpisReseni);

    vystup.appendChild(vytvorRamecky(l.priklady, true));

    l.slovni.forEach(function (u, i) {
      vystup.appendChild(slovniBox(u, true, i + 1, l.slovni.length));
    });
  });

  const tisk = document.createElement("button");
  tisk.type = "button";
  tisk.className = "tisk-tlacitko";
  tisk.textContent = "Vytisknout / uložit jako PDF";
  tisk.addEventListener("click", function () { window.print(); });
  vystup.appendChild(tisk);
});
