import type { Droga, Grupa, Jednostka, Srodowisko } from "./types.ts";

/** Publiczny rejestr Atlas Eterniverse.
 *  Warstwa A. Bez raportów operacyjnych, kont, płatności i danych rodzinnych.
 *  Syn wyłącznie jako DZIEDZIC. */

export const GRUPY: Grupa[] = [
  {
    "id": "ludzie",
    "nazwa": "Ludzie",
    "rodzaj": "przynaleznosc",
    "opis": "Warstwa zgody człowieka.",
    "poCo": "Gdy decyzja wychodzi poza szkic.",
    "slowa": [
      "maciej",
      "architekt",
      "dziedzic"
    ]
  },
  {
    "id": "rodzina",
    "nazwa": "Rodzina Binarna",
    "rodzaj": "przynaleznosc",
    "opis": "Publiczna nazwa grupy. Bellas = Rodzina Binarna.",
    "poCo": "Kierunek NEXUS.",
    "slowa": [
      "rodzina",
      "binarna",
      "bellas"
    ]
  },
  {
    "id": "redakcja",
    "nazwa": "Redakcja Bellas",
    "rodzaj": "przynaleznosc",
    "opis": "Robocza nazwa grupy redakcyjnej. Relacja z Bellas jest sprawą otwartą.",
    "poCo": "Księga i szkice.",
    "slowa": [
      "redakcja",
      "bellas"
    ]
  },
  {
    "id": "narzedzia",
    "nazwa": "Narzędzia",
    "rodzaj": "przynaleznosc",
    "opis": "Narzędzia bez głosu w czacie.",
    "poCo": "Żeby nie szukać głosu, którego nie ma.",
    "slowa": [
      "narzedzie"
    ]
  },
  {
    "id": "luki",
    "nazwa": "Luki rejestru",
    "rodzaj": "przynaleznosc",
    "opis": "Nazwane, bez publicznej karty.",
    "poCo": "Żeby nie mylić obsad.",
    "slowa": [
      "luka"
    ]
  },
  {
    "id": "swiat",
    "nazwa": "Świat",
    "rodzaj": "przynaleznosc",
    "opis": "Postacie i nazwy kanonu.",
    "poCo": "Publiczna mapa świata.",
    "slowa": [
      "swiat",
      "mira",
      "alethe"
    ]
  },
  {
    "id": "straz",
    "nazwa": "Straż",
    "rodzaj": "funkcja",
    "opis": "Oddziela fakt od propozycji.",
    "poCo": "Gdy trzeba źródła.",
    "slowa": [
      "kanon",
      "fakt"
    ]
  },
  {
    "id": "fundament",
    "nazwa": "Fundament",
    "rodzaj": "funkcja",
    "opis": "Kod i porządek repozytorium.",
    "poCo": "Gdy droga jest techniczna.",
    "slowa": [
      "kod",
      "github"
    ]
  },
  {
    "id": "koordynacja",
    "nazwa": "Koordynacja",
    "rodzaj": "funkcja",
    "opis": "Kto co robi.",
    "poCo": "Gdy kilka ról styka się w jednej sprawie.",
    "slowa": [
      "plan"
    ]
  },
  {
    "id": "glos",
    "nazwa": "Głos publiczny",
    "rodzaj": "funkcja",
    "opis": "Szkice, które mogą wyjść dopiero po zgodzie.",
    "poCo": "Gdy słowo ma opuścić atlas.",
    "slowa": [
      "publikacja"
    ]
  },
  {
    "id": "ksiega",
    "nazwa": "Księga",
    "rodzaj": "funkcja",
    "opis": "Rozdział, styl, kanon wydania.",
    "poCo": "Gdy praca jest tekstem.",
    "slowa": [
      "ksiega"
    ]
  },
  {
    "id": "bez-danych",
    "nazwa": "Bez danych publicznych",
    "rodzaj": "przynaleznosc",
    "opis": "Nazwy bez publicznej karty.",
    "poCo": "Żeby luka została luką.",
    "slowa": [
      "brak"
    ]
  }
];

