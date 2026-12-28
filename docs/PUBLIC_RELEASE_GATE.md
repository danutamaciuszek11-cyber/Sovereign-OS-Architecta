# Public release gate — PR #1

Data: 26.12.2026  
Repozytorium: publiczne  
Gałąź: `cursor/atlas-eterniverse-nexus-ac56`  
Commity PR: `eab9c1b`, `358c115`  
Baza: `main` (`7570581`, sam początkowy README)

Ten raport nie powtarza wartości danych osobowych, nazw kont ani treści prywatnych. Podaje kategorie, pliki, zakresy linii i commity. Sam brak sekretów nie oznacza braku ryzyka prywatności.

Historia Git nie była przepisywana. Commit `eab9c1b` pozostaje osiągalny na gałęzi PR i w publicznym repozytorium.

Aktualizacja 28.12.2026: z bieżącego drzewa wycofano `scripts/build-obsidian-nexus.py` i `scripts/build-repo-register.py`. Poniższe znaleziska o tych plikach opisują stan z chwili raportu. Treść skryptów zostaje w historii.

## 1. Zakres historii

PR #1 ma dwa commity ponad `main`:

| Commit | Rola |
| --- | --- |
| `eab9c1b` | Pierwsze publiczne drzewo wizytówki. Zawiera pełne migawki operacyjne w danych atlasu. |
| `358c115` | Usuwa te migawki z bieżącego drzewa `src/lib/atlas/` i wzmacnia `check:privacy`. Nie usuwa obiektów z historii. |

`git show eab9c1b:<plik>` nadal zwraca pełną treść usuniętą później z HEAD.

## 2. Wykaz z `eab9c1b` i ocena ryzyka

Ryzyko poniżej dotyczy ekspozycji po upublicznieniu. Gałąź PR jest już publiczna, więc znaleziska z `eab9c1b` są już osiągalne bez scalenia. Scalenie przenosi je na `main`, ale nie tworzy pierwszej ekspozycji.

### 2.1 Potencjalnie wrażliwe dane osobowe

| Znalezisko | Dowód zanonimizowany | Ryzyko ekspozycji |
| --- | --- | --- |
| Identyfikatory kont i profili | `eab9c1b`: `src/lib/atlas/data.ts` linie 174, 176, 571, 590, 1493–1494; `src/lib/atlas/stan-2410.ts` linie 29, 102, 192–195. W HEAD tych ciągów w `src/` nie ma. | Wysokie. Pozwalają korelować publiczne profile, role i zdarzenia konta. Nadają się do profilowania i inżynierii społecznej. |
| Odniesienia do dziecka bez podania imienia w atlasie UI | `eab9c1b`: `data.ts` linie 330 i 520 używają placeholdera roli rodzinnej; `stan-2410.ts` linia 608 oraz `node-deps.ts` mówią o wyłączeniu imienia, bez cytowania imienia. | Średnie. Sam placeholder nie ujawnia imienia, ale potwierdza istnienie osoby i regułę ukrywania. |
| Wzorzec denylisty imienia w skrypcie pomocniczym | W chwili raportu, bieżące drzewo: `scripts/build-obsidian-nexus.py` linia 18. Wzorzec koduje rdzeń imienia. Raport go nie cytuje. Później skrypt wycofano z bieżącego drzewa. | Wysokie w chwili raportu. Osoba znająca kontekst może odtworzyć imię z samego wzorca. W chwili raportu było to w HEAD, nie tylko w historii. |
| Opis zrzutów profili i urządzenia | `eab9c1b`: `stan-2410.ts` linie 641–645. Bez adresów poczty, ale z opisem profili, awatara i list utworów. | Średnie. Ułatwia korelację kont i aktywności. |
| Kwota i zdarzenie płatności | `eab9c1b`: `data.ts` linia 238; `stan-2410.ts` linia 201. | Średnie. Dana finansowa operacyjna, nie sekret, ale prywatna. |
| Adresy e-mail w testach szablonu | `eab9c1b` i HEAD: wyłącznie domeny przykładowe w testach auth. | Niskie. To nie są prywatne skrzynki. |

Nie znaleziono w historii PR wartości kluczy API, tokenów dostępu ani kluczy prywatnych portfela. To nie zamyka ryzyka prywatności.

### 2.2 Informacje operacyjne

