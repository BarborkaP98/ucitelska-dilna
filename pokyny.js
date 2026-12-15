// ---------- Pokyny (zadání) nad příklady ----------
// Načítá se jako poslední, po souhrn.js.

function pokynProTema(nazev) {
  let m;
   if (window.pokynyGeometrie && window.pokynyGeometrie[nazev]) return window.pokynyGeometrie[nazev];
  if (/Násobky a dělitelé/.test(nazev)) return "Napiš násobky nebo dělitele, nebo odpověz ano / ne.";
  if (/Znaky dělitelnosti/.test(nazev)) return "Rozhodni a napiš ano nebo ne.";
  if (/Prvočísla/.test(nazev)) return "Rozhodni (ano / ne), nebo vypiš prvočísla.";
  if (/Největší společný dělitel/.test(nazev)) return "Najdi největšího společného dělitele.";
  if (/Nejmenší společný násobek/.test(nazev)) return "Najdi nejmenší společný násobek.";
  if (/součin prvočísel/.test(nazev)) return "Rozlož číslo na součin prvočísel.";
  if (/seřaď pod sebe/.test(nazev)) return "Vypočítej.";
  if ((m = nazev.match(/^Zaokrouhlování.* na (.+)$/))) {
    const cil = m[1] === "celé" ? "celá čísla" : m[1];
    return "Zaokrouhli na " + cil + ".";
  }
  if (/Porovnávání/.test(nazev)) return "Doplň znaménko <, > nebo =.";
  if (/Číselný obor|Přirozená čísla/.test(nazev)) return "Doplň znaménko <, > nebo =, napiš číslo před a po, nebo sečti.";
  if (/Doplňování/.test(nazev)) return "Doplň chybějící číslo do čtverečku.";
  if (/Písemné sčítání a odčítání desetinných/.test(nazev)) return "Vypočítej písemně.";
  if (/Dělení se zbytkem|Písemné dělení/.test(nazev)) return "Vypočítej. Pokud vyjde zbytek, napiš ho.";
  if (/Písemné/.test(nazev)) return "Vypočítej písemně.";
  if (/Pořadí operací/.test(nazev)) return "Vypočítej a dodržuj pořadí operací.";
  if (/Jednotky/.test(nazev)) return "Převeď jednotky.";
  if (/výpočet strany/.test(nazev)) return "Vypočítej neznámou stranu.";
  if (/Obvod a obsah/.test(nazev)) return "Vypočítej obvod nebo obsah, podle toho, na co se ptá zadání.";
  if (/^Obvod/.test(nazev)) return "Vypočítej obvod.";
  if (/^Obsah/.test(nazev)) return "Vypočítej obsah.";
  return "Vypočítej.";
}

// Každý příklad dostane pokyn podle svého tématu (jen jednou, kdyby se soubor načetl znovu)
if (!window.pokynyPripojeny) {
  window.pokynyPripojeny = true;
  Object.keys(generatory).forEach(function (nazev) {
    const puvodni = generatory[nazev];
    generatory[nazev] = function () {
      const p = puvodni();
      p.pokyn = pokynProTema(nazev);
      return p;
    };
  });
}

// Před první příklad každé skupiny se vloží řádek s pokynem
const puvodniRamecky = vytvorRamecky;

vytvorRamecky = function (polozky, jeReseni) {
  const mrizka = puvodniRamecky(polozky, jeReseni);
  if (jeReseni) return mrizka;

  const ramecky = mrizka.querySelectorAll(".ramecek");
  let posledni = null;

  polozky.forEach(function (p, i) {
    if (p.pokyn && p.pokyn !== posledni) {
      const radek = document.createElement("div");
      radek.className = "pokyn";
      radek.textContent = p.pokyn;
      mrizka.insertBefore(radek, ramecky[i]);
      posledni = p.pokyn;
    }
  });

  return mrizka;
};
// ---------- Pokyny podle materiálu ----------
// Pracovní list: podrobné pokyny. Test a souhrnný test: jen "Vypočítej." / "Vyřeš.",
// kromě témat, kde je pokyn nutný (např. zaokrouhlování, obrázky).

const pokynPlny = pokynProTema;

// Témata, u kterých se pokyn v testu nezkracuje (upravte podle potřeby)
const pokynVyjimky = [/Zaokrouhlování/, /obrázk/i];

pokynProTema = function (nazev) {
  const jeTest = material.value === "test" || material.value === "souhrn";

  if (/Vytýkání/.test(nazev)) return "Vypočítej.";
  if (!jeTest) return pokynPlny(nazev);

  const vyjimka = pokynVyjimky.some(function (re) { return re.test(nazev); });
  if (vyjimka) return pokynPlny(nazev);

  return /rovnic|Soustav/i.test(nazev) ? "Vyřeš." : "Vypočítej.";
};
