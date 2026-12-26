export type StatusJednostki =
  | "karta"
  | "czlowiek"
  | "kompas"
  | "narzedzie"
  | "wezel"
  | "luka"
  | "bez-danych";

export type RodzajGrupy = "przynaleznosc" | "funkcja";

export type StanSrodowiska = "zywe" | "wylaczone" | "plan" | "pole";

export type Jednostka = {
  id: string;
  imie: string;
  slug: string;
  rola: string;
  kim: string;
  ton: string;
  status: StatusJednostki;
  przynaleznosc: string;
  funkcje: string[];
  srodowiska: string[];
  aliasy: string[];
  zasady: string[];
  granice: string[];
  dalej: { do: string; po: string }[];
  zrodlo: string;
  uwaga?: string;
  slowa: string[];
};

export type Grupa = {
  id: string;
  nazwa: string;
  rodzaj: RodzajGrupy;
  opis: string;
  poCo: string;
  slowa: string[];
};

export type Srodowisko = {
  id: string;
  nazwa: string;
  stan: StanSrodowiska;
  opis: string;
  regula: string;
  slowa: string[];
};

export type KrokDrogi = {
  jednostka: string;
  czyn: string;
  brama?: boolean;
};

export type Droga = {
  id: string;
  nazwa: string;
  pytanie: string;
  kiedy: string;
  kroki: KrokDrogi[];
  srodowiska: string[];
  slowa: string[];
  ostrzezenie?: string;
};

export type Dopisek = {
  kiedy: string;
  tresc: string;
};

export type StanDnia = {
  jednostka: string;
  stan: string;
  ostatnia: string;
  czeka: string;
  zrobione: string;
  plan: string;
  dopiski?: Dopisek[];
};

export type Decyzja = {
  id: string;
  nr: number;
  tytul: string;
  opis: string;
  jednostki: string[];
  slowa: string[];
  dopisek?: string;
  warstwa?: "2410" | "annalis" | "host" | "splot" | "audyt";
};

export type RodzajBytu = "droga" | "jednostka" | "grupa" | "srodowisko" | "decyzja";

export type Trafienie = {
  rodzaj: RodzajBytu;
  id: string;
  punkty: number;
  dlaczego: string;
};