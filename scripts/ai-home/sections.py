#!/usr/bin/env python3
"""Writes the data-driven sections of the static home page (public/ai/index.html, public/ai/tr/index.html).

  python3 scripts/ai-home/sections.py                          # render from the committed data
  python3 scripts/ai-home/sections.py --export-copy PANEL_DIR  # refresh copy-desk.json from NUUK Copy first

The page has no JavaScript (its CSP forbids it), so the charts are drawn here as SVG and the
hover read-outs are SVG <title>s. Each section sits between <!-- gen:NAME --> markers.

Sources:
  src/data/desk-journal.json          the verified desk journal (record section)
  scripts/ai-home/copy-desk.json      totals of the NUUK Copy account (copy-desk section). Only
                                      aggregates are exported: no account number, holder name,
                                      server, balance, fee, payment or receiver list.
"""
import json
import re
import sys
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
COPY_JSON = HERE / "copy-desk.json"
PAGES = {"en": ROOT / "public/ai/index.html", "tr": ROOT / "public/ai/tr/index.html"}

MONTHS = {
    "en": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    "tr": ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
}
MONTHS_LONG = {
    "en": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    "tr": ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
}
WEEKDAYS = {"en": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], "tr": ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]}
MINUS = "−"


# ---------- positions ----------
# The page's CSP (style-src 'self') drops inline style attributes, so every computed position
# becomes a class whose rule is written to public/ai/gen.css.
RULES = {}


def at(decl):
    return RULES.setdefault(decl, f"g{len(RULES)}")


# ---------- number formatting ----------
def grouped(n, lang, decimals=0):
    s = f"{abs(n):,.{decimals}f}"
    if lang == "tr":
        s = s.replace(",", "\0").replace(".", ",").replace("\0", ".")
    return s


def usd(n, lang, decimals=0, sign=False):
    pre = (MINUS if n < 0 else "+" if sign else "") if (sign or n < 0) else ""
    return f"{pre}{grouped(n, lang, decimals)} $" if lang == "tr" else f"{pre}${grouped(n, lang, decimals)}"


def pct(n, lang, decimals=1, sign=False):
    pre = (MINUS if n < 0 else "+" if sign else "") if (sign or n < 0) else ""
    body = grouped(n, lang, decimals)
    return f"{pre}%{body}" if lang == "tr" else f"{pre}{body}%"


def day_label(d, lang, year=False):
    s = f"{d.day} {MONTHS[lang][d.month - 1]}"
    return f"{s} {d.year}" if year else s


# ---------- record section: desk journal ----------
def record_series():
    j = json.loads((ROOT / "src/data/desk-journal.json").read_text())
    # the page shows returns and profit only: no balances, no deposits (owner's call, 15 Dec)
    rows = [{"d": date.fromisoformat(r["date"]), "net": r["net"], "ret": r["retPct"], "cum": r["cumPct"], "trades": r["trades"]}
            for r in j["daily"]]
    s = j["summary"]
    # checks: compounding reproduces the time-weighted return; the rows sum to the total net
    comp = 1.0
    for r in rows:
        comp *= 1 + r["ret"] / 100
    assert abs((comp - 1) * 100 - s["twrPct"]) < 0.05, "daily returns do not compound to twrPct"
    assert abs(sum(r["net"] for r in rows) - s["net"]) < 1, "daily net does not sum to the total"
    return j, rows


