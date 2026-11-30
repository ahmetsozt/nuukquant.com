import type { Metadata } from "next";
import MovedPage, { movedMetadata } from "@/components/layout/MovedPage";
import type { Locale } from "@/i18n";
import { resolve, type LocaleParams } from "@/lib/page";

// Retired 2026-11-30: the home page funnel replaced this page.
const target = (locale: Locale) => (locale === "tr" ? "https://www.nuukquant.com/masterclass/" : "https://www.nuukquant.com/masterclass/en/");

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolve(params);
  return movedMetadata(locale, target(locale));
}

export default async function EducationMoved({ params }: { params: LocaleParams }) {
  const { locale } = await resolve(params);
  return <MovedPage locale={locale} target={target(locale)} />;
}
