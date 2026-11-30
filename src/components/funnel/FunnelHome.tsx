import Button, { buttonClass } from "@/components/ui/Button";
import FunnelRails from "@/components/funnel/FunnelRails";
import StickyJoin from "@/components/funnel/StickyJoin";
import { en, type SiteContent } from "@/content/en";
import freeSignals from "@/data/free-signals.json";
import { whatsappGroup, type Locale } from "@/i18n";
import { deskJournal, journalFormat, NUMBER_LOCALES } from "@/lib/deskJournal";
import s from "./funnel.module.css";

/** Fills "{name}" slots in funnel copy. */
function fill(tpl: string, vars: Record<string, string>): string {
  return tpl.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
}

const PLAN_LABELS = ["plan_book", "plan_indicators", "plan_premium", "plan_masterclass", "plan_managed"];
const HIGHLIGHT = 2; // Premium
const BAR_WIDTHS = ["100%", "80%", "60%", "40%", "22%"];

/** Home page as a sales funnel: hero → S1 proof → S2 free → Academy → S3 plans → S4 FAQ → S5 finish. */
export default function FunnelHome({ c, locale }: { c: SiteContent; locale: Locale }) {
  const t = c.funnel;
  const group = whatsappGroup(locale);
  const f = journalFormat(locale);
  const tag = NUMBER_LOCALES[locale];
  const short = new Intl.DateTimeFormat(tag, { day: "numeric", month: "short", timeZone: "UTC" });
  const dayMonth = new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", timeZone: "UTC" });
  const sum = deskJournal.summary;
  const daily = deskJournal.daily;
  const perf = c.performance[0].stats;
  const maxDd = perf[4].value; // localised "13.61%" from the track-record card; the journal holds USD only
  const period = perf[0].value.split(" · ")[0];
  const sig = freeSignals.summary;
  const vars = {
    days: f.int(sum.days),
    trades: f.int(sum.trades),
    wins: f.int(Math.round(sum.trades * sum.winRate)),
    green: f.int(sum.greenDays),
    red: f.int(sum.redDays),
    since: dayMonth.format(new Date(sig.since)),
    published: f.int(sig.published),
    tp: f.int(sig.tp),
    sl: f.int(sig.sl),
    cancelled: f.int(sig.cancelled),
  };

  // Cumulative return curve from the journal's daily closes, scaled to a 600×150 box.
  const top = Math.max(...daily.map((d) => d.cumPct), 1);
  const pts = daily.map((d, i) => `${((i / Math.max(daily.length - 1, 1)) * 600).toFixed(1)} ${(140 - (Math.max(d.cumPct, 0) / top) * 128).toFixed(1)}`);
  const line = `M${pts.join(" L")}`;

  const tele = [
    { v: f.pct(sum.twrPct, 1), up: true },
    { v: f.ratio(sum.profitFactor) },
    { v: f.pct(sum.winRate * 100, 1, false) },
    { v: maxDd },
  ];
  const kpis = [f.pct(sum.twrPct, 2), f.money(sum.net), f.pct(sum.winRate * 100, 1, false), f.ratio(sum.profitFactor), maxDd];
  const netR = `${sig.netR > 0 ? "+" : ""}${f.ratio(sig.netR)}R`;
  const tabs = en.insights.tabs;

  return (
    <div className={`${s.root} bg-ink`}>
      <header className={s.hero} aria-labelledby="funnel-heading">
        <div className={s.heroIn}>
          <p className={s.kicker}>
            <span className={s.dot} aria-hidden="true" />
            {t.hero.kicker}
          </p>
          <h1 id="funnel-heading">{t.hero.title}</h1>
          <p className={s.heroLead}>{t.hero.lead}</p>
          <div className={s.ctas}>
            <Button href={group} event="cta_click" eventLabel="hero_primary">
              {t.hero.primary}
            </Button>
            <Button href="#s1" variant="outline" event="cta_click" eventLabel="hero_secondary">
              {t.hero.secondary}
            </Button>
          </div>
        </div>
        <div className={s.car}>
          <picture>
            <source media="(max-width: 640px)" srcSet="/images/hero-car-960.webp" />
            <img src="/images/hero-car.webp" alt={t.hero.carAlt} width={1600} height={893} fetchPriority="high" />
          </picture>
          <div className={s.tele} role="group" aria-label={t.hero.teleLabel}>
            {tele.map((x, i) => (
              <div key={i} className={s.teleCell}>
                <span className={s.k}>{t.hero.tele[i]}</span>
                <span className={`${s.v} num ${x.up ? s.up : ""}`}>
                  <span dir="ltr">{x.v}</span>
                </span>
              </div>
            ))}
            <div className={`${s.teleCell} ${s.src}`}>
              {t.hero.source}
              <br />
              {period}
            </div>
          </div>
        </div>
      </header>

      <nav className={s.sectors} aria-label={t.sectorsLabel}>
        {t.sectors.map((x, i) => (
          <a key={i} href={`#s${i + 1}`}>
            <span className={s.sn}>S{i + 1}</span>
            <span className={s.st}>{x.title}</span>
            <span className={s.sd}>{x.desc}</span>
            <i className={s.bar} style={{ width: BAR_WIDTHS[i] }} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <p className={s.academyLink}>
        <a className={s.tl} href={t.academy.href} data-event="cta_click" data-label="academy">
          {t.academy.title} ↗
        </a>
      </p>

      <div className={s.funnel}>
        <FunnelRails />

        {/* S1 · proof */}
        <section className={`${s.stage} ${s.st1}`} id="s1" data-sector aria-labelledby="s1-h">
          <div className={s.wrap} data-rail-start>
            <p className={s.eyebrow}>{t.proof.eyebrow}</p>
            <h2 id="s1-h">{t.proof.title}</h2>
            <p className={s.lead}>{t.proof.lead}</p>
            <div className={s.board}>
              <div className={s.boardH}>
                <span>
                  <b>{t.proof.board}</b> · {t.proof.desk}
                </span>
                <span className={s.pill}>{t.proof.pill}</span>
              </div>
              <div className={s.kpis}>
                {t.proof.kpis.map((k, i) => (
                  <div key={i} className={`${s.kpi} ${i === 0 ? s.kpiMain : ""}`}>
                    <div className={s.kpiK}>{k.label}</div>
                    <div className={`${s.kpiV} num`}>
                      <span dir="ltr">{kpis[i]}</span>
                    </div>
                    <div className={s.kpiD}>{fill(k.note, vars)}</div>
                  </div>
                ))}
              </div>
              <div className={s.curve}>
                <svg viewBox="0 0 600 150" preserveAspectRatio="none" role="img" aria-label={t.proof.curveLabel}>
                  <defs>
                    <linearGradient id="funnel-curve" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#0165fa" stopOpacity=".28" />
                      <stop offset="1" stopColor="#0165fa" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <g stroke="rgba(255,255,255,.06)">
                    <line x1="0" y1="37" x2="600" y2="37" />
                    <line x1="0" y1="75" x2="600" y2="75" />
                    <line x1="0" y1="112" x2="600" y2="112" />
                  </g>
                  <path d={`${line} L600 150 L0 150Z`} fill="url(#funnel-curve)" />
                  <path d={line} fill="none" stroke="#0165fa" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
              {/* Time runs left to right in every language, so the strip and its dates stay LTR like the curve. */}
              <div dir="ltr" className={s.days} style={{ gridTemplateColumns: `repeat(${daily.length}, 1fr)` }} role="img" aria-label={fill(t.proof.daysLabel, vars)}>
                {daily.map((d) => (
                  <span key={d.date} className={d.net >= 0 ? s.dayUp : s.dayDown} />
                ))}
              </div>
              <div dir="ltr" className={s.daysL}>
                <span>{short.format(new Date(`${deskJournal.period.from}T00:00:00Z`))}</span>
                <span>{fill(t.proof.daysMid, vars)}</span>
                <span>{short.format(new Date(`${deskJournal.period.to}T00:00:00Z`))}</span>
              </div>
            </div>
            <div className={s.proof2}>
              <div className={`${s.big} num`}>
                <span dir="ltr">{netR}</span>
              </div>
              <p>{fill(t.proof.signals, vars)}</p>
              <a className={s.tl} href={t.proof.journal.href}>
                {t.proof.journal.label} <span className="inline-block rtl:rotate-180">→</span>
              </a>
            </div>
            <p className={s.fine}>{t.proof.fine}</p>
          </div>
        </section>

        {/* S2 · watch free */}
        <section className={`${s.stage} ${s.st2}`} id="s2" data-sector aria-labelledby="s2-h">
          <div className={s.wrap}>
            <p className={s.eyebrow}>{t.free.eyebrow}</p>
            <h2 id="s2-h">{t.free.title}</h2>
            <p className={s.lead}>{t.free.lead}</p>
            <div className={s.pit}>
              {t.free.cards.map((x, i) => (
                <div key={i} className={s.pcard}>
                  <span className={s.tag}>{x.tag}</span>
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                </div>
              ))}
            </div>
            <div className={s.join}>
              <div>
                <h3>{t.free.group}</h3>
                <p>{t.free.groupNote}</p>
              </div>
              <Button href={group} event="cta_click" eventLabel="free_join">
                {t.free.groupCta}
              </Button>
            </div>
            <div className={s.extras}>
              {t.free.extras.map((x, i) => (
                <a key={i} className={s.xcard} href={x.href}>
                  <span className={s.tag}>{x.tag}</span>
                  <b>{x.title}</b>
                  <span>{x.body}</span>
                </a>
              ))}
            </div>
            <div className={s.notes}>
              <div className={s.notesH}>
                <b>{t.free.notesTitle}</b>
                <a className={s.tl} href={t.free.notesAll.href}>
                  {t.free.notesAll.label} <span className="inline-block rtl:rotate-180">→</span>
                </a>
              </div>
              {c.insights.posts.slice(0, 3).map((p) => (
                <a key={p.href + p.title} className={s.note} href={p.href}>
                  <span>
                    {c.insights.tabs[tabs.indexOf(p.category)] ?? p.category} · {short.format(new Date(`${p.date}T00:00:00Z`))}
                  </span>
                  {p.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* NUUK Academy: a separate platform (the Masterclass page), outside the funnel rails */}
        <section className={s.academy} id="akademi" aria-labelledby="academy-h">
          <div className={s.acIn}>
            <div>
              <p className={s.eyebrow}>{t.academy.eyebrow}</p>
              <h2 id="academy-h">{t.academy.title}</h2>
              <p className={s.lead}>{t.academy.lead}</p>
              <div className="mt-6">
                <a className={`${buttonClass("cyan")}`} href={t.academy.href} data-event="cta_click" data-label="academy">
                  {t.academy.cta} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <ol className={s.acList}>
              {t.academy.list.map((x, i) => (
                <li key={i}>
                  <i className="num">{String(i + 1).padStart(2, "0")}</i>
                  <b>{x.title}</b>
                  <span>{x.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* S3 · plans */}
        <section className={`${s.stage} ${s.st3}`} id="s3" data-sector aria-labelledby="s3-h">
          <div className={s.wrap}>
            <p className={s.eyebrow}>{t.plans.eyebrow}</p>
            <h2 id="s3-h">{t.plans.title}</h2>
            <p className={s.lead}>{t.plans.lead}</p>
            <div className={s.lineup}>
              {t.plans.items.map((p, i) => (
                <div key={i} className={`${s.plan} ${i === HIGHLIGHT ? s.hl : ""}`}>
                  <span className={`${s.pos} num`}>{i + 1}</span>
                  <div>
                    <h3>{p.name}</h3>
                    <div className={s.for}>{p.for}</div>
                  </div>
                  <div className={`${s.price} num`}>
                    {p.price}
                    <small>{p.note}</small>
                  </div>
                  <a className={s.go} href={p.href} data-event="cta_click" data-label={PLAN_LABELS[i]}>
                    {p.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* S4 · FAQ */}
        <section className={`${s.stage} ${s.st4}`} id="s4" data-sector aria-labelledby="s4-h">
          <div className={s.wrap}>
            <p className={s.eyebrow}>{t.faq.eyebrow}</p>
            <h2 id="s4-h">{t.faq.title}</h2>
            <div className={s.faq}>
              {t.faq.items.map((x, i) => (
                <details key={i} open={i === 0}>
                  <summary>{x.q}</summary>
                  <p>{x.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* S5 · start: the rails meet the finish card */}
        <section className={s.s5} id="s5" aria-labelledby="s5-h">
          <div className={s.finish} data-rail-end>
            <div className={s.finishIn}>
              <p className={s.eyebrow}>{t.finish.eyebrow}</p>
              <h2 id="s5-h">{t.finish.title}</h2>
              <p>{t.finish.body}</p>
              <Button href={group} variant="cyan" event="cta_click" eventLabel="finish_join">
                {t.finish.cta}
              </Button>
              <span className={s.sub}>
                {t.finish.sub} <a href={t.finish.subCta.href}>{t.finish.subCta.label}</a>
              </span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized webp */}
            <img src="/images/car-side.webp" alt={t.finish.carAlt} width={1460} height={590} loading="lazy" />
          </div>
        </section>
      </div>

      <StickyJoin href={group} label={t.sticky} />
    </div>
  );
}
