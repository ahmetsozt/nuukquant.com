import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageIntro from "@/components/sections/PageIntro";
import CtaBand from "@/components/sections/CtaBand";
import JsonLd from "@/components/seo/JsonLd";
import { articleBody, articles } from "@/content/articles";
import { en } from "@/content/en";
import { localePath, locales, type Locale } from "@/i18n";
import { resolve } from "@/lib/page";
import { blogPostingSchema } from "@/lib/schema";
import { canonicalUrl, hasPage, seo } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return locales.flatMap((locale) => en.insights.posts.filter((p) => p.slug).map((p) => ({ locale, slug: p.slug })));
}

/** Content for one article; an untranslated locale gets the English text (and canonicalises to it via seo()). */
async function load(params: Params) {
  const { locale, c } = await resolve(params);
  const { slug } = await params;
  const path = `insights/${slug}/`;
  const article = articles[slug];
  if (!article) notFound();
  const own: Locale = hasPage(locale, path) ? locale : "en";
  const ic = own === locale ? c.insights : en.insights;
  const post = ic.posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return { locale, c, slug, path, article, own, ic, post, body: articleBody(slug, own) ?? article.body.en };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, path, article, post, ic } = await load(params);
  const base = seo(locale, path, "/og/insights.png");
  return {
    ...base,
    title: post.title,
    description: post.excerpt,
    openGraph: { ...base.openGraph, type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, modifiedTime: article.updated, authors: [ic.author.href] },
  };
}

const dateText = (iso: string, locale: Locale) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }: { params: Params }) {
  const { locale, c, path, article, own, ic, post, body } = await load(params);
  const insightsHref = localePath(locale, "/insights/");
  const tab = ic.tabs[en.insights.tabs.indexOf(post.category)] ?? post.category;
  return (
    <>
      <PageIntro
        tone="light"
        kicker={tab}
        title={post.title}
        crumbs={[{ label: c.ui.home, href: locale === "en" ? "/" : `/${locale}/` }, { label: c.insights.kicker, href: insightsHref }, { label: post.title }]}
      />
      <JsonLd
        data={blogPostingSchema({
          url: canonicalUrl(locale, path),
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: article.updated,
          inLanguage: own,
          author: { name: en.insights.author.name, href: en.insights.author.href, role: ic.author.role },
        })}
      />
      <article className="section-pad bg-white" lang={own === locale ? undefined : own} dir={own === locale ? undefined : "ltr"}>
        <div className="container-x max-w-[760px]">
          <p className="text-[14px] text-muted">
            <a href={ic.author.href} rel="author" className="font-semibold text-ink hover:text-primary">
              {en.insights.author.name}
            </a>
            {" · "}
            {ic.author.role}
            <br />
            {ic.published} <time dateTime={post.date}>{dateText(post.date, own)}</time>
            {" · "}
            {ic.updated} <time dateTime={article.updated}>{dateText(article.updated, own)}</time>
          </p>
          <div className="mt-8 space-y-5">
            {body.map((para, i) => (
              <p key={i} className="text-[17px] leading-8 text-body">
                {para}
              </p>
            ))}
          </div>
          <p className="mt-10 text-[15px]">
            <span className="text-muted">{ic.relatedTitle}: </span>
            <a href={localePath(locale, article.related.href)} className="font-semibold text-primary hover:underline">
              {own === "tr" ? article.related.label.tr : article.related.label.en}
            </a>
          </p>
          <h2 className="mt-10 text-[18px]">{ic.sourcesTitle}</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-6 text-body">
            {article.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-card bg-fog p-6 text-[14px] leading-6 text-body">
            <p className="font-semibold text-ink">{en.insights.author.name}</p>
            <p className="mt-1">{ic.author.bio}</p>
          </div>
          <p className="mt-6 text-[12.5px] leading-5 text-muted">
            {ic.articleNote}{" "}
            <a href={localePath(locale, "/legal/risk-disclosure/")} className="underline hover:text-primary">
              {ic.riskLinkLabel}
            </a>
          </p>
          <p className="mt-8">
            <a href={insightsHref} className="font-semibold text-primary hover:underline">
              ← {ic.backLabel}
            </a>
          </p>
        </div>
      </article>
      <CtaBand c={c} />
    </>
  );
}
