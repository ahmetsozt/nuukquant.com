import type { ContentOverride } from "@/i18n";

/**
 * Türkçe içerik. Yalnızca çevrilen alanlar yer alır; eksik anahtarlar İngilizceye düşer
 * (bkz. src/i18n.ts). Diziler indeks bazlı birleştirildiği için uzunluk ve sıra
 * en.ts ile birebir aynıdır. "[FILL…]" yer tutucuları bilinçli olarak İngilizce bırakılmıştır.
 * insights.posts[].category çevrilmez: InsightsList filtresi İngilizce sekme adlarıyla eşleşir.
 */
export const tr: ContentOverride = {
  meta: {
    "title": "NUUK | Yapay Zekâ Destekli Yatırım ve Portföy Yönetimi, Dubai",
    "description": "NUUK, DIFC (Dubai) merkezli yapay zekâ destekli bir yatırım kuruluşudur: algoritmik işlem sistemleri, portföy yönetimi, araştırma ve sinyal hizmetleri, yatırımcı eğitimi."
  },
  brand: {
    "role": "Algoritmik işlem · Portföy yönetimi",
    "office": "Dubai Uluslararası Finans Merkezi (DIFC), Dubai, BAE"
  },
  ui: {
    "investorLogin": "Yatırımcı girişi",
    pnl: {
      "kicker": "NUUK AI Trading",
      "today": "Bugün kapanış",
      "trades": "işlem",
      "winRate": "kazanma oranı",
      "updated": "Güncelleme",
      "source": "NUUK'un kendi hesabı, MT5 günlük ekstresi; komisyon ve swap düşülmüş. Yalnızca NUUK AI Trading'i temsil eder; yönetilen hesap sonucu değildir."
    },
    "contactToOpen": "Bizimle hesap açın",
    "scrollDown": "Aşağı kaydır",
    "contact": "İletişim",
    "getStarted": "WhatsApp grubumuza katılın",
    "contactUs": "İletişim",
    "learnMore": "Ayrıntılı bilgi",
    "language": "Dil",
    "openMenu": "Menüyü aç",
    "closeMenu": "Menüyü kapat",
    "home": "Ana Sayfa",
    "noPosts": "Bu kategoride henüz yayın bulunmuyor.",
    "riskDisclosure": "Risk Bildirimi",
    "verified": "Doğrulanmış",
    "live": "Canlı",
    "model": "Model portföy",
    "test": "Test aşamasında",
    "paused": "Askıda",
    "soon": "Yakında",
    "pending": "Raporlama bekliyor",
    "verificationInProgress": "Raporlama sürüyor",
    "updated": "Güncelleme",
    "since": "Başlangıç",
    "source": "Kaynak",
    "openAccount": "Hesap Açın",
    "compare": "",
    "subscribe": "Abone Olun",
    "register": "Kayıt Olun",
    "requestDemo": "Demo Talep Edin",
    "viewAll": "Tümünü Görüntüle",
    "readMore": "Devamını okuyun",
    "fill": "",
    "whatsapp": "WhatsApp",
    "whatsappChannel": "WhatsApp grubu",
    "partnerPopup": {
      "title": "",
      "alt": "",
      "cta": "",
      "close": "Kapat"
    },
    "cookie": {
      "text": "Ziyaretçi analitiği ve reklam ölçümü için çerez kullanıyoruz. Siz seçim yapana kadar hiçbir çerez yerleştirilmez.",
      "accept": "Kabul et",
      "reject": "Reddet",
      "more": "Gizlilik politikası"
    },
    "notFound": {
      "title": "Bu sayfa mevcut değil",
      "body": "Adres değişmiş ya da yanlış yazılmış olabilir. Aşağıdaki bağlantılar ana bölümlere götürür.",
      "home": "Ana sayfaya dön"
    },
    "legal": "Yasal",
    "followUs": "Takip edin",
    "riskBar": {
      "pre": "CFD ve forex gibi kaldıraçlı ürünlerde işlem yapmak yüksek risk içerir; sermayenizin tamamını hızla kaybedebilirsiniz.",
      "strong": "Geçmiş performans gelecekteki sonuçların göstergesi değildir.",
      "post": "Bu sitedeki hiçbir içerik kişisel yatırım tavsiyesi niteliği taşımaz."
    },
    store: {
      appLabel: "NUUK uygulaması",
      appStorePre: "İndir",
      appStore: "App Store",
      playPre: "İndir",
      play: "Google Play",
      soon: "Yakında",
    },
  },
  nav: [
    { label: "Göstergeler", href: "https://www.nuukquant.com/indicators/" },
    { label: "Sorular" },
  ],
  legalLinks: [
    {
      "label": "Risk Bildirimi"
    },
    {
      "label": "Gizlilik Politikası"
    },
    {
      "label": "Kullanım Koşulları"
    }
  ],
  socials: [{ label: "LinkedIn" }, { label: "X" }, { label: "Instagram" }],

  home: {
    "hero": {
      "visualTag": "Algoritmik İşlem · Portföy Yönetimi",
      "visualAlt": "Karanlık stüdyoda NUUK renklerinde Formula 1 aracı",
      "kicker": "Yapay zekâ destekli yatırım kuruluşu · DIFC, Dubai",
      "title": "Yapay zekâ sistemlerimiz önce kendi sermayemizle işlem yapar",
      "lead": "Yatırımcı portföylerini de yönetiyor, yatırımcılara kendi başlarına işlem yapmayı öğretiyoruz.",
      "primary": {
        "label": "WhatsApp grubumuza katılın"
      },
      "secondary": {
        "label": "Görüşme talep et"
      },
      "trustLine": [
        "Her sistemde kendi sermayemiz",
        "DIFC, Dubai merkezli"
      ],
      "trust": [
        {
          "value": "17",
          "label": "yıllık İstanbul–Londra işlem tecrübesi"
        },
        {
          "value": "87",
          "label": "2026'dan bu yana geriye dönük testten geçirilen strateji varyantı; biri canlı, biri testte, biri geliştirmede ve algoritmik sistemler sayfasında belgelenmiş durumda"
        },
        {
          "value": "3,000+",
          "label": "webinar ve seminerlerde eğitim verilen yatırımcı"
        }
      ],
      "pressTitle": "Aracı Kurum Ortağı"
    },
    "markets": {
      "kicker": "Canlı fiyatlar",
      "title": "Piyasalar, şu anda",
      "lead": "TradingView üzerinden canlı akan kotasyonlar: forex, emtia, endeksler, kripto varlıklar ve takip edilen hisseler.",
      "tabs": [
        "Forex",
        "Emtia",
        "Endeksler",
        "Kripto",
        "Hisseler"
      ],
      "note": "Kotasyonlar TradingView ve veri ortakları tarafından sağlanır; bazı borsa verileri gecikmeli olabilir. İşlem koşulları, spread'ler ve emir gerçekleştirme, işlem yaptığınız aracı kuruma aittir."
    },
    "numbersTitle": "Rakamlarla NUUK*",
    "numbersNote": "*Rakamlar Eylül 2026 itibarıyla NUUK'un kendi kayıtlarından alınmıştır.",
    "promo": {
      "kicker": "Portföy yönetimi",
      "title": "Hesap sizin adınıza. İşlem yetkisi NUUK'ta. Limitler yazılı.",
      "body": "Sermaye hiçbir aşamada müşterinin adından çıkmaz. Aracı kurumda kendi adınıza hesap açarsınız; NUUK yalnızca işlem yetkisi alır ve yazılı risk mandası toplam pozisyon ile günlük zarar limitini belirler.",
      "figure": "300+",
      "figureLabel": "yönetilen hesap; her biri müşterinin kendi aracı kurum hesabında. Saklama hiçbir zaman el değiştirmez.",
      "cta": {
        "label": "Nasıl çalışır?"
      }
    },
    "postsLead": "Makro, FX, emtia, endeksler, kripto varlıklar ve algoritmik işlem. Beş dakikada okunacak biçimde hazırlanır.",
    "pillarsTitle": "Hizmet alanları",
    "pillarsLead": "Dört hizmet alanı, tek ilke: sermaye her zaman müşterinin kendi hesabında kalır.",
    "pillars": [
      {
        "title": "Algoritmik İşlem Sistemleri",
        "body": "FX, endeksler, kıymetli madenler ve dijital varlıklarda geliştirilen, geriye ve ileriye dönük testlerden geçirilen ve canlı çalıştırılan özel algoritmalar.",
        "who": "Fon yöneticileri ve nicel yatırımcılar için"
      },
      {
        "title": "Performans Kaydı",
        "body": "NUUK'un kendi portföyü ve sistemlerin sonuçları; maliyetler düşülmüş, her rakamın kaynağı ve yöntemi belirtilmiş olarak.",
        "who": "Karar öncesi kanıt görmek isteyen yatırımcılar için"
      },
      {
        "title": "Portföy Yönetimi",
        "body": "Sermaye müşterinin kendi aracı kurum hesabında kalır; işlemler yazılı risk mandası ve performans ücreti esasıyla yürütülür.",
        "who": "Profesyonel yönetim isteyen yatırımcılar için"
      },
      {
        "title": "Araştırma, Sinyal ve Eğitim",
        "body": "Günlük piyasa notları, haftalık raporlar, gerekçeli işlem fikirleri ve yöntemi öğreten canlı eğitimler.",
        "who": "Bilgi ve yöntem edinmek isteyen yatırımcılar için"
      }
    ],
    "record": {
      "kicker": "Performans kaydı",
      "title": "Sonuçlar ve arkasındaki yöntem",
      "lead": "Sonuçlar işlem maliyetleri düşülmüş olarak raporlanır. Her rakam kaynağını belirtir: canlı hesap, kâğıt üzerinde işlem veya backtest.",
      "featuredLabel": "Özkaynak eğrisi",
      "featuredNote": "Walk-forward backtest 2010–2026, swap ve komisyon düşülmüş, 100'e endekslenmiş. Yıllıklandırılmış getiri +%10,9, maksimum düşüş %6,7, Sharpe oranı 1,36.",
      "cta": {
        "label": "Performans kaydının tamamı"
      }
    },
    "brokers": {
      "kicker": "Aracı kurum ortağı",
      "title": "Hesap her zaman sizin adınıza",
      "lead": "Her NUUK yatırımcısı hesabını aracı kurumda kendi adına açar. Düzenleyici otoriteyi, spread'leri ve para yatırma/çekme koşullarını hesap açmadan önce birlikte gözden geçiririz.",
      "cta": {
        "label": "Bize ulaşın"
      }
    },
    "systems": {
      "kicker": "Algoritmik işlem",
      "title": "Kurum içinde geliştirilen sistemler",
      "lead": "Her sistem belgelenmiştir: veri, model, risk kuralları, emir gerçekleştirme ve güncel durum (canlı veya test aşamasında).",
      "cta": {
        "label": "Sistemleri inceleyin"
      }
    },
    "signals": {
      "kicker": "Araştırma ve sinyaller",
      "title": "Gerekçesi ile sunulan işlem fikirleri",
      "lead": "Enstrüman, yön, giriş, zarar durdur, hedef ve gerekçe. WhatsApp ve e-posta ile iletilir.",
      "sample": {
        "entry": "4,392",
        "stop": "4,368",
        "target": "4,464",
        "rr": "1:3",
        "note": "Altın, güçlü tarım dışı istihdam verisine rağmen 4.380–4.400 talep bölgesini korudu; reel getiriler yeni zirve yapmadı. 4.392 üzerinde alım, zarar durdur bölgenin altında 4.368; hedef önceki tepe olan 4.464. Risk özkaynağın %0,5'i; ABD TÜFE %3,4'ün üzerinde gelirse pozisyon yarıya indirilir.",
        "date": "8 Eyl 2026 · temsili örnek"
      },
      "cta": {
        "label": "WhatsApp grubumuza katılın"
      }
    },
    "education": {
      "kicker": "Yatırımcı eğitimi",
      "title": "Yaklaşan canlı oturum",
      "cta": {
        "label": "Tüm etkinlikler"
      }
    },
    "testimonialsTitle": "Yatırımcı görüşleri",
    "postsTitle": "Güncel analizler"
  },

  about: {
    "metaTitle": "NUUK Hakkında",
    "metaDescription": "NUUK, 2025'te Dubai Uluslararası Finans Merkezi'nde (DIFC) kurulan, on yedi yıllık İstanbul–Londra işlem tecrübesi üzerine inşa edilmiş yapay zekâ destekli bir yatırım ve portföy yönetimi kuruluşudur.",
    "kicker": "NUUK Hakkında",
    "title": "On yedi yıl piyasalarda. Bunu kanıtlamak için kurulan bir şirket.",
    "lead": "NUUK, 2025 yılında Dubai Uluslararası Finans Merkezi'nde kuruldu. Arkasında 2009'da Londra'daki bir FX aracı kurumunun işlem ekibinde başlayan, İstanbul'un kurumsal işlem ekiplerinden geçen ve 700'ün üzerinde müşteriye ulaşan bir tanıtım aracılığı işine uzanan on yedi yıllık tecrübe var. Bu tecrübe tek bir kanaate dönüştü: piyasalar görüşü değil, disiplini ödüllendirir. NUUK bu kanaati sistematik stratejilere çevirir, önce kendi sermayesiyle çalıştırır; yöntemi portföy yönetimi, araştırma ve eğitim yoluyla yatırımcılarla paylaşır.",
    "facts": [
      {
        "value": "2025",
        "label": "DIFC, Dubai'de kuruluş"
      },
      {
        "value": "17",
        "label": "yıllık İstanbul–Londra işlem tecrübesi"
      },
      {
        "value": "1",
        "label": "canlı sistem; biri testte, biri geliştirmede; 87 strateji varyantı test edildi"
      }
    ],
    "activitiesTitle": "NUUK ne yapar",
    "activitiesLead": "Dört faaliyet alanı ve hepsinden geçen tek kural: müşteri sermayesi her zaman müşterinin kendi hesabında kalır.",
    "activities": [
      {
        "title": "Algoritmik işlem sistemleri",
        "body": "Stratejiler şirket içinde tasarlanır, geriye ve ileriye dönük test edilir; ardından FX, altın, endeksler ve dijital varlıklarda NUUK'un kendi sermayesiyle canlıya alınır. GANN NUUK Trader AI, Model portföy olarak çalışıyor."
      },
      {
        "title": "Portföy yönetimi",
        "body": "MAM/PAMM yapılarıyla müşterinin kendi aracı kurum hesabında yönetilen portföyler; yazılı risk mandası, yönetim ücreti ve net kâr üzerinden performans ücreti."
      },
      {
        "title": "Araştırma ve sinyaller",
        "body": "Günlük NUUK AI Trading notları, haftalık rapor ve gerekçesi tam yazılmış işlem fikirleri; yatırımcı paneli ve WhatsApp üzerinden."
      },
      {
        "title": "Yatırımcı eğitimi",
        "body": "Webinar, seminer ve mentorluk: 3.000'den fazla yatırımcı, NUUK AI Trading'in kullandığı disiplinle piyasa okumayı öğrendi."
      }
    ],
    "timelineTitle": "Hikâye",
    "timeline": [
      {
        "year": "2009",
        "title": "Londra",
        "body": "NUUK'un arkasındaki işlem tecrübesi, Londra'da bir FX aracı kurumunun işlem ekibinde başlar: emir gerçekleştirme, likidite ve müşteri riski, içeriden öğrenilir."
      },
      {
        "year": "2011",
        "title": "İstanbul",
        "body": "Türkiye piyasası kaldıraçlı işlemlere açılırken İstanbul aracı kurumlarında kurumsal FX; uluslararası müşteri portföyü %27 büyür."
      },
      {
        "year": "2016",
        "title": "Müşteri işi",
        "body": "Tanıtım aracılığı ve müşteri ilişkileri işi 700'ün üzerinde müşteriye ve 26 milyon USD'yi aşan müşteri hacmine ulaşır."
      },
      {
        "year": "2025",
        "title": "NUUK, Dubai",
        "body": "Dubai Uluslararası Finans Merkezi'nde yapay zekâ destekli bir yatırım kuruluşu olarak kurulur: sistemler, portföy yönetimi, araştırma ve eğitim."
      },
      {
        "year": "2026",
        "title": "Canlı sistemler",
        "body": "87 strateji varyantı test edildi; biri canlı, biri testte, biri geliştirmede. GANN NUUK Trader AI, Model portföy olarak çalışıyor; sonuçları performans sayfasında."
      },
      {
        "year": "Bugün",
        "title": "Altı dilde NUUK AI Trading",
        "body": "Yatırımcı paneli ve İstanbul'dan Körfez'e yatırımcılara altı dilde hizmet veren bir site."
      }
    ],
    "principlesTitle": "NUUK nasıl çalışır",
    "principles": [
      {
        "title": "Kanıt esası",
        "body": "Sitedeki her rakam kaynağını ve yöntemini belirtir. Açıklanamayan rakam gösterilmez."
      },
      {
        "title": "Önce risk, sonra getiri",
        "body": "Pozisyon büyüklüğü, maksimum düşüş limitleri ve zarar durdur kuralları her işlemden önce belirlenir."
      },
      {
        "title": "Saklama müşteride kalır",
        "body": "Yönetilen hesaplar müşterinin kendi aracı kurum hesabında çalışır. NUUK hiçbir zaman saklama yetkisi üstlenmez."
      },
      {
        "title": "Önce kendi sermayesi",
        "body": "Hiçbir sistem, NUUK'un kendi parasıyla çalışmadan bir müşteri hesabına ulaşmaz."
      }
    ],
    "focusTitle": "Takip edilen piyasalar",
    "focus": [
      "BIST",
      "NYSE",
      "Forex",
      "Kripto varlıklar",
      "Fonlar",
      "Emtia",
      "Gayrimenkul",
      "Aile servetleri"
    ],
    "speakingTitle": "Yayın kanalları",
    "speaking": [
      "WhatsApp grubu: günlük piyasa notları, işlem fikirleri ve aylık sistem raporu",
      "LinkedIn · NUUK: kurumsal duyurular ve kapsamlı araştırmalar",
      "Yatırımcı paneli: aboneler için araştırma, sinyaller, günlük K/Z ve eğitim"
    ]
  },

  aiTrading: {
    "metaTitle": "Algoritmik İşlem Sistemleri",
    "metaDescription": "Özel algoritmik işlem sistemleri: metodoloji, risk kuralları ve canlı durum.",
    "kicker": "Algoritmik işlem",
    "title": "Kara kutu değil, belgelenmiş sistemler",
    "lead": "Her sistem gerçek sermayeye alınmadan önce geliştirilir, geriye dönük ve ileriye dönük testlerden geçirilir. Aşağıda her sistemin işlem evreni, risk yönetimi ve güncel durumu yer almaktadır.",
    "cta": {
      "label": "Demo Talep Edin"
    },
    "systemsTitle": "Sistemler",
    "methodTitle": "Metodoloji",
    "method": [
      {
        "title": "Veri",
        "body": "Birincil piyasalardan tick ve bar verisi; temizlenmiş ve zaman ekseninde hizalanmış. Katma değer sağladığı ölçüde alternatif veri."
      },
      {
        "title": "Model",
        "body": "Kural tabanlı sinyaller ile makine öğrenimi filtrelerinin bileşimi. Tek paragrafta açıklanamayan hiçbir mantık işleme alınmaz."
      },
      {
        "title": "Risk",
        "body": "Risk, sürecin her aşamasında gözetilir."
      },
      {
        "title": "Emir gerçekleştirme",
        "body": "Aracı kurum API'leri ve mümkün olduğunda FIX bağlantısı; kayma ve gerçekleşme kalitesi piyasa bazında izlenir."
      },
      {
        "title": "Gözden geçirme",
        "body": "Canlı ve beklenen performansın haftalık karşılaştırması. Sapma gösteren sistemler askıya alınır; işlem sırasında parametre değiştirilmez."
      }
    ],
    "faqTitle": "Sık sorulan sorular",
    "faq": [
      {
        "q": "Sistemleri kendi hesabımda çalıştırabilir miyim?",
        "a": "Evet, kendi adınıza açılan aracı kurum hesabınızla. Kopya işlem yapabilir, aracı kurumdaki MAM/PAMM yapısına katılabilir ya da sinyal kanalını takip ederek işlemleri kendiniz gerçekleştirebilirsiniz. Her durumda hesap sizin adınıza kalır."
      },
      {
        "q": "Minimum sermaye ne kadardır?",
        "a": "WhatsApp sinyalleri için 250 USD. Portföy yönetimi kapsamındaki MAM/PAMM hesapları, portföy yönetimi sayfasında belirtilen minimum tahsis tutarından başlar."
      },
      {
        "q": "Kaynak kod paylaşılıyor mu?",
        "a": "Hayır. Kod özel kalır. Yayımladığımız şey yöntem, risk kuralları ve kaynağı belirtilmiş sonuçlardır."
      }
    ]
  },

  trackRecord: {
    "metaTitle": "Performans Kaydı",
    "metaDescription": "NUUK'un kendi portföyünün ve işlem sistemlerinin performansı; her rakamın kaynağı ve yöntemiyle.",
    "kicker": "Performans kaydı",
    "title": "Her rakam, kaynağıyla",
    "lead": "Yatırımcı hesapları aracı kurumda, yatırımcının kendi adına tutulur. Bu sayfadaki sonuçlar NUUK Model portföy hesabına aittir; bu hesap yatırımcı hesaplarından ayrıdır. Her rakam nereden geldiğini ve nasıl hesaplandığını belirtir. Geçmiş performans gelecekteki sonuçların garantisi değildir.",
    "disclaimer": "Geçmiş performans gelecekteki sonuçların göstergesi değildir. Aksi belirtilmedikçe rakamlar işlem maliyetleri düşülmüş, performans ücreti düşülmemiş hâldedir.",
    "methodologyTitle": "Rakamların okunması",
    "methodology": [
      {
        "title": "Kaynak",
        "body": "Canlı hesap, kâğıt üzerinde işlem veya backtest. Etiket her rakamın yanında yer alır; hesaplama yöntemi bu sayfada açıklanır."
      },
      {
        "title": "Maksimum düşüş (drawdown)",
        "body": "Açık pozisyonlar dâhil, hesap özkaynağındaki en büyük zirve-dip düşüşü."
      },
      {
        "title": "Kâr faktörü",
        "body": "Brüt kârın brüt zarara oranı. 1,0'ın üzeri, stratejinin dönem boyunca net kazanç sağladığını gösterir."
      }
    ],
    "pending": "Rakamlar hesabın MT4 ekstresindeki kapanmış işlem geçmişinden üretilir. NUUK AI Trading model portföy olarak çalışır."
  },

  managed: {
    "metaTitle": "Portföy Yönetimi",
    "metaDescription": "Portföy yönetimi nasıl çalışır: sermaye müşterinin kendi aracı kurum hesabında kalır ve yazılı risk limitleri dâhilinde yönetilir.",
    "kicker": "Portföy yönetimi",
    "title": "Hesap sizin adınıza. İşlem yetkisi NUUK'ta. Limitler yazılı.",
    "lead": "Sermaye hiçbir aşamada müşterinin adından çıkmaz. Aracı kurumda kendi adınıza hesap açar ve yönetilen yapıya bağlarsınız; NUUK işlemleri yazılı risk mandası dâhilinde yürütür.",
    "cta": {
      "label": "Tanışma Görüşmesi Talep Edin"
    },
    "howTitle": "Süreç",
    "how": [
      {
        "title": "Tanışma görüşmesi",
        "body": "Hedefler, vade, likidite ihtiyacı ve gerçekçi olarak tahammül edilebilecek maksimum düşüş belirlenir."
      },
      {
        "title": "Hesap kurulumu",
        "body": "Aracı kurumda kendi adınıza hesap açar ve fonlarsınız. NUUK yalnızca işlem yetkisi alır; para çekme yetkisi hiçbir zaman devredilmez."
      },
      {
        "title": "Risk mandası",
        "body": "Risk limitleri yazılı yetki belgesinde belirlenir."
      },
      {
        "title": "Raporlama",
        "body": "Her işlem kendi hesabınızda gerçek zamanlı görüntülenir; ayrıca aylık rapor ve üç ayda bir değerlendirme görüşmesi yapılır."
      }
    ],
    "tiersTitle": "İki tahsis modeli",
    "tiers": [
      {
        "name": "WhatsApp Sinyalleri",
        "tagline": "Sinyaller size gelir, işlemi siz açarsınız",
        "minimum": "250 USD (aracı kurumdaki kendi hesabınız)",
        "managementFee": "Yok",
        "performanceFee": "Yok",
        "lockup": "Yok; istediğiniz zaman ayrılırsınız",
        "structure": "Aracı kurumdaki kendi hesabınız; sinyaller WhatsApp'tan gelir",
        "forWhom": "Küçük bakiyeyle başlayıp işlemi kendi eliyle açmak isteyenler",
        "join": "Katıl",
        "joinText": "Merhaba, WhatsApp sinyal grubuna katılmak istiyorum."
      },
      {
        "name": "Özel Hesap",
        "tagline": "Size özel manda ve risk limitleri",
        "minimum": "250.000 USD",
        "managementFee": "Aylık 1.000 USD (minimum tutarda yıllık yaklaşık %4,8; üzerinde oransal olarak düşer)",
        "performanceFee": "Yüksek su işaretinin (high-water mark) üzerindeki kârın %25'i",
        "lockup": "30 gün önceden bildirim",
        "structure": "Aracı kurumda PAMM ya da ayrı yönetilen hesap",
        "forWhom": "Aile ofisleri, kurumsal hazineler ve profesyonel yatırımcılar",
        "join": "Katıl",
        "joinText": "Merhaba, Dedicated Account grubuna katılmak istiyorum."
      }
    ],
    "tierLabels": {
      "minimum": "Minimum tahsis",
      "managementFee": "Yönetim ücreti",
      "performanceFee": "Performans ücreti",
      "lockup": "Kilit süresi",
      "structure": "Yapı",
      "forWhom": "Hedef kitle"
    },
    "termsTitle": "Genel koşullar",
    "terms": [
      {
        "label": "Saklama",
        "value": "Her zaman aracı kurumda ve müşterinin adına; NUUK yalnızca işlem yetkisine sahiptir"
      },
      {
        "label": "Raporlama",
        "value": "Hesabınızda gerçek zamanlı; aylık ekstre; üç ayda bir değerlendirme görüşmesi"
      },
      {
        "label": "Risk mandası",
        "value": "Her hesap için yazılı: maksimum pozisyon, günlük zarar limiti, izin verilen enstrümanlar"
      },
      {
        "label": "Para çekme yetkisi",
        "value": "Yalnızca müşteride; NUUK hiçbir zaman para çekme veya transfer yetkisine sahip değildir"
      }
    ],
    "fitTitle": "Uygun yatırımcı profili",
    "fit": [
      "Saklamayı devretmeden profesyonel emir gerçekleştirme isteyen yatırımcılar",
      "Sistematik stratejilere uydu tahsis arayan aile ofisleri",
      "Atıl hazine bakiyesi bulunan işletme sahipleri"
    ],
    "notFitTitle": "Uygun olmayan profil",
    "notFit": [
      "%20 düzeyinde maksimum düşüşe tahammül edemeyen yatırımcılar",
      "Önümüzdeki 3 ay içinde ihtiyaç duyulacak sermaye",
      "Sabit veya garantili getiri bekleyen yatırımcılar"
    ],
    "compliance": "NUUK Quant, Dubai Uluslararası Finans Merkezi'nde faaliyet göstermektedir. Yönetilen hesaplar, aracı kurumun kendi MAM/PAMM yapısı üzerinden ve onun düzenleyici çerçevesi dâhilinde çalışır: NUUK yalnızca işlem yetkisine sahiptir; saklama veya para çekme yetkisi hiçbir zaman NUUK'a geçmez. Bugün yönetilen 300'ün üzerindeki hesap havuz MAM yapısındadır; özel mandalar bireysel olarak açılır."
  },

  brokers: {
    metaTitle: "",
    metaDescription: "",
    kicker: "",
    title: "",
    lead: "",
    disclosure: "",
    hub: {
      kicker: "",
      title: "",
      points: [],
      modelNote: "",
      openAccount: "",
      openAccountHref: "",
      lp: "",
      lpHref: "",
    },
    compareTitle: "",
    partner: {
      "kicker": "",
      "title": "",
      "body": "",
      "points": [],
      "cta": {
        "label": ""
      }
    },
    cardLabels: {
      "contactNote": "",
      "regulator": "",
      "licence": "",
      "founded": "",
      "minDeposit": "",
      "platforms": "",
      "spreads": "",
      "commission": "",
      "leverage": "",
      "funding": "",
      "withdrawal": "",
      "islamic": "",
      "languages": "",
      "bestFor": "",
      "pros": "",
      "cons": "",
      "steps": "",
      "yes": "",
      "no": "",
      "profile": "",
      "allBrokers": "",
      "atAGlance": "",
      "conditions": "",
      "about": "",
      "website": "",
      "faq": "",
      "openWith": "",
      "verifyNote": ""
    },
    list: [],
  },

  signals: {
    "metaTitle": "Araştırma ve Sinyal Hizmetleri",
    "metaDescription": "Günlük piyasa notları, haftalık raporlar ve gerekçeli işlem fikirleri; WhatsApp ve e-posta ile iletilir.",
    "kicker": "Araştırma ve sinyaller",
    "title": "Gerekçesi ile sunulan işlem fikirleri",
    "lead": "Gerekçesiz uyarı gönderilmez. Her fikir enstrüman, yön, giriş, zarar durdur, hedef, risk/getiri oranı ve gerekçeyi açıklayan bir paragrafla iletilir.",
    "whatTitle": "Hizmet kapsamı",
    "what": [
      {
        "title": "Günlük makro notu",
        "body": "Londra açılışından önce tek sayfa: günün gündemi, kilit seviyeler, takvimdeki riskler."
      },
      {
        "title": "Haftalık rapor",
        "body": "FX, endeksler, kıymetli madenler ve dijital varlıklarda pozisyonlanma, temalar ve gelecek haftanın görünümü."
      },
      {
        "title": "İşlem fikirleri",
        "body": "Ayda ortalama 100'ün üzerinde fikir; her biri giriş, zarar durdur, hedef ve gerekçe ile."
      },
      {
        "title": "Canlı güncellemeler",
        "body": "Açık fikirlerin yönetimi: kısmi çıkışlar, zarar durdur güncellemeleri, geçersizleşme koşulları."
      }
    ],
    "formatTitle": "Fikir formatı",
    "plansTitle": "Abonelik planları",
    "plans": [
      {
        "name": "Raporlar",
        "price": "$750",
        "period": "aylık",
        "features": [
          "Günlük makro notu",
          "Haftalık rapor",
          "Arşiv erişimi"
        ],
        "cta": "Abone Olun"
      },
      {
        "name": "Sinyaller",
        "price": "$1,000",
        "period": "aylık",
        "features": [
          "Raporlar planının tamamı",
          "Gerekçeli işlem fikirleri",
          "WhatsApp üzerinden canlı güncellemeler",
          "Aylık performans tablosu"
        ],
        "cta": "Abone Olun"
      },
      {
        "name": "Mentorluk",
        "price": "$5,000",
        "period": "aylık",
        "features": [
          "Sinyaller planının tamamı",
          "İki haftada bir birebir değerlendirme",
          "Portföy geri bildirimi",
          "Eğitimlere öncelikli erişim"
        ],
        "cta": "Başvurun"
      }
    ],
    "performanceTitle": "Sinyal performansı",
    "performanceNote": "Performans kaydımız herkese açık: her rakamı kaynağı ve yöntemiyle performans kaydı sayfasında bulabilirsiniz.",
    "disclaimer": "Sinyaller eğitim içeriği ve genel piyasa yorumu niteliğindedir. Kişisel yatırım tavsiyesi değildir ve bireysel koşullarınızı dikkate almaz."
  },

  education: {
    metaTitle: "Webinarlar ve Seminerler",
    metaDescription: "Yatırımcılara yöntemi öğreten canlı webinarlar ve yüz yüze seminerler.",
    kicker: "Yatırımcı eğitimi",
    title: "Yöntemi öğrenin, kararlarınızı kendiniz verin",
    lead: "Otomatik satılan kayıtlı kurslar değil, canlı oturumlar. Küçük gruplar, gerçek grafikler, gerçek risk kuralları.",
    upcomingTitle: "Yaklaşan oturumlar",
    events: [
      {
        "title": "Haftalık piyasa brifingi: altın, endeksler ve Fed",
        "format": "Online webinar",
        "language": "İngilizce",
        "price": "WhatsApp grubu",
        "seats": "100"
      },
      {
        "title": "Sistematik altın ticareti atölyesi",
        "format": "Yüz yüze, Dubai",
        "language": "Türkçe",
        "price": "250 USD",
        "seats": "25"
      }
    ],
    eventLabels: {
      "format": "Format",
      "language": "Dil",
      "price": "Ücret",
      "seats": "Kontenjan",
      "register": "Kayıt Olun"
    },
    curriculumTitle: "Müfredat",
    curriculum: [
      {
        "level": "Temel",
        "title": "Önce risk",
        "topics": [
          "Pozisyon büyüklüğü",
          "Zarar durdur yerleşimi",
          "Beklenen değer",
          "İşlem günlüğü"
        ]
      },
      {
        "level": "Orta",
        "title": "Piyasayı okumak",
        "topics": [
          "Makro sürücüler",
          "Teknik yapı",
          "Korelasyonlar",
          "Seans zamanlaması"
        ]
      },
      {
        "level": "İleri",
        "title": "Sistematik işlem",
        "topics": [
          "Strateji tasarımı",
          "Geriye dönük test tuzakları",
          "Otomasyonun temelleri",
          "Strateji portföyü"
        ]
      }
    ],
    corporateTitle: "Kurumsal eğitim",
    corporateBody: "Aracı kurumlar, aile ofisleri ve hazine ekipleri için özel programlar. Yarım günlük veya iki günlük format; Dubai veya İstanbul'da yerinde ya da çevrimiçi; kurumun kendi enstrümanları ve risk politikası üzerine kurgulanır.",
    corporateCta: {
      "label": "Bilgi Alın"
    },
    archiveTitle: "Oturum arşivi",
  },

  insights: {
    "notesTitle": "NUUK AI Trading notları",
    "newsTitle": "Canlı piyasa haberleri",
    "newsLead": "Profesyonel haber ajansları ve TradingView analistlerinden başlıklar ve analizler, yayımlandıkça akar. Saatler yerel saat diliminizde.",
    "techTitle": "Teknik görünüm",
    "techLead": "Sistemlerimizin en çok işlem yaptığı enstrümanlarda, günlük periyotta osilatör ve hareketli ortalama okumalarının toplulaştırılmış özeti.",
    "feedNote": "Akışlar TradingView tarafından sağlanır. Üçüncü taraf içerikleri NUUK'un görüşü değildir ve yatırım tavsiyesi niteliği taşımaz.",
    metaTitle: "Analizler",
    metaDescription: "Makro, FX, emtia, endeksler, kripto ve işlemlerde yapay zekâ üzerine piyasa yorumları.",
    kicker: "Analizler",
    title: "NUUK AI Trading'den notlar",
    tabs: ["Tümü", "Makro", "FX", "Emtia", "Endeksler", "Kripto", "Yapay zekâ"],
    author: {
      role: "NUUK kurucusu",
      bio: "Ahmet Öztürk, yapay zekâ işlem sistemlerini ve model portföyünü geliştiren Dubai merkezli NUUK'un kurucusu; NUUK AI Trading notlarını o yazıyor.",
    },
    published: "Yayın",
    updated: "Güncelleme",
    sourcesTitle: "Kaynaklar",
    relatedTitle: "Sitede",
    backLabel: "Bütün NUUK AI Trading notları",
    articleNote: "Genel piyasa yorumudur, yatırım tavsiyesi değildir. NUUK ve kurucusu yazıda geçen enstrümanlarda pozisyon taşıyor olabilir. Geçmiş fiyat hareketleri gelecekteki sonuçların göstergesi değildir.",
    riskLinkLabel: "Risk bildirimi",
    // Index-wise override of the EN posts; slug must match the EN post at the same index (checked in src/content/articles.ts).
    posts: [
      {
        "slug": "fed-december-hike-minutes",
        "title": "Piyasa Aralık'ta Fed'in faiz artırmasını bekliyor",
        "excerpt": "Ekim'de tarım dışı istihdam 65 bin beklentiye karşı 165 bin geldi, çekirdek enflasyon %0,3 arttı. Tutanaklara göre iki üye artışı Ekim'de istemişti; Waller 50 baz puanı dile getirdi."
      },
      {
        "slug": "gold-gives-back-600",
        "title": "Altın iki haftada 600 dolar kaybetti",
        "excerpt": "9 Kasım'da 4.120 dolar civarındaydı, 25 Kasım'da 3.530 dolara indi. Güçlenen dolar ve Aralık'ta faiz artışı beklentisi altını bir yılı aşkın sürenin en düşük seviyesine itti. NUUK AI Trading'in şimdi izlediği seviyeler."
      },
      {
        "slug": "aud-rba-hikes-weak-economy",
        "title": "Avustralya doları: faiz artışı zayıflayan ekonomiyi taşımıyor",
        "excerpt": "RBA faizi 6–3 oyla %4,85'e çıkardı. Ardından işsizlik %4,9'a sıçradı, enflasyon %4,9'a yükseldi. Avustralya doları Ekim zirvesinden bu yana %6'dan fazla değer kaybetti."
      },
      {
        "slug": "bitcoin-hack-hike-ai-selloff",
        "title": "Bitcoin 59 bin dolar civarında: saldırı, faiz ve yapay zekâ satışı",
        "excerpt": "29 Ekim'deki 6,3 milyar dolarlık Binance saldırısı havayı belirledi. Ardından Fed'in faiz artırma ihtimali ve yapay zekâ hisselerindeki satış, bitcoini 21 Kasım'da 55.200 dolar civarına, Eylül 2024'ten bu yana en düşük seviyesine indirdi."
      },
    ],
  },

  "calendar": {
    "metaTitle": "Ekonomik Takvim",
    "metaDescription": "Canlı ekonomik takvim: merkez bankası kararları, enflasyon, istihdam ve büyüme verileri; beklenti ve önceki değerlerle birlikte.",
    "kicker": "Ekonomik Takvim",
    "title": "Bu haftanın piyasayı hareket ettirecek verileri",
    "lead": "Merkez bankası kararları, enflasyon, istihdam ve büyüme verileri tek ekranda; beklenti ve önceki değerlerle birlikte. Saatler bulunduğunuz saat diliminde gösterilir.",
    "note": "Veri sağlayıcı TradingView. Yüksek etkili olaylar üç çubukla işaretlenir. NUUK sistemleri yüksek etkili açıklamalar çevresinde pozisyon büyüklüğünü azaltır; manuel işlem yapanlar böyle bir veriden önceki 15 dakika içinde yeni pozisyon açmaktan kaçınmalıdır.",
    "tipsTitle": "Takvimi nasıl okuyoruz",
    "tips": ["Gerçekleşen rakamı önceki değerle değil, beklentiyle karşılaştırın; piyasayı hareket ettiren sürprizdir.", "Geçen ayın rakamındaki revizyona bakın; büyük bir revizyon çoğu zaman manşet veriden daha önemlidir.", "Faiz kararları piyasayı iki kez hareket ettirir: kararda ve yaklaşık 30 dakika sonraki basın toplantısında."],
  },
  money: {
    "metaTitle": "Nasıl Para Kazanıyoruz",
    "metaDescription": "NUUK gelirini kendi sermayesiyle yaptığı işlemlerden, yönettiği portföylerdeki yönetim ve performans ücretlerinden ve araştırma aboneliklerinden elde eder. Her ücret açıklanmıştır.",
    "kicker": "Nasıl Para Kazanıyoruz",
    "title": "Siz kazandığınızda kazanırız. Önce kendi sermayemiz.",
    "lead": "NUUK bir aracı kurum değildir ve işlemlerinizin karşı tarafında yer almaz. Gelirimiz üç şeffaf kaynaktan gelir; en büyüğü, sizin için de çalıştırdığımız aynı işlemlerdir.",
    "principlesTitle": "Her ücretin arkasındaki dört ilke",
    "principles": [
      {
        "title": "Önce kendi sermayemiz",
        "body": "Her sistem, başkasının parasını yönetmeden önce kendi paramızla çalışır. Aynı işlemleri, aynı anda, aynı risk limitleriyle alırız."
      },
      {
        "title": "Net kâr üzerinden ücret",
        "body": "Özel hesaplarda performans ücreti yalnız hesabın en yüksek değer seviyesinin (high-water mark) üzerindeki gerçekleşmiş kârdan alınır; zarar telafi edilmeden yeniden kazanmayız."
      },
      {
        "title": "Gizli hiçbir şey yok",
        "body": "Spread veya komisyon üzerine ek marj yok, platform ücreti yok, swaplara gömülü kesinti yok. Bu sayfada gördükleriniz listenin tamamıdır."
      },
      {
        "title": "Getiriden önce risk",
        "body": "Her yetki belgesi bir maksimum düşüş ve günlük zarar limitiyle başlar. Bunları aşmaktansa daha az kazanmayı tercih ederiz."
      }
    ],
    "streamsTitle": "Gelirimiz nereden geliyor",
    "streamsLead": "Büyüklük sırasına göre.",
    "streams": [
      {
        "title": "Kendi sermayemizle işlem",
        "share": "En büyük kaynak",
        "body": "Müşterilere sunduğumuz aynı algoritmik sistemlerle kendi sermayemizi işletiriz: GANN Live üretimde, Trend Ensemble kâğıt üzerinde işlemde. Bizi dürüst tutan gelir budur: sistemler çalışmayı bırakırsa bunu ilk biz hissederiz.",
        "how": "NUUK'un kendi hesaplarındaki işlem kâr ve zararı"
      },
      {
        "title": "Portföy yönetimi",
        "share": "Yönetim ve performans ücretleri",
        "body": "İki yapı. WhatsApp sinyal grubunda abonelik ve performans ücreti yoktur. Özel hesapta (250.000 USD'den itibaren) aylık 1.000 USD yönetim ücreti ve yönetim ücreti düşüldükten sonra en yüksek değer seviyesinin üzerindeki kârın %25'i alınır.",
        "how": "Aracı kurum tarafından hesabınızdan kesilir ve her ekstrede görünür"
      },
      {
        "title": "Araştırma ve eğitim",
        "share": "Abonelikler ve atölyeler",
        "body": "Aylık 750, 1.000 ve 5.000 USD'lik sinyal ve araştırma planları ile ücretli atölyeler ve kurumsal eğitimler.",
        "how": "Sabit abonelik veya bilet bedeli, peşin ödenir"
      }
    ],
    "exampleTitle": "Rakamlarla bir yıl",
    "exampleLead": "",
    "examples": [],
    "exampleNote": "Zararla kapanan yılda performans ücreti alınmaz; yeniden performans ücreti alınabilmesi için zararın telafi edilmesi gerekir. Özel hesap aylık yönetim ücretini ödemeye devam eder. Aracı kurumun spread, komisyon ve swapları aracı kurum tarafından tahsil edilir ve brüt rakamın içindedir.",
    "neverTitle": "Asla yapmadıklarımız",
    "never": [
      "Spread, komisyon veya swap üzerine marj eklemek",
      "Paranızı tutmak ya da hesabınızda para çekme yetkisine sahip olmak",
      "Size karşı işlem yapmak veya emir akışınızı satmak",
      "Gerçekleşmemiş kazançlardan performans ücreti almak"
    ],
    "riskTitle": "Risk yönetimi iş modelinin kendisidir",
    "riskLead": "Ücretler ancak sermaye ayakta kalırsa işe yarar; bu yüzden önce risk gelir.",
    "risk": [
      {
        "title": "Kontrollü risk",
        "body": "Her pozisyon risk gözetilerek belirlenir."
      },
      {
        "title": "Risk limitleri",
        "body": "Risk limitleri başlamadan önce sizinle yazılı olarak belirlenir."
      },
      {
        "title": "Maksimum düşüş yetkisi",
        "body": "Her yetki belgesi, sizinle yazılı olarak belirlenen bir maksimum düşüş içerir."
      },
      {
        "title": "Haftalık canlı-beklenen karşılaştırması",
        "body": "Test edilmiş davranışından sapan sistemler durdurulur; uçuş sırasında ayar yapılmaz."
      }
    ],
    "faqTitle": "Ücretlerle ilgili sorular",
    "faq": [
      {
        "q": "Hesabım zarar ederse bir şey kazanıyor musunuz?",
        "a": "Yalnız aylık yönetim ücreti, o da imzadan önce açıklanır. Özel hesapta zarar telafi edilene kadar performans ücreti alınmaz."
      },
      {
        "q": "Burada bir çıkar çatışması var mı?",
        "a": "NUUK'un aldığı her ücret bu sayfada yazılıdır. Hesabınız aracı kurumda kendi adınıza açılır ve NUUK müşteri parasını hiçbir zaman elinde tutmaz."
      },
      {
        "q": "En yüksek değer seviyesi nasıl hesaplanır?",
        "a": "Hesabınızın başlangıçtan bu yana, para yatırma ve çekmelere göre düzeltilmiş en yüksek ay sonu değeridir. Performans ücreti yalnızca ay sonu değerinin bu seviyeyi aşan kısmından alınır."
      },
      {
        "q": "Aldığınız ücretleri nerede görebilirim?",
        "a": "Aracı kurum ekstrenizde. Ücretler aracı kurum tarafından kendi hesabınızın içinden kesilir; her kesinti gerçek zamanlı olarak ve gönderdiğimiz aylık raporda görünür."
      }
    ],
    "cta": {
      "label": "Bir yetki görüşelim",
      "href": "/contact-us/"
    },
    "feesLink": {
      "label": "Tam ücret tablosunu görün",
      "href": "/portfolio-management/"
    },
    "ibLink": {
      "label": "IB bildirimini okuyun",
      "href": "/legal/ib-disclosure/"
    }
  },
  investors: {
    "loginCta": { "label": "Panele giriş yapın", "href": "/portal/" },
    "metaTitle": "Yatırımcı Portalı",
    "metaDescription": "Yönetilen hesap müşterileri nereden giriş yapar, NUUK her ay ne raporlar ve erişim nasıl talep edilir.",
    "kicker": "Yatırımcı Portalı",
    "title": "Hesabınız, girişiniz, raporlarınız",
    "lead": "Yönetilen hesaplar aracı kurumda, kendi adınıza tutulur. Gerçek zamanlı ekstre için aracı kurumun müşteri portalına giriş yapın; NUUK aylık raporu ve üç aylık değerlendirmeyi ekler.",
    "portalsTitle": "Aracı kurum müşteri portalı",
    "portalLabel": "Müşteri portalı",
    "reportsTitle": "NUUK'tan ne alırsınız",
    "reports": [
      {
        "title": "Gerçek zamanlı ekstre",
        "body": "Her işlem, ücret ve bakiye gerçekleştiği anda aracı kurum hesabınızda görünür. Orada göremeyeceğiniz hiçbir şeyi biz raporlamayız."
      },
      {
        "title": "Aylık rapor",
        "body": "Beşinci iş gününe kadar: net performans, alınan ücretler, enstrüman bazında maruziyet, yetki belgesine göre düşüş ve kısa bir yorum."
      },
      {
        "title": "Üç aylık değerlendirme",
        "body": "Yetki belgesini, risk limitlerini ve hedefleriniz ya da likidite ihtiyacınızdaki değişiklikleri gözden geçirmek için 30 dakikalık görüşme."
      },
      {
        "title": "Yıllık ücret dökümü",
        "body": "Muhasebeciniz için tek sayfa: yönetim ve performans ücretleri, en yüksek değer seviyesi geçmişi ve para çekimleri."
      }
    ],
    "accessTitle": "Portal erişimi talep edin",
    "accessBody": "Raporlar yetki belgenizdeki e-posta adresine gönderilir. Adresi değiştirmek, ikinci bir alıcı eklemek veya bulamadığınız bir raporu istemek için hesap numaranızla bize ulaşın.",
    "accessCta": {
      "label": "NUUK AI Trading ile iletişime geçin",
      "href": "/contact-us/"
    },
    "faqTitle": "Erişim ve para çekme",
    "faq": [
      {
        "q": "Paramı kim tutuyor?",
        "a": "Aracı kurum, kendi adınıza açılmış hesapta. NUUK yalnızca işlem yetkisine sahiptir; para çekemez veya transfer edemez."
      },
      {
        "q": "İstediğim zaman para çekebilir miyim?",
        "a": "Evet; özel hesapta açık pozisyonların düzenli kapatılabilmesi için 30 gün önceden bildirmeniz yeterli. Para çekme işlemini aracı kurum portalında siz yaparsınız."
      },
      {
        "q": "Aldığınız ücretleri nerede görürüm?",
        "a": "Aracı kurum ekstresinde ayrı kalemler olarak ve aylık raporda özet halinde."
      }
    ],
    "portals": []
  },
  caseStudies: {
    "metaTitle": "Vaka Çalışmaları",
    "metaDescription": "NUUK'un bir yetki belgesini nasıl yapılandırdığını, risk limitlerini nasıl belirlediğini ve ücretlendirdiğini gösteren üç temsili senaryo. Gerçek müşteri anlatılmamaktadır.",
    "kicker": "Vaka Çalışmaları",
    "title": "Bir yetki nasıl kurulur: üç senaryo",
    "lead": "Temsili senaryolar; müşteri hikâyesi değildir. Profiller kurgusaldır; ücretler, limitler ve hesaplamalar birebir kullandıklarımızdır.",
    "badge": "Temsili senaryo",
    "labels": {
      "profile": "Profil",
      "objective": "Hedef",
      "structure": "Önerimiz",
      "mandate": "Yetki belgesi",
      "fees": "Ücretler",
      "year": "",
      "note": "Dikkat edilecek nokta"
    },
    "items": [
      {
        "name": "Aile ofisi hazinesi, Dubai",
        "profile": "60 gün içinde likit kalması gereken 500.000 USD hazine nakdi tutan tek aileli bir ofis.",
        "objective": "Önce sermayeyi koru; maksimum %8 düşüş.",
        "structure": "Aracı kurumda ofisin kendi adına özel PAMM hesabı; yazılı yetki belgesiyle işlem.",
        "mandate": [
          "Enstrümanlar: ana FX pariteleri, altın, ABD ve AB endeks CFD'leri",
          "Maksimum brüt maruziyet özkaynağın 3 katı, günlük zarar limiti %1",
          "Maksimum düşüş %8: hesap durdurulur ve değerlendirilir",
          "Para çekimde 30 gün önceden bildirim"
        ],
        "fees": "Aylık 1.000 USD (bu büyüklükte yıllık %2,4) artı yönetim ücreti sonrası en yüksek değer seviyesinin üzerindeki kârın %25'i.",
        "rows": [],
        "note": "500.000 USD'de sabit yönetim ücreti yıllık %2,4'e düşer. 250.000 USD altında aynı ücret fazla ağır olurdu; özel kademenin oradan başlamasının nedeni budur."
      },
      {
        "name": "Kendi işlem yapan yatırımcı, İstanbul",
        "profile": "Üç yıldır 5.000 USD ile kendi başına FX işlemi yapan ve sistemleri çalıştırmadan kullanmak isteyen bir mühendis.",
        "objective": "NUUK sistemlerine sistematik maruziyet, yönetim ücreti yok, hızlı çıkış imkânı.",
        "structure": "Aracı kurumda havuz MAM: kendi adına kendi hesabı, havuza tahsisli.",
        "mandate": [
          "NUUK'un kendi sermayesiyle aynı sistemler ve risk limitleri",
          "GANN Live'da işlem başına sabit 300 USD risk, havuz büyüklüğüne ölçeklenir",
          "Yönetim ücreti yok; 30 gün kilit süresi, sonra istediğinde çekim"
        ],
        "fees": "Yönetim ücreti yok; en yüksek değer seviyesinin üzerindeki kârın %25'i.",
        "rows": [],
        "note": "Zararlı bir yıl ona ücret olarak hiçbir şeye mal olmaz; yeniden performans ücreti alınabilmesi için havuzun en yüksek değer seviyesini geri kazanması gerekir."
      },
      {
        "name": "Kitlesi olan eğitmen, Riyad",
        "profile": "2.000 öğrencisi olan ve zaten gayriresmî olarak aracı kurum öneren bir işlem eğitmeni.",
        "objective": "Öğrencilerine hesap açılışında şeffaf bir yol sunmak ve müşteri parasına hiç dokunmamak.",
        "structure": "Yazılı iş birliği anlaşması: öğrencileri hesaplarını aracı kurumda kendi adlarına açar; NUUK eğitim ve hesap açılışı desteği verir.",
        "mandate": [
          "Yazılı iş birliği şartları; aylık rapor ve müşteri bazında döküm",
          "Arapça ve İngilizce hesap açılışı ve KYC rehberliği",
          "Yeniden kullanabileceği eğitim materyali ve ekonomik takvim",
          "Öğrencilere açık bilgilendirme: hesap ve para her zaman öğrencinin kendi adına kalır"
        ],
        "fees": "Ona veya öğrencilerine ücret yok; şartlar yazılı olarak belirlenir.",
        "rows": [],
        "note": "Şartlar ilk müşteri tanıtılmadan önce yazılı olarak kararlaştırılır."
      }
    ]
  },
  portal: {
    notRegistered: "Bu e-posta portalda kayıtlı değil. Aboneliğinizin kayıtlı olduğu adresi kullanın ya da davet için bizimle iletişime geçin.",
    badPassword: "E-posta veya şifre hatalı. Henüz şifre belirlemediyseniz e-posta bağlantısıyla giriş yapın.",
    linkExpired: "Bu giriş bağlantısının süresi dolmuş ya da daha önce kullanılmış. E-postanızı girin, yenisini gönderelim.",
    security: {
      passwordTitle: "Şifre",
      passwordLead: "İsteğe bağlı. Her zaman e-posta bağlantısıyla giriş yapabilirsiniz; şifreyle girmeyi tercih ederseniz burada belirleyin.",
      newPassword: "Yeni şifre",
      confirmPassword: "Şifre (tekrar)",
      savePassword: "Şifreyi kaydet",
      passwordRule: "En az 8 karakter kullanın ve aynı şifreyi iki kez girin.",
      passwordSaved: "Şifre kaydedildi.",
      "title": "Güvenlik",
      "lead": "İki adımlı doğrulama, her girişte kimlik doğrulama uygulamasından (Google Authenticator, 1Password, Authy) tek kullanımlık kod ister. Yönetici hesapları için şiddetle önerilir.",
      "enable": "İki adımlı doğrulamayı aç",
      "scan": "QR kodu kimlik doğrulama uygulamanızla tarayın ya da gizli anahtarı elle girin, sonra 6 haneli kodu yazın.",
      "code": "6 haneli kod",
      "confirm": "Onayla",
      "cancel": "Vazgeç",
      "enabled": "İki adımlı doğrulama açık.",
      "disabled": "İki adımlı doğrulama kapalı.",
      "active": "aktif",
      "remove": "Kaldır",
      "challengeTitle": "İki adımlı doğrulama",
      "challengeLead": "Kimlik doğrulama uygulamanızdaki kodu girin.",
      "error": "Bir sorun oluştu."
    },
    memberships: {
      "activateHint": "Aktifleştir, başvuranı (hesabı yoksa) otomatik davet eder ve planındaki tüm panelleri belirlediğiniz tarihe kadar açar.",
      "activatedInvited": "Davet gönderildi ve paneller tanımlandı; üye e-postadaki bağlantıdan şifresini belirler.",
      "title": "Üyelikler",
      "stats": {
        "new_applications": "Yeni başvuru",
        "awaiting_payment": "Ödeme bekleyen",
        "active_members": "Aktif üye",
        "expiring_7d": "7 gün içinde biten",
        "mrr": "Aylık gelir (aktif planlar)"
      },
      "applications": "Başvurular",
      "members": "Üyeler",
      "cols": {
        "date": "Tarih",
        "name": "Ad",
        "contact": "İletişim",
        "plan": "Plan",
        "profile": "Deneyim · sermaye",
        "status": "Durum",
        "notes": "Notlar",
        "panels": "Paneller",
        "expires": "Bitiş",
        "role": "Rol"
      },
      "statuses": {
        "new": "Yeni",
        "contacted": "Ulaşıldı",
        "awaiting_payment": "Ödeme bekliyor",
        "paid": "Ödendi",
        "active": "Aktif",
        "rejected": "Reddedildi",
        "expired": "Süresi doldu"
      },
      "activate": "Aktifleştir",
      "activateUntil": "Erişim bitişi",
      "activated": "Üyelik aktifleştirildi, paneller tanımlandı.",
      "saveNotes": "Kaydet",
      "filterAll": "Tümü",
      "inviteHint": "Aktifleştirmeden önce başvuranı Supabase'de davet edin (Authentication → Users → Invite user) ki hesabı oluşsun.",
      "empty": "Kayıt yok."
    },
    "metaTitle": "Yatırımcı Paneli",
    "kicker": "Yatırımcı Paneli",
    "title": "Panellerinize giriş yapın",
    "lead": "Aboneler ve yönetilen hesap müşterileri buradan giriş yapar. Yalnızca aboneliğinize dahil panelleri görürsünüz.",
    "notConfigured": "Panel henüz bağlanmadı. Supabase projesi yapılandırıldığında bu sayfa giriş ekranı olur.",
    "signIn": "Giriş yap",
    "signInLead": "Aboneliğinizin kayıtlı olduğu e-posta adresini girin. Tek kullanımlık giriş bağlantısı göndeririz; şifre gerekmez.",
    "email": "E-posta",
    "password": "Şifre",
    "sendLink": "Giriş bağlantısı gönder",
    "linkSent": "Gelen kutunuzu kontrol edin: giriş bağlantısı bir saat geçerlidir.",
    "signInPassword": "Giriş yap",
    "usePassword": "Şifreyle giriş yap",
    "useLink": "E-posta bağlantısıyla giriş yap",
    "inviteOnly": "Erişim yalnızca davetle verilir. Abone olduysanız ve giriş yapamıyorsanız, abonelikte kullandığınız adresten bize ulaşın.",
    "welcome": "Giriş yapan",
    "signOut": "Çıkış yap",
    "noPanelsTitle": "Bu hesapta henüz panel yok",
    "noPanels": "Hesabınız var ancak henüz panel tanımlanmamış. Bugün abone olduysanız birkaç saat bekleyin.",
    "empty": "Henüz yayın yok.",
    "error": "Bir sorun oluştu.",
    "panelNames": {
      "research": "Araştırma ve raporlar",
      "signals": "Sinyal akışı",
      "daily-pnl": "NUUK AI Trading K/Z",
      "reports": "Raporlarım",
      "education": "Oturum kütüphanesi"
    },
    "signals": {
      "instrument": "Enstrüman",
      "direction": "Yön",
      "entry": "Giriş",
      "stop": "Zarar durdur",
      "target": "Hedef",
      "rationale": "Gerekçe",
      "directions": {
        "long": "Alış",
        "short": "Satış",
        "flat": "Nötr"
      },
      "statuses": {
        "open": "Açık",
        "target": "Hedefe ulaştı",
        "stopped": "Durduruldu",
        "closed": "Kapandı"
      }
    },
    "pnl": {
      "date": "Tarih",
      "closedPnl": "Kapanmış K/Z",
      "trades": "İşlem",
      "winRate": "Kazanma oranı",
      "total": "Gösterilen toplam"
    },
    "reports": {
      "download": "Aç"
    },
    "education": {
      "open": "Aç"
    },
    "admin": {
      "notifications": "Bildirimler",
      "notifyEmail": "Yeni başvuruda bildirim e-postası",
      "telegramToken": "Telegram bot token",
      "telegramChat": "Telegram sohbet ID",
      "telegramHint": "Telegram: @BotFather ile bir bot oluşturun, token'ı yapıştırın, bota bir mesaj gönderin ve sohbet ID'nizi (@userinfobot) girin. Her yeni başvuru anında telefonunuza düşer.",
      "panelLink": "Panel bağlantısı (örn. özel WhatsApp grubu)",
      "linkLabel": "Buton etiketi",
      "linkLabelPlaceholder": "Özel WhatsApp grubuna katıl",
      "addEducation": "Oturum ekle",
      "url": "Bağlantı (video veya dosya)",
      "kind": "Tür",
      "description": "Açıklama",
      "content": "İçerik",
      "memberships": "Üyelikler",
      "title": "Başlık",
      "grant": "Panel tanımla",
      "email": "E-posta",
      "panel": "Panel",
      "until": "Geçerlilik sonu",
      "note": "Not",
      "notePlaceholder": "örn. Pro plan, 2026-09 ödendi",
      "grantBtn": "Tanımla",
      "granted": "Panel tanımlandı.",
      "revoke": "Kaldır",
      "revoked": "Panel kaldırıldı.",
      "newSignal": "Yeni sinyal",
      "publish": "Yayınla",
      "published": "Sinyal yayınlandı.",
      "addPnl": "K/Z günü ekle",
      "wins": "Kazanan işlem",
      "save": "Kaydet",
      "saved": "Kaydedildi.",
      "uploadReport": "Müşteri raporu yükle",
      "forEmail": "Müşteri e-postası",
      "period": "Dönem",
      "file": "Dosya",
      "upload": "Yükle",
      "uploaded": "Rapor yüklendi.",
      "noUser": "Bu e-postayla kullanıcı yok; önce davet edin."
    }
  },
  contact: {
    "metaTitle": "İletişim",
    "metaDescription": "Görüşme talep edin ya da bilgi talebi gönderin.",
    "kicker": "İletişim",
    "title": "Bize ulaşın",
    "lead": "Size uygun kanalı seçin. Kurumsal ve profesyonel talepler bir iş günü içinde yanıtlanır.",
    "channels": [
      {
        "title": "Görüşme talep edin",
        "body": "30 dakika, görüntülü veya telefonla. Bir iş günü içinde dönüş.",
        "cta": "Görüşme Talep Edin"
      },
      {
        "title": "WhatsApp grubu",
        "body": "Sinyal grubu ve topluluk.",
        "cta": "Katılın"
      }
    ],
    "formTitle": "Bilgi talebi",
    "form": {
      "sending": "Gönderiliyor…",
      "success": "Teşekkürler. Mesajınız iletildi; bir iş günü içinde yanıtlıyoruz.",
      "sendError": "Mesaj gönderilemedi. Lütfen doğrudan e-posta gönderin:",
      "name": "Ad Soyad",
      "namePlaceholder": "Adınız",
      "email": "E-posta",
      "emailPlaceholder": "ad@sirket.com",
      "topic": "Konu",
      "topics": [
        "Portföy yönetimi",
        "Araştırma ve sinyaller",
        "Eğitim",
        "Algoritmik sistemler",
        "Diğer"
      ],
      "message": "Mesaj",
      "messagePlaceholder": "Size nasıl yardımcı olabiliriz?",
      "submit": "Gönder",
      "note": "Bu işlem, mesaj önceden doldurulmuş olarak e-posta istemcinizi açar. Bu sitede hiçbir veri saklanmaz.",
      "errorRequired": "Lütfen adınızı, e-posta adresinizi ve mesajınızı giriniz.",
      "errorEmail": "Lütfen geçerli bir e-posta adresi giriniz.",
      "subject": "Bilgi talebi"
    }
  },

  legal: {
    "risk-disclosure": {
      title: "Risk bildirimi",
      body: [
        "Döviz, fark sözleşmeleri (CFD), emtia, endeksler, hisse senetleri, fonlar ve dijital varlıklarda işlem yapmak yüksek düzeyde risk taşır ve herkes için uygun değildir. Kaldıraçlı ürünler başlangıç yatırımınızı aşan zararlara yol açabilir ve dalgalı piyasalarda zararlar hızla birikebilir.",
        "İşlem yapmadan önce yatırım hedeflerinizi, deneyim düzeyinizi ve risk iştahınızı değerlendirmeli, kaybetmeyi göze alamayacağınız sermayeyi asla riske atmamalısınız. Herhangi bir tereddüdünüz varsa bulunduğunuz ülkede bağımsız, lisanslı bir finansal danışmandan görüş alın.",
        "Bu web sitesinde gösterilen herhangi bir portföy, model, strateji, sinyal hizmeti veya işlem sisteminin geçmiş performansı, gelecekteki sonuçların güvenilir bir göstergesi değildir. Performans geçmişleri ne olacağını değil, ne olduğunu anlatır. Geriye dönük test, simülasyon veya kâğıt üstü (paper trading) sonuçlarının doğal sınırlamaları vardır: geriye dönük bakışla hazırlanır, finansal risk içermez ve kayma (slippage), likidite veya emir gerçekleştirme maliyetlerinin etkisini yansıtmayabilir.",
        "Bu web sitesindeki hiçbir içerik kişisel yatırım tavsiyesi, kişisel öneri ya da herhangi bir finansal aracı alma veya satma teklifi ya da daveti niteliği taşımaz. İçerik genel piyasa yorumu ve eğitim amaçlıdır; mali durumunuzu, hedeflerinizi veya ihtiyaçlarınızı dikkate almaz.",
        "Yönetilen hesaplar, müşterinin aracı kurumdaki kendi hesabının içinde, aracı kurumun MAM veya PAMM yapısı ve düzenleyici çerçevesi altında çalışır. NUUK yalnızca işlem yetkisine sahiptir ve müşteri fonlarının saklamasını hiçbir zaman üstlenmez. Ücretler, kilit süreleri ve risk yetki belgeleri, herhangi bir işlem başlamadan önce yazılı bir sözleşmede belirlenir.",
        "NUUK Quant, Dubai Uluslararası Finans Merkezi, Dubai, Birleşik Arap Emirlikleri'nden faaliyet gösterir. Hizmetler yalnızca geçerli yasa ve düzenlemelerin izin verdiği yerlerde sunulur; erişilebilirlik ikamet ettiğiniz ülkeye bağlıdır. Bu web sitesindeki hiçbir içerik, böyle bir dağıtımın yerel yasalara aykırı olacağı bir yargı bölgesindeki kişilere yönelik değildir.",
      ],
    },
    "ib-disclosure": {
      title: "Tanıtım aracısı (IB) bildirimi",
      body: [],
    },
    privacy: {
      title: "Gizlilik politikası",
      body: [
        "Bu politika, NUUK Quant'ın (\"NUUK\", \"biz\") nuukquant.com üzerinden hangi kişisel verileri, neden topladığını ve hangi haklara sahip olduğunuzu açıklar. Son güncelleme: 6 Ekim 2026.",
        "Bize verdiğiniz veriler. E-posta, WhatsApp veya talep formu üzerinden bizimle iletişime geçtiğinizde gönderdiğiniz bilgileri alırız: ad, e-posta adresi, telefon numarası ve mesajınızın içeriği. Talep formu kendi e-posta istemcinizi açar; yazdığınız hiçbir şey bu web sitesinde saklanmaz.",
        "Otomatik olarak toplanan veriler. Sitenin nasıl kullanıldığını anlamak için IP anonimleştirmeli Google Analytics 4 kullanırız: görüntülenen sayfalar, yaklaşık konum, cihaz türü ve hangi düğmelere tıklandığı (örneğin bir aracı kurum bağlantısı veya bir plan). Bu veriler toplu hâldedir ve sizi isim olarak tanımlamaz. Tarayıcı ayarı veya reklam engelleyici ile engelleyebilirsiniz.",
        "Çerezler ve ziyaretçi analitiği. Google Analytics oturumları ayırt etmek için çerez ayarlayabilir. Apollo.io sayfa ziyaretlerini kaydeder ve ziyaret bir kurumsal ağdan geliyorsa IP adresinin arkasındaki şirketi tanımlayabilir; ayrıca formlarımıza girilen kurumsal e-posta adreslerini kamuya açık şirket verileriyle zenginleştirir. Reklamlarımızın etkisini ölçmek için Meta Pixel kullanırız: sayfa görüntülemelerini ve WhatsApp grubumuza giden tıklamaları Meta Platforms'a (Facebook/Instagram) iletir; Meta bu verileri kendi gizlilik politikası kapsamında işler ve yurt dışında saklayabilir. Hepsi çerez bırakabilir. Bağlantılarımızdan açtığınız üçüncü taraf siteler (aracı kurumlar, WhatsApp, sosyal ağlar) kendi politikalarını uygular. Bu sitedeki canlı piyasa kotasyonları gömülü TradingView bileşenleridir; TradingView sunucularından yüklenir ve TradingView'ın gizlilik politikası kapsamında kendi çerezlerini bırakabilir. Bunların tümünü bir tarayıcı eklentisiyle veya üçüncü taraf betikleri kapatarak engelleyebilirsiniz; site bunlar olmadan da çalışır.",
        "Verileri neden işliyoruz? Talebinizi yanıtlamak, istediğiniz hizmetleri sunmak (yönetilen hesaplar, sinyaller, eğitim), yasal ve düzenleyici yükümlülükleri yerine getirmek ve web sitesini geliştirmek için. Hukuki dayanak, rızanız, sizinle yapılan bir sözleşmenin ifası veya işi yürütmedeki meşru menfaatimizdir.",
        "Paylaşım. Kişisel verileri satmayız. Yalnızca web sitesini ve iletişimi yürütmek için gereken hizmet sağlayıcılarla (barındırma, e-posta, analitik), sizi tanıtmamızı istediğinizde ilgili aracı kurumla ve yasaların gerektirdiği durumlarda yetkili makamlarla paylaşırız.",
        "Saklama ve güvenlik. Talep verileri, talebin işlenmesi için gerektiği sürece ve bir iş ilişkisi kurulması hâlinde düzenleyici kayıt tutma yükümlülüklerine uygun olarak beş yıla kadar saklanır. Veriler erişim kontrollü sistemlerde tutulur.",
        "Haklarınız. info@nuukquant.com adresine yazarak hakkınızda hangi verileri tuttuğumuzu sorabilir, düzeltilmesini veya silinmesini isteyebilir, işlemeye itiraz edebilir veya rızanızı istediğiniz zaman geri çekebilirsiniz. AB, Birleşik Krallık veya DIFC'de bulunuyorsanız veri koruma otoritenize şikâyette bulunma hakkına da sahipsiniz.",
      ],
    },
    terms: {
      title: "Kullanım koşulları",
      body: [
        "Bu koşullar, NUUK Quant (Dubai Uluslararası Finans Merkezi, Dubai, Birleşik Arap Emirlikleri) tarafından işletilen nuukquant.com'u kullanımınızı düzenler. Web sitesini kullanarak bu koşulları kabul etmiş olursunuz. Son güncelleme: 6 Ekim 2026.",
        "Yalnızca bilgilendirme. Bu web sitesinin içeriği genel piyasa yorumu ve eğitim amaçlıdır. Kişisel yatırım tavsiyesi, kişisel öneri ya da herhangi bir finansal aracı alma veya satma teklifi ya da daveti değildir. Kendi yatırım kararlarınızdan ve herhangi bir hizmetin ikamet ettiğiniz ülkede size sunulup sunulamayacağını teyit etmekten siz sorumlusunuz.",
        "Garanti yok. İşlem yapmak önemli ölçüde risk içerir; risk bildirimine bakın. Geçmiş performans, geriye dönük testler ve kâğıt üstü (paper) sonuçlar gelecekteki sonuçların garantisi değildir. Doğrulama bekliyor veya temsili olarak işaretlenen rakamlar doğrulanmış performans verisi değildir.",
        "Hizmetler. Yönetilen hesaplar, sinyal abonelikleri, mentorluk ve etkinlikler; ücretleri, kapsamı, iptali ve risk limitlerini belirleyen ayrı yazılı sözleşmeler kapsamında sunulur. Farklılık olması hâlinde bu sözleşmeler web sitesine göre önceliklidir.",
        "Üçüncü taraf bağlantıları. Aracı kurumlara, platformlara ve sosyal ağlara verilen bağlantılar kontrolümüz dışındaki sitelere yönlendirir. Üçüncü taraf sitelerin içeriğinden, erişilebilirliğinden veya koşullarından sorumlu değiliz.",
        "Fikrî mülkiyet. Bu web sitesindeki metinler, grafikler, logolar, çizelgeler ve sistem açıklamaları NUUK'a veya lisans verenlerine aittir. Sayfaları kişisel kullanım için görüntüleyebilir ve yazdırabilirsiniz; diğer her türlü çoğaltma yazılı izin gerektirir. Aracı kurum adları ve logoları ilgili sahiplerinin mülkiyetindedir ve yalnızca tanımlama amacıyla kullanılır.",
        "Sorumluluk. Web sitesi olduğu gibi sunulur. Yasaların izin verdiği ölçüde NUUK, işlem zararları, veri kaybı veya hizmet kesintisi dâhil olmak üzere web sitesinin kullanımından veya içeriğine dayanılmasından kaynaklanan her türlü zarara ilişkin sorumluluğu reddeder.",
        "Değişiklikler ve uygulanacak hukuk. Bu koşulları ve web sitesini istediğimiz zaman değiştirebiliriz; güncel sürüm her zaman burada yayımlanır. Bu koşullar Dubai Uluslararası Finans Merkezi'nde geçerli yasalara tabidir ve uyuşmazlıklar DIFC Mahkemelerinin yargı yetkisindedir.",
      ],
    },
  },

  ctaBand: {
    "title": "Başlamaya hazır mısınız?",
    "body": "İlk mesajdan kendi planınıza dört adım.",
    "steps": [
      {
        "title": "WhatsApp grubumuza katılın",
        "body": "Günlük piyasa nabzı, ekonomik takvim ve NUUK AI Trading'in model portföyü her işlem günü grupta paylaşılır."
      },
      {
        "title": "NUUK AI Trading'i izleyin",
        "body": "Karar vermeden önce notları birkaç hafta okuyun, NUUK AI Trading günlüğüyle karşılaştırın."
      },
      {
        "title": "Yolunuzu seçin",
        "body": "WhatsApp grubunda kalın ya da yöntemi Masterclass'ta öğrenin."
      },
      {
        "title": "Kendi kurallarınızla işlem yapın",
        "body": "Planı uygulayın, sonuçları aylık değerlendirin ve gerekçesini açıklayamadığınız hiçbir işleme girmeyin."
      }
    ],
    "cta": {
      "label": "WhatsApp grubumuza katılın"
    }
  },

  footer: {
    "copyright": "Tüm hakları saklıdır.",
    "riskTitle": "Risk uyarısı",
    "legal1": "Dubai Uluslararası Finans Merkezi merkezli, yapay zekâ destekli bir yatırım ve portföy yönetimi kuruluşu olan NUUK Quant'ın ticari unvanıdır. Hizmetler, mevzuatın izin verdiği ülkelerde profesyonel ve kurumsal müşterilere sunulur; erişilebilirlik bulunduğunuz ülkeye ve ilgili düzenlemelere bağlıdır.",
    "legal2": "Bu web sitesindeki içerik genel piyasa yorumu ve eğitim amaçlıdır. Kişisel yatırım tavsiyesi değildir; herhangi bir finansal araç veya hizmetin alım ya da satımına yönelik teklif veya davet niteliği taşımaz.",
    "ib": "Hesabınızı aracı kurumda kendi adınıza açarsınız; NUUK müşteri parası tutmaz.",
    "risk": "İşlem yapmak önemli ölçüde risk içerir ve başlangıç sermayenizi aşan zararlarla sonuçlanabilir. Geçmiş performans gelecekteki sonuçların göstergesi değildir."
  },

  systems: [
    {
      method: "Gann seviyeleri",
      riskProfile: "Orta",
      summary: "Gann fiyat-zaman seviyelerine dayanan altın ve gümüş sistemi.",
      stats: [
        {
          "label": "Canlıya alınma",
          "value": "2026"
        },
        {
          "label": "Enstrümanlar",
          "value": "XAU/USD, XAG/USD"
        },
        {
          "label": "Zaman dilimi",
          "value": "H1 / H4"
        }
      ],
    },
    {
      perf: "yıllık +%10,9, backtest",
      assetClass: "Altın, gümüş, ABD ve AB endeksleri",
      method: "Zaman serisi momentumu + Donchian + hareketli ortalama kesişimi, topluluk (ensemble)",
      riskProfile: "Orta",
      summary: "Kıymetli maden ve endeks CFD'lerinde günlük trend takip topluluğu. Swap ve komisyon dâhil edilerek 2010–2026 döneminde ileriye yürüyen (walk-forward) testten geçti; Temmuz 2026'dan beri Model portföy olarak çalışıyor.",
      stats: [{ label: "İleriye dönük test başlangıcı" }, { label: "Backtest Sharpe" }, { label: "Backtest maks. düşüş" }],
    },
    {
      method: "Açılış aralığı kırılımı + saatlik Donchian",
      riskProfile: "Yüksek",
      summary: "Endeks CFD'lerinde 15 dakikalık açılış aralığı kırılımı ve kıymetli madenlerde 1 saatlik Donchian; NUUK SignalBridge üzerinden MT4'te gerçekleştirilir. Temmuz 2026'dan beri demoda; yalnızca 200 işlemlik kâğıt üstü (paper) eşiği geçildikten sonra canlıya alınacak.",
      stats: [{ label: "Durum", value: "Demo, kâğıt üstü eşik" }, { label: "Hedef lansman", value: "200 kâğıt üstü işlemden sonra" }, { label: "İşlem yeri", value: "Model portföy · MT4/MT5" }],
    },
  ],

  performance: [
    {
      "name": "GANN NUUK Trader AI — XAUUSD & XAGUSD",
      "source": "Model portföy · MT4 detaylı rapor, 3 Kas 2026",
      "updated": "2026-11-03",
      "stats": [
        {
          "label": "Dönem",
          "value": "2 Eyl – 3 Kas 2026 · 39 işlem günü",
          "tone": "neutral"
        },
        {
          "label": "Dönem getirisi",
          "value": "+%142,3",
          "tone": "up"
        },
        {
          "label": "Kâr faktörü",
          "value": "2,44",
          "tone": "neutral"
        },
        {
          "label": "Kazanma oranı",
          "value": "%73,3 (7.891 işlemde 5.784)",
          "tone": "neutral"
        },
        {
          "label": "Maks. düşüş",
          "value": "%13,61",
          "tone": "neutral"
        },
        {
          "label": "Yeşil / kırmızı gün",
          "value": "39 / 0",
          "tone": "neutral"
        }
      ]
    },
    {
      name: "Kişisel portföy",
      source: "Aracı kurum ekstresi",
      updated: "Aylık",
      stats: [
        {
          "label": "Başlangıç",
          "value": "2025"
        },
        {
          "label": "Enstrümanlar",
          "value": "Hisse, ETF, FX"
        },
        {
          "label": "Yaklaşım",
          "value": "Uzun vadeli çekirdek portföy"
        },
        {
          "label": "Raporlama",
          "value": "Aylık ekstre"
        }
      ],
    },
    {
      name: "Yönetilen strateji — GANN Algo",
      source: "MAM ekstresi",
      updated: "Aylık",
      stats: [
        {
          "label": "Başlangıç",
          "value": "2026"
        },
        {
          "label": "Hesap sayısı",
          "value": "300+"
        },
        {
          "label": "Yapı",
          "value": "MAM / PAMM"
        },
        {
          "label": "Performans ücreti",
          "value": "HWM üzeri %25"
        }
      ],
    },
    {
      "name": "NUUK Trend Ensemble — walk-forward backtest",
      "chartLabel": "yıllık +%10,9, backtest",
      "source": "Backtest 2010–2026, swap ve komisyon dahil",
      "updated": "2026-07",
      "stats": [
        {
          "label": "Net getiri, test dönemi",
          "value": "+10.9%"
        },
        {
          "label": "Maksimum düşüş (drawdown)",
          "value": "6.7%"
        },
        {
          "label": "Sharpe oranı",
          "value": "1.36"
        },
        {
          "label": "Kâğıt işlem başlangıcı",
          "value": "2026-07"
        }
      ]
    },
  ],
  funnel: {
    hero: {
      kicker: "NUUK AI Trading her işlem günü açık kayıtla",
      title: "Yapay zekâ sistemlerimiz önce kendi sermayemizle işlem yapar",
      lead: "Disiplin, telemetri ve kural. NUUK AI Trading'i WhatsApp grubumuzda izleyin, sonuçları kendi gözünüzle görün, sonra yolunuzu seçin.",
      primary: "WhatsApp grubumuza katılın",
      secondary: "Kanıtı incele",
      carAlt: "NUUK renklerindeki Formula 1 aracı, karanlık stüdyoda",
      teleLabel: "Model portföy telemetrisi",
      tele: ["Dönem getirisi", "Kâr faktörü", "İsabet", "Maks. düşüş"],
      source: "Model portföy",
    },
    sectorsLabel: "Huni adımları",
    sectors: [
      { title: "Kanıt", desc: "Her rakamın kaynağı" },
      { title: "Önce izle", desc: "WhatsApp grubu" },
      { title: "Planını seç", desc: "59 $'dan yönetime" },
      { title: "Sorular", desc: "Param nerede durur?" },
      { title: "Başla", desc: "WhatsApp grubuna katıl" },
    ],
    proof: {
      eyebrow: "Sektör 1 · Kanıt",
      title: "Telemetri açık. Her rakamın kaynağı belli.",
      lead: "NUUK AI Trading'in ekstresi gün gün yayında. Komisyon ve swap düşülmüş, en büyük düşüş dahil.",
      board: "GANN NUUK Trader AI",
      desk: "XAUUSD & XAGUSD",
      pill: "Model portföy",
      kpis: [
        { label: "Dönem getirisi", note: "zaman ağırlıklı · {days} işlem günü" },
        { label: "Net K/Z", note: "maliyetler dahil" },
        { label: "İsabet", note: "{trades} işlemde {wins}" },
        { label: "Kâr faktörü", note: "brüt kâr ÷ brüt zarar" },
        { label: "Maks. düşüş", note: "dönem içi" },
      ],
      curveLabel: "Model portföyün gün gün birikimli getirisi",
      daysLabel: "{days} işlem günü: {green} yeşil, {red} kırmızı",
      daysMid: "Yeşil / kırmızı gün: {green} / {red}",
      journal: { label: "NUUK AI Trading günlüğünü aç" },
      fine: "Model portföy. Eğri, NUUK AI Trading günlüğündeki günlük kapanışlardan çizilir. Geçmiş performans gelecekteki sonuçların göstergesi değildir.",
    },
    free: {
      eyebrow: "Sektör 2 · Önce izle",
      title: "Karar vermeden önce pit duvarından izleyin",
      lead: "Grupta her işlem günü şunlar paylaşılır. Kart yok, form yok.",
      cards: [
        { tag: "Her sabah · 16:00", title: "Piyasa nabzı", body: "Altın, gümüş, majör pariteler ve DXY canlı fiyatla." },
        { tag: "Her sabah", title: "Ekonomik takvim", body: "Günün verileri, saatleri ve beklentileri tek kartta." },
        { tag: "Gün sonu", title: "NUUK AI Trading'in günü", body: "Model portföyün sonucu, kârda da zararda da." },
        { tag: "Seans kapanışı", title: "Seans notları", body: "Her seans kapanırken NUUK AI Trading'den kısa bir not." },
      ],
      group: "NUUK. | Groups (TR)",
      groupNote: "İstediğiniz zaman ayrılabilirsiniz",
      groupCta: "WhatsApp grubumuza katılın",
      extras: [
        { tag: "Tüm geçmiş", title: "Performans kaydı", body: "Her rakam kaynağı ve yöntemiyle" },
        { tag: "TradingView", title: "NUUK Göstergeler", body: "10 gösterge · tek seferlik lisans", href: "https://www.nuukquant.com/indicators/" },
      ],
    },
    plans: {
      eyebrow: "Sektör 3 · Planını seç",
      title: "Hazır olduğunuzda bir vites yukarı",
      lead: "İki yol var: göstergeler ya da portföy yönetimi. Hangisini seçerseniz seçin, sermayeniz sizin hesabınızda kalır.",
      items: [
        { name: "NUUK Göstergeler", for: "TradingView için 10 gösterge · tek seferlik lisans", price: "59–199 $", note: "10'lu paket 449 $", cta: "İncele", href: "https://www.nuukquant.com/indicators/" },
        { name: "Portföy yönetimi", for: "Kendi aracı kurum hesabınızda · yazılı risk mandası", price: "Görüşmeyle", note: "HWM üzeri %25", cta: "WhatsApp'tan bize yazın" },
      ],
    },
    faq: {
      eyebrow: "Sektör 4 · Sorular",
      title: "Akla gelen ilk sorular",
      items: [
        { q: "Param nerede durur?", a: "Her zaman kendi adınıza açtığınız aracı kurum hesabında. NUUK yalnızca işlem yetkisi alır; para hiçbir aşamada el değiştirmez." },
        { q: "Zararlı günler de paylaşılıyor mu?", a: "Evet. NUUK AI Trading günlüğü her işlem gününü sonucuyla yayınlar." },
        { q: "Bu bir yatırım tavsiyesi mi?", a: "Hayır. Paylaşılan her şey bilgilendirme amaçlıdır; kararı kendi kurallarınızla siz verirsiniz." },
      ],
    },
    finish: {
      eyebrow: "Sektör 5 · Başla",
      title: "İlk turu atın",
      body: "Gruba katılın, NUUK AI Trading'i birkaç hafta izleyin, sonra karar verin.",
      cta: "WhatsApp grubumuza katılın",
      sub: "Büyük portföy mü?",
      subCta: { label: "WhatsApp'tan bize yazın" },
      carAlt: "NUUK Formula 1 aracı, yandan",
    },
    sticky: "WhatsApp grubumuza katılın",
  },
};
