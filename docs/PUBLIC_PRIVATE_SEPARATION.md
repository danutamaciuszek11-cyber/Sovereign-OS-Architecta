# Rozdzielenie Public Atlas i Private Archive

Data: 26.12.2026  
PR: #1 · gałąź `cursor/atlas-eterniverse-nexus-ac56`  
Status PR pozostaje: `READY AFTER DECISIONS`

Ten dokument nie cytuje wrażliwych identyfikatorów, imion ani wartości sekretów. Podaje ścieżki, zakresy linii, kategorie i zanonimizowane opisy.

Nie scalono PR. Nie zmieniono widoczności repozytorium. Nie przepisano historii. Pliku `deploy/nexus-jeden-wezel.yml` nie usunięto.

Aktualizacja 28.12.2026: z bieżącego drzewa wycofano `scripts/build-obsidian-nexus.py` i `scripts/build-repo-register.py`. Prywatne kopie zapisano z `main` w `07046ababc89556f9cbff22b58feb7f4a3042a62`. Historia, w tym `eab9c1b`, zostaje bez zmian. Poniższy przegląd opisuje stan z chwili raportu.

## 1. Wykaz danych operacyjnych osiągalnych w `eab9c1b`

`git show eab9c1b:<ścieżka>` nadal zwraca treść, której nie ma już w bieżącym `src/lib/atlas/`. Późniejsze commity `358c115` i `5edd1af` nie usuwają tych obiektów z historii.

| Plik w `eab9c1b` | Sekcje | Kategorie danych operacyjnych |
| --- | --- | --- |
| `src/lib/atlas/stan-2410.ts` | linie 1–186 migawka stanów; linie 188–650 kolejka 51 decyzji | raport statusowy, konta, płatność, dostęp bez logowania, porty, skróty drzew, opisy luk, zrzuty profili |
| `src/lib/atlas/data.ts` | środowiska od linii 105; jednostki od linii 292; drogi od linii 1382 | karty agentów, profile publiczne, stan usług, oferty, placeholdery roli rodzinnej, opis eksportu i luk |
| `src/lib/atlas/dependency.ts` | cały inwentarz, ok. 394 linie | host, porty, nasłuch, atrapa portfela, stan audytu, brak logowania |
| `src/lib/atlas/node-deps.ts` | ok. 1190 linii, ok. 100 etykiet | półki archiwum, nazwy plików i wyciągów, granica wyłączenia danych rodzinnych |
| `src/components/atlas/AtlasApp.tsx`, `NodeMap.tsx`, `DependencyEngine.tsx` | widoki w `eab9c1b` | UI czytało powyższe dane, więc bundle z tamtego commita też je niósł |
| `scripts/build-obsidian-nexus.py` | cały generator | ścieżki archiwum, denylista, mapa paczek, opisy luk, skrót wersji |
| `scripts/build-repo-register.py` | listy drzew i raporty | nazwy drzew, skróty commitów, ścieżki paczek audytu |
| `deploy/nexus-jeden-wezel.yml` | cały plik | plan hosta, usługi, porty pętli, ścieżki sekretów bez wartości |

Pliki szablonu aplikacji, testy z adresami przykładowymi, README i plan Sepolia z `eab9c1b` nie są archiwum operacyjnym. Plan Sepolia jest warstwą wdrożenia bez sekretów.

W `eab9c1b` nie znaleziono wartości kluczy API, tokenów ani kluczy portfela. Brak sekretu nie oznacza braku danych operacyjnych.

## 2. Przegląd skryptów archiwum

W chwili raportu oba skrypty były w bieżącym drzewie. `package.json` ich nie uruchamiał. Nie wchodziły do bundla UI. Były jednak publiczne, bo leżały w repozytorium. Później wycofano je z bieżącego drzewa; treść zostaje w historii.

### `scripts/build-obsidian-nexus.py`

Skrypt czyta lokalne paczki i zapisuje mapę poza tym repozytorium. Sam plik już ujawnia:

