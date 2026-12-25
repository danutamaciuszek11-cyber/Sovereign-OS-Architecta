import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  Compass,
  Globe2,
  Layers,
  ListChecks,
  Map as MapIcon,
  Pin,
  Scale,
  Search,
  Share2,
  Shield,
  Users,
  Waypoints,
} from "lucide-react";
import {
  DROGI,
  DROGI_PO_ID,
  GRUPY,
  GRUPY_PO_ID,
  JEDNOSTKI,
  JEDNOSTKI_PO_ID,
  SRODOWISKA,
  SRODOWISKA_PO_ID,
  drogiPrzez,
  drogiSrodowiska,
  jednostkiGrupy,
  jednostkiSrodowiska,
} from "@/lib/atlas/data";
import { szukaj } from "@/lib/atlas/search";
import { DECYZJE, DECYZJE_PO_ID, STAN_PO_ID, ZRODLO_STANU, decyzjeJednostki } from "@/lib/atlas/stan-2410";
import type { Decyzja, Droga, Jednostka, RodzajBytu, StatusJednostki, StanSrodowiska } from "@/lib/atlas/types";
import { useSlady } from "@/lib/atlas/use-slady";
import { DependencyEngine } from "@/components/atlas/DependencyEngine";
import { NodeMap } from "@/components/atlas/NodeMap";
import { PlanSepolia } from "@/components/atlas/PlanSepolia";
import { RejestrKanonu } from "@/components/atlas/RejestrKanonu";
import { SprawyOtwarte } from "@/components/atlas/SprawyOtwarte";
import { SwiatyEterniverse } from "@/components/atlas/SwiatyEterniverse";

type Widok = "atlas" | "kanon" | "swiaty" | "otwarte" | "sepolia";
type Zakladka = "decyzje" | "drogi" | "jednostki" | "grupy" | "srodowiska" | "graf";

const WIDOKI: { id: Widok; nazwa: string; icon: typeof Waypoints }[] = [
  { id: "atlas", nazwa: "Atlas", icon: Compass },
  { id: "kanon", nazwa: "Rejestr Kanonu", icon: BookMarked },
  { id: "swiaty", nazwa: "Światy Eterniverse", icon: Globe2 },
  { id: "otwarte", nazwa: "Sprawy otwarte", icon: Scale },
  { id: "sepolia", nazwa: "Sepolia", icon: Shield },
];

const ZAKLADKI: { id: Zakladka; nazwa: string; icon: typeof Waypoints }[] = [
  { id: "decyzje", nazwa: "Decyzje", icon: ListChecks },
  { id: "drogi", nazwa: "Drogi", icon: Waypoints },
  { id: "jednostki", nazwa: "Jednostki", icon: Users },
  { id: "grupy", nazwa: "Grupy", icon: Layers },
  { id: "srodowiska", nazwa: "Środowiska", icon: MapIcon },
  { id: "graf", nazwa: "Graf", icon: Share2 },
];

const STATUS: Record<StatusJednostki, string> = {
  karta: "karta",
  czlowiek: "człowiek",
  kompas: "kompas",
  narzedzie: "narzędzie",
  wezel: "węzeł",
  luka: "luka",
  "bez-danych": "brak",
};

const STAN: Record<StanSrodowiska, string> = {
  zywe: "żywe",
  wylaczone: "wyłączone",
  plan: "plan",
  pole: "pole",
};

function imie(id: string) {
  return JEDNOSTKI_PO_ID[id]?.imie ?? id;
}

