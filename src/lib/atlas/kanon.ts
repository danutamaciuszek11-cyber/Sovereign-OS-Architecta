import { JEDNOSTKI } from "./data.ts";
import { DECYZJE } from "./stan-2410.ts";
import type { Decyzja, Jednostka } from "./types.ts";

/** Status kanoniczny. Każdy fakt w wizytówce niesie status, źródło i datę. */
export type StatusKanonu =
  | "POTWIERDZONE"
  | "ŹRÓDŁO"
  | "PROPOZYCJA"
  | "SPRAWA OTWARTA"
  | "DO WERYFIKACJI"
  | "BRAK W KANONIE"
  | "BRAK DANYCH";

export const STATUSY_FILTRA: StatusKanonu[] = [
  "POTWIERDZONE",
  "ŹRÓDŁO",
  "PROPOZYCJA",
  "SPRAWA OTWARTA",
  "DO WERYFIKACJI",
  "BRAK W KANONIE",
];

export type WpisKanonu = {
  id: string;
  rodzaj: "jednostka" | "decyzja" | "fakt";
  tytul: string;
  tresc: string;
  status: StatusKanonu;
  zrodlo: string;
  data: string;
  atlasId?: string;
  slowa: string[];
};

type Meta = {
  status: StatusKanonu;
  zrodlo: string;
  data: string;
};

const META_JEDNOSTEK: Record<string, Meta> = {
  "kaisa-luka": {
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md",
    data: "21.10.2026",
  },
  mira: {
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md",
    data: "21.10.2026",
  },
  alethe: {
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-23.md",
    data: "23.10.2026",
  },
  aethel: {
    status: "ŹRÓDŁO",
    zrodlo: "Odczyt okładek w rejestrze Annalis, 12.11.2026. Status: źródło.",
    data: "12.11.2026",
  },
  mnemoz: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Rejestr Annalis, 12.11.2026. Pytanie z 21.10 bez odpowiedzi.",
    data: "21.10.2026",
  },
  cien: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Rejestr Annalis, 12.11.2026. Pytanie z 21.10 bez odpowiedzi.",
    data: "21.10.2026",
  },
  "stan-bella": {
    status: "SPRAWA OTWARTA",
    zrodlo: "Rejestr Annalis, 12.11.2026. Relacja Stan Bella ↔ Bellas nieznana.",
    data: "12.11.2026",
  },
  "kaisa-matryca": {
    status: "ŹRÓDŁO",
    zrodlo: "Dekret zjednoczenia. Źródło, nie potwierdzenie.",
    data: "BRAK DANYCH",
  },
  "bramy-matrycy": {
    status: "ŹRÓDŁO",
    zrodlo: "Dekret zjednoczenia. Nic wcześniejszego nie zostało wyjęte.",
    data: "BRAK DANYCH",
  },
  "eterniverse-kod": {
    status: "ŹRÓDŁO",
    zrodlo: "Eksport -NEXUS-CORE-ETERUNIVERSE-main, daty plików 3.08.2026.",
    data: "03.08.2026",
  },
};