- linie 14–16: ścieżki workspace i nazwy paczek archiwum;
- linia 18: wzorzec denylisty, który koduje rdzeń imienia. Wzorzec nie jest tu cytowany. Osoba znająca kontekst może go odtworzyć;
- linia 20: wzorzec sekretu oraz krótki literał szesnastkowy użyty jako odcisk. Wartość nie jest tu cytowana;
- linie 86–110: nazwy półek archiwum;
- linie 237–250: decyzja 46 zapisana w generatorze jako potwierdzona. To jest sprzeczne z publicznym statusem `DO WERYFIKACJI`;
- linie 255–267: węzeł wyłączenia danych rodzinnych, bez wartości imienia;
- linie 270–307: opisy luk dostępu i reguł odczytu, bez wartości kluczy;
- linie 347–358: pełny skrót wersji drzewa;
- linie 376–389: lista tras aplikacji z kopii;
- linie 442–527: identyfikatory i tytuły rekordów z paczki, z wyłączeniem treści;
- linie 690–703: pomiar zasięgu konta z raportu;
- linie 720–744: lista adresów z logu aktywności, jeśli paczka istnieje;
- linie 846–973: zapis kart, rejestrów i testu kompletności do katalogu workspace.

Po uruchomieniu na maszynie z paczkami skrypt wygenerowałby prywatną mapę archiwum. W tym środowisku paczek `attachments/` nie ma, więc skrypt nie był uruchamiany. Sam kod wystarcza, by ujawnić strukturę archiwum.

### `scripts/build-repo-register.py`

- linie 12–15: ścieżki wyjścia i paczek audytu;
- linie 17–38: lista drzew głównych, w tym skróty commitów przy trzech pozycjach;
- linie 41–51: lista drzew roboczych, w tym nazwy wskazujące na dane prywatne i obejścia testów;
- linie 115–199: odczyt fragmentu mostu z paczki audytu, nazwy funkcji i komend;
- linie 202–232: druga teczka o podobnej nazwie, bez utożsamienia;
- linie 235–242: fakt nasłuchu fragmentu;
- linie 270–282: tabela skrótów commitów;
- linie 315–321: rejestr bezpieczeństwa fragmentu.

Skrypt nie kopiuje treści plików do kart, ale na sztywno publikuje nazwy drzew, skróty i ścieżki paczek. Po uruchomieniu zapisałby rejestr poza repozytorium. Nie był uruchamiany.

## 3. Mapa podziału

### Zostaje w Public Atlas

| Grupa | Uzasadnienie |
| --- | --- |
| `src/routes/`, `src/components/atlas/` bez danych archiwum | publiczny interfejs wizytówki |
| `src/lib/atlas/data.ts`, `stan-2410.ts`, `kanon.ts`, `swiaty.ts`, `otwarte.ts`, `sepolia.ts`, `search.ts`, `types.ts`, `use-slady.ts` | bieżący publiczny rejestr po sanityzacji |
| `src/lib/atlas/node-deps.ts`, `dependency.ts` w obecnej, krótkiej postaci | publiczny graf kierunku, nie inwentarz hosta |
| `README.md`, `docs/SEPOLIA_DEPLOYMENT_PLAN.md`, `docs/PUBLIC_RELEASE_SECURITY_AUDIT.md`, `docs/PUBLIC_RELEASE_GATE.md`, ten dokument | opis publiczny i raporty bez cytowania sekretów |
| `scripts/check-privacy.mjs` i testy bramki | kontrola wydania |
| `.env.example` | same placeholdery |
| `.github/workflows/public-release-gate.yml` | kontrola bez sekretów i bez wdrożenia |
| kod aplikacji szablonu potrzebny do uruchomienia wizytówki | bez danych archiwum |

### Wyłącznie Private Archive