| Znalezisko | Dowód zanonimizowany | Ryzyko ekspozycji |
| --- | --- | --- |
| Migawka raportu statusowego i kolejka decyzji | `eab9c1b`: cały `src/lib/atlas/stan-2410.ts` (657 linii), w tym stany jednostek linie 8–186 i 51 decyzji linie 188–650. | Wysokie. Ujawnia rytm pracy, zaległości, płatności, konta i stan usług. |
| Karty jednostek z detalami hosta i raportów | `eab9c1b`: `src/lib/atlas/data.ts` (1718 linii), m.in. środowiska linie 105–289 i jednostki od linii 292. | Wysokie. Łączy role agentów z operacjami, ofertami i stanem usług. |
| Opisy luk dostępu i braku logowania | `eab9c1b`: `stan-2410.ts` m.in. linie 216–225, 428, 449–453, 534, 570–579; `data.ts` linie 126 i 246; `dependency.ts` linie 80–110. | Wysokie. To mapa słabości, nawet bez wartości sekretów. Ułatwia atak, jeśli którykolwiek host nadal istnieje. |
| Inwentarz infrastruktury | `eab9c1b`: `src/lib/atlas/dependency.ts` (394 linie). | Wysokie. Porty, procesy, atrapa portfela, stan audytu. |
| Graf zależności i półki archiwum | `eab9c1b`: `src/lib/atlas/node-deps.ts` (1190 linii, ok. 100 etykiet). Półki obejmują wyciągi, szkice i materiały wydawnicze. Jedna etykieta dotyczy wyłączenia imienia. | Średnie do wysokiego. Ujawnia strukturę prywatnego archiwum i tytuły robocze. |
| Skrypty archiwum w bieżącym drzewie | W chwili raportu HEAD: `scripts/build-obsidian-nexus.py`, `scripts/build-repo-register.py`. Wskazują paczki załączników i skróty drzew kodu. Później wycofano je z bieżącego drzewa. | Średnie w chwili raportu. Nie były w bundlu UI, ale były w publicznym repozytorium. |

W `358c115` dane UI w `src/lib/atlas/data.ts`, `stan-2410.ts`, `node-deps.ts` i `dependency.ts` zastąpiono rejestrem publicznym. Historia `eab9c1b` nadal je zawiera.

### 2.3 Metadane techniczne

| Znalezisko | Dowód zanonimizowany | Ryzyko ekspozycji |
| --- | --- | --- |
| Skróty commitów drzew produkcyjnych i roboczych | `eab9c1b`: `stan-2410.ts` i `dependency.ts`; w chwili raportu HEAD nadal: `scripts/build-repo-register.py` linie 18–20 i 275–276. Później skrypt wycofano z bieżącego drzewa. | Średnie. Pozwalają korelować prywatne drzewa, jeśli kiedykolwiek wyciekną lub staną się publiczne. |
| Porty, bind i stan procesów | `eab9c1b`: opisy pętli lokalnej, portów usług i nasłuchu na wszystkich interfejsach. HEAD: `deploy/nexus-jeden-wezel.yml`. | Średnie do wysokiego przy mapowaniu infrastruktury. |
| Identyfikator agenta i gałąź PR | `eab9c1b`: `data.ts` linia 1039. | Średnie. Metadana operacyjna, nie sekret. |
| Ścieżki lokalne workspace w skryptach | HEAD: skrypty w `scripts/` używają ścieżek `/workspace/...`. | Niskie do średniego. Ujawniają układ środowiska agenta, nie dane domowe użytkownika. |
| Metadane commita | Autor commita i trailer współautorstwa wskazują konto właściciela repozytorium. | Niskie. Konto jest już publiczne jako właściciel repozytorium. |

### 2.4 Informacje publiczne

| Znalezisko | Gdzie | Ryzyko |
| --- | --- | --- |
| Nazwa projektu, kanon PSYCHE i POLARIS, statusy, DZIEDZIC, plan Sepolia | HEAD: UI, `README.md`, `docs/SEPOLIA_DEPLOYMENT_PLAN.md` | Niskie, o ile nie dopisuje się faktów bez źródła. |
| Publiczny rejestr po sanityzacji | HEAD: `src/lib/atlas/*` | Niskie względem `eab9c1b`. |
| Placeholdery Sepolia | HEAD: `.env.example` | Niskie. Brak prawdziwych kluczy. |
| Decyzja 46 jako niezweryfikowana | HEAD | Niskie. Zgodne z kanonem procesu. |

## 3. Analiza `deploy/nexus-jeden-wezel.yml`

Plik jest w bieżącym drzewie i w `eab9c1b`. Nie wchodzi do bundla przeglądarki. Jest publiczny, bo leży w repozytorium.

Co ujawnia:

- To propozycja jednego węzła, nie dowód wdrożenia. Start wymaga profilu i osobnej zgody.
- Stos: Postgres 16, Redis 7, lokalny obraz panelu, lokalny obraz aplikacji, opcjonalnie Ollama.
- Sieć wewnętrzna bez publikacji portów bazy i Redis.
- Publikacja hosta tylko na pętli lokalnej, z konkretnymi portami hosta i portem kontenera.
- Ścieżki plików sekretów na hoście. Wartości sekretów w pliku nie ma.
- Nazwy użytkownika i bazy, wolumeny, limity CPU i pamięci, healthcheck, hardening kontenera.
- Założenia: odrzucony Swarm, zakaz gniazda Dockera dla agenta, możliwa kolizja z usługą systemd na porcie aplikacji, limit pamięci hosta i osobny profil modelu lokalnego.
- Obraz `latest` dla modelu lokalnego i obrazy lokalne z polityką `pull_policy: never`.

Konsekwencje pozostawienia pliku publicznie:

