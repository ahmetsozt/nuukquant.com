import type { Metadata } from "next";
import { isTranslated, locales, trRootAliases, type Locale } from "@/i18n";
import { articleBody } from "@/content/articles";

export const SITE = "https://www.nuukquant.com";

/** Open Graph locale codes, one per site language. */
const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  tr: "tr_TR",
  ar: "ar_AE",
  ru: "ru_RU",
  fr: "fr_FR",
  es: "es_ES",
};

/** Absolute URL of one page in one language. English home lives at the root; some Turkish pages have root aliases. */
export function pageUrl(locale: Locale, path: string): string {
  const alias = locale === "tr" ? trRootAliases[`/${path}`] : undefined;
  if (alias) return `${SITE}${alias}`;
  return locale === "en" && path === "" ? `${SITE}/` : `${SITE}/${locale}/${path}`;
}

/**
 * Content section behind pages that some locales have not translated yet; there
 * the page renders the English fallback (SEO audit Y3). Unlisted paths count as
 * translated. noindex pages (portal, membership payment and thank-you) are left
 * out on purpose: a cross-page canonical next to noindex is a mixed signal.
 */
const SECTION: Record<string, readonly string[]> = {
  "free-signals/": ["freeSignals"],
  "apply/": ["apply"],
  "membership/": ["membership"],
  "legal/subscription-terms/": ["legal", "subscription-terms"],
};

/** False when this locale's copy of the page is the English fallback. */
export function hasPage(locale: Locale, path: string): boolean {
  const article = /^insights\/([^/]+)\/$/.exec(path);
  if (article) return articleBody(article[1], locale) !== undefined;
  const keys = SECTION[path];
  return !keys || isTranslated(locale, keys);
}

/** Canonical URL: the page in its own locale, or the English page for an untranslated copy. */
export function canonicalUrl(locale: Locale, path: string): string {
  return pageUrl(hasPage(locale, path) ? locale : "en", path);
}

/**
 * Canonical URL, hreflang alternates (plus x-default) and Open Graph locale
 * for a single page. Spread into every page's generateMetadata, otherwise the
 * page inherits the locale layout's canonical and points at the home page.
 */
export function seo(locale: Locale, path: string, image = "/og.png"): Metadata {
  const live = locales.filter((l) => hasPage(l, path));
  const own = hasPage(locale, path) ? locale : "en";
  // An untranslated copy canonicalises to English and carries no hreflang set of its own.
  const languages: Record<string, string> | undefined = own === locale
    ? { ...Object.fromEntries(live.map((l) => [l, pageUrl(l, path)])), "x-default": pageUrl("en", path) }
    : undefined;
  return {
    alternates: {
      canonical: canonicalUrl(locale, path),
      ...(languages && { languages }),
      types: { "application/rss+xml": `${SITE}/feed.xml` },
    },
    openGraph: {
      // A page-level openGraph replaces the layout's wholesale, so site name,
      // type and image have to be repeated here or social cards lose them.
      type: "website",
      siteName: "NUUK",
      url: canonicalUrl(locale, path),
      locale: OG_LOCALE[own],
      alternateLocale: live.filter((l) => l !== own).map((l) => OG_LOCALE[l]),
      images: [{ url: `${SITE}${image}`, width: 1200, height: 630, alt: "NUUK — algorithmic trading and portfolio management, DIFC Dubai" }],
    },
  };
}