export function AtlasApp() {
  const [zapytanie, setZapytanie] = useState("");
  const [widok, setWidok] = useState<Widok>("kanon");
  const [zakladka, setZakladka] = useState<Zakladka>("decyzje");
  const [wybor, setWybor] = useState<{ rodzaj: RodzajBytu; id: string } | null>({
    rodzaj: "decyzja",
    id: "d01",
  });
  const [tylkoLuki, setTylkoLuki] = useState(false);
  const [tylkoPinezka, setTylkoPinezka] = useState(false);
  const [graf, setGraf] = useState<"wezly" | "host">("wezly");
  const slady = useSlady();

  const trafienia = useMemo(() => (zapytanie.trim() ? szukaj(zapytanie) : []), [zapytanie]);
  const szuka = zapytanie.trim().length > 0;

  useEffect(() => {
    if (!szuka) return;
    const pierwszy = trafienia[0];
    if (!pierwszy) return;
    setWybor({ rodzaj: pierwszy.rodzaj, id: pierwszy.id });
  }, [szuka, trafienia]);

  function otworz(rodzaj: RodzajBytu, id: string) {
    setWybor({ rodzaj, id });
    if (typeof window === "undefined") return;
    const wasko = window.matchMedia("(max-width: 1023px)").matches;
    if (!wasko) return;
    const ruch = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      document.getElementById("karta-szczegol")?.scrollIntoView({
        behavior: ruch ? "auto" : "smooth",
        block: "start",
      });
    });
  }

  const wiersze = useMemo(() => {
    const filtr = (rodzaj: RodzajBytu, id: string) => {
      if (tylkoPinezka && !slady.przypieta(rodzaj, id)) return false;
      if (tylkoLuki && rodzaj === "jednostka") {
        const status = JEDNOSTKI_PO_ID[id]?.status;
        if (status !== "luka" && status !== "bez-danych") return false;
      } else if (tylkoLuki) return false;
      return true;
    };

    if (szuka) {
      return trafienia.filter((t) => filtr(t.rodzaj, t.id));
    }

    if (zakladka === "decyzje") {
      return DECYZJE.filter((d) => filtr("decyzja", d.id)).map((d) => ({
        rodzaj: "decyzja" as const,
        id: d.id,
        punkty: 0,
        dlaczego: "",
      }));
    }
    if (zakladka === "drogi") {
      return DROGI.filter((d) => filtr("droga", d.id)).map((d) => ({
        rodzaj: "droga" as const,
        id: d.id,
        punkty: 0,
        dlaczego: "",
      }));
    }
    if (zakladka === "jednostki") {
      return JEDNOSTKI.filter((j) => filtr("jednostka", j.id)).map((j) => ({
        rodzaj: "jednostka" as const,
        id: j.id,
        punkty: 0,
        dlaczego: "",
      }));
    }
    if (zakladka === "grupy") {
      return GRUPY.filter((g) => filtr("grupa", g.id)).map((g) => ({
        rodzaj: "grupa" as const,
        id: g.id,
        punkty: 0,
        dlaczego: "",
      }));
    }
    return SRODOWISKA.filter((s) => filtr("srodowisko", s.id)).map((s) => ({
      rodzaj: "srodowisko" as const,
      id: s.id,
      punkty: 0,
      dlaczego: "",
    }));
  }, [szuka, trafienia, zakladka, tylkoLuki, tylkoPinezka, slady]);

  const karty = JEDNOSTKI.filter((j) => j.status === "karta").length;
  const czlowiek = JEDNOSTKI.filter((j) => j.status === "czlowiek").length;
  const kompas = JEDNOSTKI.filter((j) => j.status === "kompas").length;
  const narzedzia = JEDNOSTKI.filter((j) => j.status === "narzedzie").length;
  const lukiKart = JEDNOSTKI.filter((j) => j.status === "luka").length;
  const braki = JEDNOSTKI.filter((j) => j.status === "bez-danych").length;
  const wezly = JEDNOSTKI.filter((j) => j.status === "wezel").length;
  const sumaRejestru = karty + czlowiek + kompas + narzedzia + lukiKart + braki + wezly;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-border bg-bg">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary text-primary">
                <Compass className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h1 className="font-display text-3xl leading-none tracking-tight">Atlas Eterniverse</h1>
                <p className="mt-1 text-sm text-muted">Kierunek — NEXUS · jednostki, kanon i światy</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-snug text-muted sm:max-w-44 sm:text-right">
              Bella sugeruje.
              <br />
              Człowiek wybiera.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pb-1">
            {WIDOKI.map((w) => {
              const Icon = w.icon;
              const on = widok === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWidok(w.id)}
                  className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm ${
                    on
                      ? "border-primary bg-primary text-primary-fg"
                      : "border-border bg-surface text-fg"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {w.nazwa}
                </button>
              );
            })}
          </div>

          {widok === "atlas" && (
            <>
              <label className="relative block">
                <span className="sr-only">Szukaj kierunku</span>
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                  value={zapytanie}
                  onChange={(e) => setZapytanie(e.target.value)}
                  placeholder="Czego szukasz? rozdział, kanon, ubuntu, X, Kaisa…"
                  className="h-12 w-full rounded-lg border border-border bg-surface pr-4 pl-10 text-base text-fg outline-none placeholder:text-muted focus:border-primary"
                  suppressHydrationWarning
                />
              </label>

              <p className="text-sm text-muted">
                {sumaRejestru === JEDNOSTKI.length
                  ? `${sumaRejestru} w rejestrze: ${karty} kart, ${czlowiek} człowiek, ${kompas} kompas, ${narzedzia} narzędzia, ${lukiKart} luk, ${braki} braków, ${wezly} węzłów`
                  : `Licznik ${sumaRejestru} nie schodzi się ze spisem ${JEDNOSTKI.length}. Nikt nie został wyjęty z danych, ale status jest nowy.`}
                {" · "}
                {DECYZJE.length} decyzji · {GRUPY.length} grup · {SRODOWISKA.length} środowisk · {DROGI.length} dróg
                {szuka ? ` · ${wiersze.length} w wynikach, ze wszystkich półek` : ""}
              </p>
            </>
          )}

          {widok === "atlas" && (
            <>
              <div className="flex flex-wrap gap-2 pb-1">
                {ZAKLADKI.map((z) => {
                  const Icon = z.icon;
                  const on = zakladka === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZakladka(z.id)}
                      className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm ${
                        on
                          ? "border-primary bg-primary text-primary-fg"
                          : "border-border bg-surface text-fg"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                      {z.nazwa}
                    </button>
                  );
                })}
              </div>

              {zakladka !== "graf" && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setTylkoLuki((v) => !v)}
                    className={`h-11 rounded-full border px-4 text-sm ${
                      tylkoLuki ? "border-primary text-primary" : "border-border text-muted"
                    }`}
                  >
                    Luki i braki
                  </button>
                  <button
                    type="button"
                    onClick={() => setTylkoPinezka((v) => !v)}
                    className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm ${
                      tylkoPinezka ? "border-primary text-primary" : "border-border text-muted"
                    }`}
                  >
                    <Pin className="h-4 w-4" aria-hidden />
                    Przypięte
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </header>

      {widok === "kanon" ? (
        <RejestrKanonu />
      ) : widok === "swiaty" ? (
        <SwiatyEterniverse />
      ) : widok === "otwarte" ? (
        <SprawyOtwarte />
      ) : widok === "sepolia" ? (
        <PlanSepolia />
      ) : zakladka === "graf" ? (
        <main className="mx-auto max-w-6xl px-4 py-4">
          <div className="mb-3 flex gap-2">
            <button
              type="button"
              onClick={() => setGraf("wezly")}
              className={`h-11 rounded-full border px-4 text-sm ${graf === "wezly" ? "border-primary bg-primary text-primary-fg" : "border-border text-fg"}`}
            >
              Zależności węzłów
            </button>
            <button
              type="button"
              onClick={() => setGraf("host")}
              className={`h-11 rounded-full border px-4 text-sm ${graf === "host" ? "border-primary bg-primary text-primary-fg" : "border-border text-fg"}`}
            >
              Host 24.11
            </button>
          </div>
          {graf === "wezly" ? <NodeMap /> : <DependencyEngine />}
        </main>
      ) : (
      <main className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-12">
        <section aria-label="Spis" className="order-2 flex flex-col gap-2 lg:order-1 lg:col-span-5">
          {wiersze.length === 0 && (
            <p className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
              Nic tu nie pasuje. Zdejmij filtr albo wpisz inaczej — na przykład „tłumaczenie”, „kto”, „Wattpad”.
            </p>
          )}
          {!szuka && zakladka === "jednostki" ? (
            <Rejestr
              wiersze={wiersze}
              wybor={wybor}
              przypieta={(id) => slady.przypieta("jednostka", id)}
              onOpen={otworz}
            />
          ) : !szuka && zakladka === "decyzje" ? (
            <Kolejki
              wiersze={wiersze}
              wybor={wybor}
              przypieta={(rodzaj, id) => slady.przypieta(rodzaj, id)}
              onOpen={otworz}
            />
          ) : (
            wiersze.map((w) => (
              <Wiersz
                key={`${w.rodzaj}:${w.id}`}
                rodzaj={w.rodzaj}
                id={w.id}
                dlaczego={szuka ? w.dlaczego : ""}
                aktywny={wybor?.rodzaj === w.rodzaj && wybor.id === w.id}
                przypiety={slady.przypieta(w.rodzaj, w.id)}
                onClick={() => otworz(w.rodzaj, w.id)}
              />
            ))
          )}
        </section>

        <section id="karta-szczegol" aria-label="Karta" className="order-1 lg:sticky lg:top-4 lg:order-2 lg:col-span-7 lg:self-start">
          {wybor ? (
            <Karta
              rodzaj={wybor.rodzaj}
              id={wybor.id}
              slady={slady}
              onOpen={otworz}
            />
          ) : (
            <Pustka />
          )}
        </section>
      </main>
      )}
    </div>
  );
}

function Kolejki({
  wiersze,
  wybor,
  przypieta,
  onOpen,
}: {
  wiersze: { rodzaj: RodzajBytu; id: string; dlaczego: string }[];
  wybor: { rodzaj: RodzajBytu; id: string } | null;
  przypieta: (rodzaj: RodzajBytu, id: string) => boolean;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const warstwa = (id: string) => DECYZJE_PO_ID[id]?.warstwa;
  const starsze = wiersze.filter((w) => {
    const x = warstwa(w.id);
    return x !== "annalis" && x !== "host" && x !== "splot" && x !== "audyt";
  });
  const pozniej = wiersze.filter((w) => warstwa(w.id) === "annalis");
  const host = wiersze.filter((w) => warstwa(w.id) === "host");
  const splot = wiersze.filter((w) => warstwa(w.id) === "splot");
  const audyt = wiersze.filter((w) => warstwa(w.id) === "audyt");
  const blok = (tytul: string, opis: string, lista: typeof wiersze) => (
    <div className="flex flex-col gap-2">
      <div className="px-1 pt-2">
        <h3 className="font-display text-lg leading-tight">{tytul}</h3>
        <p className="text-xs text-muted">
          {opis} · {lista.length}
        </p>
      </div>
      {lista.map((w) => (
        <Wiersz
          key={`${w.rodzaj}:${w.id}`}
          rodzaj={w.rodzaj}
          id={w.id}
          dlaczego=""
          aktywny={wybor?.rodzaj === w.rodzaj && wybor.id === w.id}
          przypiety={przypieta(w.rodzaj, w.id)}
          onClick={() => onOpen(w.rodzaj, w.id)}
        />
      ))}
    </div>
  );
  return (
    <>
      {blok("Kolejka 24.10", "Od najpilniejszych. Nic się samo nie wykonuje", starsze)}
      {blok("Później, Annalis", "12–24.11. Przygotowanie. Kanon nietknięty", pozniej)}
      {blok("Wejście w host", "12.11 i panel z 19.12. Kolejność złożenia. Nic nie uruchomione", host)}
      {blok("Splot", "Dekret obok tego, co już wykute. Nic nie skreślone", splot)}
      {blok("Audyt eksportu", "Kod z 3.08.2026. Tylko to, co jest w plikach. Nic nie uruchomione", audyt)}
    </>
  );
}

function Rejestr({
  wiersze,
  wybor,
  przypieta,
  onOpen,
}: {
  wiersze: { rodzaj: RodzajBytu; id: string; dlaczego: string }[];
  wybor: { rodzaj: RodzajBytu; id: string } | null;
  przypieta: (id: string) => boolean;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const widoczne = new Set(wiersze.filter((w) => w.rodzaj === "jednostka").map((w) => w.id));
  const przynaleznosci = GRUPY.filter((g) => g.rodzaj === "przynaleznosc");
  const znane = new Set(przynaleznosci.map((g) => g.id));
  const sekcje = przynaleznosci
    .map((g) => ({
      id: g.id,
      nazwa: g.nazwa,
      jednostki: JEDNOSTKI.filter((j) => j.przynaleznosc === g.id && widoczne.has(j.id)),
    }))
    .filter((s) => s.jednostki.length > 0);
  const sieroty = JEDNOSTKI.filter((j) => !znane.has(j.przynaleznosc) && widoczne.has(j.id));
  const policzone = sekcje.reduce((n, s) => n + s.jednostki.length, 0) + sieroty.length;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        {policzone === JEDNOSTKI.length
          ? `Rejestr domknięty: ${policzone} z ${JEDNOSTKI.length}. Każda przynależność ma własną półkę.`
          : `Widać ${policzone} z ${JEDNOSTKI.length}. Filtr chowa resztę, nie usuwa jej ze spisu.`}
      </p>
      {sekcje.map((s) => (
        <div key={s.id} className="flex flex-col gap-2">
          <h3 className="font-display text-lg leading-tight">
            {s.nazwa}
            <span className="ml-2 text-sm text-muted">{s.jednostki.length}</span>
          </h3>
          {s.jednostki.map((j) => (
            <Wiersz
              key={j.id}
              rodzaj="jednostka"
              id={j.id}
              dlaczego=""
              aktywny={wybor?.rodzaj === "jednostka" && wybor.id === j.id}
              przypiety={przypieta(j.id)}
              onClick={() => onOpen("jednostka", j.id)}
            />
          ))}
        </div>
      ))}
      {sieroty.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-lg leading-tight">Poza półką</h3>
          {sieroty.map((j) => (
            <Wiersz
              key={j.id}
              rodzaj="jednostka"
              id={j.id}
              dlaczego="brak przynależności"
              aktywny={wybor?.rodzaj === "jednostka" && wybor.id === j.id}
              przypiety={przypieta(j.id)}
              onClick={() => onOpen("jednostka", j.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Wiersz({
  rodzaj,
  id,
  dlaczego,
  aktywny,
  przypiety,
  onClick,
}: {
  rodzaj: RodzajBytu;
  id: string;
  dlaczego: string;
  aktywny: boolean;
  przypiety: boolean;
  onClick: () => void;
}) {
  let tytul = id;
  let pod = "";
  let znacznik = "";
  if (rodzaj === "droga") {
    const d = DROGI_PO_ID[id];
    tytul = d?.nazwa ?? id;
    pod = d?.pytanie ?? "";
    znacznik = "droga";
  } else if (rodzaj === "jednostka") {
    const j = JEDNOSTKI_PO_ID[id];
    tytul = j?.imie ?? id;
    pod = j?.rola ?? "";
    znacznik = j ? STATUS[j.status] : "";
  } else if (rodzaj === "grupa") {
    const g = GRUPY_PO_ID[id];
    tytul = g?.nazwa ?? id;
    pod = g?.poCo ?? "";
    znacznik = g?.rodzaj === "funkcja" ? "funkcja" : "przynależność";
  } else if (rodzaj === "decyzja") {
    const d = DECYZJE_PO_ID[id];
    tytul = d ? `${d.nr}. ${d.tytul}` : id;
    pod = d?.opis ?? "";
    znacznik = "decyzja";
  } else {
    const s = SRODOWISKA_PO_ID[id];
    tytul = s?.nazwa ?? id;
    pod = s ? STAN[s.stan] : "";
    znacznik = "środowisko";
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-3 py-3 text-left ${
        aktywny ? "border-primary bg-raised" : "border-border bg-surface"
      }`}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="font-display text-lg leading-tight">{tytul}</span>
        <span className="flex items-center gap-2 text-xs tracking-wide text-muted uppercase">
          {przypiety && <Pin className="h-3.5 w-3.5 text-primary" aria-label="przypięte" />}
          {znacznik}
        </span>
      </span>
      <span className="mt-1 line-clamp-3 block text-sm leading-snug text-muted">{pod}</span>
      {dlaczego && <span className="mt-2 block text-xs text-primary">{dlaczego}</span>}
    </button>
  );
}

