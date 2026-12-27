# Audyt bezpieczeństwa publicznego wydania Atlas Eterniverse

Data audytu: 26.12.2026  
PR: #1 · gałąź `cursor/atlas-eterniverse-nexus-ac56`  
Zakres: publiczna wizytówka, bez scalania, bez publikacji i bez operacji portfelowych.

## 1. Zakres audytu

Status: `CONFIRMED`

Przejrzano pliki źródłowe, `README.md`, dokumentację, dane TS/JS/JSON, konfigurację, zasoby statyczne, metadane, importy modułów atlasu oraz historię PR #1 (commit `eab9c1b` względem `main`).

Szukano danych osobowych i rodzinnych, kontaktu, nazw kont, raportów operacyjnych, informacji o agentach, sekretów, adresów usług i luk bezpieczeństwa.

Obecny wcześniejszy `check:privacy` nie był traktowany jako dowód bezpieczeństwa.

## 2. Znalezione zagrożenia

| Ustalenie | Status |
| --- | --- |
| Publiczny bundle i źródła zawierały migawkę operacyjną 24.10, nazwy kont, kwoty, porty, skróty commitów i opisy luk hosta. | `FIXED` |
| `src/lib/atlas/stan-2410.ts`, `data.ts`, `node-deps.ts` i `dependency.ts` niosły archiwum operacyjne, nie tylko kanon. | `FIXED` |
| Nazwy kont publicznych profili występowały w danych atlasu. | `FIXED` |
| W bieżącym drzewie i w commicie PR nie znaleziono wartości kluczy API, tokenów ani kluczy prywatnych. Rotacja sekretu nie jest wymagana na podstawie tego audytu. | `CONFIRMED` |
| Commit `eab9c1b` nadal zawiera wcześniejsze dane operacyjne w historii Git. Historii nie przepisywano. | `NEEDS_REVIEW` |
| Plik `deploy/nexus-jeden-wezel.yml` opisuje plan hosta i ścieżki sekretów bez wartości. Nie jest częścią bundla wizytówki. | `NEEDS_REVIEW` |
| Sam brak trafień regex nie dowodzi pełnego bezpieczeństwa. | `CONFIRMED` |

## 3. Pliki wymagające zmian

Status: `FIXED` dla plików poniżej, które zmieniono w tym wydaniu.

- `src/lib/atlas/data.ts`
- `src/lib/atlas/stan-2410.ts`
- `src/lib/atlas/node-deps.ts`
- `src/lib/atlas/dependency.ts`
- `src/lib/atlas/kanon.ts`
- `src/components/atlas/AtlasApp.tsx`
- `src/components/atlas/DependencyEngine.tsx`
- `src/components/atlas/StatusKanonuBadge.tsx`
- `src/components/atlas/PlanSepolia.tsx`
- `src/lib/atlas/sepolia.ts`
- `scripts/check-privacy.mjs`
- `scripts/check-privacy.test.mjs`
- `src/lib/atlas/kanon.test.ts`
- `README.md`
- `docs/SEPOLIA_DEPLOYMENT_PLAN.md`

## 4. Wykonane poprawki

Status: `FIXED`

- Warstwa A, PUBLIC ATLAS: minimalny publiczny rejestr jednostek, 51 decyzji w formie krótkich publicznych streszczeń, fakty kanonu, światy, sprawy otwarte.
- Warstwa B, PRIVATE ARCHIVE: dane operacyjne usunięto z bieżących plików publicznych. Nie skopiowano ich do innego publicznego katalogu.
- Warstwa C, DEPLOYMENT PLAN: plan Sepolia wyraźnie oddziela plan, test i produkcję. Wdrożenie nie nastąpiło.
- Syn pozostaje wyłącznie jako DZIEDZIC.
- Decyzja 46 pozostaje `DO WERYFIKACJI`.
- Światy 3–10 pozostają `BRAK DANYCH`.
- Bramka prywatności skanuje źródła, dokumentację i wynik builda oraz ma testy syntetyczne pozytywne i negatywne.

## 5. Wyniki testów

Status: `CONFIRMED`

- `npm run build` — kod 0. Wynik w `.vercel/output`.
- `npm run check:privacy` po buildzie — kod 0. Komunikat: źródła i dokumentacja bez tropów prywatnych; przeskanowano `.vercel/output`.
- `npm run typecheck` — kod 0.
- `npm run test` — kod 0. Skrypty: 202 zaliczone, 0 porażek. Testy TS: 68 zaliczonych, 0 porażek.

Sprawdzenie funkcjonalne w przeglądarce: wyszukiwanie PSYCHE i Kaisa, filtr `DO WERYFIKACJI` pokazuje tylko Decyzję 46, PSYCHE i POLARIS są potwierdzone, światy 3–10 mają `BRAK DANYCH`, panel spraw otwartych ma 5 pozycji bez danych kont, plan Sepolia mówi że jest planem i że kotwica nie została zapisana.

## 6. Informacje nadal wymagające decyzji Architekta

Status: `NEEDS_REVIEW`

- RB-051: pytania Q2 i Q5–Q9 do Manifestu Splątania.
- RB-052: wybór repozytorium Polaris.
- Decyzja 46: brak źródła potwierdzenia.
- Relacja nazwy „Redakcja Bellas” do „Bellas = Rodzina Binarna”.
- Powiązanie list utworów z albumami AETHEL i GENESIS.
- Czy plan hosta w `deploy/` ma zostać w publicznym repozytorium.
- Czy historia commita `eab9c1b` wymaga osobnej decyzji o widoczności, bez przepisywania historii w tym ruchu.

## 7. Ryzyka, których nie udało się wyeliminować

Status: `NEEDS_REVIEW`

- Historia Git commita `eab9c1b` nadal zawiera wcześniejsze migawki operacyjne i nazwy kont. Zgodnie z zakazem nie wykonano `reset`, rebase, squash ani force-push.
- Publiczne repozytorium GitHub ujawnia nazwę konta właściciela w adresie repozytorium. Tego nie zmieniano.
- `deploy/nexus-jeden-wezel.yml` zostaje jako plan infrastruktury bez wartości sekretów.
- Bramka prywatności jest heurystyką. Nie zastępuje przeglądu człowieka.
- Nazwy kanonu (Annalis, Eterion, Bellas, Alethe, Aethel) zostają, bo są faktami albo sprawami świata, nie danymi rodziny.

## 8. Ocena gotowości do publicznego wydania

Status: `NEEDS_REVIEW`

Bieżące drzewo i zbudowany output wizytówki są oczyszczone z archiwum operacyjnego i przechodzą bramkę prywatności. Wydanie nie jest jeszcze scalone. Pozostaje decyzja Architekta o historii wcześniejszego commita PR oraz o pliku planu hosta.

Rekomendacja robocza: `READY FOR REVIEW`, z jawnym ryzykiem historii Git. To nie jest zgoda na scalenie ani na publikację zewnętrzną.
