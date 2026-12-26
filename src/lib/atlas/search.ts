import { DROGI, GRUPY, JEDNOSTKI, SRODOWISKA } from "./data";
import { DECYZJE, STAN_PO_ID } from "./stan-2410";
import type { Trafienie } from "./types";

export function zloz(tekst: string): string {
  return tekst
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l");
}

function punkty(hay: string, tokeny: string[]): number {
  const h = zloz(hay);
  let n = 0;
  for (const t of tokeny) {
    if (!t) continue;
    if (h === t) n += 48;
    else if (h.split(/[^a-z0-9]+/).includes(t)) n += 28;
    else if (h.includes(t)) n += 14;
  }
  return n;
}

export function tokenyZapytania(q: string): string[] {
  const parts = zloz(q)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return parts.filter((t) => t.length > 1 || t === "x");
}

export function szukaj(q: string): Trafienie[] {
  const tokeny = tokenyZapytania(q);
  if (tokeny.length === 0) return [];
  const out: Trafienie[] = [];

  for (const d of DROGI) {
    const pola = [d.nazwa, d.pytanie, d.kiedy, d.ostrzezenie ?? "", ...d.slowa, ...d.kroki.map((k) => k.czyn)];
    let p = 0;
    let dlaczego = "";
    const nazwa = punkty(d.nazwa, tokeny);
    const pytanie = punkty(d.pytanie + " " + d.kiedy, tokeny);
    const slowa = punkty(d.slowa.join(" "), tokeny);
    p += nazwa * 1.4 + pytanie + slowa * 1.2;
    if (nazwa) dlaczego = "nazwa drogi";
    else if (slowa) dlaczego = "słowo drogi";
    else if (pytanie) dlaczego = "po to jest ta droga";
    const trafione = tokeny.filter((t) => pola.some((pole) => zloz(pole).includes(t))).length;
    if (trafione === tokeny.length) p += 18;
    if (p > 0) out.push({ rodzaj: "droga", id: d.id, punkty: p, dlaczego });
  }

  for (const j of JEDNOSTKI) {
    const nazwa = punkty(j.imie + " " + j.slug, tokeny);
    const rola = punkty(j.rola, tokeny);
    const alias = punkty(j.aliasy.join(" "), tokeny);
    const stan = STAN_PO_ID[j.id];
    const reszta = punkty(
      [j.kim, j.ton, j.uwaga ?? "", ...j.slowa, ...j.zasady, stan?.stan ?? "", stan?.czeka ?? "", stan?.plan ?? "", ...(stan?.dopiski ?? []).map((d) => d.tresc)].join(" "),
      tokeny,
    );
    const p = nazwa * 1.6 + alias * 1.5 + rola + reszta * 0.45;
    if (p <= 0) continue;
    const dlaczego = nazwa || alias ? "jednostka" : rola ? "rola" : "w karcie";
    out.push({ rodzaj: "jednostka", id: j.id, punkty: p, dlaczego });
  }

  for (const g of GRUPY) {
    const p = punkty(g.nazwa, tokeny) * 1.5 + punkty(g.opis + " " + g.poCo + " " + g.slowa.join(" "), tokeny);
    if (p > 0) out.push({ rodzaj: "grupa", id: g.id, punkty: p, dlaczego: "grupa" });
  }

  for (const s of SRODOWISKA) {
    const p = punkty(s.nazwa, tokeny) * 1.5 + punkty(s.opis + " " + s.regula + " " + s.slowa.join(" "), tokeny);
    if (p > 0) out.push({ rodzaj: "srodowisko", id: s.id, punkty: p, dlaczego: "środowisko" });
  }

  for (const d of DECYZJE) {
    const nazwa = punkty(d.tytul, tokeny);
    const opis = punkty(d.opis + " " + (d.dopisek ?? "") + " " + d.slowa.join(" "), tokeny);
    const p = nazwa * 1.7 + opis;
    if (p > 0) out.push({ rodzaj: "decyzja", id: d.id, punkty: p + 8, dlaczego: nazwa ? "decyzja" : "w kolejce" });
  }

  out.sort((a, b) => b.punkty - a.punkty || a.rodzaj.localeCompare(b.rodzaj));
  return out;
}
