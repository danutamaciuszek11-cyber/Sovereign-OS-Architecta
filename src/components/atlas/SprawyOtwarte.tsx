import { SPRAWY_OTWARTE } from "@/lib/atlas/otwarte";
import { StatusKanonuBadge } from "./StatusKanonuBadge";

export function SprawyOtwarte() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4">
      <header>
        <h2 className="font-display text-2xl">Sprawy otwarte — do decyzji Architekta</h2>
        <p className="mt-1 text-sm text-muted">
          Pięć punktów. Żaden nie zamyka się sam. Słowo jednostki nie jest „tak”.
        </p>
      </header>
      <ol className="flex flex-col gap-3">
        {SPRAWY_OTWARTE.map((s, i) => (
          <li key={s.id} className="rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs tracking-wide text-muted uppercase">
                {i + 1} · {s.kod}
              </span>
              <StatusKanonuBadge status={s.status} />
            </div>
            <h3 className="mt-2 font-display text-xl leading-tight">{s.tytul}</h3>
            <p className="mt-2 text-sm leading-relaxed">{s.opis}</p>
            <p className="mt-3 text-xs text-muted">
              Źródło: {s.zrodlo} · {s.data}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
