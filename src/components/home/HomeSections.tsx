import type { SiteContent } from "@/content/en";
import type { Locale } from "@/i18n";
import FunnelHome from "@/components/funnel/FunnelHome";

/**
 * Home page: the sales funnel (src/components/funnel). The former home sections
 * (HeroPerson, DailyPnl, Pillars, …) stay in components/ for the pages that use them.
 */
export default function HomeSections({ c, locale }: { c: SiteContent; locale: Locale }) {
  return <FunnelHome c={c} locale={locale} />;
}
