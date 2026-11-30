import type { Metadata } from "next";
import type { Locale } from "@/i18n";

const MOVED: Record<Locale, { title: string; go: string }> = {
  en: { title: "This page has moved", go: "Continue" },
  tr: { title: "Bu sayfa taşındı", go: "Devam et" },
  ar: { title: "تم نقل هذه الصفحة", go: "متابعة" },
  ru: { title: "Эта страница переехала", go: "Перейти" },
  fr: { title: "Cette page a été déplacée", go: "Continuer" },
  es: { title: "Esta página se ha trasladado", go: "Continuar" },
};

/** A retired page keeps its URL but points to its replacement, so old links and search results do not 404. */
export function movedMetadata(locale: Locale, target: string): Metadata {
  return { title: MOVED[locale].title, alternates: { canonical: target } };
}

export default function MovedPage({ locale, target }: { locale: Locale; target: string }) {
  const t = MOVED[locale];
  return (
    <section className="section-pad bg-white">
      {/* React 19 hoists this into <head>; the link below covers browsers that ignore refresh. */}
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <div className="container-x">
        <h1 className="text-[28px] font-semibold text-ink">{t.title}</h1>
        <p className="mt-6">
          <a href={target} className="font-semibold text-primary underline">
            {t.go} →
          </a>
        </p>
      </div>
    </section>
  );
}