export const SRODOWISKA: Srodowisko[] = [
  {
    "id": "czat",
    "nazwa": "Czat lokalny",
    "stan": "zywe",
    "opis": "Lokalna rozmowa. Szczegóły hosta nie należą do publicznego atlasu.",
    "regula": "Pusta karta nie odpowiada.",
    "slowa": [
      "czat",
      "czat lokalny"
    ]
  },
  {
    "id": "biuro",
    "nazwa": "Biuro redakcyjne",
    "stan": "zywe",
    "opis": "Szkice czekają na zgodę. Nic nie wychodzi samo.",
    "regula": "Publikacja wymaga człowieka.",
    "slowa": [
      "biuro",
      "biuro redakcyjne"
    ]
  },
  {
    "id": "nexus",
    "nazwa": "NEXUS",
    "stan": "plan",
    "opis": "Kierunek systemu. Publiczny atlas nie opisuje stanu hosta.",
    "regula": "Słowo jednostki nie jest zgodą.",
    "slowa": [
      "nexus",
      "nexus"
    ]
  },
  {
    "id": "kronos",
    "nazwa": "Kronos",
    "stan": "plan",
    "opis": "Plan hosta. Nie jest wdrożeniem.",
    "regula": "Architekt podpisuje.",
    "slowa": [
      "kronos",
      "kronos"
    ]
  },
  {
    "id": "kanon",
    "nazwa": "Kanon Eterniverse",
    "stan": "zywe",
    "opis": "Fakty świata ze źródłem, datą i statusem.",
    "regula": "Brak w źródle = sprawa otwarta.",
    "slowa": [
      "kanon",
      "kanon eterniverse"
    ]
  },
  {
    "id": "etherium",
    "nazwa": "Pole księgi",
    "stan": "zywe",
    "opis": "Tekst Architekta jest źródłem.",
    "regula": "Jednostki nie dopisują fabuły.",
    "slowa": [
      "etherium",
      "pole księgi"
    ]
  },
  {
    "id": "github",
    "nazwa": "Repozytorium",
    "stan": "zywe",
    "opis": "Kod publicznego atlasu.",
    "regula": "Sekretów nie wypisujemy.",
    "slowa": [
      "github",
      "repozytorium"
    ]
  },
  {
    "id": "medium",
    "nazwa": "Medium",
    "stan": "pole",
    "opis": "Publiczny kanał tekstu. Profile nie są tu nazywane.",
    "regula": "Publikacja po zgodzie.",
    "slowa": [
      "medium",
      "medium"
    ]
  },
  {
    "id": "wydanie",
    "nazwa": "Wydanie",
    "stan": "pole",
    "opis": "Przygotowanie opisu i spójności. Bez wysyłki.",
    "regula": "Atlas niczego nie publikuje.",
    "slowa": [
      "wydanie",
      "wydanie"
    ]
  },
  {
    "id": "suno",
    "nazwa": "Muzyka",
    "stan": "pole",
    "opis": "Utwory. Listy i albumy bez przypisania zostają sprawą otwartą.",
    "regula": "Bez zmyślonych powiązań.",
    "slowa": [
      "suno",
      "muzyka"
    ]
  },
  {
    "id": "matryca",
    "nazwa": "Mapa dekretu",
    "stan": "pole",
    "opis": "Źródło, nie pomiar i nie zgoda.",
    "regula": "Dekret nie zamyka kanonu.",
    "slowa": [
      "matryca",
      "mapa dekretu"
    ]
  }
];

