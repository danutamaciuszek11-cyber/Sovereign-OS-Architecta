#!/usr/bin/env node
/**
 * Bramka prywatności publicznego Atlasu.
 * Skanuje źródła, dokumentację i — jeśli istnieją — katalogi build.
 * Brak trafień regex nie jest dowodem pełnego bezpieczeństwa.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DEFAULT_ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");

const SOURCE_TARGETS = [
  "src",
  "public",
  "docs",
  "scripts",
  "deploy",
  "server",
  "README.md",
  "AGENTS.md",
  ".env.example",
];

const BUILD_TARGETS = ["dist", ".output", ".vercel/output", "build"];

const SKIP_EXT = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".ico",
  ".woff",
  ".woff2",
  ".map",
]);

const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const ALLOWED_EMAIL = /@(example\.com|example\.org|example\.invalid|.*\.invalid)$/i;
const PHONE = /\+\d{1,3}[\s.-]?\(?\d{2,4}\)?[\s.-]?\d{3}[\s.-]?\d{2,4}\b/g;
const GOOGLE_KEY = /\bAIza[0-9A-Za-z_-]{20,}\b/g;
const OPENAI_KEY = /\bsk-(?:live|proj|ant)?-?[A-Za-z0-9]{20,}\b/g;
const GITHUB_TOKEN = /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/g;
const ETH_PRIVKEY = /\b0x[a-fA-F0-9]{64}\b/g;
const PEM = /-----BEGIN [A-Z ]*PRIVATE KEY-----/g;
const WATTPAD_STORY = /wattpad\.com\/story/gi;
const LOCAL_PATH = /(?:\/home\/[A-Za-z0-9._-]+|\/Users\/[A-Za-z0-9._-]+|[A-Za-z]:\\Users\\)/g;
const PRIVATE_IMPORT =
  /(?:from|import)\s*\(?\s*['"][^'"]*(?:private|attachments|archive-private|sekrety)[^'"]*['"]/gi;

/** Identyfikatory, które nie mogą wrócić do publicznych plików. */
const BLOCKED_IDENTIFIERS = [
  "kamil" + "zelen",
  "laciaty" + "plas",
  "danuta" + "maciuszek",
];

function walk(abs, files = []) {
  if (!existsSync(abs)) return files;
  const st = statSync(abs);
  if (st.isFile()) {
    files.push(abs);
    return files;
  }
  if (!st.isDirectory()) return files;
  for (const name of readdirSync(abs)) {
    if (name === "node_modules" || name === ".git") continue;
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

function reset(re) {
  re.lastIndex = 0;
}

export function scanPrivacy(root = DEFAULT_ROOT) {
  const findings = [];
  const base = resolve(root);

  if (existsSync(join(base, "attachments"))) {
    findings.push("katalog attachments/ istnieje w korzeniu");
  }

  const targets = [...SOURCE_TARGETS];
  for (const dir of BUILD_TARGETS) {
    if (existsSync(join(base, dir))) targets.push(dir);
  }

  for (const target of targets) {
    const abs = join(base, target);
    if (!existsSync(abs)) {
      if (SOURCE_TARGETS.includes(target) && target !== "AGENTS.md" && target !== ".env.example") {
        findings.push(`brak oczekiwanego celu skanu: ${target}`);
      }
      continue;
    }
    for (const file of walk(abs)) {
      const rel = relative(base, file);
      if (rel.split(/[\\/]/).includes("attachments")) {
        findings.push(`${rel}: katalog albo plik attachments/`);
        continue;
      }
      if (statSync(file).isDirectory() || isBinary(file)) continue;
      if (rel === "scripts/check-privacy.mjs" || rel === "scripts/check-privacy.test.mjs") continue;
      if (rel.includes("/_libs/") || rel.includes("\\_libs\\")) continue;
      const text = readFileSync(file, "utf8");
      scanText(rel, text, findings);
    }
  }

  return findings;
}

function hasPrivateLocalPath(text) {
  for (const match of text.matchAll(LOCAL_PATH)) {
    // GitHub Actions osadza ścieżkę checkoutu /home/runner/work/... w manifeście builda.
    // To nie jest katalog domowy osoby.
    if (match[0] === "/home/runner") continue;
    return true;
  }
  return false;
}

function scanText(rel, text, findings) {
  for (const match of text.matchAll(EMAIL)) {
    if (!ALLOWED_EMAIL.test(match[0])) findings.push(`${rel}: adres e-mail`);
  }
  if (PHONE.test(text)) findings.push(`${rel}: podejrzany numer telefonu`);
  if (GOOGLE_KEY.test(text)) findings.push(`${rel}: klucz API`);
  if (OPENAI_KEY.test(text)) findings.push(`${rel}: klucz API`);
  if (GITHUB_TOKEN.test(text)) findings.push(`${rel}: token dostępu`);
  if (ETH_PRIVKEY.test(text)) findings.push(`${rel}: prywatny klucz 0x`);
  if (PEM.test(text)) findings.push(`${rel}: klucz prywatny PEM`);
  if (WATTPAD_STORY.test(text)) findings.push(`${rel}: link do historii Wattpad`);
  if (hasPrivateLocalPath(text)) findings.push(`${rel}: lokalna ścieżka użytkownika`);
  if (PRIVATE_IMPORT.test(text)) findings.push(`${rel}: import prywatnych danych`);

  const lower = text.toLowerCase();
  for (const id of BLOCKED_IDENTIFIERS) {
    if (lower.includes(id)) findings.push(`${rel}: prywatny identyfikator konta`);
  }

  reset(PHONE);
  reset(GOOGLE_KEY);
  reset(OPENAI_KEY);
  reset(GITHUB_TOKEN);
  reset(ETH_PRIVKEY);
  reset(PEM);
  reset(WATTPAD_STORY);
  reset(LOCAL_PATH);
  reset(PRIVATE_IMPORT);
}

function parseArgs(argv) {
  let root = DEFAULT_ROOT;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--root") {
      root = argv[i + 1];
      i += 1;
    }
  }
  return { root };
}

const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (invokedDirectly) {
  const { root } = parseArgs(process.argv.slice(2));
  const findings = scanPrivacy(root);
  if (findings.length > 0) {
    console.error("check-privacy: znaleziono naruszenia:");
    for (const f of findings) console.error(` - ${f}`);
    process.exit(1);
  }
  const built = BUILD_TARGETS.filter((dir) => existsSync(join(resolve(root), dir)));
  console.log(
    `check-privacy: OK — źródła i dokumentacja bez tropów prywatnych.` +
      (built.length ? ` Przeskanowano build: ${built.join(", ")}.` : " Katalogów build nie było."),
  );
}
