import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { hasPage, pageUrl, SITE } from "@/lib/seo";

export const dynamic = "force-static";

// The site is sales-only since 2026-11-30: the funnel, the track record, the purchase pages and the legal pages.
const PAGES = [
  "",
  "free-signals/",
  // portal/ is noindex (member area), so it stays out of the sitemap.
  "apply/",
  "legal/risk-disclosure/",
  "legal/privacy/",
  "legal/terms/",
  "legal/subscription-terms/",
  "membership/",
  "track-record/",
];

/** One entry per page and locale; English lives at / for the home page and /en/ elsewhere, Turkish membership pages at their root aliases. */
/** Static NUUK indicator pages copied into public/indicators/ (source: NUUK Trader apps/indicators); x-default EN, 4 of 6 locales link there. */
const INDICATORS = { tr: `${SITE}/indicators/`, en: `${SITE}/indicators/en/` } as const;
/** Static NUUK AI landing page copied from public/ai/. */
const AI = { tr: `${SITE}/ai/tr/`, en: `${SITE}/ai/` } as const;
/** Turkish free-signals record at the short URL (src/app/free-signals/). */
const FREE_SIGNALS_RECORD = `${SITE}/free-signals/`;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = pageUrl;
  const indicators = (["tr", "en"] as const).map((lang) => ({
    url: INDICATORS[lang],
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: { tr: INDICATORS.tr, en: INDICATORS.en, "x-default": INDICATORS.en } },
  }));
  const ai = (["en", "tr"] as const).map((lang) => ({
    url: AI[lang],
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: { tr: AI.tr, en: AI.en, "x-default": AI.en } },
  }));
  const record = { url: FREE_SIGNALS_RECORD, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 };
  return [record, ...ai, ...indicators, ...PAGES.flatMap((page) =>
    // Untranslated copies (English fallback) canonicalise to English, so they stay out.
    locales.filter((locale) => hasPage(locale, page)).map((locale) => ({
      url: url(locale, page),
      lastModified: now,
      changeFrequency: page === "" ? ("weekly" as const) : ("monthly" as const),
      priority: page === "" ? 1 : page.startsWith("legal/") ? 0.3 : 0.7,
      alternates: { languages: { ...Object.fromEntries(locales.filter((l) => hasPage(l, page)).map((l) => [l, url(l, page)])), "x-default": url("en", page) } },
    })),
  )];
}