function Karta({
  rodzaj,
  id,
  slady,
  onOpen,
}: {
  rodzaj: RodzajBytu;
  id: string;
  slady: ReturnType<typeof useSlady>;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const tytul =
    rodzaj === "droga"
      ? DROGI_PO_ID[id]?.nazwa
      : rodzaj === "jednostka"
        ? JEDNOSTKI_PO_ID[id]?.imie
        : rodzaj === "grupa"
          ? GRUPY_PO_ID[id]?.nazwa
          : rodzaj === "decyzja"
            ? DECYZJE_PO_ID[id]
              ? `${DECYZJE_PO_ID[id].nr}. ${DECYZJE_PO_ID[id].tytul}`
              : id
            : SRODOWISKA_PO_ID[id]?.nazwa;

  return (
    <article className="rounded-lg border border-border bg-surface">
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4">
        <div>
          <p className="text-xs tracking-wide text-primary uppercase">
            {rodzaj === "srodowisko" ? "środowisko" : rodzaj}
          </p>
          <h2 className="font-display text-3xl leading-tight">{tytul}</h2>
        </div>
        <button
          type="button"
          onClick={() => slady.przelaczPinezke(rodzaj, id)}
          className={`inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm ${
            slady.przypieta(rodzaj, id) ? "border-primary text-primary" : "border-border text-muted"
          }`}
        >
          <Pin className="h-4 w-4" aria-hidden />
          {slady.przypieta(rodzaj, id) ? "Przypięte" : "Przypnij"}
        </button>
      </div>

      <div className="flex flex-col gap-5 px-4 py-4">
        {rodzaj === "droga" && DROGI_PO_ID[id] && <DrogaWidok droga={DROGI_PO_ID[id]} onOpen={onOpen} />}
        {rodzaj === "jednostka" && JEDNOSTKI_PO_ID[id] && (
          <JednostkaWidok jednostka={JEDNOSTKI_PO_ID[id]} onOpen={onOpen} />
        )}
        {rodzaj === "grupa" && GRUPY_PO_ID[id] && (
          <GrupaWidok id={id} onOpen={onOpen} />
        )}
        {rodzaj === "srodowisko" && SRODOWISKA_PO_ID[id] && (
          <SrodowiskoWidok id={id} onOpen={onOpen} />
        )}
        {rodzaj === "decyzja" && DECYZJE_PO_ID[id] && (
          <DecyzjaWidok decyzja={DECYZJE_PO_ID[id]} onOpen={onOpen} />
        )}

        <label className="block">
          <span className="text-sm text-muted">Ślad dla nas, zostaje na tym urządzeniu</span>
          <textarea
            value={slady.notatka(rodzaj, id)}
            onChange={(e) => slady.zapiszNotatke(rodzaj, id, e.target.value)}
            rows={3}
            className="mt-2 w-full resize-y rounded-lg border border-border bg-bg px-3 py-3 text-sm text-fg outline-none focus:border-primary"
            placeholder="Krótka notatka. Nie wpisuj haseł ani kluczy."
          />
        </label>
      </div>
    </article>
  );
}

function DrogaWidok({
  droga,
  onOpen,
}: {
  droga: Droga;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  return (
    <>
      <p className="text-base leading-relaxed">{droga.pytanie}</p>
      <p className="text-sm text-muted">{droga.kiedy}</p>
      {droga.ostrzezenie && (
        <p className="flex gap-2 rounded-lg border border-primary/40 bg-raised px-3 py-3 text-sm">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
          {droga.ostrzezenie}
        </p>
      )}
      <ol className="flex flex-col">
        {droga.kroki.map((krok, i) => (
          <li key={`${krok.jednostka}-${i}`} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3">
            <span className="flex flex-col items-center">
              <span className={`mt-1 h-2.5 w-2.5 rounded-full ${krok.brama ? "bg-primary" : "bg-border"}`} />
              {i < droga.kroki.length - 1 && <span className="w-px flex-1 bg-border" />}
            </span>
            <div className="pb-4">
              <button
                type="button"
                onClick={() => onOpen("jednostka", krok.jednostka)}
                className="text-left font-display text-lg leading-tight text-primary"
              >
                {imie(krok.jednostka)}
                {krok.brama ? " · brama" : ""}
              </button>
              <p className="mt-1 text-sm leading-relaxed text-fg">{krok.czyn}</p>
            </div>
          </li>
        ))}
      </ol>
      <ChipRzad
        etykieta="Środowiska"
        elementy={droga.srodowiska.map((sid) => ({
          id: sid,
          nazwa: SRODOWISKA_PO_ID[sid]?.nazwa ?? sid,
          rodzaj: "srodowisko" as const,
        }))}
        onOpen={onOpen}
      />
    </>
  );
}

function JednostkaWidok({
  jednostka,
  onOpen,
}: {
  jednostka: Jednostka;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const drogi = drogiPrzez(jednostka.id);
  const stan = STAN_PO_ID[jednostka.id];
  const decyzje = decyzjeJednostki(jednostka.id);
  return (
    <>
      <p className="text-base leading-relaxed">{jednostka.rola}</p>
      {stan ? (
        <div className="rounded-lg border border-primary/40 bg-raised px-3 py-3">
          <p className="text-xs tracking-wide text-primary uppercase">Stan 24.10.2026</p>
          <p className="mt-2 text-sm leading-relaxed">{stan.stan}</p>
          <p className="mt-2 text-sm text-muted">Ostatnio: {stan.ostatnia}</p>
          <p className="mt-2 text-sm leading-relaxed">
            <span className="text-muted">Czeka. </span>
            {stan.czeka}
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            <span className="text-muted">Zrobione. </span>
            {stan.zrobione}
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            <span className="text-muted">Plan. </span>
            {stan.plan}
          </p>
          <p className="mt-2 text-xs text-muted">{ZRODLO_STANU}. To migawka, nie teraźniejszość.</p>
          {stan.dopiski?.map((d) => (
            <div key={d.kiedy} className="mt-3 border-t border-border pt-3">
              <p className="text-xs tracking-wide text-primary uppercase">Później · {d.kiedy}</p>
              <p className="mt-1 text-sm leading-relaxed">{d.tresc}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-border bg-raised px-3 py-3 text-sm leading-relaxed text-muted">
          Raport 24.10 nie ma tu wiersza. Jednostka zostaje w spisie. Brak wiersza nie jest zgodą, żeby obsadzić ją cudzym głosem.
        </p>
      )}
      <p className="text-sm leading-relaxed text-muted">{jednostka.kim}</p>
      <p className="text-sm">
        <span className="text-muted">Ton. </span>
        {jednostka.ton}
      </p>
      {jednostka.uwaga && (
        <p className="rounded-lg border border-primary/40 bg-raised px-3 py-3 text-sm">{jednostka.uwaga}</p>
      )}
      <Lista tytul="Zasady" pozycje={jednostka.zasady} />
      <Lista tytul="Granice" pozycje={jednostka.granice} />
      {jednostka.dalej.length > 0 && (
        <div>
          <h3 className="text-sm text-muted">Dalej</h3>
          <ul className="mt-2 flex flex-col gap-2">
            {jednostka.dalej.map((krok) => (
              <li key={krok.do + krok.po}>
                <button
                  type="button"
                  onClick={() => onOpen("jednostka", krok.do)}
                  className="text-left text-sm text-primary"
                >
                  {imie(krok.do)}
                </button>
                <p className="text-sm leading-relaxed">{krok.po}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <ChipRzad
        etykieta="Grupy"
        elementy={[
          { id: jednostka.przynaleznosc, nazwa: GRUPY_PO_ID[jednostka.przynaleznosc]?.nazwa ?? jednostka.przynaleznosc, rodzaj: "grupa" },
          ...jednostka.funkcje.map((fid) => ({
            id: fid,
            nazwa: GRUPY_PO_ID[fid]?.nazwa ?? fid,
            rodzaj: "grupa" as const,
          })),
        ]}
        onOpen={onOpen}
      />
      <ChipRzad
        etykieta="Środowiska"
        elementy={jednostka.srodowiska.map((sid) => ({
          id: sid,
          nazwa: SRODOWISKA_PO_ID[sid]?.nazwa ?? sid,
          rodzaj: "srodowisko" as const,
        }))}
        onOpen={onOpen}
      />
      <ChipRzad
        etykieta="Decyzje, w których stoi"
        elementy={decyzje.map((d) => ({
          id: d.id,
          nazwa: `${d.nr}. ${d.tytul}`,
          rodzaj: "decyzja" as const,
        }))}
        onOpen={onOpen}
      />
      <ChipRzad
        etykieta="Drogi, na których stoi"
        elementy={drogi.map((d) => ({ id: d.id, nazwa: d.nazwa, rodzaj: "droga" as const }))}
        onOpen={onOpen}
      />
      <p className="text-xs text-muted">Źródło: {jednostka.zrodlo}</p>
    </>
  );
}

function DecyzjaWidok({
  decyzja,
  onOpen,
}: {
  decyzja: Decyzja;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  return (
    <>
      <p className="text-sm text-muted">
        {decyzja.warstwa === "annalis"
          ? "Paczka Annalis, 12–24.11.2026. Przygotowanie albo stanowisko. Kanon przez to nie został zmieniony i nic się samo nie wykonuje."
          : decyzja.warstwa === "host"
            ? "Plany Eteriona z 12.11.2026 i panel KAISA z 19.12.2026. Kolejność złożenia na Ubuntu. Nic nie weszło na host."
            : decyzja.warstwa === "splot"
              ? "Dekret zjednoczenia wpleciony obok. Kanon nie został przez to zamknięty. Nic nie usunięto."
              : decyzja.warstwa === "audyt"
                ? "Inwentaryzacja eksportu NEXUS-CORE-ETERUNIVERSE. Przypuszczenie nie jest faktem. Konfiguracji nie ruszano."
                : "Kolejka z 24.10.2026, od najpilniejszych. Nic z tej listy nie wykonuje się samo."}
      </p>
      <p className="text-base leading-relaxed">{decyzja.opis}</p>
      {decyzja.dopisek && (
        <div className="rounded-lg border border-primary/40 bg-raised px-3 py-3">
          <p className="text-xs tracking-wide text-primary uppercase">Później</p>
          <p className="mt-2 text-sm leading-relaxed">{decyzja.dopisek}</p>
        </div>
      )}
      <ChipRzad
        etykieta="Kto stoi przy tej sprawie"
        elementy={decyzja.jednostki.map((id) => ({
          id,
          nazwa: imie(id),
          rodzaj: "jednostka" as const,
        }))}
        onOpen={onOpen}
      />
    </>
  );
}

function GrupaWidok({
  id,
  onOpen,
}: {
  id: string;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const g = GRUPY_PO_ID[id];
  if (!g) return null;
  const czlonkowie = jednostkiGrupy(id);
  return (
    <>
      <p className="text-sm text-muted">{g.rodzaj === "funkcja" ? "Grupa funkcyjna — można być w wielu." : "Przynależność — jedna na jednostkę."}</p>
      <p className="text-base leading-relaxed">{g.opis}</p>
      <p className="text-sm">
        <span className="text-muted">Po co. </span>
        {g.poCo}
      </p>
      <h3 className="text-sm text-muted">Kto tu jest ({czlonkowie.length})</h3>
      <ul className="flex flex-col gap-2">
        {czlonkowie.map((j) => (
          <li key={j.id}>
            <button type="button" onClick={() => onOpen("jednostka", j.id)} className="text-left">
              <span className="font-display text-lg text-primary">{j.imie}</span>
              <span className="mt-0.5 block text-sm text-muted">{j.rola}</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function SrodowiskoWidok({
  id,
  onOpen,
}: {
  id: string;
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  const s = SRODOWISKA_PO_ID[id];
  if (!s) return null;
  const ludzie = jednostkiSrodowiska(id);
  const drogi = drogiSrodowiska(id);
  return (
    <>
      <p className="text-sm text-primary">{STAN[s.stan]}</p>
      <p className="text-base leading-relaxed">{s.opis}</p>
      <p className="rounded-lg bg-raised px-3 py-3 text-sm leading-relaxed">
        <span className="text-muted">Reguła. </span>
        {s.regula}
      </p>
      <ChipRzad
        etykieta="Jednostki"
        elementy={ludzie.map((j) => ({ id: j.id, nazwa: j.imie, rodzaj: "jednostka" as const }))}
        onOpen={onOpen}
      />
      <ChipRzad
        etykieta="Drogi"
        elementy={drogi.map((d) => ({ id: d.id, nazwa: d.nazwa, rodzaj: "droga" as const }))}
        onOpen={onOpen}
      />
    </>
  );
}

function Lista({ tytul, pozycje }: { tytul: string; pozycje: string[] }) {
  if (pozycje.length === 0) return null;
  return (
    <div>
      <h3 className="text-sm text-muted">{tytul}</h3>
      <ul className="mt-2 flex flex-col gap-1.5">
        {pozycje.map((p) => (
          <li key={p} className="border-l border-primary pl-3 text-sm leading-relaxed">
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChipRzad({
  etykieta,
  elementy,
  onOpen,
}: {
  etykieta: string;
  elementy: { id: string; nazwa: string; rodzaj: RodzajBytu }[];
  onOpen: (rodzaj: RodzajBytu, id: string) => void;
}) {
  if (elementy.length === 0) return null;
  return (
    <div>
      <h3 className="text-sm text-muted">{etykieta}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {elementy.map((e) => (
          <button
            key={e.rodzaj + e.id}
            type="button"
            onClick={() => onOpen(e.rodzaj, e.id)}
            className="inline-flex h-11 items-center rounded-full border border-border px-3 text-sm text-fg"
          >
            {e.nazwa}
          </button>
        ))}
      </div>
    </div>
  );
}

function Pustka() {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <p className="font-display text-2xl">Wybierz drogę.</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Spis jest pełny. Kierunek zaczyna się od pytania, nie od nazwiska.
      </p>
    </div>
  );
}
