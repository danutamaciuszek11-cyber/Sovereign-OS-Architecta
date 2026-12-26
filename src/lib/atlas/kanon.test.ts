import assert from "node:assert/strict";
import { test } from "node:test";
import { DECYZJE } from "./stan-2410.ts";
import { JEDNOSTKI } from "./data.ts";
import { FAKTY_SWIATA, REJESTR_KANONU, filtrujRejestr } from "./kanon.ts";
import { SPRAWY_OTWARTE } from "./otwarte.ts";
import { CZESCI_SWIATA, SWIATY } from "./swiaty.ts";
import { SEPOLIA } from "./sepolia.ts";
import { STATUS_KOD } from "./kanon.ts";

test("rejestr obejmuje jednostki, 51 decyzji i fakty świata", () => {
  assert.equal(DECYZJE.length, 51);
  assert.ok(JEDNOSTKI.some((j) => j.id === "alethe"));
  assert.ok(REJESTR_KANONU.length >= JEDNOSTKI.length + DECYZJE.length);
  assert.equal(FAKTY_SWIATA.length, 7);
});

test("każdy wpis rejestru ma status, źródło i datę", () => {
  for (const w of REJESTR_KANONU) {
    assert.ok(w.status, w.id);
    assert.ok(w.zrodlo, w.id);
    assert.ok(w.data, w.id);
  }
});

test("Decyzja 46 jest DO WERYFIKACJI, nie potwierdzona", () => {
  const d46 = REJESTR_KANONU.find((w) => w.id === "decyzja:d46");
  assert.ok(d46);
  assert.equal(d46.status, "DO WERYFIKACJI");
  const sprawa = SPRAWY_OTWARTE.find((s) => s.id === "d46");
  assert.equal(sprawa?.status, "DO WERYFIKACJI");
});

test("filtr statusu i wyszukiwanie działają", () => {
  const potwierdzone = filtrujRejestr(REJESTR_KANONU, "POTWIERDZONE", "");
  assert.ok(potwierdzone.length >= 7);
  assert.ok(potwierdzone.every((w) => w.status === "POTWIERDZONE"));
  const psyche = filtrujRejestr(REJESTR_KANONU, "WSZYSTKIE", "PSYCHE");
  assert.ok(psyche.some((w) => w.tytul.includes("Numeracja")));
});

test("światy 3–10 i części 4–10 nie dostają wymyślonych nazw", () => {
  assert.equal(SWIATY[0]?.nazwa, "PSYCHE");
  assert.equal(SWIATY[1]?.nazwa, "POLARIS");
  assert.ok(SWIATY.slice(2).every((s) => s.status === "BRAK DANYCH" && s.data === "BRAK DANYCH"));
  assert.ok(CZESCI_SWIATA.slice(3).every((c) => c.status === "SPRAWA OTWARTA"));
});

test("jest dokładnie pięć spraw otwartych dla Architekta", () => {
  assert.equal(SPRAWY_OTWARTE.length, 5);
});

test("plan Sepolia wskazuje Chain ID 11155111", () => {
  assert.equal(SEPOLIA.chainId, 11155111);
});

test("publiczne kody statusów są czytelne", () => {
  assert.equal(STATUS_KOD.POTWIERDZONE, "CONFIRMED");
  assert.equal(STATUS_KOD["DO WERYFIKACJI"], "TO_VERIFY");
  assert.equal(STATUS_KOD["SPRAWA OTWARTA"], "OPEN");
  assert.equal(STATUS_KOD["BRAK DANYCH"], "NO_DATA");
});

test("publiczny rejestr nie niesie nazw kont", () => {
  const tekst = JSON.stringify({ DECYZJE, JEDNOSTKI });
  assert.equal(tekst.includes("kamil" + "zelen"), false);
  assert.equal(tekst.includes("laciaty" + "plas"), false);
});