- Ułatwia mapowanie przyszłej albo istniejącej infrastruktury: usługi, porty pętli, ścieżki sekretów, limity.
- Nie daje haseł, ale mówi atakującemu, gdzie ich szukać na hoście.
- Ujawnia założenia operacyjne, które mogą być nieaktualne. Nieaktualny plan nadal pomaga w rozpoznaniu.
- Dla publicznej wizytówki kanonu plik nie jest potrzebny.

Rekomendacja: przed scaleniem Architekt decyduje, czy plik zostaje, zostaje przeniesiony poza publiczne repozytorium, czy zostaje zastąpiony krótką notą bez portów i ścieżek. Ten ruch nie usuwa pliku sam.

## 4. Propozycja workflow GitHub Actions

Propozycja do zatwierdzenia. Pliku workflow nie dodano do repozytorium w tym commicie.

Docelowa ścieżka po zgodzie: `.github/workflows/public-release-gate.yml`

```yaml
name: public-release-gate

on:
  pull_request:
  push:
    branches: [main]

jobs:
  gate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: npm
      - run: npm ci
      - run: npm run build
      - run: npm run check:privacy
      - run: npm run typecheck
      - run: npm run test
```

Kolejność jest celowa: najpierw `build`, potem `check:privacy`, które skanuje także `.vercel/output`, potem `typecheck` i `test`. Workflow nie wdraża, nie publikuje i nie rusza portfela.

## 5. Tabela bramki

| zagadnienie | dowody | poziom ryzyka | rekomendacja | wymagana decyzja Architekta |
| --- | --- | --- | --- | --- |
| Historia `eab9c1b` nadal zawiera dane kont, płatności i migawki operacyjne | `git show eab9c1b:src/lib/atlas/stan-2410.ts` oraz `data.ts`; ciągi nie występują w HEAD `src/` | wysoki | Nie przepisywać historii w tym ruchu. Uznać, że ekspozycja już nastąpiła na publicznej gałęzi PR. Rozważyć osobną decyzję o widoczności repozytorium albo o późniejszym, jawnym procesie historii. | Czy scalać mimo osiągalnej historii, czy najpierw zmienić widoczność albo zaplanować osobny proces historii |
| Opisy luk dostępu w historii | `eab9c1b`: `stan-2410.ts`, `data.ts`, `dependency.ts` — zakresy w sekcji 2.2 | wysoki | Nie publikować ponownie tych opisów w HEAD. Potwierdzić, że opisane hosty nie są wystawione, albo że luki są zamknięte. | Czy opisane środowiska nadal istnieją i czy wymagają zamknięcia przed szerszym ogłoszeniem |
| Wzorzec imienia w skrypcie HEAD | W chwili raportu: `scripts/build-obsidian-nexus.py` linia 18; treść nie jest cytowana. Później skrypt wycofano z bieżącego drzewa. | wysoki w chwili raportu | Usunąć albo zastąpić wzorzec po zgodzie. Nie cytować go w dokumentacji. | Czy skrypt zostaje w publicznym repozytorium — później wycofany z bieżącego drzewa |
| `deploy/nexus-jeden-wezel.yml` | cały plik, 181 linii; porty, obrazy, ścieżki sekretów bez wartości | średni | Nie jest potrzebny wizytówce. Zostawić tylko po świadomej zgodzie. | Czy plik zostaje publiczny |
| Skrypty archiwum i skróty drzew | W chwili raportu: `scripts/build-repo-register.py` linie 14–33 i 275–276. Później skrypt wycofano z bieżącego drzewa. | średni w chwili raportu | Wyłączyć z publicznego drzewa albo oczyścić po zgodzie. | Czy skrypty archiwum należą do publicznego Atlasu — później wycofane z bieżącego drzewa |
| Brak workflow CI | `list_workflows` zwraca zero workflow | średni | Dodać proponowany workflow dopiero po zgodzie. | Czy zatwierdzić `.github/workflows/public-release-gate.yml` |
| Bieżący UI i bundle po `358c115` | `check:privacy` po buildzie; brak historycznych identyfikatorów kont w HEAD `src/` | niski | Utrzymać bramkę. Nie przywracać migawek operacyjnych. | Brak, poza utrzymaniem zasady |
| Brak wartości sekretów w historii PR | skan `eab9c1b` bez wartości kluczy i tokenów | niski | Nie ogłaszać rotacji bez nowego dowodu. Nadal nie traktować tego jako pełnego bezpieczeństwa. | Brak, dopóki nie pojawi się nowy sekret |

## 6. Status końcowy

`READY AFTER DECISIONS`

Bieżąca wizytówka w HEAD jest oczyszczona względem `eab9c1b` i może przejść przegląd. Scalenie nie powinno nastąpić, dopóki Architekt nie rozstrzygnie historii publicznej, pliku deploy, skryptów archiwum oraz włączenia CI. Ten raport nie jest zgodą na scalenie.

Po dacie raportu skrypty archiwum wycofano z bieżącego drzewa. Historia i plik deploy pozostają osobnymi tematami.