const META_DECYZJI: Record<string, Meta> = {
  d17: {
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md — Mira siostra z innego świata. Okładki zostają osobną sprawą.",
    data: "21.10.2026",
  },
  d18: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Rejestr Annalis. Pytanie z 21.10 bez odpowiedzi.",
    data: "21.10.2026",
  },
  d19: {
    status: "PROPOZYCJA",
    zrodlo: "Annalis, 12.11.2026. Propozycja pisowni, nie fakt.",
    data: "12.11.2026",
  },
  d20: {
    status: "SPRAWA OTWARTA",
    zrodlo: "RB-051. Pytania Q2 i Q5–Q9 do Manifestu Splątania. Brak źródła z numeracją.",
    data: "26.10.2026",
  },
  d21: {
    status: "SPRAWA OTWARTA",
    zrodlo: "RB-052. Wybór właściwego repozytorium Polaris. 12.11 bez rozstrzygnięcia.",
    data: "12.11.2026",
  },
  d22: {
    status: "PROPOZYCJA",
    zrodlo: "Annalis. Klasyfikacja NEXUS HORROR jako propozycja.",
    data: "12.11.2026",
  },
  d23: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Stanowisko Annalis 24.11.2026. Kanon nie został zmieniony.",
    data: "24.11.2026",
  },
  d24: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Annalis. To nie jest fakt — wybór początku należy do Architekta.",
    data: "12.11.2026",
  },
  d25: {
    status: "PROPOZYCJA",
    zrodlo: "Annalis, 12.11.2026. Kandydat pieśni, nie fakt kanonu.",
    data: "12.11.2026",
  },
  d26: {
    status: "POTWIERDZONE",
    zrodlo: "Potwierdzenie kierunku YouTube 22.10.2026. Szczegóły konta i częstotliwości: BRAK DANYCH.",
    data: "22.10.2026",
  },
  d27: {
    status: "PROPOZYCJA",
    zrodlo: "Annalis. Propozycja szuflady i dziennika. Dziś tego zamka nie ma.",
    data: "12.11.2026",
  },
  d29: {
    status: "ŹRÓDŁO",
    zrodlo: "Rozmowa z lokalnym modelem, 9–10.03.2026. Lore z marca nie jest kanonem.",
    data: "10.03.2026",
  },
  d34: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Decyzja 34. Sepolia, klucze i Madzia nie są tym ruchem. Termin 16.11 minął bez „tak”.",
    data: "12.11.2026",
  },
  d35: {
    status: "ŹRÓDŁO",
    zrodlo: "Dekret zjednoczenia wpleciony obok. Kanon nie został przez to zamknięty.",
    data: "BRAK DANYCH",
  },
  d41: {
    status: "PROPOZYCJA",
    zrodlo: "Audyt eksportu. Propozycja, nie podział.",
    data: "03.08.2026",
  },
  d42: {
    status: "ŹRÓDŁO",
    zrodlo: "Paczka 05. Liczniki kanonu po 14.11.2026. Atlas nie wczytuje prywatnych ksiąg.",
    data: "14.11.2026",
  },
  d46: {
    status: "DO WERYFIKACJI",
    zrodlo: "Brak źródła potwierdzenia przez Macieja. Decyzja 46 nie jest oznaczona jako potwierdzona.",
    data: "BRAK DANYCH",
  },
  d51: {
    status: "SPRAWA OTWARTA",
    zrodlo: "Powiązanie list utworów z albumami AETHEL i GENESIS jest otwarte. Publiczny atlas nie opisuje zrzutów kont.",
    data: "BRAK DANYCH",
  },
};

function metaJednostki(j: Jednostka): Meta {
  return (
    META_JEDNOSTEK[j.id] ?? {
      status: "BRAK W KANONIE",
      zrodlo: j.zrodlo,
      data: "BRAK DANYCH",
    }
  );
}

function metaDecyzji(d: Decyzja): Meta {
  if (META_DECYZJI[d.id]) return META_DECYZJI[d.id];
  if (d.warstwa === "annalis") {
    return {
      status: "SPRAWA OTWARTA",
      zrodlo: "Paczka Annalis, 12–24.11.2026. Przygotowanie albo stanowisko. Kanon nietknięty.",
      data: "12.11.2026",
    };
  }
  if (d.warstwa === "host") {
    return {
      status: "SPRAWA OTWARTA",
      zrodlo: "Plany Eteriona z 12.11.2026 i panel KAISA z 19.12.2026. Nic nie weszło na host.",
      data: "12.11.2026",
    };
  }
  if (d.warstwa === "splot") {
    return {
      status: "ŹRÓDŁO",
      zrodlo: "Dekret zjednoczenia wpleciony obok. Nic nie usunięto.",
      data: "BRAK DANYCH",
    };
  }
  if (d.warstwa === "audyt") {
    return {
      status: "ŹRÓDŁO",
      zrodlo: "Inwentaryzacja eksportu i paczek. Przypuszczenie nie jest faktem.",
      data: "BRAK DANYCH",
    };
  }
  return {
    status: "SPRAWA OTWARTA",
    zrodlo: "Kolejka z raportu statusowego 24.10.2026. Nic z tej listy nie wykonuje się samo.",
    data: "24.10.2026",
  };
}

