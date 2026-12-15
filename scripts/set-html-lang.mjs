#!/usr/bin/env node
// Writes the real <html lang> (and dir) into every exported page in ./out.
// The static export shares one root layout, so Next writes lang="en" on every
// page; crawlers read the raw HTML. Run after `pnpm build`; deploy-gh-pages.sh
// calls it. Fails if any page ends up without its expected lang.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { join, relative, sep } from "node:path";

// Keep in sync with localeFromPath in src/i18n.ts (locales, trRootAliases, trRootPages, gamePaths).
const LOCALES = ["en", "tr", "ar", "ru", "fr", "es"];
const TR_ROOTS = ["uyelik", "abonelik-sartlari", "free-signals", "antrenman"];
/** Copied as-is from public/; they set their own lang. */
const SKIP = ["card", "masterclass", "indicators", "ai"];

/** "ar/about/index.html" → "ar"; "uyelik/odeme/index.html" → "tr"; anything else → "en". */
export function langFor(file) {
  const first = file.split("/")[0];
  if (LOCALES.includes(first)) return first;
  return TR_ROOTS.includes(first) ? "tr" : "en";
}

assert.equal(langFor("index.html"), "en");
assert.equal(langFor("404.html"), "en");
assert.equal(langFor("ar/index.html"), "ar");
assert.equal(langFor("ru/about/index.html"), "ru");
assert.equal(langFor("uyelik/odeme/index.html"), "tr");
assert.equal(langFor("antrenman/index.html"), "tr");
assert.equal(langFor("game/index.html"), "en");

const OUT = new URL("../out/", import.meta.url).pathname;
const HTML_TAG = /<html lang="[^"]*"(?: dir="[^"]*")?/;

const files = readdirSync(OUT, { recursive: true })
  .map((f) => f.split(sep).join("/"))
  .filter((f) => f.endsWith(".html") && !SKIP.includes(f.split("/")[0]));

const failed = [];
for (const file of files) {
  const lang = langFor(file);
  const path = join(OUT, file);
  const html = readFileSync(path, "utf8");
  if (!HTML_TAG.test(html)) {
    failed.push(`${file}: no <html lang> tag`);
    continue;
  }
  const out = html.replace(HTML_TAG, `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}"`);
  if (out !== html) writeFileSync(path, out);
}

if (failed.length) {
  console.error(`set-html-lang: ${failed.length} page(s) failed:\n  ${failed.join("\n  ")}`);
  process.exit(1);
}
console.log(`set-html-lang: ${files.length} pages in ${relative(process.cwd(), OUT) || "out"}/ have their lang`);
