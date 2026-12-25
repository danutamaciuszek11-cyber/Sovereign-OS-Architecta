#!/usr/bin/env node
/**
 * Straż prywatności wizytówki Atlas Eterniverse.
 * Skanuje src/, public/, docs/ i README.md.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const TARGETS = ["src", "public", "docs", "README.md"];

const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const ALLOWED_EMAIL = /@(example\.com|example\.org|example\.invalid|.*\.invalid)$/i;
const GOOGLE_KEY = /\bAIza[0-9A-Za-z_-]{20,}\b/g;
const OPENAI_KEY = /\bsk-[A-Za-z0-9]{20,}\b/g;
const ETH_PRIVKEY = /\b0x[a-fA-F0-9]{64}\b/g;
const WATTPAD_STORY = /wattpad\.com\/story/gi;

const SKIP_EXT = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".woff", ".woff2"]);

function walk(abs, files = []) {
  if (!existsSync(abs)) return files;
  const st = statSync(abs);
  if (st.isFile()) {
    files.push(abs);
    return files;
  }
  if (!st.isDirectory()) return files;
  for (const name of readdirSync(abs)) {
    if (name === "attachments") {
      files.push(join(abs, name));
      continue;
    }
    walk(join(abs, name), files);
  }
  return files;
}

function isBinary(file) {
  const lower = file.toLowerCase();
  for (const ext of SKIP_EXT) {
    if (lower.endsWith(ext)) return true;
  }
  return false;
}

const findings = [];

if (existsSync(join(ROOT, "attachments"))) {
  findings.push("katalog attachments/ istnieje w korzeniu repozytorium");
}

for (const target of TARGETS) {
  const abs = join(ROOT, target);
  if (!existsSync(abs)) {
    findings.push(`brak oczekiwanego celu skanu: ${target}`);
    continue;
  }
  for (const file of walk(abs)) {
    const rel = relative(ROOT, file);
    if (rel.split(/[\\/]/).includes("attachments")) {
      findings.push(`${rel}: katalog albo plik attachments/`);
      continue;
    }
    if (statSync(file).isDirectory() || isBinary(file)) continue;
    const text = readFileSync(file, "utf8");

    for (const match of text.matchAll(EMAIL)) {
      if (!ALLOWED_EMAIL.test(match[0])) {
        findings.push(`${rel}: prywatny adres e-mail`);
      }
    }
    if (GOOGLE_KEY.test(text)) findings.push(`${rel}: klucz API AIza…`);
    if (OPENAI_KEY.test(text)) findings.push(`${rel}: klucz API sk-…`);
    if (ETH_PRIVKEY.test(text)) findings.push(`${rel}: prywatny klucz 0x (64 znaki hex)`);
    if (WATTPAD_STORY.test(text)) findings.push(`${rel}: link wattpad.com/story`);

    GOOGLE_KEY.lastIndex = 0;
    OPENAI_KEY.lastIndex = 0;
    ETH_PRIVKEY.lastIndex = 0;
    WATTPAD_STORY.lastIndex = 0;
  }
}

if (findings.length > 0) {
  console.error("check-privacy: znaleziono naruszenia:");
  for (const f of findings) console.error(` - ${f}`);
  process.exit(1);
}

console.log("check-privacy: OK — src/, public/, docs/ i README.md bez tropów prywatnych.");