| Grupa | Uzasadnienie |
| --- | --- |
| pełna historia `eab9c1b` oraz kopie dawnych `data.ts`, `stan-2410.ts`, `dependency.ts`, `node-deps.ts` | migawki operacyjne i opisy luk |
| `scripts/build-obsidian-nexus.py` | denylista, paczki, mapa archiwum, błędny status decyzji 46 |
| `scripts/build-repo-register.py` | nazwy drzew, skróty, paczki audytu |
| `deploy/nexus-jeden-wezel.yml` | plan hosta, nie treść wizytówki |
| paczki `attachments/`, skarbiec mapy, raporty agentów | nie ma ich w tym repozytorium i nie wolno ich tu wnosić |
| przyszłe raporty luk aktywnej infrastruktury | wynik audytu prywatnego, nie treść publiczna |

Kanon publiczny nie zależy od plików z drugiej tabeli. Fakty PSYCHE, POLARIS, statusy i decyzja 46 jako `DO WERYFIKACJI` są już w publicznym rejestrze.

## 4. Propozycja usunięcia `deploy/nexus-jeden-wezel.yml`

Pliku nie usunięto. Procedura po zgodzie Architekta:

1. Potwierdzić, że żaden kod aplikacji, `package.json`, `startup.sh` ani workflow nie czyta tego pliku. Obecnie odniesienia są tylko w raportach `docs/`.
2. W nowym zwykłym commicie na tej gałęzi usunąć wyłącznie `deploy/nexus-jeden-wezel.yml`.
3. Zaktualizować raporty tak, by mówiły, że plik zdjęto z bieżącego drzewa, a nie że zniknął z historii.
4. Uruchomić `npm run build`, `npm run check:privacy`, `npm run typecheck` i `npm run test`.
5. Wypchnąć zwykłym `git push`, bez force.

Usunięcie w nowym commicie zostawia pełną treść pliku w `eab9c1b`. Historia nadal będzie go pokazywać, dopóki Architekt nie wybierze osobnego wariantu z punktu 6.

## 5. Workflow GitHub Actions

Utworzono `.github/workflows/public-release-gate.yml`.

- Uprawnienia: `contents: read`.
- Wyzwalacze: `pull_request`, `push` na `main`, `workflow_dispatch`.
- Kroki: `npm ci`, `npm run build`, `npm run check:privacy`, `npm run typecheck`, `npm run test`.
- Brak sekretów, brak publikacji, brak wdrożenia, brak operacji portfelowych.
- `check:privacy` biegnie po `build`, więc skanuje też `.vercel/output`.

Workflow nie zmienia statusu PR na gotowy do scalenia. Nadal obowiązuje `READY AFTER DECISIONS`.

## 6. Plan ewentualnego oczyszczenia historii — bez wykonywania

Żaden wariant nie jest wykonywany w tym ruchu.

### Wariant A — nowe publiczne repozytorium albo gałąź startowa

Warunki: zgoda Architekta; Private Archive przechowuje pełną historię obecną, w tym `eab9c1b`; publiczny start zawiera tylko bieżące drzewo Public Atlas.

Kroki: skopiować bieżące drzewo bez historii do nowego publicznego miejsca; zostawić obecne repozytorium jako archiwum prywatne albo ograniczyć jego widoczność osobną decyzją; w publicznym README zapisać, że chronologia kanonu jest w datach i źródłach faktów, a pełna historia robocza jest w archiwum.

Ryzyka: stare klony i cache PR nadal mają `eab9c1b`; trzeba pilnować, by archiwum nie zostało ponownie upublicznione.

Chronologia: kanon zostaje przy datach i źródłach. Historia commitów projektu zostaje w Private Archive, nie ginie.

### Wariant B — przepisanie historii w osobnym oknie

Warunki: osobna, wyraźna zgoda; kopia pełnej historii w Private Archive przed jakąkolwiek zmianą; świadomość, że GitHub może zachować cache, forki i widoki commitów po SHA.

