import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

test("check-privacy przechodzi na bieżącym drzewie", () => {
  const wynik = spawnSync(process.execPath, [join(ROOT, "scripts/check-privacy.mjs")], {
    encoding: "utf8",
  });
  assert.equal(wynik.status, 0, wynik.stderr || wynik.stdout);
  assert.match(wynik.stdout, /check-privacy: OK/);
});