RECORD_TEXT = {
    "en": {
        "h2": "Open telemetry. Every figure has a source.",
        "p": "NUUK AI Trading’s statement is published day by day, net of commission and swap, worst drawdown included.",
        "link": ("/en/track-record/", "Open the track record"),
        "aria": "Cumulative return of the model portfolio, day by day, {a} to {b}",
        "axis": "{n} trading days · cumulative return, time-weighted",
        "tip": "{d} · {cum} cumulative · day {net} ({ret}) · {t} trades",
        "figs": [
            ("Period", "{a} to {b}"),
            ("Return, time-weighted", "{twr}"),
            ("Net profit", "{net}"),
            ("Profit factor", "{pf}"),
            ("Trading days", "{days}, all closed green"),
            ("Trades", "{trades} · {win} won"),
            ("Best day", "{best}"),
            ("Worst drawdown", "{dd} ({ddp})"),
        ],
        "note": "Model portfolio. The return is time-weighted: money added to or taken from the account does not count as performance. Past performance is not a guarantee of future results.",
    },
    "tr": {
        "h2": "Telemetri açık. Her rakamın kaynağı belli.",
        "p": "NUUK AI Trading’in ekstresi gün gün yayında. Komisyon ve swap düşülmüş, en büyük düşüş dahil.",
        "link": ("/tr/track-record/", "NUUK AI Trading günlüğünü aç"),
        "aria": "Model portföyün günlük birikimli getirisi, {a} – {b}",
        "axis": "{n} işlem günü · zaman ağırlıklı birikimli getiri",
        "tip": "{d} · birikimli {cum} · gün {net} ({ret}) · {t} işlem",
        "figs": [
            ("Dönem", "{a} – {b}"),
            ("Getiri, zaman ağırlıklı", "{twr}"),
            ("Net kâr", "{net}"),
            ("Kâr faktörü", "{pf}"),
            ("İşlem günü", "{days}, hepsi kârla kapandı"),
            ("İşlem", "{trades} · {win} kazançlı"),
            ("En iyi gün", "{best}"),
            ("En büyük düşüş", "{dd} ({ddp})"),
        ],
        "note": "Model portföy. Getiri zaman ağırlıklıdır: hesaba eklenen ya da çekilen para performans sayılmaz. Geçmiş performans gelecekteki sonuçların garantisi değildir.",
    },
}
MAX_DD_PCT = 13.61   # the track-record card's figure (equity-based), quoted on the page's telemetry strip too


def record_section(lang):
    j, rows = record_series()
    t, s = RECORD_TEXT[lang], j["summary"]
    W, H, ZERO, TOP = 600, 150, 140.0, 5.0
    top_pct = 150.0
    y = lambda c: ZERO - c / top_pct * (ZERO - TOP)
    n = len(rows)
    x = lambda i: i * W / (n - 1)
    pts = " L".join(f"{x(i):.1f} {y(r['cum']):.1f}" for i, r in enumerate(rows))
    a, b = rows[0]["d"], rows[-1]["d"]
    grid = "".join(f'<line x1="0" y1="{y(v):.1f}" x2="{W}" y2="{y(v):.1f}"/>' for v in (0, 50, 100, 150))
    ylabels = "".join(f'<span class="{at(f"top:{y(v) / H * 100:.2f}%")}">{pct(v, lang, 0)}</span>' for v in (150, 100, 50, 0))
    cols = []
    for i, r in enumerate(rows):
        x0 = max(0.0, x(i) - W / (n - 1) / 2)
        x1 = min(float(W), x(i) + W / (n - 1) / 2)
        tip = t["tip"].format(d=f"{WEEKDAYS[lang][r['d'].weekday()]} {day_label(r['d'], lang, True)}",
                              cum=pct(r["cum"], lang, 1, True), net=usd(r["net"], lang, 0, True),
                              ret=pct(r["ret"], lang, 2, True), t=grouped(r["trades"], lang))
        cols.append(f'<rect class="hit" x="{x0:.1f}" y="0" width="{x1 - x0:.1f}" height="{H}"><title>{escape(tip)}</title></rect>')
    # month ticks: the first trading day of each month
    ticks, seen = [], set()
    for i, r in enumerate(rows):
        if r["d"].month not in seen and i < n * 0.92:   # a month starting near the end would collide with the end label
            seen.add(r["d"].month)
            ticks.append(f'<span class="{at(f"left:{x(i) / W * 100:.2f}%")}">{day_label(r["d"], lang)}</span>')
    ticks.append(f'<span class="end {at("left:100%")}">{day_label(b, lang)}</span>')
    best = max(r["net"] for r in rows)
    vals = {"a": day_label(a, lang), "b": day_label(b, lang, True), "twr": pct(s["twrPct"], lang, 1, True),
            "net": usd(s["net"], lang, 0, True), "pf": grouped(s["profitFactor"], lang, 2),
            "days": grouped(s["days"], lang), "trades": grouped(s["trades"], lang), "win": pct(s["winRate"] * 100, lang, 1),
            "best": usd(best, lang, 0, True), "dd": usd(s["maxDrawdownUsd"], lang, 0), "ddp": pct(MAX_DD_PCT, lang, 2)}
    assert s["greenDays"] == s["days"], "copy says every day closed green"
    figs = "".join(f"<div><dt>{escape(k)}</dt><dd>{escape(v.format(**vals))}</dd></div>" for k, v in t["figs"])
    return f"""<section class="band raised" id="record">
  <div class="container">
    <div class="two">
      <h2>{t["h2"]}</h2>
      <div class="text">
        <p>{t["p"]}</p>
        <p><a class="link" href="{t["link"][0]}">{t["link"][1]}</a></p>
      </div>
    </div>
    <div class="trace hud">
      <div class="plot">
        <div class="ylab" aria-hidden="true">{ylabels}</div>
        <svg viewBox="0 0 {W} {H}" preserveAspectRatio="none" role="img" aria-label="{escape(t["aria"].format(a=day_label(a, lang), b=day_label(b, lang, True)))}">
          <g class="grid">{grid}</g>
          <path class="area" d="M{pts} L{W} {ZERO} L0 {ZERO}Z"/>
          <path class="line" d="M{pts}"/>
          <g class="cols">{"".join(cols)}</g>
        </svg>
        <div class="xlab" aria-hidden="true">{"".join(ticks)}</div>
      </div>
      <div class="axis"><span>{escape(t["axis"].format(n=grouped(n, lang)))}</span></div>
    </div>
    <dl class="figs">{figs}</dl>
    <p class="small note">{escape(t["note"])}</p>
  </div>
</section>"""


