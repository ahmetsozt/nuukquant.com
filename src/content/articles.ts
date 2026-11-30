import { en } from "@/content/en";
import { tr } from "@/content/tr";

/**
 * Desk-note article bodies, keyed by the post slug in en.insights.posts.
 * Titles, excerpts and dates stay in the locale content files; bodies live here
 * so they are not shipped inside every page's content payload. A locale without
 * a body here renders the English article and canonicalises to it.
 * Figures checked against the listed sources on 2026-11-30.
 */
export type Article = {
  updated: string;
  sources: { label: string; href: string }[];
  related: { href: string; label: { en: string; tr: string } };
  body: { en: string[]; tr?: string[] };
};

export const articles: Record<string, Article> = {
  "fed-december-hike-minutes": {
    updated: "2026-11-30",
    sources: [
      { label: "BLS, Employment Situation, October 2026", href: "https://www.bls.gov/news.release/empsit.nr0.htm" },
      { label: "BLS, Consumer Price Index, October 2026", href: "https://www.bls.gov/news.release/cpi.nr0.htm" },
      { label: "ABA Banking Journal, FOMC minutes (18 Nov 2026)", href: "https://bankingjournal.aba.com/2026/11/fomc-minutes-show-close-call-over-possible-rate-hike/" },
      { label: "Cointelegraph, Waller on a 50 bp hike (18 Nov 2026)", href: "https://cointelegraph.com/news/bitcoin-stocks-wobble-waller-talks-shock-50-point-rate-hike" },
    ],
    related: { href: "/economic-calendar/", label: { en: "Economic calendar: the December data dates", tr: "Ekonomik takvim: Aralık veri tarihleri" } },
    body: {
      en: [
        "The October jobs report changed the conversation. Payrolls rose 165,000 against a consensus near 65,000, unemployment fell to 4.1%, and August and September were revised up by a combined 84,000. A labour market that was supposed to be cooling is still adding jobs.",
        "Inflation did not help. Core CPI rose 0.3% in October, the third month in a row at that pace, and the headline index rose 0.4%. Three months at 0.3% run well above the Fed's 2% target on an annual basis.",
        "The minutes of the 27–28 October meeting, released on 18 November, show how close the committee already was. Two members preferred a 25 bp hike, and several described the decision to hold as a close call. A couple of officials said a move larger than 25 bp could be considered in December if inflation worsens.",
        "The same day Governor Waller said on CNBC that officials may need to deliver 50 bp to reset expectations. Futures followed. CME FedWatch put the odds of a 25 bp hike at the 8–9 December meeting above 95%, with 50 bp at about 5%. The fed funds range is 3.75–4.00%.",
        "Two releases can still change the call: November payrolls on 4 December and November CPI on 10 December, both before the meeting. A soft pair would revive the case for a pause; another strong pair would put 50 bp back on the table. For FX, gold and crypto the channel is the dollar, which hike pricing has already pushed to its strongest level since March 2025.",
      ],
      tr: [
        "Ekim istihdam verisi tartışmanın yönünü değiştirdi. Tarım dışı istihdam 65 bin civarındaki beklentiye karşı 165 bin arttı, işsizlik %4,1'e indi, Ağustos ve Eylül verileri toplam 84 bin yukarı düzeltildi. Soğuması beklenen iş piyasası hâlâ iş yaratıyor.",
        "Enflasyon da işi kolaylaştırmadı. Çekirdek TÜFE Ekim'de %0,3 arttı; bu üst üste üçüncü ay. Manşet endeks %0,4 yükseldi. Üç ay boyunca %0,3'lük artış, yıllık bazda Fed'in %2 hedefinin çok üstüne denk geliyor.",
        "18 Kasım'da yayımlanan 27–28 Ekim toplantısının tutanakları, kurulun artışa ne kadar yaklaştığını gösteriyor. İki üye 25 baz puan artırmayı istedi, birkaç üye de faizi sabit tutma kararını kıl payı bir karar olarak nitelendirdi. Birkaç yetkili, enflasyon kötüleşirse Aralık'ta 25 baz puandan büyük bir adımın konuşulabileceğini söyledi.",
        "Aynı gün Fed Guvernörü Waller, CNBC'de beklentileri sıfırlamak için 50 baz puanlık artış gerekebileceğini söyledi. Vadeli piyasalar hemen fiyatladı: CME FedWatch'a göre 8–9 Aralık toplantısında 25 baz puanlık artış ihtimali %95'in üzerinde, 50 baz puan ise yaklaşık %5. Politika faizi şu an %3,75–4,00 aralığında.",
        "Kararı hâlâ değiştirebilecek iki veri var: 4 Aralık'taki Kasım istihdamı ve 10 Aralık'taki Kasım enflasyonu, ikisi de toplantıdan önce açıklanacak. İkisi de zayıf gelirse faizi sabit tutma tartışması yeniden açılır; ikisi de güçlü gelirse 50 baz puan yeniden masaya gelir. Döviz, altın ve kripto için asıl kanal dolar: faiz artışı beklentisi doları Mart 2025'ten bu yana en güçlü seviyesine taşıdı.",
      ],
    },
  },
  "gold-gives-back-600": {
    updated: "2026-11-30",
    sources: [
      { label: "pricegold.net, gold closes, November 2026", href: "https://pricegold.net/2026/november/" },
      { label: "Fortune, gold price (25 Nov 2026)", href: "https://fortune.com/article/current-price-of-gold-11-25-2026/" },
      { label: "Nation Thailand, gold at a 14-month low (18 Nov 2026)", href: "https://www.nationthailand.com/business/trading-investment/40073658" },
      { label: "Trading Economics, gold news (Nov 2026)", href: "https://tradingeconomics.com/commodity/gold/news/600791" },
      { label: "City A.M., gold ETF inflows (Nov 2026)", href: "https://www.cityam.com/?p=2480386" },
    ],
    related: { href: "/free-signals/", label: { en: "Free signals on gold and FX, with every result", tr: "Altın ve döviz için ücretsiz sinyaller, sonuçlarıyla" } },
    body: {
      en: [
        "Gold closed at about $4,116 on 9 November. By 19 November it closed at $3,532, almost $600 lower in eight trading sessions, and on 25 November it traded as low as $3,448. From the January record near $5,595 an ounce, the metal has lost about a third of its value.",
        "Two forces did most of the work. A hot October CPI report lifted the dollar, and the dollar index reached 104.5 around 23 November, its highest since March 2025. At the same time markets moved to price a December Fed hike at more than 95%. A stronger dollar and higher rates both raise the cost of holding a metal that pays no yield.",
        "The break was clean. On 18 November gold went through the September 2025 low near $3,720 and set its lowest level in more than a year. Selling picked up once that level gave way.",
        "Demand has not disappeared. Gold-backed ETFs took in 211 tonnes in the third quarter and central banks kept buying. That helps explain the quick bounce: gold closed at $3,632 on 26 November and $3,654 on 27 November.",
        "Two levels matter now. $3,450, the 25 November low, is where the market tested and held. $3,720, the old September 2025 low, is the first area where sellers came in on the way down. US data in early December and the Fed decision on 9 December will decide which one gives way first.",
      ],
      tr: [
        "Altın 9 Kasım'ı 4.116 dolar civarında kapattı. 19 Kasım'da kapanış 3.532 dolardı: sekiz işlem gününde yaklaşık 600 dolar kayıp. 25 Kasım'da gün içinde 3.448 dolara kadar indi. Ocak'taki 5.595 dolarlık rekordan bu yana ons fiyatı yaklaşık üçte bir değer kaybetti.",
        "Düşüşün arkasında iki şey var. Beklentinin üstünde gelen Ekim enflasyonu doları güçlendirdi; dolar endeksi 23 Kasım civarında 104,5'e çıkarak Mart 2025'ten bu yana en yüksek seviyeyi gördü. Aynı anda piyasa, Fed'in Aralık'ta faiz artırma ihtimalini %95'in üzerinde fiyatlamaya başladı. Güçlü dolar ve yüksek faiz, faiz getirisi olmayan bir metali elde tutmayı pahalılaştırıyor.",
        "Kırılma net oldu. Altın 18 Kasım'da 3.720 dolar civarındaki Eylül 2025 dibini aşağı kırdı ve bir yılı aşkın sürenin en düşük seviyesine indi. Bu seviye kırılınca satışlar hızlandı.",
        "Talep ortadan kalkmış değil. Altına dayalı ETF'lere üçüncü çeyrekte 211 ton giriş oldu, merkez bankaları da almaya devam etti. Hızlı toparlanmanın bir nedeni bu: altın 26 Kasım'ı 3.632, 27 Kasım'ı 3.654 dolardan kapattı.",
        "Şimdi iki seviye önemli. 3.450 dolar, 25 Kasım'daki dip: piyasa bu seviyeyi denedi ve tuttu. 3.720 dolar, eski Eylül 2025 dibi: düşüş sırasında satıcıların ilk devreye girdiği bölge. Hangisinin önce kırılacağına Aralık başındaki ABD verileri ve Fed'in 9 Aralık kararı karar verecek.",
      ],
    },
  },
  "aud-rba-hikes-weak-economy": {
    updated: "2026-11-30",
    sources: [
      { label: "InvestingLive, RBA lifts the cash rate to 4.85% (3 Nov 2026)", href: "https://investinglive.com/central-banks/more-rba-lifts-cash-rate-to-4-85-in-split-6-3-vote-sees-inflation-above-3-until-late-2027/" },
      { label: "ABS, Labour Force, Australia, October 2026", href: "https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/oct-2026" },
      { label: "ABS, Consumer Price Index, Australia, October 2026", href: "https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/oct-2026" },
      { label: "FXStreet, AUD/USD at a fresh 2026 low (19 Nov 2026)", href: "https://www.fxstreet.com/analysis/the-australian-dollar-has-gone-from-above-070-to-a-2026-low-this-month-202611191351" },
      { label: "ShareTrader, week close (29 Nov 2026)", href: "https://sharetrader.com.au/news/2026-11-29-us-dollars-22-month-high-gives-way-as-canada-and-australia-lead-the-rebound" },
    ],
    related: { href: "/economic-calendar/", label: { en: "Economic calendar: RBA and Fed dates", tr: "Ekonomik takvim: RBA ve Fed tarihleri" } },
    body: {
      en: [
        "The Reserve Bank of Australia raised the cash rate by 25 bp to 4.85% on 3 November, its fifth hike of 2026. The vote was 6–3, and the statement dropped its line about further tightening.",
        "The data since then has been hard on the currency. Unemployment rose to 4.9% in October from 4.7%, the highest since October 2021, as the economy lost 43,500 jobs against a forecast gain of 25,000. A week later headline inflation came in at 4.9% for the year to October, up from 4.3%, and the trimmed mean rose to 3.8%.",
        "That is the worst mix for a central bank: prices still rising while jobs are being lost. Markets now read the RBA as finished and price a first cut by August 2027, even with inflation well above the 2–3% target.",
        "AUD/USD fell from above 0.70 at the end of October to 0.6610 on 19 November, its lowest level of the year and a drop of more than 6%. A stronger US dollar on December Fed hike pricing added to the pressure.",
        "The pair recovered some ground into month end and closed the week at 0.6649 on 29 November. The next tests are the RBA decision on 8 December and the US data before the Fed meets on 9 December.",
      ],
      tr: [
        "Avustralya Merkez Bankası (RBA) 3 Kasım'da politika faizini 25 baz puan artırarak %4,85'e çıkardı. Bu, 2026'daki beşinci artış. Karar 6–3 oyla alındı ve açıklamadan yeni artışlara işaret eden cümle çıkarıldı.",
        "O günden bu yana gelen veriler para birimini zorladı. İşsizlik Ekim'de %4,7'den %4,9'a çıktı ve Ekim 2021'den bu yana en yüksek seviyeyi gördü; 25 bin kişilik artış beklenirken ekonomi 43.500 kişilik istihdam kaybetti. Bir hafta sonra yıllık enflasyon %4,3'ten %4,9'a yükseldi, budanmış ortalama enflasyon da %3,8'e çıktı.",
        "Bir merkez bankası için en kötü tablo bu: fiyatlar artmaya devam ederken işler kayboluyor. Piyasa artık RBA'nın artışları bitirdiğini düşünüyor ve enflasyon %2–3 hedefinin çok üstünde olsa da ilk indirimi Ağustos 2027'ye kadar fiyatlıyor.",
        "AUD/USD Ekim sonunda 0,70'in üzerindeydi; 19 Kasım'da 0,6610'a indi. Bu, yılın en düşük seviyesi ve %6'dan fazla kayıp. Fed'in Aralık'ta faiz artırma beklentisiyle güçlenen ABD doları da baskıyı artırdı.",
        "Parite ay sonuna doğru bir miktar toparlandı ve haftayı 29 Kasım'da 0,6649'dan kapattı. Sıradaki sınavlar 8 Aralık'taki RBA kararı ve Fed'in 9 Aralık toplantısından önce gelecek ABD verileri.",
      ],
    },
  },
  "bitcoin-hack-hike-ai-selloff": {
    updated: "2026-11-30",
    sources: [
      { label: "Al Jazeera, Binance says $6.3bn stolen (30 Oct 2026)", href: "https://aljazeera.com/news/2026/10/30/binance-says-6-3bn-stolen-in-biggest-crypto-heist-in-history-what-we-know" },
      { label: "Page Twenty One, why bitcoin fell in November (22 Nov 2026)", href: "https://www.pagetwentyone.com/post/why-is-bitcoin-crashing-november-2026" },
      { label: "CoinGlass, BTC daily history 2026", href: "https://www.coinglass.com/currencies/BTC/historical-data/2026" },
      { label: "Crypto Briefing, FBI attribution (Nov 2026)", href: "https://cryptobriefing.com/binance-blocks-57-north-korea-cyber-threats/" },
    ],
    related: { href: "/ai-trading/", label: { en: "How our AI systems handle risk", tr: "Yapay zekâ sistemlerimiz riski nasıl yönetiyor" } },
    body: {
      en: [
        "Bitcoin opened November near $77,500. On 21 November it traded as low as about $55,200, its lowest level since September 2024 and the low of the year, before closing near $60,100.",
        "The backdrop was set on 29 October, when Binance disclosed the largest crypto theft on record, about $6.3 billion; its 3 November report put the figure at $6.34 billion. The FBI attributed the attack to North Korea's TraderTraitor group, which North Korea denies. Binance says it covered the losses and restored withdrawals in phases from 1 November, but the episode left the market cautious.",
        "Macro did the rest. Governor Waller's talk of a 50 bp Fed hike on 18 November and a fall of more than 4% in the Nasdaq on 20 November, led by AI stocks, hit every risk asset. Spot bitcoin ETFs saw about $1.25 billion of net outflows over 16–20 November, and between $2.4 and $2.7 billion of futures positions were liquidated.",
        "Bitcoin traded like a high-beta risk asset rather than a hedge, falling with tech stocks as hike bets rose. From the start of November to the 21 November low it lost roughly 29%, and it is now well below the $87,508 it opened the year at.",
        "It closed at $59,321 on 28 November. Two levels matter: the 21 November low near $55,200 and the $60,000 area where it closed that day. The Fed decision on 9 December is the next catalyst.",
      ],
      tr: [
        "Bitcoin Kasım'a 77.500 dolar civarında başladı. 21 Kasım'da gün içinde 55.200 dolar civarına kadar indi; bu, Eylül 2024'ten bu yana en düşük seviye ve yılın dibi. Günü 60.100 dolar civarında kapattı.",
        "Zemini 29 Ekim hazırladı: Binance, kripto tarihinin en büyük hırsızlığını, yaklaşık 6,3 milyar dolarlık kaybı açıkladı. Borsanın 3 Kasım'daki raporu rakamı 6,34 milyar dolar olarak verdi. FBI saldırıyı Kuzey Kore'nin TraderTraitor grubuna bağladı; Kuzey Kore bunu reddediyor. Binance kayıpları karşıladığını ve çekimleri 1 Kasım'dan itibaren kademeli olarak açtığını söylüyor, ama olay piyasayı temkinli bıraktı.",
        "Gerisini makro getirdi. Fed Guvernörü Waller'ın 18 Kasım'da 50 baz puanlık artıştan söz etmesi ve 20 Kasım'da yapay zekâ hisselerinin öncülüğünde Nasdaq'ın %4'ten fazla düşmesi bütün riskli varlıkları vurdu. Spot bitcoin ETF'lerinden 16–20 Kasım arasında yaklaşık 1,25 milyar dolar net çıkış oldu, vadeli piyasada 2,4–2,7 milyar dolarlık pozisyon tasfiye edildi.",
        "Bitcoin bu dönemde bir korunma aracı gibi değil, oynaklığı yüksek bir riskli varlık gibi davrandı: faiz beklentisi arttıkça teknoloji hisseleriyle birlikte düştü. Kasım başından 21 Kasım dibine kadar yaklaşık %29 kaybetti ve şu an yılı açtığı 87.508 doların çok altında.",
        "28 Kasım'ı 59.321 dolardan kapattı. İki seviye önemli: 55.200 dolar civarındaki 21 Kasım dibi ve o gün kapanışın geldiği 60.000 dolar bölgesi. Sıradaki belirleyici olay Fed'in 9 Aralık kararı.",
      ],
    },
  },
};

// Turkish titles attach to English posts by position: fail the build if they drift apart.
tr.insights?.posts?.forEach((p, i) => {
  const enSlug = en.insights.posts[i]?.slug;
  if (p && "slug" in p && p.slug !== enSlug) throw new Error(`tr.insights.posts[${i}].slug "${p.slug}" != en "${enSlug}"`);
});
for (const p of en.insights.posts) {
  if (p.slug && !articles[p.slug]) throw new Error(`en.insights.posts slug "${p.slug}" has no body in src/content/articles.ts`);
}

/** Body of one article in one locale, or undefined when that locale has none. */
export function articleBody(slug: string, locale: string): string[] | undefined {
  const a = articles[slug];
  if (!a) return undefined;
  return locale === "en" ? a.body.en : locale === "tr" ? a.body.tr : undefined;
}
