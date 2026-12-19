// ---------- Hledání a skupiny témat ----------
// Načítá se PO souhrn.js. Používá: temata, generatory, rocnik, tema, material, souhrnPanel.

(function () {
  // [regulární výraz názvu tématu, název skupiny]; platí první shoda
  const SKUPINY = [
    [/růměr/, "Statistika"],
    [/Soustav/, "Soustavy rovnic"],
    [/Lomené/, "Lomené výrazy"],
    [/rovnic/i, "Rovnice"],
    [/Vytýkání|Mnohočlen|Výrazy|Vzorce/, "Výrazy a mnohočleny"],
    [/ocnin|odmocnin|10ⁿ/, "Mocniny a odmocniny"],
    [/Funkc|Goniometr/, "Funkce a goniometrie"],
    [/Finanční/, "Finanční matematika"],
    [/Poměr|[Úú]měrnost|Měřítko/, "Poměr a úměrnost"],
    [/[Pp]rocent|Promile|Zdražení|Základ: kolik/, "Procenta"],
    [/Racionální|Celá|celých|Opačné číslo/, "Celá a racionální čísla"],
    [/[Zz]lom[ek]/, "Zlomky"],
    [/desetinn/, "Desetinná čísla"],
    [/Dělitelnost|Násobky a dělitelé|Znaky dělitelnosti|Prvočísl|společný|součin prvočísel/, "Dělitelnost"],
    [/Pořadí operací/, "Pořadí operací"],
    [/Doplňování/, "Doplňování"],
    [/Jednotky|Převody jednotek/, "Jednotky"],
    [/Obvod|Obsah|obsah|Úhl|rojúhelník|Rýsování|konstrukc|Tělesa|tělesa|Povrch|povrch|Objem|objem|Pythagor|Kruh|kružnic|Válec|Osová|Shodnost|eometrick|přímka|Měření|Podobnost|Tvary|ranol/, "Geometrie"],
    [/Zaokrouhlování/, "Zaokrouhlování"],
    [/Písemné/, "Písemné počítání"],
    [/Násobení|Dělení|Skupink/, "Násobení a dělení"],
    [/Porovnávání|Číselný obor|Číselná|Přirozená čísla|Desítkový/, "Čísla a porovnávání"],
    [/Sčítání|Odčítání|Počítání|O kolik/, "Sčítání a odčítání"],
    [/Slovní úlohy/, "Slovní úlohy"]
  ];

  function skupinaPro(nazev) {
    for (let i = 0; i < SKUPINY.length; i++) {
      if (SKUPINY[i][0].test(nazev)) return SKUPINY[i][1];
    }
    return "Ostatní";
  }

  function norm(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function shoda(q, text) {
    const t = norm(text);
    return q.split(/\s+/).every(function (w) { return t.indexOf(w) !== -1; });
  }

  // Enter v hledání nesmí odeslat formulář (obnovilo by stránku)
  function bezOdeslani(input, naEnter) {
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (naEnter) naEnter();
      }
    });
  }
  if (tema.form) {
    tema.form.addEventListener("submit", function (e) { e.preventDefault(); });
  }

  // ---------- Vzhled ----------
  const styl = document.createElement("style");
  styl.textContent =
    "#tema{display:none !important}" +
    "#temaPicker{margin-bottom:20px}" +
    ".tp-souhrn{display:block;padding:12px;border:2px solid var(--text-karty);border-radius:8px;background:#fff;cursor:pointer;font-weight:700;list-style:none}" +
    ".tp-telo{margin-top:8px;border:1px solid #cdbf9d;border-radius:8px;padding:8px;background:#f1ebdd}" +
    ".tp-hledej{width:100%;box-sizing:border-box;padding:10px;font-size:1rem;font-family:inherit;border:2px solid var(--text-karty);border-radius:8px;margin-bottom:8px}" +
    ".tp-seznam{max-height:340px;overflow:auto}" +
    ".tp-skupina summary{cursor:pointer;font-weight:700;padding:6px 0}" +
    ".tp-tema{display:block;width:100%;text-align:left;background:transparent;color:var(--text-karty);font-family:inherit;font-size:.95rem;font-weight:400;border-radius:6px;padding:8px 10px;margin:0}" +
    ".tp-tema:hover{background:#fff3cd}" +
    ".tp-tema.vybrane{background:var(--akcent);font-weight:700}" +
    ".tp-tema.bez{opacity:.5}" +
    ".tp-znacka{font-size:.75rem;color:#777;margin-left:6px;font-weight:400}" +
    ".tp-nic{padding:8px;color:#777}";
  document.head.appendChild(styl);

  // ---------- Stavba výběru ----------
  const obal = document.createElement("div");
  obal.id = "temaPicker";
  const det = document.createElement("details");
  const sum = document.createElement("summary");
  sum.className = "tp-souhrn";
  const telo = document.createElement("div");
  telo.className = "tp-telo";
  const hledej = document.createElement("input");
  hledej.type = "search";
  hledej.className = "tp-hledej";
  hledej.placeholder = "Hledat téma (např. zlomky, rovnice, obvod)";
  const seznam = document.createElement("div");
  seznam.className = "tp-seznam";

  telo.appendChild(hledej);
  telo.appendChild(seznam);
  det.appendChild(sum);
  det.appendChild(telo);
  obal.appendChild(det);
  tema.insertAdjacentElement("afterend", obal);

  let otevrenaSkupina = null;
  let prvniVysledek = null;

  function vyberTema(r, nazev) {
    if (rocnik.value !== r) {
      rocnik.value = r;
      rocnik.dispatchEvent(new Event("change"));   // synchronně naplní témata
    }
    tema.value = nazev;
    tema.dispatchEvent(new Event("change"));
    hledej.value = "";
    otevrenaSkupina = null;
    det.open = false;
    vykresli();
  }

  function tlacitko(nazev, r, znacka) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tp-tema" + (generatory[nazev] ? "" : " bez") +
      (nazev === tema.value && r === rocnik.value ? " vybrane" : "");
    b.textContent = nazev;
    if (znacka) {
      const z = document.createElement("span");
      z.className = "tp-znacka";
      z.textContent = r + ". ročník";
      b.appendChild(z);
    }
    b.addEventListener("click", function () { vyberTema(r, nazev); });
    return b;
  }

  function vykresliSkupiny() {
    const r = rocnik.value;
    const poradi = [];
    const mapa = {};

    (temata[r] || []).forEach(function (n) {
      const klic = skupinaPro(n);
      if (!mapa[klic]) {
        mapa[klic] = { nazev: klic, temata: [] };
        poradi.push(klic);
      }
      mapa[klic].temata.push(n);
    });

    const vsechny = [];

    poradi.forEach(function (klic) {
      const g = mapa[klic];
      const d = document.createElement("details");
      d.className = "tp-skupina";
      d.open = klic === otevrenaSkupina;

      const s = document.createElement("summary");
      const jeVybrana = g.temata.indexOf(tema.value) !== -1;
      s.textContent = g.nazev + " (" + g.temata.length + ")" + (jeVybrana ? "  ●" : "");
      d.appendChild(s);

      g.temata.forEach(function (n) { d.appendChild(tlacitko(n, r, false)); });

      // otevřená je vždy jen jedna skupina
      d.addEventListener("toggle", function () {
        if (d.open) {
          otevrenaSkupina = klic;
          vsechny.forEach(function (x) { if (x !== d && x.open) x.open = false; });
        } else if (otevrenaSkupina === klic) {
          otevrenaSkupina = null;
        }
      });

      vsechny.push(d);
      seznam.appendChild(d);
    });
  }

  function vykresliVysledky(q) {
    let pocet = 0, prvni = null;
    Object.keys(temata).sort(function (a, b) { return a - b; }).forEach(function (r) {
      temata[r].forEach(function (n) {
        if (!generatory[n]) return;
        if (!shoda(q, n + " " + skupinaPro(n) + " " + r + ". ročník")) return;
        seznam.appendChild(tlacitko(n, r, true));
        if (!prvni) prvni = { r: r, n: n };
        pocet++;
      });
    });
    if (!pocet) {
      const p = document.createElement("div");
      p.className = "tp-nic";
      p.textContent = "Nic nenalezeno.";
      seznam.appendChild(p);
    }
    return prvni;
  }

  function vykresli() {
    seznam.innerHTML = "";
    sum.textContent = "▾ " + (tema.value || "Vyberte téma");
    const q = norm(hledej.value.trim());
    prvniVysledek = null;
    if (q) prvniVysledek = vykresliVysledky(q);
    else vykresliSkupiny();
  }

  // Při každém otevření výběru začít se sbalenými skupinami
  det.addEventListener("toggle", function () {
    if (det.open) { otevrenaSkupina = null; vykresli(); }
  });

  hledej.addEventListener("input", vykresli);
  bezOdeslani(hledej, function () {
    if (prvniVysledek) vyberTema(prvniVysledek.r, prvniVysledek.n);
  });

  // Kdykoli se seznam témat přestaví (změna ročníku, načtení dalších souborů), vykreslí se znovu
  new MutationObserver(vykresli).observe(tema, { childList: true });
  tema.addEventListener("change", vykresli);

  // U souhrnného testu se výběr tématu nepoužívá
  function zobrazPodleMaterialu() {
    obal.style.display = material.value === "souhrn" ? "none" : "";
  }
  material.addEventListener("change", zobrazPodleMaterialu);
  zobrazPodleMaterialu();
  vykresli();

  // ---------- Hledání v souhrnném testu ----------
  if (typeof souhrnPanel !== "undefined" && souhrnPanel) {
    const inp = document.createElement("input");
    inp.type = "search";
    inp.className = "tp-hledej";
    inp.placeholder = "Hledat téma";
    const nadpis = souhrnPanel.querySelector(".souhrn-nadpis");
    if (nadpis) nadpis.insertAdjacentElement("afterend", inp);
    else souhrnPanel.insertBefore(inp, souhrnPanel.firstChild);

    bezOdeslani(inp, null);
    inp.addEventListener("input", function () {
      const q = norm(inp.value.trim());
      souhrnPanel.querySelectorAll("details").forEach(function (d) {
        let nejake = false;
        d.querySelectorAll("label.souhrn-polozka").forEach(function (l) {
          const ok = !q || shoda(q, l.textContent);
          l.style.display = ok ? "" : "none";
          if (ok) nejake = true;
        });
        d.style.display = nejake ? "" : "none";
        d.open = q ? nejake : false;
      });
    });
  }
})();
