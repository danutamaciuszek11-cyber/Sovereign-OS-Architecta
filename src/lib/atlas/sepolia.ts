/** Plan zakotwiczenia hashy kanonu na Sepolia. Żadnej transakcji bez „tak” Architekta. */

export const SEPOLIA = {
  nazwa: "Ethereum Sepolia",
  chainId: 11155111,
  status: "PROPOZYCJA" as const,
  zrodlo: "Decyzja 34 oraz docs/SEPOLIA_DEPLOYMENT_PLAN.md. To jest plan. Test i produkcja nie zostały wykonane.",
  data: "12.11.2026",
};

export const PLIKI_KANONU_DO_SKROTU = [
  {
    plik: "fakty_kanonu.json",
    opis: "Rejestr faktów kanonu. W atlasie nie ma treści prywatnych ksiąg — tylko plan skrótu.",
  },
  {
    plik: "canon.nxl",
    opis: "Manifest kanonu w NXL. Skrót ma pozwalać sprawdzić, czy plik się nie zmienił.",
  },
] as const;

export const ZASADY_SEPOLIA = [
  "Kotwiczymy wyłącznie skrót SHA-256, nie treść ksiąg i nie dane prywatne.",
  "Sieć docelowa planu: Ethereum Sepolia, Chain ID 11155111. Nigdy mainnet w tym ruchu.",
  "Żadna transakcja ani operacja na portfelu nie zachodzi bez osobnego „tak” Architekta.",
  "Klucze, frazy seed i adresy prywatne nie wchodzą do repozytorium. W .env.example są tylko placeholdery.",
  "Atlas niczego nie podpisuje i nie łączy się z portfelem.",
] as const;
