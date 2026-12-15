import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import Reveal from "@/components/ui/Reveal";
import AuthRedirect from "@/components/layout/AuthRedirect";
import Consent from "@/components/Consent";
import ViewCounter from "@/components/ViewCounter";
import { getContent, locales } from "@/i18n";
import { en } from "@/content/en";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});

/**
 * Search-engine ownership codes. Each is a public verification string; set the
 * ones you have in .env.local and the meta tag appears on every page.
 * Google → search.google.com/search-console, Bing (also powers Yahoo and
 * DuckDuckGo) → bing.com/webmasters, Yandex → webmaster.yandex.com,
 * Naver → searchadvisor.naver.com, Baidu → ziyuan.baidu.com,
 * Pinterest → pinterest.com/settings/claim.
 */
const verificationMeta = Object.fromEntries(
  Object.entries({
    "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION,
    "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION,
    "baidu-site-verification": process.env.NEXT_PUBLIC_BAIDU_VERIFICATION,
    "p:domain_verify": process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION,
    "facebook-domain-verification": process.env.NEXT_PUBLIC_FACEBOOK_VERIFICATION,
  }).filter(([, value]) => Boolean(value)),
) as Record<string, string>;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nuukquant.com"),
  title: { default: en.meta.title, template: "%s | NUUK" },
  description: en.meta.description,
  applicationName: "NUUK",
  category: "finance",
  keywords: [
    "algorithmic trading",
    "AI trading systems",
    "portfolio management",
    "managed accounts",
    "MAM PAMM",
    "forex broker comparison",
    "trading signals",
    "investor education",
    "DIFC Dubai",
    "NUUK Quant",
  ],
  authors: [{ name: "NUUK", url: "https://www.nuukquant.com/" }],
  creator: "NUUK",
  publisher: "NUUK Quant",
  formatDetection: { telephone: true, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
  openGraph: { siteName: "NUUK", type: "website", url: "https://www.nuukquant.com/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "NUUK" }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: verificationMeta,
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai International Financial Centre",
    "geo.position": "25.2110;55.2796",
    ICBM: "25.2110, 55.2796",
  },
};

// GitHub Pages cannot send headers, so the CSP rides in a meta tag. It cannot set frame-ancestors;
// 'unsafe-inline' is needed for Next's inline flight data and the tracker snippets.
// It still keeps scripts to these origins and limits where a stolen portal session could be sent.
const SUPABASE = "clwsbcpktizyxavyuoxp.supabase.co";
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://assets.apollo.io https://counterscale.ph-yi-g.workers.dev https://s3.tradingview.com",
  `connect-src 'self' https://${SUPABASE} wss://${SUPABASE} https://hub.nuukquant.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://*.apollo.io https://aplo-evnt.com https://counterscale.ph-yi-g.workers.dev`,
  "img-src 'self' data: blob: https:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "frame-src https://*.tradingview.com https://*.tradingview-widget.com https://www.facebook.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "light dark" as const,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieLabels = Object.fromEntries(locales.map((l) => [l, { ...getContent(l).ui.cookie, href: getContent(l).legalLinks.find((x) => x.href.includes("privacy"))?.href ?? "/legal/privacy/" }]));
  return (
    // scripts/set-html-lang.mjs rewrites lang/dir in the exported HTML, so it differs from this "en".
    <html lang="en" className={`${manrope.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
      </head>
      <body>
        {children}
        <Reveal />
        <ViewCounter />
        <Consent labels={cookieLabels} />
        <AuthRedirect />
        {/* Counterscale: cerezsiz site analitigi (kendi Cloudflare hesabimizda) */}
        <Script
          id="counterscale-script"
          data-site-id="nuukquant.com"
          src="https://counterscale.ph-yi-g.workers.dev/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