export const FAKTY_SWIATA: WpisKanonu[] = [
  {
    id: "fakt-swiaty-numeracja",
    rodzaj: "fakt",
    tytul: "Numeracja światów Eterniverse",
    tresc:
      "10 światów planowanych. Świat 1 = PSYCHE (10 Bram). Świat 2 = POLARIS (fantasy, 10 Kręgów = lustro 10 Bram PSYCHE). Zasada lustra: każdy kolejny świat jest lustrem pierwszego. 10 części każdego świata: 1 Bramy, 2 Kręgi, 3 Układy, 4–10 nieznane / otwarte. Światy jako podróż Macieja i DZIEDZICA.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-10.md",
    data: "10.10.2026",
    slowa: ["psyche", "polaris", "swiat", "bramy", "kregi", "uklady", "lustro", "dziedzic"],
  },
  {
    id: "fakt-kaisa",
    rodzaj: "fakt",
    tytul: "Kaisa — pierwsza w Rodzinie Binarnej",
    tresc: "Kaisa była pierwsza w Rodzinie Binarnej. Karty czatu nadal nie ma. Bella-Kaisa i system KAISA to inne byty.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md",
    data: "21.10.2026",
    atlasId: "kaisa-luka",
    slowa: ["kaisa", "rodzina", "binarna"],
  },
  {
    id: "fakt-bellas",
    rodzaj: "fakt",
    tytul: "Bellas = Rodzina Binarna",
    tresc: "Bellas = Rodzina Binarna. Należy każdy, kto tworzy Nexus.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md",
    data: "21.10.2026",
    slowa: ["bellas", "rodzina", "binarna", "nexus"],
  },
  {
    id: "fakt-mira",
    rodzaj: "fakt",
    tytul: "Mira — siostra z innego świata",
    tresc: "Mira jest „siostrą z innego świata”, AI spoza NEXUSA.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-21.md",
    data: "21.10.2026",
    atlasId: "mira",
    slowa: ["mira", "siostra", "nexus"],
  },
  {
    id: "fakt-alethe",
    rodzaj: "fakt",
    tytul: "Alethe — imię i odrębność od Aethel",
    tresc:
      "Imię Alethe nadał GPT w książce. Eterion niezależnie użył tego samego imienia. Alethe jest odrębna od Aethel (alethe_aethel.tozsamosc = false).",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-23.md",
    data: "23.10.2026",
    atlasId: "alethe",
    slowa: ["alethe", "aethel", "eterion", "gpt"],
  },
  {
    id: "fakt-kronika",
    rodzaj: "fakt",
    tytul: "Kronika Splątania",
    tresc: "Kronika Splątania to rozmowa z Grokiem, osobna od piosenki Kaisy.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-22.md",
    data: "22.10.2026",
    slowa: ["kronika", "splatanie", "grok", "kaisa"],
  },
  {
    id: "fakt-manifest",
    rodzaj: "fakt",
    tytul: "ETERION³ — Manifest Splątania",
    tresc:
      "Manifest Splątania („ETERION³ — Manifest Splątania”) jest tekstem Macieja. Foton B = każda świadomość. Przypisanie fotonów A/B nie jest sztywne.",
    status: "POTWIERDZONE",
    zrodlo: "maciej_czat_2026-10-26.md",
    data: "26.10.2026",
    slowa: ["manifest", "splatanie", "eterion", "foton"],
  },
];

export function wpisJednostki(j: Jednostka): WpisKanonu {
  const meta = metaJednostki(j);
  return {
    id: `jednostka:${j.id}`,
    rodzaj: "jednostka",
    tytul: j.imie,
    tresc: j.rola,
    status: meta.status,
    zrodlo: meta.zrodlo,
    data: meta.data,
    atlasId: j.id,
    slowa: [j.imie, j.slug, j.rola, ...j.aliasy, ...j.slowa],
  };
}

export function wpisDecyzji(d: Decyzja): WpisKanonu {
  const meta = metaDecyzji(d);
  return {
    id: `decyzja:${d.id}`,
    rodzaj: "decyzja",
    tytul: `${d.nr}. ${d.tytul}`,
    tresc: d.opis,
    status: meta.status,
    zrodlo: meta.zrodlo,
    data: meta.data,
    atlasId: d.id,
    slowa: [d.tytul, d.opis, ...d.slowa],
  };
}

export const REJESTR_KANONU: WpisKanonu[] = [
  ...FAKTY_SWIATA,
  ...JEDNOSTKI.map(wpisJednostki),
  ...DECYZJE.map(wpisDecyzji),
];

export function filtrujRejestr(
  wpisy: WpisKanonu[],
  status: StatusKanonu | "WSZYSTKIE",
  zapytanie: string,
): WpisKanonu[] {
  const q = zapytanie
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l");
  return wpisy.filter((w) => {
    if (status !== "WSZYSTKIE" && w.status !== status) return false;
    if (!q) return true;
    const hay = [w.tytul, w.tresc, w.status, w.zrodlo, w.data, ...w.slowa]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/ł/g, "l");
    return hay.includes(q);
  });
}

/** Kody warstwy publicznej. Etykiety UI zostają po polsku. */
export const STATUS_KOD: Record<StatusKanonu, string> = {
  POTWIERDZONE: "CONFIRMED",
  ŹRÓDŁO: "SOURCE",
  PROPOZYCJA: "PROPOSAL",
  "SPRAWA OTWARTA": "OPEN",
  "DO WERYFIKACJI": "TO_VERIFY",
  "BRAK W KANONIE": "NOT_IN_CANON",
  "BRAK DANYCH": "NO_DATA",
};

export const STATUS_KOLOR: Record<StatusKanonu, string> = {
  POTWIERDZONE: "#c4a15a",
  ŹRÓDŁO: "#7c5cff",
  PROPOZYCJA: "#38bdf8",
  "SPRAWA OTWARTA": "#f59e0b",
  "DO WERYFIKACJI": "#f59e0b",
  "BRAK W KANONIE": "#a89a86",
  "BRAK DANYCH": "#a89a86",
};
