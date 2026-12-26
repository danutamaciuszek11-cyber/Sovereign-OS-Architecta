import { PLIKI_KANONU_DO_SKROTU, SEPOLIA, ZASADY_SEPOLIA } from "@/lib/atlas/sepolia";
import { StatusKanonuBadge } from "./StatusKanonuBadge";

export function PlanSepolia() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4">
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-2xl">Plan wdrożenia: Sepolia (testnet)</h2>
          <StatusKanonuBadge status={SEPOLIA.status} />
        </div>
        <p className="mt-1 text-sm text-muted">
          To jest plan, nie test i nie wdrożenie produkcyjne. Aplikacja nie łączy się z
          portfelem i nie wysyła transakcji. Kotwica nie została zapisana na Sepolia.
        </p>
      </header>

      <section className="rounded-lg border border-border bg-surface p-4">
        <h3 className="font-display text-xl">Sieć</h3>
        <p className="mt-2 text-sm leading-relaxed">
          {SEPOLIA.nazwa}, Chain ID {SEPOLIA.chainId}. Kotwica ma nieść wyłącznie skrót SHA-256
          plików kanonu, żeby dało się sprawdzić integralność bez publikowania treści.
        </p>
        <p className="mt-3 text-xs text-muted">
          Źródło: {SEPOLIA.zrodlo} · {SEPOLIA.data}
        </p>
      </section>

      <section className="rounded-lg border border-border bg-surface p-4">
        <h3 className="font-display text-xl">Pliki do skrótu</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {PLIKI_KANONU_DO_SKROTU.map((p) => (
            <li key={p.plik} className="rounded-lg border border-border bg-raised px-3 py-3">
              <p className="font-medium">{p.plik}</p>
              <p className="mt-1 text-sm text-muted">{p.opis}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-border bg-surface p-4">
        <h3 className="font-display text-xl">Weryfikacja integralności</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>Liczymy SHA-256 lokalnej kopii pliku kanonu.</li>
          <li>Porównujemy skrót ze skrótem zapisanym w kotwicy na Sepolia — dopiero po wdrożeniu.</li>
          <li>Niezgodność oznacza zmianę pliku albo zły odczyt. Nie oznacza zgody na publikację.</li>
          <li>Brak kotwicy oznacza: plan nie został wykonany. Atlas tego nie ukrywa.</li>
        </ol>
      </section>

      <section className="rounded-lg border border-border bg-surface p-4">
        <h3 className="font-display text-xl">Zasady</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {ZASADY_SEPOLIA.map((z) => (
            <li key={z} className="border-l border-primary pl-3 text-sm leading-relaxed">
              {z}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Konfiguracja: plik <code>.env.example</code> zawiera wyłącznie placeholdery. Pełny opis:{" "}
          <code>docs/SEPOLIA_DEPLOYMENT_PLAN.md</code>.
        </p>
      </section>
    </div>
  );
}
