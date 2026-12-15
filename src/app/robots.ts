import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Search engines and AI assistants that fetch a page to answer a user (and link
 * back) are welcome: being quoted is worth as much as a search listing. Crawlers
 * that only collect text to train models are shut out; they send no visitors.
 * Named groups make the intent explicit rather than inherited from the wildcard.
 */
const SEARCH_BOTS = ["Googlebot", "Googlebot-Image", "Googlebot-News", "Bingbot", "Slurp", "DuckDuckBot", "YandexBot", "Baiduspider", "Naver", "Yeti", "Sogou", "Applebot", "SeznamBot", "Qwantify", "PetalBot", "facebookexternalhit", "Twitterbot", "LinkedInBot", "WhatsApp", "TelegramBot", "Pinterestbot"];
const AI_ANSWER_BOTS = ["OAI-SearchBot", "ChatGPT-User", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "YouBot"];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "anthropic-ai", "Google-Extended", "Applebot-Extended", "Amazonbot", "Bytespider", "CCBot", "Meta-ExternalAgent", "meta-externalagent", "cohere-ai", "cohere-training-data-crawler", "Diffbot", "omgili", "Timpibot", "AI2Bot", "PanguBot", "ImagesiftBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: SEARCH_BOTS, allow: "/" },
      { userAgent: AI_ANSWER_BOTS, allow: "/" },
      { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
