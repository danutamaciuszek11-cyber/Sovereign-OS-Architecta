import { useMemo, useState } from "react";
import {
  REJESTR_KANONU,
  STATUSY_FILTRA,
  filtrujRejestr,
  type StatusKanonu,
} from "@/lib/atlas/kanon";
import { StatusKanonuBadge } from "./StatusKanonuBadge";

function liczbaWpisow(n: number) {
  if (n === 1) return "1 wpis";
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} wpisy`;
  return `${n} wpisów`;
}

export function RejestrKanonu() {
  const [status, setStatus] = useState<StatusKanonu | "WSZYSTKIE">("WSZYSTKIE");
  const [zapytanie, setZapytanie] = useState("");
  const [wybrany, setWybrany] = useState(REJESTR_KANONU[0]?.id ?? "");

  const wiersze = useMemo(
    () => filtrujRejestr(REJESTR_KANONU, status, zapytanie),
    [status, zapytanie],
  );
  const karta = wiersze.find((w) => w.id === wybrany) ?? wiersze[0] ?? null;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 lg:grid-cols-12">
      <section className="flex flex-col gap-3 lg:col-span-5">
        <div>
          <h2 className="font-display text-2xl">Rejestr Kanonu (Atlas ↔ Kanon)</h2>
          <p className="mt-1 text-sm text-muted">
            Jednostki atlasu, 51 decyzji i fakty świata. Każdy wpis ma status, źródło i datę. Brak w
            źródle zostaje luką, nie zgadywaniem.
          </p>
        </div>
        <label className="block">
          <span className="sr-only">Szukaj w rejestrze kanonu</span>
          <input
            value={zapytanie}
            onChange={(e) => setZapytanie(e.target.value)}
            placeholder="Szukaj: PSYCHE, Kaisa, Decyzja 46…"
            className="h-12 w-full rounded-lg border border-border bg-surface px-3 text-base text-fg outline-none placeholder:text-muted focus:border-primary"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatus("WSZYSTKIE")}
            className={`h-11 rounded-full border px-3 text-sm ${
              status === "WSZYSTKIE" ? "border-primary text-primary" : "border-border text-muted"
            }`}
          >
            Wszystkie
          </button>
          {STATUSY_FILTRA.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`h-11 rounded-full border px-3 text-sm ${
                status === s ? "border-primary text-primary" : "border-border text-muted"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          {liczbaWpisow(wiersze.length)}
          {status !== "WSZYSTKIE" ? ` · filtr ${status}` : ""}
        </p>
        <div className="flex flex-col gap-2">
          {wiersze.length === 0 && (
            <p className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
              Nic nie pasuje. Zdejmij filtr albo wpisz inaczej.
            </p>
          )}
          {wiersze.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setWybrany(w.id)}
              className={`rounded-lg border px-3 py-3 text-left ${
                karta?.id === w.id ? "border-primary bg-raised" : "border-border bg-surface"
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="font-display text-lg leading-tight">{w.tytul}</span>
                <StatusKanonuBadge status={w.status} />
              </span>
              <span className="mt-1 line-clamp-2 text-sm text-muted">{w.tresc}</span>
              <span className="mt-2 block text-xs text-muted">
                Źródło: {w.zrodlo} · {w.data}
              </span>
            </button>
          ))}
        </div>
      </section>
      <section className="lg:sticky lg:top-4 lg:col-span-7 lg:self-start">
        {wiersze.length === 0 ? (
          <p className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
            Brak wpisu do pokazania. Zmień filtr albo zapytanie.
          </p>
        ) : karta ? (
          <article className="rounded-lg border border-border bg-surface p-4">
            <p className="text-xs tracking-wide text-muted uppercase">{karta.rodzaj}</p>
            <h3 className="mt-1 font-display text-3xl leading-tight">{karta.tytul}</h3>
            <div className="mt-3">
              <StatusKanonuBadge status={karta.status} />
            </div>
            <p className="mt-4 text-base leading-relaxed">{karta.tresc}</p>
            <dl className="mt-4 grid gap-2 text-sm">
              <div>
                <dt className="text-muted">Źródło</dt>
                <dd>{karta.zrodlo}</dd>
              </div>
              <div>
                <dt className="text-muted">Data</dt>
                <dd>{karta.data}</dd>
              </div>
            </dl>
          </article>
        ) : (
          <p className="rounded-lg border border-border bg-surface p-4 text-sm text-muted">
            Wybierz wpis z rejestru.
          </p>
        )}
      </section>
    </div>
  );
}
