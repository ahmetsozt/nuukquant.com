import type { MetadataRoute } from "next";
import { en } from "@/content/en";
import { articles } from "@/content/articles";
import { gamePaths, locales } from "@/i18n";
import { hasPage, pageUrl, SITE } from "@/lib/seo";

export const dynamic = "force-static";

const PAGES = [
  "",
  "about/",
  "ai-trading/",
  "contact-us/",
  "economic-calendar/",
  "education/",
  "free-signals/",
  "how-we-make-money/",
  "insights/",
  "investors/",
  // portal/ is noindex (member area), so it stays out of the sitemap.
  "apply/",
  "case-studies/",
  "legal/risk-disclosure/",
  "legal/privacy/",
  "legal/terms/",
  "legal/subscription-terms/",
  "membership/",
  "portfolio-management/",
  "signals/",
  "track-record/",
];

/** One entry per page and locale; English lives at / for the home page and /en/ elsewhere, Turkish membership pages at their root aliases. */
/** Static NUUK Masterclass pages copied into public/masterclass/ (source: NUUK Trader apps/masterclass). */
const MASTERCLASS = { tr: `${SITE}/masterclass/`, en: `${SITE}/masterclass/en/` } as const;
/** Static NUUK indicator pages copied into public/indicators/ (source: NUUK Trader apps/indicators); x-default EN, 4 of 6 locales link there. */
const INDICATORS = { tr: `${SITE}/indicators/`, en: `${SITE}/indicators/en/` } as const;
/** Turkish free-signals record at the short URL (src/app/free-signals/). */
const FREE_SIGNALS_RECORD = `${SITE}/free-signals/`;
/** NUUK Game: English at /game/ (src/app/game/), Turkish at /antrenman/ (src/app/antrenman/). */
const GAME = { en: `${SITE}${gamePaths.en}`, tr: `${SITE}${gamePaths.tr}` } as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = pageUrl;
  const masterclass = (["tr", "en"] as const).map((lang) => ({
    url: MASTERCLASS[lang],
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: { tr: MASTERCLASS.tr, en: MASTERCLASS.en, "x-default": MASTERCLASS.tr } },
  }));
  const indicators = (["tr", "en"] as const).map((lang) => ({
    url: INDICATORS[lang],
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: { languages: { tr: INDICATORS.tr, en: INDICATORS.en, "x-default": INDICATORS.en } },
  }));
  const record = { url: FREE_SIGNALS_RECORD, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 };
  const game = (["en", "tr"] as const).map((lang) => ({
    url: GAME[lang],
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: { languages: { en: GAME.en, tr: GAME.tr, "x-default": GAME.en } },
  }));
  const articlePages = en.insights.posts.filter((p) => p.slug).flatMap((p) => {
    const page = `insights/${p.slug}/`;
    const live = locales.filter((l) => hasPage(l, page));
    return live.map((locale) => ({
      url: url(locale, page),
      lastModified: new Date(articles[p.slug].updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: { ...Object.fromEntries(live.map((l) => [l, url(l, page)])), "x-default": url("en", page) } },
    }));
  });
  return [record, ...game, ...masterclass, ...indicators, ...articlePages, ...PAGES.flatMap((page) =>
    // Untranslated copies (English fallback) canonicalise to English, so they stay out.
    locales.filter((locale) => hasPage(locale, page)).map((locale) => ({
      url: url(locale, page),
      lastModified: now,
      changeFrequency: page === "" || page === "insights/" ? ("weekly" as const) : ("monthly" as const),
      priority: page === "" ? 1 : page.startsWith("legal/") ? 0.3 : 0.7,
      alternates: { languages: { ...Object.fromEntries(locales.filter((l) => hasPage(l, page)).map((l) => [l, url(l, page)])), "x-default": url("en", page) } },
    })),
  )];
}