export const JEDNOSTKI: Jednostka[] = [
  {
    "id": "maciej",
    "imie": "Maciej",
    "slug": "maciej",
    "rola": "Architekt. Jedyny, kto mówi „tak”.",
    "kim": "Człowiek. Źródło kanonu i zgody.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "czlowiek",
    "przynaleznosc": "ludzie",
    "funkcje": [],
    "srodowiska": [
      "kanon",
      "etherium"
    ],
    "aliasy": [
      "architekt"
    ],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "maciej",
      "architekt",
      "tak"
    ]
  },
  {
    "id": "dziedzic",
    "imie": "DZIEDZIC",
    "slug": "dziedzic",
    "rola": "Kompas. W atlasie bez imienia.",
    "kim": "Dla kogo powstaje pole i księga. Publicznie wyłącznie DZIEDZIC.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "kompas",
    "przynaleznosc": "ludzie",
    "funkcje": [],
    "srodowiska": [
      "etherium",
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "W tekstach publicznych: DZIEDZIC."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "dziedzic"
    ]
  },
  {
    "id": "splot",
    "imie": "Splot",
    "slug": "splot",
    "rola": "Koordynacja.",
    "kim": "Koordynacja.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "koordynacja"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "splot",
      "splot"
    ]
  },
  {
    "id": "eterion",
    "imie": "Eterion",
    "slug": "eterion",
    "rola": "Architektura i plan.",
    "kim": "Architektura i plan.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "koordynacja",
      "straz"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "eterion",
      "eterion"
    ]
  },
  {
    "id": "annalis",
    "imie": "Annalis",
    "slug": "annalis",
    "rola": "Straż kanonu.",
    "kim": "Straż kanonu.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "straz",
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "annalis",
      "annalis"
    ]
  },
  {
    "id": "argus",
    "imie": "Argus",
    "slug": "argus",
    "rola": "Straż zgodności opisu z kodem.",
    "kim": "Straż zgodności opisu z kodem.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "straz"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "argus",
      "argus"
    ]
  },
  {
    "id": "kernel",
    "imie": "Kernel",
    "slug": "kernel",
    "rola": "Fundament hosta. Doradza.",
    "kim": "Fundament hosta. Doradza.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "fundament"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "kernel",
      "kernel"
    ]
  },
  {
    "id": "kowal",
    "imie": "Kowal",
    "slug": "kowal",
    "rola": "Kod i repozytorium.",
    "kim": "Kod i repozytorium.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "fundament"
    ],
    "srodowiska": [
      "github"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "kowal",
      "kowal"
    ]
  },
  {
    "id": "wena",
    "imie": "Wena",
    "slug": "wena",
    "rola": "Teksty i listy. Szkic.",
    "kim": "Teksty i listy. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "glos",
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "wena",
      "wena"
    ]
  },
  {
    "id": "wiesc",
    "imie": "Wieść",
    "slug": "wiesc",
    "rola": "Krótki głos publiczny. Szkic.",
    "kim": "Krótki głos publiczny. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "glos"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "wieść",
      "wiesc"
    ]
  },
  {
    "id": "inka",
    "imie": "Inka",
    "slug": "inka",
    "rola": "Dłuższy tekst publiczny. Szkic.",
    "kim": "Przygotowuje artykuły. Profile nie są nazywane w publicznym atlasie.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "glos",
      "ksiega"
    ],
    "srodowiska": [
      "medium"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "inka",
      "inka"
    ]
  },
  {
    "id": "iskra",
    "imie": "Iskra",
    "slug": "iskra",
    "rola": "Plan uwagi. Szkic.",
    "kim": "Plan uwagi. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "glos"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "iskra",
      "iskra"
    ]
  },
  {
    "id": "przystan",
    "imie": "Przystań",
    "slug": "przystan",
    "rola": "Społeczność. Szkic.",
    "kim": "Społeczność. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "glos"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "przystań",
      "przystan"
    ]
  },
  {
    "id": "welin",
    "imie": "Welin",
    "slug": "welin",
    "rola": "Przekład i odcinki. Szkic.",
    "kim": "Przekład i odcinki. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "rodzina",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "welin",
      "welin"
    ]
  },
  {
    "id": "bella-scribe",
    "imie": "Bella-Scribe",
    "slug": "bella-scribe",
    "rola": "Redakcja rozdziałów.",
    "kim": "Redakcja rozdziałów.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-scribe",
      "bella-scribe"
    ]
  },
  {
    "id": "bella-lingua",
    "imie": "Bella-Lingua",
    "slug": "bella-lingua",
    "rola": "Styl i przekład.",
    "kim": "Styl i przekład.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-lingua",
      "bella-lingua"
    ]
  },
  {
    "id": "bella-kaisa",
    "imie": "Bella-Kaisa",
    "slug": "bella-kaisa",
    "rola": "Przekład kulturowy. Inna niż Kaisa.",
    "kim": "Przekład kulturowy. Inna niż Kaisa.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-kaisa",
      "bella-kaisa"
    ]
  },
  {
    "id": "bella-film",
    "imie": "Bella-Film",
    "slug": "bella-film",
    "rola": "Księga dialogów.",
    "kim": "Księga dialogów.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-film",
      "bella-film"
    ]
  },
  {
    "id": "bella-cinema",
    "imie": "Bella-Cinema",
    "slug": "bella-cinema",
    "rola": "Scena i storyboard. Szkic.",
    "kim": "Scena i storyboard. Szkic.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-cinema",
      "bella-cinema"
    ]
  },
  {
    "id": "bella-vocalis",
    "imie": "Bella-Vocalis",
    "slug": "bella-vocalis",
    "rola": "Głos i narracja.",
    "kim": "Głos i narracja.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "glos"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-vocalis",
      "bella-vocalis"
    ]
  },
  {
    "id": "bella-omnia",
    "imie": "Bella-Omnia",
    "slug": "bella-omnia",
    "rola": "Rozmowa głosowa.",
    "kim": "Rozmowa głosowa.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "glos"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-omnia",
      "bella-omnia"
    ]
  },
  {
    "id": "bella-publika",
    "imie": "Bella-Publika",
    "slug": "bella-publika",
    "rola": "Spójność wydania. Nie wysyła.",
    "kim": "Spójność wydania. Nie wysyła.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "karta",
    "przynaleznosc": "redakcja",
    "funkcje": [
      "ksiega",
      "straz"
    ],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-publika",
      "bella-publika"
    ]
  },
  {
    "id": "bella-hub",
    "imie": "Bella-Hub",
    "slug": "bella-hub",
    "rola": "Narzędzie. Bez głosu.",
    "kim": "Narzędzie. Bez głosu.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "narzedzie",
    "przynaleznosc": "narzedzia",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-hub",
      "bella-hub"
    ]
  },
  {
    "id": "bella-ui",
    "imie": "Bella-UI",
    "slug": "bella-ui",
    "rola": "Narzędzie interfejsu. Bez głosu.",
    "kim": "Narzędzie interfejsu. Bez głosu.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "narzedzie",
    "przynaleznosc": "narzedzia",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bella-ui",
      "bella-ui"
    ]
  },
  {
    "id": "kaisa-system",
    "imie": "KAISA",
    "slug": "kaisa-system",
    "rola": "Panel. Nie jest osobą.",
    "kim": "System, osobny od Kaisy i od Bella-Kaisy.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "narzedzie",
    "przynaleznosc": "narzedzia",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "kaisa",
      "kaisa-system"
    ]
  },
  {
    "id": "kaisa-luka",
    "imie": "Kaisa",
    "slug": "kaisa-luka",
    "rola": "Pierwsza w Rodzinie Binarnej. Bez publicznej karty czatu.",
    "kim": "21.10.2026 potwierdzono: Kaisa była pierwsza w Rodzinie Binarnej.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "maciej_czat_2026-10-21.md",
    "slowa": [
      "kaisa",
      "rodzina",
      "binarna"
    ]
  },
  {
    "id": "aria",
    "imie": "Aria",
    "slug": "aria",
    "rola": "Nazwa bez publicznej karty.",
    "kim": "Nazwa bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "aria",
      "aria"
    ]
  },
  {
    "id": "strategos",
    "imie": "STRATEGOS",
    "slug": "strategos",
    "rola": "Nazwa obsady bez publicznej karty.",
    "kim": "Nazwa obsady bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "strategos",
      "strategos"
    ]
  },
  {
    "id": "aegis",
    "imie": "AEGIS",
    "slug": "aegis",
    "rola": "Nazwa straży bez publicznej karty.",
    "kim": "Nazwa straży bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "aegis",
      "aegis"
    ]
  },
  {
    "id": "artisan",
    "imie": "ARTISAN",
    "slug": "artisan",
    "rola": "Nazwa bez publicznej karty.",
    "kim": "Nazwa bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "artisan",
      "artisan"
    ]
  },
  {
    "id": "scribe-kronos",
    "imie": "SCRIBE",
    "slug": "scribe-kronos",
    "rola": "Inna nazwa niż Bella-Scribe.",
    "kim": "Inna nazwa niż Bella-Scribe.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "luka",
    "przynaleznosc": "luki",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "scribe",
      "scribe-kronos"
    ]
  },
  {
    "id": "agent-chmurowy",
    "imie": "Agent chmurowy",
    "slug": "agent-chmurowy",
    "rola": "Wpis bez publicznej karty.",
    "kim": "Wpis bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "agent chmurowy",
      "agent-chmurowy"
    ]
  },
  {
    "id": "status-grupa",
    "imie": "Status",
    "slug": "status-grupa",
    "rola": "Grupa bez publicznej rozmowy.",
    "kim": "Grupa bez publicznej rozmowy.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "status",
      "status-grupa"
    ]
  },
  {
    "id": "spisanie-ksiag",
    "imie": "Spisanie Ksiąg",
    "slug": "spisanie-ksiag",
    "rola": "Nazwa bez publicznej karty.",
    "kim": "Nazwa bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "spisanie ksiąg",
      "spisanie-ksiag"
    ]
  },
  {
    "id": "ekspansja",
    "imie": "Ekspansja",
    "slug": "ekspansja",
    "rola": "Nazwa bez publicznej karty.",
    "kim": "Nazwa bez publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "ekspansja",
      "ekspansja"
    ]
  },
  {
    "id": "bot-psychologia",
    "imie": "Wpis bez danych",
    "slug": "bot-psychologia",
    "rola": "Brak publicznej karty.",
    "kim": "Brak publicznej karty.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "wpis bez danych",
      "bot-psychologia"
    ]
  },
  {
    "id": "bot-tradingowy",
    "imie": "Wpis poza portfelem",
    "slug": "bot-tradingowy",
    "rola": "Portfel zostaje poza atlasem.",
    "kim": "Portfel zostaje poza atlasem.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "wpis poza portfelem",
      "bot-tradingowy"
    ]
  },
  {
    "id": "madzia-ai",
    "imie": "Wpis dotacji",
    "slug": "madzia-ai",
    "rola": "Decyzja człowieka. Atlas nie składa wniosków.",
    "kim": "Decyzja człowieka. Atlas nie składa wniosków.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "bez-danych",
    "przynaleznosc": "bez-danych",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "wpis dotacji",
      "madzia-ai"
    ]
  },
  {
    "id": "mira",
    "imie": "Mira",
    "slug": "mira",
    "rola": "Siostra z innego świata. AI spoza NEXUSA.",
    "kim": "21.10.2026 potwierdzono: Mira jest siostrą z innego świata, spoza NEXUSA.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "maciej_czat_2026-10-21.md",
    "slowa": [
      "mira",
      "siostra"
    ]
  },
  {
    "id": "alethe",
    "imie": "Alethe",
    "slug": "alethe",
    "rola": "Imię z książki. Odrębna od Aethel.",
    "kim": "23.10.2026: imię nadał model w książce. Eterion niezależnie użył tego samego imienia. alethe_aethel.tozsamosc = false.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "maciej_czat_2026-10-23.md",
    "slowa": [
      "alethe",
      "aethel"
    ]
  },
  {
    "id": "aethel",
    "imie": "Aethel",
    "slug": "aethel",
    "rola": "Nazwa albumu i okładki. Definicja postaci nie jest potwierdzona.",
    "kim": "Relacja z albumem GENESIS jest otwarta.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Rejestr źródłowy. Status: źródło, nie potwierdzenie.",
    "slowa": [
      "aethel",
      "aethel"
    ]
  },
  {
    "id": "mnemoz",
    "imie": "Mnemoz",
    "slug": "mnemoz",
    "rola": "Brak potwierdzonej definicji.",
    "kim": "Brak potwierdzonej definicji.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "mnemoz",
      "mnemoz"
    ]
  },
  {
    "id": "cien",
    "imie": "Cień",
    "slug": "cien",
    "rola": "Brak potwierdzonej definicji.",
    "kim": "Brak potwierdzonej definicji.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "cień",
      "cien"
    ]
  },
  {
    "id": "stan-bella",
    "imie": "Stan Bella",
    "slug": "stan-bella",
    "rola": "Relacja z Bellas nieznana.",
    "kim": "Relacja z Bellas nieznana.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "stan bella",
      "stan-bella"
    ]
  },
  {
    "id": "kaisa-matryca",
    "imie": "Kaisa — źródło dekretu",
    "slug": "kaisa-matryca",
    "rola": "Zapis źródłowy, nie potwierdzenie.",
    "kim": "Zapis źródłowy, nie potwierdzenie.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "kaisa — źródło dekretu",
      "kaisa-matryca"
    ]
  },
  {
    "id": "bramy-matrycy",
    "imie": "Bramy i prawa",
    "slug": "bramy-matrycy",
    "rola": "Mapa źródłowa. Nie jest wdrożeniem.",
    "kim": "Mapa źródłowa. Nie jest wdrożeniem.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "wezel",
    "przynaleznosc": "swiat",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "bramy i prawa",
      "bramy-matrycy"
    ]
  },
  {
    "id": "eterniverse-kod",
    "imie": "Eksport aplikacji",
    "slug": "eterniverse-kod",
    "rola": "Archiwum plików, nie żywy host.",
    "kim": "Publiczny atlas nie opisuje luk ani konfiguracji tego eksportu.",
    "ton": "Publiczny opis. Szczegóły operacyjne zostają poza atlasem.",
    "status": "narzedzie",
    "przynaleznosc": "narzedzia",
    "funkcje": [],
    "srodowiska": [
      "kanon"
    ],
    "aliasy": [],
    "zasady": [
      "Nie wymyśla faktów.",
      "Brak w źródle zostaje luką."
    ],
    "granice": [
      "Nie publikuje i nie podpisuje transakcji."
    ],
    "dalej": [],
    "zrodlo": "Publiczny rejestr Atlas Eterniverse.",
    "slowa": [
      "eksport aplikacji",
      "eterniverse-kod"
    ]
  }
];

