import { FAKTY_SWIATA } from "@/lib/atlas/kanon";
import { CZESCI_SWIATA, PLAN_SWIATOW, SWIATY } from "@/lib/atlas/swiaty";
import { StatusKanonuBadge } from "./StatusKanonuBadge";

export function SwiatyEterniverse() {
  const faktyPostaci = FAKTY_SWIATA.filter((f) => f.id !== "fakt-swiaty-numeracja");

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-4">
      <header>
        <h2 className="font-display text-2xl">Światy Eterniverse</h2>
        <p className="mt-1 text-sm text-muted">
          Wyłącznie fakty z podanym źródłem. Czego nie ma w źródle, zostaje jako BRAK DANYCH albo
          SPRAWA OTWARTA.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-xl">Plan 10 światów</h3>
          <StatusKanonuBadge status={PLAN_SWIATOW.status} />
        </div>
        <p className="mt-3 text-sm leading-relaxed">{PLAN_SWIATOW.zasadaLustra}</p>
        <p className="mt-2 text-sm leading-relaxed">{PLAN_SWIATOW.podroz}</p>
        <p className="mt-3 text-xs text-muted">
          Źródło: {PLAN_SWIATOW.zrodlo} · {PLAN_SWIATOW.data}
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {SWIATY.map((s) => (
          <article key={s.nr} className="rounded-lg border border-border bg-surface p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-xl">
                Świat {s.nr}
                {s.status === "POTWIERDZONE" ? ` · ${s.nazwa}` : ""}
              </h3>
              <StatusKanonuBadge status={s.status} />
            </div>
            {s.status !== "POTWIERDZONE" && (
              <p className="mt-1 text-sm text-muted">{s.nazwa}</p>
            )}
            <p className="mt-2 text-sm leading-relaxed">{s.opis}</p>
            <p className="mt-3 text-xs text-muted">
              Źródło: {s.zrodlo} · {s.data}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-lg border border-border bg-surface p-4">
        <h3 className="font-display text-xl">10 części każdego świata</h3>
        <ol className="mt-3 grid gap-2 sm:grid-cols-2">
          {CZESCI_SWIATA.map((c) => (
            <li key={c.nr} className="rounded-lg border border-border bg-raised px-3 py-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium">
                  {c.nr}. {c.status === "POTWIERDZONE" ? c.nazwa : "nieznane / otwarte"}
                </span>
                <StatusKanonuBadge status={c.status} />
              </div>
              <p className="mt-2 text-xs text-muted">
                Źródło: {c.zrodlo} · {c.data}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-3">
        <h3 className="font-display text-xl">Postacie i dzieła — potwierdzone</h3>
        {faktyPostaci.map((f) => (
          <article key={f.id} className="rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-display text-lg">{f.tytul}</h4>
              <StatusKanonuBadge status={f.status} />
            </div>
            <p className="mt-2 text-sm leading-relaxed">{f.tresc}</p>
            <p className="mt-3 text-xs text-muted">
              Źródło: {f.zrodlo} · {f.data}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
