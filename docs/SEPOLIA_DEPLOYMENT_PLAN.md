# Plan wdrożenia: Sepolia (testnet)

Status: `PROPOZYCJA`  
Źródło: decyzja 34 oraz ta wizytówka.  
Data planu: 12.11.2026 (sprawa Sepolia w kolejce).  
Wykonanie: **nie rozpoczęte**. To jest plan. Test lokalny skrótu i wdrożenie produkcyjne to osobne, późniejsze kroki. Atlas nie łączy się z siecią i nie podpisuje transakcji.

## Plan, test, produkcja

| Etap | Stan |
| --- | --- |
| Plan | Ten dokument. Opis architektury i zasad. |
| Test | Nie rozpoczęty. Wymaga osobnego „tak” i środowiska bez sekretów w repozytorium. |
| Produkcja / mainnet | Poza zakresem. Ten ruch nie wdraża kontraktu. |

## Cel

Zakotwiczyć na Ethereum Sepolia (Chain ID `11155111`) wyłącznie skróty SHA-256 plików kanonu, na przykład `fakty_kanonu.json` i `canon.nxl`. Kotwica ma pozwalać sprawdzić, czy plik kanonu zmienił się od chwili zapisu. Treść ksiąg, dane prywatne i klucze nie wchodzą na łańcuch.

## Czego ten plan nie robi

- Nie wdraża kontraktu.
- Nie woła RPC.
- Nie otwiera portfela.
- Nie używa mainnetu.
- Nie zapisuje prawdziwych kluczy w repozytorium.

Żadna transakcja ani operacja na portfelu nie zachodzi bez osobnego „tak” Architekta.

## Architektura kotwicy

```
[plik kanonu lokalnie]
        │
        ▼
  SHA-256 (poza łańcuchem)
        │
        ▼
  decyzja Architekta: „tak” / cisza
        │  tylko po „tak”
        ▼
  niepodpisana transakcja → człowiek podpisuje
        │
        ▼
  Sepolia, Chain ID 11155111
  zapis: nazwa pliku + skrót + data + wersja
```

Proponowany zapis w kotwicy (gdy kiedykolwiek powstanie):

| Pole | Treść |
| --- | --- |
| `fileId` | np. `fakty_kanonu.json` albo `canon.nxl` |
| `sha256` | 32 bajty skrótu |
| `canonVersion` | wersja rejestru |
| `anchoredAt` | czas bloku, nie czas deklarowany w README |

Kontrakt, jeśli powstanie, przyjmuje skrót. Nie przyjmuje treści pliku.

## Model weryfikacji integralności

1. Weź lokalną kopię pliku kanonu.
2. Policz SHA-256.
3. Odczytaj skrót z kotwicy na Sepolia — dopiero gdy kotwica istnieje.
4. Porównaj bajt w bajt.
5. Zgodność = plik nie zmienił się od kotwicy. Niezgodność = plik albo odczyt się rozjechał.
6. Brak kotwicy = plan nie został wykonany. To nie jest dowód, że kanon jest fałszywy.

Skrót nie zastępuje statusu kanonu. Plik ze skrótem nadal może zawierać `PROPOZYCJA` albo `SPRAWA OTWARTA`.

## Konfiguracja

Wzór: [`.env.example`](../.env.example).

- `SEPOLIA_RPC_URL` — placeholder, nie działający sekret.
- `SEPOLIA_CHAIN_ID=11155111`
- `CANON_ANCHOR_CONTRACT_ADDRESS` — adres zerowy, kontrakt nie jest wdrożony.
- Klucz podpisujący nie jest częścią repozytorium.
- `ARCHITECT_APPROVAL_REQUIRED=true`

Prawdziwy plik `.env` zostaje poza gitem.

## Kolejność, gdy Architekt powie „tak”

1. Zamknąć wcześniejsze dziury hosta (decyzja 34: Sepolia nie jest tym ruchem, dopóki dziury stoją).
2. Policzyć skróty lokalnie i pokazać je człowiekowi.
3. Przygotować niepodpisaną transakcję.
4. Podpisuje wyłącznie Architekt, własnym portfelem, poza tą aplikacją.
5. Po zapisie: odczytać kotwicę i porównać skrót.

Do tego czasu zakładka „Plan wdrożenia: Sepolia (testnet)” zostaje opisem, nie przyciskiem wysyłki.
