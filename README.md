# Atlas Eterniverse — Kierunek NEXUS

Publiczna wizytówka projektu **Atlas Eterniverse**. Pokazuje kanon, światy, jednostki atlasu i sprawy, które czekają na decyzję Architekta. Nie publikuje ksiąg, nie trzyma kluczy i nie wykonuje transakcji.

Repozytorium startowe: `Sovereign-OS-Architecta`. Właściciel może później zmienić nazwę na `Eterniverse` albo `Ether-Universum`. Ta wizytówka nie zmienia nazwy sama.

## Po co jest ten atlas

Atlas zbiera to, co wolno pokazać publicznie:

- jednostki, grupy, środowiska i drogi pracy,
- 51 decyzji z kolejki,
- rejestr kanonu ze statusem, źródłem i datą,
- potwierdzone fakty o światach PSYCHE i POLARIS,
- listę spraw otwartych,
- plan zakotwiczenia skrótów kanonu na teście Sepolia.

Słowo jednostki nie jest zgodą. Ostatnie „tak” należy do człowieka.

## Architektura

| Warstwa | Gdzie | Rola |
| --- | --- | --- |
| Interfejs | `src/components/atlas/` | Wizytówka: Atlas, Rejestr Kanonu, Światy, Sprawy otwarte, Sepolia |
| Dane atlasu | `src/lib/atlas/data.ts` | Jednostki, grupy, środowiska, drogi |
| Decyzje | `src/lib/atlas/stan-2410.ts` | 51 decyzji. Migawka, nie stan żywy |
| Kanon | `src/lib/atlas/kanon.ts` | Status, źródło i data każdego wpisu rejestru |
| Światy | `src/lib/atlas/swiaty.ts` | Numeracja światów i części — tylko ze źródła |
| Plan łańcucha | `docs/SEPOLIA_DEPLOYMENT_PLAN.md` | Architektura kotwicy SHA-256. Bez wdrożenia |
| Prywatność | `scripts/check-privacy.mjs` | Straż przed pocztą, kluczami, Wattpadem i `attachments/` |

Stos: React, TanStack Start, Vite, Tailwind CSS. Ciemna baza obsydianowo-złota zostaje w `src/styles.css`.

## Legenda statusów kanonu

Każdy fakt kanoniczny w aplikacji ma status, źródło i datę. Gdy źródła brakuje, wpis mówi `BRAK DANYCH` albo `SPRAWA OTWARTA`. Atlas nie dopowiada świata.

| Status | Kolor | Znaczenie |
| --- | --- | --- |
| `POTWIERDZONE` | złoto `#c4a15a` | Potwierdzenie Architekta, ze źródłem i datą |
| `ŹRÓDŁO` | fiolet NEXUS `#7c5cff` | Zapisane w źródle, bez osobnego „tak” |
| `PROPOZYCJA` | cyjan `#38bdf8` | Szkic albo rekomendacja. Nie jest faktem |
| `SPRAWA OTWARTA` | bursztyn `#f59e0b` | Czeka na decyzję |
| `DO WERYFIKACJI` | bursztyn `#f59e0b` | Brak źródła potwierdzenia |
| `BRAK W KANONIE` | muted `#a89a86` | Jest w atlasie roboczym, nie jest faktem świata |
| `BRAK DANYCH` | muted `#a89a86` | Źródło milczy |

**Decyzja 46** („Paczka Wattpada zostaje półką”) ma status `DO WERYFIKACJI`. Nie jest oznaczona jako potwierdzona przez Macieja.

## Warstwy danych

- **A. PUBLIC ATLAS** — potwierdzone fakty, mapa światów, statusy i kierunek NEXUS.
- **B. PRIVATE ARCHIVE** — raporty operacyjne, dane rodzinne i infrastruktura. Nie należą do tej wizytówki.
- **C. DEPLOYMENT PLAN** — plan Sepolia, bez sekretów. Plan, test i produkcja są rozdzielone.

## Prywatność i bezpieczeństwo

- W tekstach publicznych syn to wyłącznie **DZIEDZIC**.
- Brak prywatnych adresów e-mail, kluczy API i kluczy portfeli.
- Brak prywatnych tekstów ksiąg i linków do historii Wattpad.
- Katalog `attachments/` nie należy do tego repozytorium.
- `.env.example` zawiera wyłącznie placeholdery.
- Portfel i łańcuch zostają poza rodziną. Żadna transakcja bez osobnego „tak” Architekta.

Kontrola: `npm run check:privacy`.

## Uruchomienie lokalne

Wymagany Node.js 22.

```bash
npm install
npm run check:privacy
npm run typecheck
npm run test
npm run dev
```

Aplikacja deweloperska: `http://127.0.0.1:8080`.

Budowa:

```bash
npm run build
```

## Mapa drogowa

1. **Wizytówka** — ten atlas, rejestr kanonu, światy, sprawy otwarte. Stan obecny.
2. **Uzupełnienie luk** — nazwy światów 3–10, części 4–10, pytania Manifestu, repozytorium Polaris. Tylko po źródle i „tak”.
3. **Warstwa Sepolia** — lokalny skrót SHA-256 plików kanonu, potem niepodpisany plan kotwicy na Chain ID `11155111`. Wdrożenie i podpis dopiero po osobnej zgodzie Architekta. Szczegóły: [`docs/SEPOLIA_DEPLOYMENT_PLAN.md`](docs/SEPOLIA_DEPLOYMENT_PLAN.md).
4. **Mainnet** — poza zakresem tej wizytówki.

## Zasada Decision Gate

Bella sugeruje. Człowiek wybiera. Ta aplikacja niczego nie publikuje na zewnątrz i nie rusza portfela.