# ---------- copy-desk section: NUUK Copy totals ----------
def export_copy(panel_dir):
    """Aggregates of the NUUK Copy account, read through the panel's own parser. Nothing that
    identifies an account leaves this function."""
    sys.path.insert(0, str(Path(panel_dir).expanduser()))
    import panel  # noqa: E402  (scripts/mt4_copier/panel.py in the NUUK Trader workspace)
    logins = panel.logins()
    if len(logins) != 1:
        raise SystemExit(f"expected one copy account, found {len(logins)}")
    trades = sorted(panel.record(logins[0])["trades"], key=lambda t: (t["close_time"], t["ticket"]))
    if not trades:
        raise SystemExit("no closed copies")
    srv = lambda ts: datetime.fromtimestamp(ts, timezone.utc)   # MT4 server time, as the panel shows it
    cum, peak, dd = Decimal(0), Decimal(0), Decimal(0)
    days, syms, curve = {}, {}, []
    gain = loss = Decimal(0)
    won = 0
    for i, t in enumerate(trades):
        net = t["net"]
        cum += net
        peak = max(peak, cum)
        dd = min(dd, cum - peak)
        if net > 0:
            won += 1
            gain += net
        elif net < 0:
            loss -= net
        k = srv(t["close_time"]).date().isoformat()
        d = days.setdefault(k, {"net": Decimal(0), "trades": 0, "won": 0})
        d["net"] += net
        d["trades"] += 1
        d["won"] += net > 0
        sm = syms.setdefault(t["symbol"], {"net": Decimal(0), "trades": 0})
        sm["net"] += net
        sm["trades"] += 1
        curve.append((k, cum))
    step = max(1, len(curve) // 240)
    sample = [(i, k, c) for i, (k, c) in enumerate(curve) if i % step == 0 or i == len(curve) - 1]
    lost = sum(1 for t in trades if t["net"] < 0)
    out = {
        "schema": "nuuk.copy-desk.v1",
        "note": "Aggregates of the NUUK Copy account. No account number, holder, server, balance, fee or payment.",
        "lots": sorted({t["lots"] for t in trades}),
        "from": srv(trades[0]["close_time"]).strftime("%Y-%m-%d %H:%M"),
        "to": srv(trades[-1]["close_time"]).strftime("%Y-%m-%d %H:%M"),
        "summary": {"net": str(cum), "trades": len(trades), "won": won, "lost": lost, "gain": str(gain), "loss": str(loss),
                    "maxDrawdown": str(dd)},
        "days": [{"date": k, "net": str(v["net"]), "trades": v["trades"], "won": v["won"]} for k, v in sorted(days.items())],
        "symbols": [{"symbol": k, "net": str(v["net"]), "trades": v["trades"]} for k, v in sorted(syms.items(), key=lambda kv: -kv[1]["trades"])],
        "curve": [{"i": i, "date": k, "cum": str(c)} for i, k, c in sample],
    }
    assert sum(Decimal(d["net"]) for d in out["days"]) == cum and sum(d["trades"] for d in out["days"]) == len(trades)
    text = json.dumps(out, indent=1, ensure_ascii=False)
    for login in logins:   # belt and braces: the account number must not reach the repo
        assert login not in text, "account number leaked into copy-desk.json"
    COPY_JSON.write_text(text + "\n")
    print(f"copy-desk.json: {len(trades)} trades, net {cum}, {out['from']} → {out['to']}")


COPY_TEXT = {
    "en": {
        "h2": "NUUK AI Trading, copied live.",
        "p": "Every NUUK AI Trading trade is copied into a separate account the moment it opens, at {lots} lots. This is that account from {a} to {b}: every closed copy counted, losers included.",
        "label": "Net profit · {a} to {b}",
        "stats": [("closed trades", "{trades}"), ("won", "{won} · {rate}"), ("profit factor", "{pf}"),
                  ("average win / loss", "{aw} / {al}"), ("largest drawdown", "{dd}")],
        "curve": "Cumulative net profit",
        "curve_aria": "Cumulative net profit of the copy account, trade by trade",
        "tip": "{d} · {net} · {t} trades · {w} won",
        "cal": "Day by day",
        "syms": "By instrument",
        "trades": "{n} trades",
        "none": "not copied",
        "note": "Model portfolio, copy account. Figures are net of commission and swap, in server time, as recorded by NUUK Copy on {made}. Past performance is not a guarantee of future results.",
    },
    "tr": {
        "h2": "NUUK AI Trading, canlı kopya.",
        "p": "NUUK AI Trading’in her işlemi, açıldığı anda ayrı bir hesaba {lots} lotla kopyalanıyor. Aşağıda o hesabın {a} – {b} dönemi var: kapanan her kopya sayıldı, zararlılar dahil.",
        "label": "Net kâr · {a} – {b}",
        "stats": [("kapalı işlem", "{trades}"), ("kazançlı", "{won} · {rate}"), ("kâr faktörü", "{pf}"),
                  ("ortalama kazanç / kayıp", "{aw} / {al}"), ("en büyük düşüş", "{dd}")],
        "curve": "Birikimli net kâr",
        "curve_aria": "Kopya hesabın işlem işlem birikimli net kârı",
        "tip": "{d} · {net} · {t} işlem · {w} kazançlı",
        "cal": "Gün gün",
        "syms": "Enstrümana göre",
        "trades": "{n} işlem",
        "none": "kopyalanmadı",
        "note": "Model portföy, kopya hesap. Rakamlar komisyon ve swap düşülmüş, sunucu saatiyle; NUUK Copy kaydından {made} tarihinde alındı. Geçmiş performans gelecekteki sonuçların garantisi değildir.",
    },
}


def copy_section(lang):
    c = json.loads(COPY_JSON.read_text())
    t, s = COPY_TEXT[lang], c["summary"]
    net, gain, loss = Decimal(s["net"]), Decimal(s["gain"]), Decimal(s["loss"])
    won, lost, n = s["won"], s["lost"], s["trades"]
    first, last = date.fromisoformat(c["days"][0]["date"]), date.fromisoformat(c["days"][-1]["date"])
    a, b = day_label(first, lang), day_label(last, lang, True)
    lots = "/".join(grouped(float(x), lang, 2) for x in c["lots"])
    vals = {"trades": grouped(n, lang), "won": grouped(won, lang), "rate": pct(won / n * 100, lang, 1),
            "pf": grouped(float(gain / loss), lang, 2) if loss else "—",
            "aw": usd(float(gain / won), lang, 2, True) if won else "—", "al": usd(-float(loss / lost), lang, 2) if lost else "—",
            "dd": usd(float(Decimal(s["maxDrawdown"])), lang, 2)}
    stats = "".join(f'<div><dt>{escape(k)}</dt><dd>{escape(v.format(**vals))}</dd></div>' for k, v in t["stats"])
    big_int, big_dec = grouped(float(net), lang, 2).rsplit("," if lang == "tr" else ".", 1)
    sep = "," if lang == "tr" else "."
    # curve over trade index; day columns carry the read-out
    W, H, PAD = 600, 150, 8.0
    pts = c["curve"]
    imax = pts[-1]["i"] or 1
    vmax = max(Decimal(p["cum"]) for p in pts)
    vmin = min(Decimal(0), min(Decimal(p["cum"]) for p in pts))
    span = (vmax - vmin) or Decimal(1)
    X = lambda i: i / imax * W
    Y = lambda v: PAD + float((vmax - v) / span) * (H - 2 * PAD)
    path = " L".join(f"{X(p['i']):.1f} {Y(Decimal(p['cum'])):.1f}" for p in pts)
    zero = Y(Decimal(0))
    # day spans along the trade index
    spans, idx = [], 0
    for d in c["days"]:
        spans.append((d, idx, idx + d["trades"]))
        idx += d["trades"]
    cols, xl = [], []
    for d, i0, i1 in spans:
        dd = date.fromisoformat(d["date"])
        tip = t["tip"].format(d=f"{WEEKDAYS[lang][dd.weekday()]} {day_label(dd, lang, True)}", net=usd(float(Decimal(d['net'])), lang, 2, True),
                              t=grouped(d["trades"], lang), w=grouped(d["won"], lang))
        cols.append(f'<rect class="hit" x="{X(i0):.1f}" y="0" width="{X(i1) - X(i0):.1f}" height="{H}"><title>{escape(tip)}</title></rect>')
        if i0:
            cols.append(f'<line class="day" x1="{X(i0):.1f}" y1="0" x2="{X(i0):.1f}" y2="{H}"/>')
        xl.append(f'<span class="{at(f"left:{(X(i0) + X(i1)) / 2 / W * 100:.2f}%")}">{day_label(dd, lang)}</span>')
    # calendar: trading days (Mon–Fri) from the first copy to the last; the market is shut at weekends
    by = {d["date"]: d for d in c["days"]}
    cells, cur_d = [], first
    while cur_d <= last:
        if cur_d.weekday() < 5:
            d = by.get(cur_d.isoformat())
            body = (f'<b class="{"up" if Decimal(d["net"]) >= 0 else "down"}">{usd(float(Decimal(d["net"])), lang, 0, True)}</b>'
                    f'<small>{t["trades"].format(n=grouped(d["trades"], lang))}</small>') if d else f'<small>{t["none"]}</small>'
            col = at(f"grid-column-start:{cur_d.weekday() + 1}") if not cells else ""
            cells.append(f'<li class="{"on" if d else ""} {col}"><span>{WEEKDAYS[lang][cur_d.weekday()]} {cur_d.day}</span>{body}</li>')
        cur_d += timedelta(days=1)
    top = max(x["trades"] for x in c["symbols"])
    syms = "".join(
        f'<li><b>{escape(x["symbol"])}</b><i class="{at("--w:%.1f%%" % (x["trades"] / top * 100))}"></i>'
        f'<span>{t["trades"].format(n=grouped(x["trades"], lang))}</span><em>{usd(float(Decimal(x["net"])), lang, 2, True)}</em></li>'
        for x in c["symbols"])
    made = day_label(date.fromisoformat(c["to"][:10]), lang, True)
    return f"""<section class="band" id="copy-desk">
  <div class="container">
    <div class="two">
      <h2>{t["h2"]}</h2>
      <div class="text"><p>{escape(t["p"].format(lots=lots, a=a, b=b))}</p></div>
    </div>
    <div class="desk hud">
      <div class="deskhead">
        <p class="lab">{escape(t["label"].format(a=a, b=b))}</p>
        <p class="big {"up" if net >= 0 else "down"}">{"+" if net >= 0 else MINUS}{big_int}<span>{sep}{big_dec}</span><small>USD</small></p>
      </div>
      <dl class="stats">{stats}</dl>
      <div class="cap"><h3>{t["curve"]}</h3></div>
      <div class="plot">
        <svg viewBox="0 0 {W} {H}" preserveAspectRatio="none" role="img" aria-label="{escape(t["curve_aria"])}">
          <line class="zero" x1="0" y1="{zero:.1f}" x2="{W}" y2="{zero:.1f}"/>
          <path class="area" d="M0 {zero:.1f} L{path} L{W} {zero:.1f}Z"/>
          <path class="line" d="M{path}"/>
          <g class="cols">{"".join(cols)}</g>
        </svg>
        <div class="xlab" aria-hidden="true">{"".join(xl)}</div>
      </div>
      <div class="split">
        <div><h3>{t["cal"]}</h3><ol class="cal">{"".join(cells)}</ol></div>
        <div><h3>{t["syms"]}</h3><ul class="syms">{syms}</ul></div>
      </div>
    </div>
    <p class="small note">{escape(t["note"].format(made=made))}</p>
  </div>
</section>"""


# ---------- groups section: what the WhatsApp groups get ----------
GROUPS_TEXT = {
    "en": {
        "h2": "What we share in the groups.",
        "lead": "Two WhatsApp groups, one in English and one in Turkish. This is the kind of thing that lands in them.",
        "cards": [
            ("pulse", "Morning market pulse", "FX majors and commodities before the session, as a card and a short voice note."),
            ("global", "Global markets", "Oil, gold, index futures and the dollar, with the day’s range."),
            ("session", "Session closes", "Each NUUK AI Trading session closes with its trades and result, then the day’s total."),
            ("calendar", "Economic calendar", "The day’s high-impact releases with forecasts, in local time."),
        ],
        "more": "Also in the groups: NUUK AI Trading notes on what the statement shows, and a short note when big news moves the market. Nothing in them is investment advice.",
        "cta": ("https://chat.whatsapp.com/FoPe3XGYWyDFJniNiZA1q3", "Join our WhatsApp group"),
        "alt": "{t} card from the NUUK group",
    },
    "tr": {
        "h2": "Gruplarda neler paylaşıyoruz?",
        "lead": "İki WhatsApp grubumuz var: biri Türkçe, biri İngilizce. Gruplara düşen paylaşımlar bunlar.",
        "cards": [
            ("pulse", "Sabah piyasa nabzı", "Seans öncesi döviz ve emtia, kart ve kısa sesli özetle."),
            ("global", "Türkiye piyasa nabzı", "Brent, dolar/TL ve gram altın, gün içindeki yerleriyle."),
            ("session", "Seans sonu", "NUUK AI Trading’in her seansı işlem sayısı ve sonucuyla kapanır, gün sonunda toplamı gelir."),
            ("calendar", "Ekonomik takvim", "Günün yüksek etkili verileri, beklentileriyle ve Türkiye saatiyle."),
        ],
        "more": "Gruplarda ayrıca NUUK AI Trading notları var: ekstrenin ne söylediğini anlatır. Piyasayı oynatan büyük bir haber gelince de kısa bir not düşeriz. Paylaşılanların hiçbiri yatırım tavsiyesi değildir.",
        "cta": ("https://chat.whatsapp.com/KNWkPZ1BNbw8XcCFRh6eu6", "WhatsApp grubumuza katılın"),
        "alt": "NUUK grubundan {t} kartı",
    },
}


def groups_section(lang):
    t = GROUPS_TEXT[lang]
    cards = "".join(
        f'<figure><img src="/ai/assets/groups/{lang}-{key}.webp" alt="{escape(t["alt"].format(t=title))}" width="720" height="{group_heights[(lang, key)]}" loading="lazy">'
        f'<figcaption><b>{escape(title)}</b>{escape(body)}</figcaption></figure>'
        for key, title, body in t["cards"])
    return f"""<section class="band" id="groups">
  <div class="container">
    <div class="head">
      <h2>{t["h2"]}</h2>
      <p class="lead">{t["lead"]}</p>
    </div>
    <div class="cards">{cards}</div>
    <div class="groups-foot">
      <p>{escape(t["more"])}</p>
      <div class="actions"><a class="btn primary" href="{t["cta"][0]}" rel="noopener noreferrer">{t["cta"][1]}</a></div>
    </div>
  </div>
</section>"""


GROUP_SOURCES = {   # the published cards these images come from (~/NUUK-WhatsApp-Kuyruk/yayinlandi)
    ("en", "pulse"): "20261203_1051-piyasa-nabzi-sabah/en-fx.jpg",
    ("en", "global"): "20261203_1251-en-global/01.jpg",
    ("en", "session"): "20261203_1114-1-seans-sonu/01-en.jpg",
    ("en", "calendar"): "20261203_1051-ekonomik-takvim-3-aralik/calendar_today_2026-12-03_en.jpg",
    ("tr", "pulse"): "20261203_1051-piyasa-nabzi-sabah/tr-fx.jpg",
    ("tr", "global"): "20261203_1251-tr-piyasa/01.jpg",
    ("tr", "session"): "20261203_1114-1-seans-sonu/01.jpg",
    ("tr", "calendar"): "20261203_1051-ekonomik-takvim-3-aralik/calendar_today_2026-12-03.jpg",
}
group_heights = {}


def group_images(refresh):
    out = ROOT / "public/ai/assets/groups"
    out.mkdir(parents=True, exist_ok=True)
    for (lang, key), rel in GROUP_SOURCES.items():
        dst = out / f"{lang}-{key}.webp"
        if refresh or not dst.exists():
            from PIL import Image
            im = Image.open(Path.home() / "NUUK-WhatsApp-Kuyruk/yayinlandi" / rel).convert("RGB")
            im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
            im.save(dst, "WEBP", quality=82, method=6)
        from PIL import Image
        with Image.open(dst) as im:
            group_heights[(lang, key)] = im.height


# ---------- write ----------
def put(html, name, block):
    pat = re.compile(rf"<!-- gen:{name} -->.*?<!-- /gen:{name} -->", re.S)
    if not pat.search(html):
        raise SystemExit(f"marker gen:{name} missing")
    return pat.sub(lambda _: f"<!-- gen:{name} -->\n{block}\n<!-- /gen:{name} -->", html)


def main(argv):
    if "--export-copy" in argv:
        export_copy(argv[argv.index("--export-copy") + 1])
    group_images("--refresh-images" in argv)
    for lang, path in PAGES.items():
        html = path.read_text()
        html = put(html, "record", record_section(lang))
        html = put(html, "copy", copy_section(lang))
        html = put(html, "groups", groups_section(lang))
        path.write_text(html)
        print(f"wrote {path.relative_to(ROOT)}")
    css = "".join(f".{c}{{{d}}}\n" for d, c in RULES.items())
    (ROOT / "public/ai/gen.css").write_text("/* written by scripts/ai-home/sections.py */\n" + css)


if __name__ == "__main__":
    main(sys.argv[1:])
