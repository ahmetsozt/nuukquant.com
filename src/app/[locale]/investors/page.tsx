import type { Metadata } from "next";
import MovedPage, { movedMetadata } from "@/components/layout/MovedPage";
import { localePath } from "@/i18n";
import { resolve, type LocaleParams } from "@/lib/page";

// Retired 2026-11-30: the site is sales-only, so this page now points to the home page funnel.
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await resolve(params);
  return movedMetadata(locale, localePath(locale, "/"));
}

export default async function Moved({ params }: { params: LocaleParams }) {
  const { locale } = await resolve(params);
  return <MovedPage locale={locale} target={localePath(locale, "/")} />;
}