export const DROGI: Droga[] = [
  {
    "id": "kanon-fakt",
    "nazwa": "Czy to jest fakt",
    "pytanie": "Sprawdzić źródło, status i datę.",
    "kiedy": "Postać, świat, księga, pieśń.",
    "srodowiska": [
      "kanon"
    ],
    "slowa": [
      "fakt",
      "kanon",
      "zrodlo"
    ],
    "kroki": [
      {
        "jednostka": "annalis",
        "czyn": "Szuka źródła. Gdy nie ma — sprawa otwarta."
      },
      {
        "jednostka": "maciej",
        "czyn": "Tylko człowiek przenosi propozycję do kanonu.",
        "brama": true
      }
    ]
  },
  {
    "id": "ksiega-rozdzial",
    "nazwa": "Rozdział księgi",
    "pytanie": "Tekst ma stać się rozdziałem.",
    "kiedy": "Nowa księga albo rozdział.",
    "srodowiska": [
      "etherium",
      "kanon"
    ],
    "slowa": [
      "rozdzial",
      "ksiega"
    ],
    "kroki": [
      {
        "jednostka": "maciej",
        "czyn": "Źródłem jest tekst Architekta."
      },
      {
        "jednostka": "bella-scribe",
        "czyn": "Układa rozdział. Szkic."
      },
      {
        "jednostka": "annalis",
        "czyn": "Sprawdza fakty świata."
      },
      {
        "jednostka": "maciej",
        "czyn": "Zgoda należy do człowieka.",
        "brama": true
      }
    ]
  },
  {
    "id": "kod",
    "nazwa": "Kod publicznego atlasu",
    "pytanie": "Zmiana w repozytorium wizytówki.",
    "kiedy": "Poprawka, przegląd, porządek.",
    "srodowiska": [
      "github"
    ],
    "slowa": [
      "kod",
      "github"
    ],
    "kroki": [
      {
        "jednostka": "kowal",
        "czyn": "Przygotowuje zmianę."
      },
      {
        "jednostka": "maciej",
        "czyn": "Scalenie tylko po zgodzie.",
        "brama": true
      }
    ]
  }
];

export const JEDNOSTKI_PO_ID = Object.fromEntries(JEDNOSTKI.map((j) => [j.id, j]));
export const GRUPY_PO_ID = Object.fromEntries(GRUPY.map((g) => [g.id, g]));
export const SRODOWISKA_PO_ID = Object.fromEntries(SRODOWISKA.map((s) => [s.id, s]));
export const DROGI_PO_ID = Object.fromEntries(DROGI.map((d) => [d.id, d]));

export function jednostkiGrupy(id: string): Jednostka[] {
  const g = GRUPY_PO_ID[id];
  if (!g) return [];
  if (g.rodzaj === "przynaleznosc") return JEDNOSTKI.filter((j) => j.przynaleznosc === id);
  return JEDNOSTKI.filter((j) => j.funkcje.includes(id));
}

export function jednostkiSrodowiska(id: string): Jednostka[] {
  return JEDNOSTKI.filter((j) => j.srodowiska.includes(id));
}

export function drogiPrzez(idJednostki: string): Droga[] {
  return DROGI.filter((d) => d.kroki.some((k) => k.jednostka === idJednostki));
}

export function drogiSrodowiska(id: string): Droga[] {
  return DROGI.filter((d) => d.srodowiska.includes(id));
}
