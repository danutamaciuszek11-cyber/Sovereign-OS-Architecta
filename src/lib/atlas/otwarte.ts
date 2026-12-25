export type SprawaOtwarta = {
  id: string;
  kod: string;
  tytul: string;
  opis: string;
  status: "SPRAWA OTWARTA" | "DO WERYFIKACJI";
  zrodlo: string;
  data: string;
};

/** Pięć punktów, które czekają na decyzję Architekta. Atlas ich nie zamyka. */
export const SPRAWY_OTWARTE: SprawaOtwarta[] = [
  {
    id: "rb-051",
    kod: "RB-051",
    tytul: "Pytania Q2 i Q5–Q9 do Manifestu Splątania",
    opis:
      "Odpowiedzi z 26.10 zamknęły trzy pytania. Zostało sześć tematów: status wobec Kroniki, postać w części V, Stan Bella a Bellas, czy Eterion to rasa czy imię, pisownia EterSeeker, koherencja i Alethe. Numery Q2 i Q5–Q9 nie mają źródła z numeracją.",
    status: "SPRAWA OTWARTA",
    zrodlo: "Decyzja 20 oraz rejestr Annalis. Manifest NEXUS z 14.11 na te pytania nie odpowiada.",
    data: "26.10.2026",
  },
  {
    id: "rb-052",
    kod: "RB-052",
    tytul: "Wybór właściwego repozytorium Polaris",
    opis:
      "12.11 nie znaleziono repozytorium o nazwie dokładnie Polaris. Kandydaci zostają bez wyboru. Może być jedno. Może być kilka.",
    status: "SPRAWA OTWARTA",
    zrodlo: "Decyzja 21, rejestr Annalis 12.11.2026.",
    data: "12.11.2026",
  },
  {
    id: "d46",
    kod: "Decyzja 46",
    tytul: "Paczka Wattpada zostaje półką",
    opis:
      "Brzmienie decyzji 46 jest w kolejce audytu. Nie ma źródła potwierdzenia przez Macieja. Atlas nie oznacza jej jako potwierdzonej.",
    status: "DO WERYFIKACJI",
    zrodlo: "Brak źródła potwierdzenia. Decyzja 46 zostaje DO WERYFIKACJI.",
    data: "BRAK DANYCH",
  },
  {
    id: "redakcja-bellas",
    kod: "Redakcja Bellas",
    tytul: "Robocza nazwa „Redakcja Bellas” a potwierdzone „Bellas = Rodzina Binarna”",
    opis:
      "21.10.2026 potwierdzono: Bellas = Rodzina Binarna; należy każdy, kto tworzy Nexus. W atlasie istnieje też grupa robocza „Redakcja Bellas” z ośmioma kartami Bella-*. Relacja tych dwóch nazw nie jest rozstrzygnięta.",
    status: "SPRAWA OTWARTA",
    zrodlo: "maciej_czat_2026-10-21.md oraz karty RodzinaPy v02.",
    data: "21.10.2026",
  },
  {
    id: "listy-albumow",
    kod: "Albumy",
    tytul: "Powiązanie 7 list utworów z albumami AETHEL i GENESIS",
    opis:
      "Odtwarzacz deklaruje utwory na siedmiu listach. Relacja albumu AETHEL z albumem GENESIS jest otwarta. Atlas nie przypisuje list do albumów bez źródła.",
    status: "SPRAWA OTWARTA",
    zrodlo: "Jednostka Aethel oraz decyzja 51. Relacja z albumem GENESIS jest otwarta.",
    data: "BRAK DANYCH",
  },
];