Narzędzie: `git filter-repo` albo równoważne, wyłącznie w uzgodnionym oknie, nigdy jako ukryty force-push z tej pracy.

Ryzyka: zmiana SHA psuje istniejące odwołania; GitHub nie gwarantuje natychmiastowego zniknięcia starych obiektów; force-push jest operacją destrukcyjną.

Chronologia: przed przepisaniem archiwum dostaje pełny bundle git. Publiczna gałąź po przepisaniu dostaje notę, od którego commita zaczyna się oczyszczone drzewo.

Wariant A jest bezpieczniejszy, bo nie wymaga force-push na już publicznym repozytorium.

## 7. Dawne opisy luk a aktywna infrastruktura

Historia `eab9c1b` opisuje dawne obserwacje dostępu: trasy bez logowania, nasłuch, publiczny odczyt części danych i klucze w bundlu kopii. Opisy nie zawierają wartości sekretów. Nie są pomiarem dzisiejszego stanu.

To wystarcza, by zalecić osobny audyt aktywnej infrastruktury w Private Archive, zanim projekt będzie szerzej ogłaszany. Ten audyt nie powinien wracać do publicznego Atlasu.

Kolejność sprawdzenia, bez publikowania szczegółów hostów:

1. Ustalić, które opisane usługi w ogóle jeszcze działają.
2. Sprawdzić, czy są osiągalne spoza maszyny operatora.
3. Sprawdzić uwierzytelnienie tras, które historia opisywała jako otwarte.
4. Sprawdzić, czy sekrety nie trafiają do bundla ani logów.
5. Dopiero potem zdecydować o rotacji, i tylko jeśli audyt znajdzie wartość sekretu. W tym repozytorium wartości nie znaleziono.

Wynik takiego audytu zostaje w Private Archive. Publiczny Atlas może co najwyżej powiedzieć, że przegląd infrastruktury jest osobną decyzją.

## Decyzje wymagające zgody Architekta

1. Historia `eab9c1b`: zostawić publicznie osiągalną; albo wariant A — nowe publiczne drzewo i pełna historia w Private Archive; albo wariant B — przepisanie w osobnym oknie po kopii archiwum.
2. `scripts/build-obsidian-nexus.py`: rozstrzygnięte przez wycofanie z bieżącego drzewa. Plik zostaje w historii.
3. `scripts/build-repo-register.py`: rozstrzygnięte przez wycofanie z bieżącego drzewa. Plik zostaje w historii.
4. `deploy/nexus-jeden-wezel.yml`: usunąć z bieżącego drzewa według punktu 4; albo zostawić świadomie; albo zastąpić notą bez portów i ścieżek.
5. Workflow `.github/workflows/public-release-gate.yml`: zostawić jako bramkę; albo wyłączyć, jeśli Architekt nie chce CI na tym etapie.
6. Audyt aktywnej infrastruktury: zlecić osobno w Private Archive; albo odłożyć, z zapisem że historia opisuje stan dawny, nie dzisiejszy.
7. Scalenie PR #1: nie scalać, dopóki decyzje 1–4 nie zapadną. Ten dokument nie jest zgodą na scalenie.

## Ocena końcowa

Public Atlas można bezpiecznie oddzielić od Private Archive bez utraty kanonu i chronologii projektu.

Uzasadnienie:

- Kanon publiczny jest już w bieżącym rejestrze: fakty ze źródłem i datą, światy, statusy, decyzja 46 jako `DO WERYFIKACJI`. Nie zależy od migawek operacyjnych.
- Chronologię publiczną niosą daty i źródła faktów oraz kolejne commity publicznego drzewa.
- Pełna chronologia robocza nie musi ginąć. Zostaje w Private Archive razem z historią `eab9c1b`, nawet jeśli publiczne drzewo później wystartuje bez tej historii.
- Oddzielenie wymaga decyzji Architekta z listy powyżej. Do tego czasu status pozostaje `READY AFTER DECISIONS`.
