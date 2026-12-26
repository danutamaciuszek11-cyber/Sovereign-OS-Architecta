import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { scanPrivacy } from "./check-privacy.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT = join(ROOT, "scripts/check-privacy.mjs");

function fixture(files) {
  const root = mkdtempSync(join(tmpdir(), "privacy-fixture-"));
  for (const dir of ["src", "public", "docs", "scripts", "deploy", "server"]) {
    mkdirSync(join(root, dir), { recursive: true });
  }
  writeFileSync(join(root, "README.md"), "Publiczny atlas. DZIEDZIC.\n");
  writeFileSync(join(root, "src/ok.ts"), "export const status = 'POTWIERDZONE';\n");
  for (const [rel, text] of Object.entries(files)) {
    const abs = join(root, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, text);
  }
  return root;
}

test("czysty syntetyczny zestaw przechodzi", () => {
  const root = fixture({});
  assert.deepEqual(scanPrivacy(root), []);
});

test("wykrywa syntetyczny e-mail, telefon i klucz", () => {
  const root = fixture({
    "src/leak.ts":
      'export const mail = "osoba@prywatna.test";\nexport const tel = "+48 600 100 200";\nexport const key = "AIzaSyA-synthetic-not-a-real-key-000";\n',
  });
  const findings = scanPrivacy(root).join("\n");
  assert.match(findings, /adres e-mail/);
  assert.match(findings, /telefon/);
  assert.match(findings, /klucz API/);
});

test("wykrywa import prywatnych danych i skanuje build", () => {
  const root = fixture({
    "src/bad.ts": 'import data from "./private/archive";\nexport default data;\n',
    ".vercel/output/static/app.js": 'const token = "ghp_syntheticTokenValue0001";\n',
  });
  const findings = scanPrivacy(root).join("\n");
  assert.match(findings, /import prywatnych danych/);
  assert.match(findings, /token dostępu/);
});

test("ścieżka runnera CI w buildzie nie jest naruszeniem", () => {
  const root = fixture({
    ".vercel/output/functions/manifest.mjs":
      'export const root = "/home/runner/work/example/example";\n',
  });
  assert.deepEqual(scanPrivacy(root), []);
});

test("prywatna ścieżka domowa jest naruszeniem", () => {
  const root = fixture({
    "src/leak-path.ts": 'export const home = "/home/osoba/notes";\n',
  });
  assert.match(scanPrivacy(root).join("\n"), /lokalna ścieżka/);
});

test("example.com nie jest naruszeniem", () => {
  const root = fixture({
    "src/dev.ts": 'export const mail = "dev@example.com";\n',
  });
  assert.deepEqual(scanPrivacy(root), []);
});

test("check-privacy przechodzi na bieżącym drzewie", () => {
  const wynik = spawnSync(process.execPath, [SCRIPT], { encoding: "utf8" });
  assert.equal(wynik.status, 0, wynik.stderr || wynik.stdout);
  assert.match(wynik.stdout, /check-privacy: OK/);
});
