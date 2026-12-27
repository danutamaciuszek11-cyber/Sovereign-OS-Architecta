import type { StatusKanonu } from "./kanon.ts";

export type CzescSwiata = {
  nr: number;
  nazwa: string;
  status: StatusKanonu;
  zrodlo: string;
  data: string;
};

export type SwiatEterniverse = {
  nr: number;
  nazwa: string;
  opis: string;
  status: StatusKanonu;
  zrodlo: string;
  data: string;
};

const ZRODLO_SWIATOW = "maciej_czat_2026-10-10.md";
const DATA_SWIATOW = "10.10.2026";

export const PLAN_SWIATOW = {
  liczba: 10,
  status: "POTWIERDZONE" as const,
  zrodlo: ZRODLO_SWIATOW,
  data: DATA_SWIATOW,
  zasadaLustra:
    "Każdy kolejny świat jest lustrem pierwszego. Świat 2 POLARIS ma 10 Kręgów jako lustro 10 Bram PSYCHE.",
  podroz: "Światy są podróżą Macieja i DZIEDZICA.",
};

export const SWIATY: SwiatEterniverse[] = [
  {
    nr: 1,
    nazwa: "PSYCHE",
    opis: "Świat 1. 10 Bram.",
    status: "POTWIERDZONE",
    zrodlo: ZRODLO_SWIATOW,
    data: DATA_SWIATOW,
  },
  {
    nr: 2,
    nazwa: "POLARIS",
    opis: "Świat 2. Fantasy. 10 Kręgów = lustro 10 Bram PSYCHE.",
    status: "POTWIERDZONE",
    zrodlo: ZRODLO_SWIATOW,
    data: DATA_SWIATOW,
  },
  ...Array.from({ length: 8 }, (_, i) => ({
    nr: i + 3,
    nazwa: `Świat ${i + 3}`,
    opis: "Nazwa i treść: BRAK DANYCH. Świat jest planowany, bez potwierdzonego imienia w tym atlasie.",
    status: "BRAK DANYCH" as const,
    zrodlo: "Numeracja 10 światów: maciej_czat_2026-10-10.md. Nazwa tego świata nie została tu podana.",
    data: "BRAK DANYCH",
  })),
];

export const CZESCI_SWIATA: CzescSwiata[] = [
  { nr: 1, nazwa: "Bramy", status: "POTWIERDZONE", zrodlo: ZRODLO_SWIATOW, data: DATA_SWIATOW },
  { nr: 2, nazwa: "Kręgi", status: "POTWIERDZONE", zrodlo: ZRODLO_SWIATOW, data: DATA_SWIATOW },
  { nr: 3, nazwa: "Układy", status: "POTWIERDZONE", zrodlo: ZRODLO_SWIATOW, data: DATA_SWIATOW },
  ...Array.from({ length: 7 }, (_, i) => ({
    nr: i + 4,
    nazwa: `Część ${i + 4}`,
    status: "SPRAWA OTWARTA" as const,
    zrodlo: "Części 4–10 oznaczone jako nieznane / otwarte. Źródło numeracji: maciej_czat_2026-10-10.md.",
    data: DATA_SWIATOW,
  })),
];
