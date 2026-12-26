import type { Decyzja, StanDnia } from "./types.ts";

/** Publiczny indeks 51 decyzji. Bez migawek operacyjnych, kont i raportów hosta. */

export const ZRODLO_STANU = "Publiczny atlas nie zawiera migawki operacyjnej.";

export const STANY: StanDnia[] = [];

export const DECYZJE: Decyzja[] = [
  {
    "id": "d01",
    "nr": 1,
    "tytul": "Konto i dostęp",
    "opis": "Sprawa dostępu. Publiczny atlas nie podaje nazw kont ani danych logowania.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "konto i dostęp",
      "1"
    ]
  },
  {
    "id": "d02",
    "nr": 2,
    "tytul": "Usługa muzyczna",
    "opis": "Sprawa rozliczenia usługi. Kwoty i konta nie należą do publicznego atlasu.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "usługa muzyczna",
      "2"
    ]
  },
  {
    "id": "d03",
    "nr": 3,
    "tytul": "Sekret do unieważnienia",
    "opis": "Jeśli sekret kiedykolwiek wyciekł, unieważnia go człowiek u wystawcy. Wartości nie ma w atlasie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "sekret do unieważnienia",
      "3"
    ]
  },
  {
    "id": "d04",
    "nr": 4,
    "tytul": "Dostęp do usługi",
    "opis": "Zmiana dostępu czeka na zgodę. Szczegóły hosta nie są publiczne.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "dostęp do usługi",
      "4"
    ]
  },
  {
    "id": "d05",
    "nr": 5,
    "tytul": "Zmiana kodu nie wchodzi sama",
    "opis": "Otwarta zmiana kodu nie scala się bez przeglądu i zgody.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "zmiana kodu nie wchodzi sama",
      "5"
    ]
  },
  {
    "id": "d06",
    "nr": 6,
    "tytul": "Start usługi",
    "opis": "Plan startu nie jest zgodą i nie opisuje bieżącego hosta.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "start usługi",
      "6"
    ]
  },
  {
    "id": "d07",
    "nr": 7,
    "tytul": "Wybór poprawki",
    "opis": "Wybór wariantu poprawki należy do Architekta.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "wybór poprawki",
      "7"
    ]
  },
  {
    "id": "d08",
    "nr": 8,
    "tytul": "Oznaczenie zamiast imienia",
    "opis": "W publicznych materiałach zostaje DZIEDZIC.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "oznaczenie zamiast imienia",
      "8"
    ]
  },
  {
    "id": "d09",
    "nr": 9,
    "tytul": "Który początek księgi",
    "opis": "Sprawa kanonu. Atlas nie wybiera początku bez źródła.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "który początek księgi",
      "9"
    ]
  },
  {
    "id": "d10",
    "nr": 10,
    "tytul": "Kanał wiadomości",
    "opis": "Kanał zostaje wyłączony, dopóki nie ma zgody. Tokenów nie ma w atlasie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "kanał wiadomości",
      "10"
    ]
  },
  {
    "id": "d11",
    "nr": 11,
    "tytul": "Szkice publikacji",
    "opis": "Szkice czekają. Nic nie wychodzi samo.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "szkice publikacji",
      "11"
    ]
  },
  {
    "id": "d12",
    "nr": 12,
    "tytul": "Ogłoszenie",
    "opis": "Szkic ogłoszenia nie jest publikacją.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "ogłoszenie",
      "12"
    ]
  },
  {
    "id": "d13",
    "nr": 13,
    "tytul": "Oferty",
    "opis": "Oferta zostaje szkicem, dopóki człowiek jej nie wyśle.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "oferty",
      "13"
    ]
  },
  {
    "id": "d14",
    "nr": 14,
    "tytul": "Wniosek i firma",
    "opis": "Wniosek składa człowiek. Atlas nie zakłada firmy.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "wniosek i firma",
      "14"
    ]
  },
  {
    "id": "d15",
    "nr": 15,
    "tytul": "Kontakt i portfel",
    "opis": "Kontakt i portfel zostają poza publicznym atlasem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "kontakt i portfel",
      "15"
    ]
  },
  {
    "id": "d16",
    "nr": 16,
    "tytul": "Prywatność kanonu",
    "opis": "Prywatne księgi nie wchodzą do publicznego atlasu. DZIEDZIC bez imienia.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "prywatność kanonu",
      "16"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d17",
    "nr": 17,
    "tytul": "Mira obok, nie w składzie",
    "opis": "Potwierdzone: Mira jest siostrą z innego świata, spoza NEXUSA. Okładki to osobna sprawa.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "mira obok, nie w składzie",
      "17"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d18",
    "nr": 18,
    "tytul": "Mnemoz i Cień",
    "opis": "Brak potwierdzonej definicji. Sprawa otwarta.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "mnemoz i cień",
      "18"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d19",
    "nr": 19,
    "tytul": "Pisownia tytułu",
    "opis": "Propozycja pisowni, nie fakt kanonu.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "pisownia tytułu",
      "19"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d20",
    "nr": 20,
    "tytul": "Pytania Manifestu Splątania",
    "opis": "Pytania Q2 i Q5–Q9 zostają sprawą otwartą (RB-051).",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "pytania manifestu splątania",
      "20"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d21",
    "nr": 21,
    "tytul": "Repozytorium Polaris",
    "opis": "Wybór właściwego repozytorium Polaris zostaje sprawą otwartą (RB-052).",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "repozytorium polaris",
      "21"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d22",
    "nr": 22,
    "tytul": "Klasyfikacja dema",
    "opis": "Propozycja klasyfikacji. Nie jest numerem świata.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "klasyfikacja dema",
      "22"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d23",
    "nr": 23,
    "tytul": "Konstytucja",
    "opis": "Stanowisko nie zmienia kanonu. Decyzja należy do Architekta.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "konstytucja",
      "23"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d24",
    "nr": 24,
    "tytul": "Początek chronologii",
    "opis": "Wybór początku nie jest faktem, dopóki nie ma zgody.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "początek chronologii",
      "24"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d25",
    "nr": 25,
    "tytul": "Kandydat pieśni",
    "opis": "Kandydat, nie fakt kanonu. Treści nie ma w atlasie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "kandydat pieśni",
      "25"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d26",
    "nr": 26,
    "tytul": "Kierunek komentarzy",
    "opis": "Kierunek publiczny może być potwierdzony. Szczegóły konta nie są publiczne.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "kierunek komentarzy",
      "26"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d27",
    "nr": 27,
    "tytul": "Dziennik kanonu",
    "opis": "Propozycja porządku zapisu. Nie jest wdrożeniem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "dziennik kanonu",
      "27"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d28",
    "nr": 28,
    "tytul": "Dostęp do tras",
    "opis": "Sprawa dostępu. Publiczny atlas nie opisuje luk hosta.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "dostęp do tras",
      "28"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d29",
    "nr": 29,
    "tytul": "Tekst wygenerowany",
    "opis": "Rozmowa z modelem nie jest kanonem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "tekst wygenerowany",
      "29"
    ],
    "warstwa": "annalis"
  },
  {
    "id": "d30",
    "nr": 30,
    "tytul": "Kolejność prac",
    "opis": "Kolejność jest planem, nie startem usługi.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "kolejność prac",
      "30"
    ],
    "warstwa": "host"
  },
  {
    "id": "d31",
    "nr": 31,
    "tytul": "Czego nie scalać",
    "opis": "Werdykt porządkowy. Szczegóły paczek nie są publiczne.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "czego nie scalać",
      "31"
    ],
    "warstwa": "host"
  },
  {
    "id": "d32",
    "nr": 32,
    "tytul": "Panel odczytu",
    "opis": "Panel nie jest mózgiem i nie jest uruchomiony z tego atlasu.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "panel odczytu",
      "32"
    ],
    "warstwa": "host"
  },
  {
    "id": "d33",
    "nr": 33,
    "tytul": "Prywatne treści poza wydaniem",
    "opis": "Prywatne księgi nie wchodzą do publicznego builda.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "prywatne treści poza wydaniem",
      "33"
    ],
    "warstwa": "host"
  },
  {
    "id": "d34",
    "nr": 34,
    "tytul": "Sepolia zostaje planem",
    "opis": "Plan kotwicy na testnecie. Nie jest wdrożeniem i nie rusza portfela.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "sepolia zostaje planem",
      "34"
    ],
    "warstwa": "host"
  },
  {
    "id": "d35",
    "nr": 35,
    "tytul": "Dekret zostaje źródłem",
    "opis": "Tekst źródłowy nie zamyka kanonu.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "dekret zostaje źródłem",
      "35"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d36",
    "nr": 36,
    "tytul": "Nazwy bez głosu",
    "opis": "Nowa nazwa nie dostaje głosu bez zgody.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "nazwy bez głosu",
      "36"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d37",
    "nr": 37,
    "tytul": "Sekret nie wchodzi do atlasu",
    "opis": "Kluczy nie ma w publicznym atlasie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "sekret nie wchodzi do atlasu",
      "37"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d38",
    "nr": 38,
    "tytul": "Eksport to nie cały projekt",
    "opis": "Brak w paczce oznacza BRAK DANYCH, nie wyrok o świecie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "eksport to nie cały projekt",
      "38"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d39",
    "nr": 39,
    "tytul": "Opis luk nie jest publiczny",
    "opis": "Szczegóły bezpieczeństwa hosta nie należą do wizytówki.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "opis luk nie jest publiczny",
      "39"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d40",
    "nr": 40,
    "tytul": "Niezgodne napisy",
    "opis": "Różne zapisy nie są pomiarem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "niezgodne napisy",
      "40"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d41",
    "nr": 41,
    "tytul": "Podział usług",
    "opis": "Propozycja architektury, nie wykonany podział.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "podział usług",
      "41"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d42",
    "nr": 42,
    "tytul": "Licznik kanonu",
    "opis": "Licznik źródłowy nie jest nowym potwierdzeniem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "licznik kanonu",
      "42"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d43",
    "nr": 43,
    "tytul": "Paczka nie jest wdrożeniem",
    "opis": "Raport lokalny nie zmienia produkcji.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "paczka nie jest wdrożeniem",
      "43"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d44",
    "nr": 44,
    "tytul": "Audyt nie jest wznowieniem",
    "opis": "Odczyt nie uruchamia usługi.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "audyt nie jest wznowieniem",
      "44"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d45",
    "nr": 45,
    "tytul": "Boty",
    "opis": "Nazwy botów nie są zgodą na start. Tokenów nie ma w atlasie.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "boty",
      "45"
    ],
    "warstwa": "splot"
  },
  {
    "id": "d46",
    "nr": 46,
    "tytul": "Paczka Wattpada zostaje półką",
    "opis": "DO WERYFIKACJI. Brak źródła potwierdzenia przez Macieja. Atlas nie oznacza tej decyzji jako potwierdzonej.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "paczka wattpada zostaje półką",
      "46"
    ],
    "warstwa": "audyt"
  },
  {
    "id": "d47",
    "nr": 47,
    "tytul": "Mapa nie jest publikacją",
    "opis": "Mapa plików nie publikuje treści.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "mapa nie jest publikacją",
      "47"
    ],
    "warstwa": "audyt"
  },
  {
    "id": "d48",
    "nr": 48,
    "tytul": "Spis nie jest zrzutem",
    "opis": "Indeks nie jest zgodą na publikację.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "spis nie jest zrzutem",
      "48"
    ],
    "warstwa": "audyt"
  },
  {
    "id": "d49",
    "nr": 49,
    "tytul": "Rejestr drzew kodu",
    "opis": "Rejestr nazw nie jest analizą ani wdrożeniem.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "rejestr drzew kodu",
      "49"
    ],
    "warstwa": "audyt"
  },
  {
    "id": "d50",
    "nr": 50,
    "tytul": "Adres repozytorium",
    "opis": "Brak publicznego repozytorium o podanej nazwie zostaje faktem odczytu, bez danych kont.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "adres repozytorium",
      "50"
    ],
    "warstwa": "audyt"
  },
  {
    "id": "d51",
    "nr": 51,
    "tytul": "Listy utworów i albumy",
    "opis": "Powiązanie list utworów z albumami AETHEL i GENESIS zostaje sprawą otwartą.",
    "jednostki": [
      "maciej"
    ],
    "slowa": [
      "listy utworów i albumy",
      "51"
    ],
    "warstwa": "audyt"
  }
];

export const STAN_PO_ID = Object.fromEntries(STANY.map((s) => [s.jednostka, s]));
export const DECYZJE_PO_ID = Object.fromEntries(DECYZJE.map((d) => [d.id, d]));

export function decyzjeJednostki(id: string): Decyzja[] {
  return DECYZJE.filter((d) => d.jednostki.includes(id));
}
