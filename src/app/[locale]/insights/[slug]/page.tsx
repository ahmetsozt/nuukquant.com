import type { Metadata } from "next";
import MovedPage, { movedMetadata } from "@/components/layout/MovedPage";
import { en } from "@/content/en";
import { localePath, locales } from "@/i18n";
import { resolve, type LocaleParams } from "@/lib/page";

// Retired 2026-11-30 with the insights section. The old article URLs still build and point to the home page.
export function generateStaticParams() {
  return locales.flatMap((locale) => en.insights.posts.filter((p) => p.slug).map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolve(params);
  return movedMetadata(locale, localePath(locale, "/"));
}

export default async function ArticleMoved({ params }: { params: LocaleParams }) {
  const { locale } = await resolve(params);
  return <MovedPage locale={locale} target={localePath(locale, "/")} />;
}
