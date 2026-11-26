import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Handshake,
  HelpCircle,
  Lock,
  MessageCircle,
  Phone,
  Radio,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Store,
  Tractor,
  WifiOff,
} from "lucide-react";
import WalnutIQShowcase from "@/components/WalnutIQShowcase";
import { WALNUTIQ_SCREENS } from "@/data/walnutIQ";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/walnutIQ",
  title: "WalnutIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
  description:
    "Pınarlık tarafından ceviz üreticileri ve toptancılar için geliştirilen WalnutIQ mobil uygulaması: Kamera YZ ile ağaç ve yer cevizi sayımı, 12 aylık bakım takvimi, Tuya akıllı sensörler, %100 çevrimdışı çalışma ve B2B pazaryeri.",
  keywords: [
    "WalnutIQ",
    "ceviz sayım uygulaması",
    "yapay zeka ceviz verim tahmini",
    "ceviz bahçesi bakım takvimi",
    "Tuya akıllı tarım sensörü",
    "ceviz pazaryeri",
    "Chandler ceviz bakımı",
    "Pınarlık mobil uygulama",
  ],
  ogImage: "/images/walnutiq/gui-bahce-ozet.png",
  ogImageWidth: 860,
  ogImageHeight: 1780,
  ogImageAlt: "WalnutIQ Türkçe Mobil Uygulama Bahçe Özeti Ekranı",
});

const FEATURES = [
  {
    icon: Camera,
    color: "#2d6a4f",
    bg: "#e6f0e0",
    title: "Yapay Zeka Taç Sayımı & Verim Tahmini",
    description:
      "Telefon kameranızı ağacın Kuzey, Doğu, Güney ve Batı yönlerine tutun. Cihaz içi YZ yapraklar arasındaki cevizleri sayar, yaprak kapanma katsayısıyla çarparak ağaç başına toplam adet ve tahmini kg verimini çıkarır.",
  },
  {
    icon: Search,
    color: "#8c5a32",
    bg: "#fbf3ea",
    title: "Hasat Sonrası Yer Cevizi Tarayıcı",
    description:
      "Ağaç silkeleme sonrası kuru yaprak, çim ve toprak arasında kamufle olan cevizleri yüksek kontrastlı AR kutularıyla işaretler. Temiz kabuklu ve yeşil kabuğunda kalan cevizleri ayrı ayrı tespit eder.",
  },
  {
    icon: CalendarDays,
    color: "#1b4332",
    bg: "#d8f3dc",
    title: "12 Aylık Ceviz Bakım Takvimi & Rehber",
    description:
      "Budama, derin damla sulama (30–90 cm), NPK, Çinko (Zn) ve Bor (B) beslemesi, bakteriyel yanıklık önleme, kabuk çatlama takibi ve kış soğuklama (<7°C) saatlerini parselinizin yaşına göre planlar.",
  },
  {
    icon: Radio,
    color: "#0288d1",
    bg: "#e0f2fe",
    title: "Tuya Akıllı Sensör & 14 Günlük Hava",
    description:
      "30 cm kök bölgesi toprak nemi, toprak/hava sıcaklığı, güneş/UV şiddeti ve don uyarılarını anlık hedeflerle yan yana gösterir. 14 günlük zirai hava tahminiyle görev zamanlamasını otomatik uyarlar.",
  },
  {
    icon: WifiOff,
    color: "#b45309",
    bg: "#fef3c7",
    title: "%100 Çevrimdışı Saha Kullanımı",
    description:
      "Şebekenin çekmediği dağ ve yayla bahçelerinde yerel SQLite altyapısıyla kesintisiz çalışır. İnternet geldiğinde bulutla otomatik eşitlenir; 14 gün sonra eski önbellek dosyalarını otomatik temizler.",
  },
  {
    icon: Store,
    color: "#3e6b30",
    bg: "#e6f0e0",
    title: "B2B Ceviz Pazaryeri & Üretici Topluluğu",
    description:
      "Kalibre, iç dolgunluk ve nem değerleriyle doğrudan toptancıya mahsul ilanı açın. Üreticilere özel Satıcı Salonu, alıcılara özel Alıcı Salonu ve paylaşılabilir Ağaç Verim Kartları ile güvenle ticaret yapın.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Bahçe & Parsel Kurulumu",
    description:
      "Parsellerinizi, ceviz çeşidinizi (Chandler, Howard, Fernor vb.), dikim yılını ve toprak tipinizi girin; uygulama bakım takvimini ağacınızın yaşına göre otomatik kalibre etsin.",
  },
  {
    step: "02",
    title: "Günlük Bakım & Sensör Takibi",
    description:
      "En yakın sulama, gübreleme veya budama görevini ana ekranda görün. Canlı hava durumuna göre 'UYGUN' ya da 'BEKLET' tavsiyesi ve görsel Chandler bakım rehberiyle hatasız uygulayın.",
  },
  {
    step: "03",
    title: "Kamera YZ ile Tarama & Hasat",
    description:
      "Yazın 4 yönlü taç sayımıyla tahmini rekoltenizi ölçün, sonbahar silkelemesinde Yer Tarayıcıyı açarak toprak ve yaprak altında kalan tek bir cevizi bile bırakmayın.",
  },
  {
    step: "04",
    title: "Bulut Senkronu & B2B Ticaret",
    description:
      "Saha kayıtlarınız otomatik olarak walnut.pinarlik.com web portalına yedeklenir. Hazır hasadınızı YZ doğrulamalı kalibre ve nem bilgileriyle doğrudan alıcılara sunun.",
  },
];

const WALNUTIQ_FAQ = [
  {
    q: "WalnutIQ internet olmayan ceviz bahçelerinde çalışır mı?",
    a: "Evet. WalnutIQ çevrimdışı öncelikli (offline-first) mimariyle tasarlanmıştır. Kamera YZ sayımı tamamen telefonun kendi işlemcisinde çalışır; ağaç taramaları, bakım kayıtları ve sensör notları yerel SQLite veritabanına kaydedilir ve internet bağlantısı bulunduğunda bulutla otomatik senkronize edilir.",
  },
  {
    q: "Kamera görüntüleri buluta yükleniyor mu, gizliliğim nasıl korunuyor?",
    a: "Yapay zeka ceviz sayımı ve yer tarama işlemleri cihaz içinde yerel olarak gerçekleştirilir. Fotoğraflar veya ağaç verim kartları yalnızca siz açıkça bulut yedeği almak ya da topluluk/pazaryeri kanalında paylaşmak istediğinizde aktarılır. Ayrıca uygulama içinden GDPR uyumlu veri dışa aktarma ve hesap silme desteği sunulur.",
  },
  {
    q: "Hangi ceviz çeşitleri ve bahçe ölçekleri için uygundur?",
    a: "Başta Chandler olmak üzere Howard, Hartley, Tulare, Fernor ve Serr gibi çeşitler için parsel bazlı ağaç yaşı ve verim takibi yapılabilir. Hem birkaç dönümlük aile bahçeleri hem de çok parselli ticari ceviz işletmeleri için uygundur.",
  },
  {
    q: "Tuya akıllı sensörleri olmadan da uygulamayı kullanabilir miyim?",
    a: "Elbette. Tuya toprak nemi ve hava istasyonu sensörleri isteğe bağlıdır. Donanım sensörünüz olmasa bile konumunuza bağlı canlı zirai hava durumu ve 14 günlük yağış/don tahmini entegrasyonu ile sulama ve ilaçlama önerileri otomatik çalışmaya devam eder.",
  },
  {
    q: "Mobil uygulama ile walnut.pinarlik.com web portalı nasıl birlikte çalışır?",
    a: "Mobil uygulama ve walnut.pinarlik.com aynı gerçek zamanlı bulut altyapısını paylaşır. Bahçede telefonunuzla yaptığınız ağaç taramalarını, bakım görevlerini ve pazar ilanlarını web portalı üzerinden büyük ekranda inceleyebilir ve yönetebilirsiniz.",
  },
];

export default function WalnutIQPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/walnutIQ#software`,
    name: "WalnutIQ: Ceviz Bakımı ve YZ Sayım",
    softwareVersion: "1.0.0",
    operatingSystem: "Android, iOS, Web",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Tarım ve Bahçe Yönetimi",
    inLanguage: "tr-TR",
    url: `${SITE_URL}/walnutIQ`,
    sameAs: "https://walnut.pinarlik.com",
    description:
      "Ceviz üreticileri için yapay zeka kamera sayımı, hasat yer cevizi tarayıcı, 12 aylık bakım takvimi, Tuya akıllı sensör takibi ve B2B pazaryeri uygulaması.",
    featureList: FEATURES.map((f) => f.title),
    screenshot: WALNUTIQ_SCREENS.map((s) => toAbsoluteUrl(s.image)),
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
  };

  const webPageSchema = buildWebPageJsonLd({
    path: "/walnutIQ",
    name: "WalnutIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
    description:
      "Android, iOS ve web için geliştirilen WalnutIQ ceviz bahçesi yönetim ve yapay zeka verim sayım uygulaması tanıtım sayfası.",
    mainEntityId: `${SITE_URL}/walnutIQ#software`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "WalnutIQ Mobil Uygulaması", path: "/walnutIQ" },
  ]);

  const faqSchema = buildFaqJsonLd(
    WALNUTIQ_FAQ.map((item) => ({ question: item.q, answer: item.a }))
  );

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Bahçede 4 Adımda WalnutIQ Nasıl Kullanılır?",
    description:
      "Parsel kurulumundan günlük bakım takibine, kamera YZ sayımından B2B ticaretine WalnutIQ kullanım adımları.",
    step: WORKFLOW_STEPS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.description,
    })),
  };

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* 1. Hero Section */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #08170e 0%, #1b4332 52%, #294a1f 100%)",
          color: "#ffffff",
          padding: "64px 0 74px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 82% 28%, rgba(107, 158, 88, 0.28) 0%, transparent 55%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: "44px",
              alignItems: "center",
            }}
          >
            {/* Left Copy */}
            <div>
              <div
                className="badge"
                style={{
                  backgroundColor: "rgba(207, 227, 196, 0.16)",
                  color: "#dcead5",
                  border: "1px solid rgba(207, 227, 196, 0.32)",
                  marginBottom: "18px",
                }}
              >
                <Smartphone size={14} />
                <span>Pınarlık Tarım Teknolojisi • Android &amp; iOS</span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.1rem, 4.2vw, 3.25rem)",
                  color: "#ffffff",
                  lineHeight: 1.15,
                  marginBottom: "18px",
                }}
              >
                WalnutIQ: Yapay Zeka Destekli{" "}
                <span style={{ color: "#cfe3c4" }}>Ceviz Bahçesi</span> ve Verim
                Sayım Uygulaması
              </h1>

              <p
                style={{
                  color: "#d8e6dc",
                  fontSize: "1.06rem",
                  lineHeight: 1.75,
                  marginBottom: "28px",
                  maxWidth: "600px",
                }}
              >
                Denizli Pınarlık ceviz bahçelerindeki gerçek saha deneyimiyle
                geliştirilen <strong>WalnutIQ</strong>; kamerayla ağaç taç ve yer
                cevizi sayımını, 12 aylık akıllı bakım takvimini, Tuya toprak/hava
                sensörlerini ve doğrudan B2B ceviz pazaryerini cebinize getirir.
              </p>

              {/* Hero CTAs */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "28px",
                }}
              >
                <a href="#arayuz-galerisi" className="btn btn-gold">
                  <Sparkles size={17} />
                  <span>Türkçe Arayüzleri İncele</span>
                </a>
                <a
                  href="https://walnut.pinarlik.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-white"
                >
                  <span>Web Portalını Aç</span>
                  <ExternalLink size={16} />
                </a>
                <a
                  href="https://wa.me/905323739605?text=Merhaba,%20WalnutIQ%20mobil%20uygulamas%C4%B1%20hakk%C4%B1nda%20bilgi%20ve%20erken%20eri%C5%9Fim%20talep%20ediyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>Erken Erişim &amp; Bilgi</span>
                </a>
              </div>

              {/* 4 Quick KPI Pills */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "10px",
                }}
              >
                {[
                  { label: "4 Yönlü YZ Sayım", sub: "Taç & Yer Tarama" },
                  { label: "%100 Çevrimdışı", sub: "SQLite + Bulut Yedek" },
                  { label: "12 Aylık Takvim", sub: "Yaşa & Havaya Uyumlu" },
                  { label: "Tuya IoT Uyumlu", sub: "Nem, UV & Don İzleme" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(207, 227, 196, 0.2)",
                      borderRadius: "14px",
                      padding: "11px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        color: "#faedcd",
                      }}
                    >
                      {kpi.label}
                    </div>
                    <div
                      style={{
                        fontSize: "0.78rem",
                        color: "#cbd5e1",
                        marginTop: "2px",
                      }}
                    >
                      {kpi.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Dual Phone Preview */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
                position: "relative",
                minHeight: "430px",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "clamp(165px, 23vw, 240px)",
                  aspectRatio: "430 / 890",
                  transform: "translateY(14px)",
                  filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.45))",
                }}
              >
                <Image
                  src="/images/walnutiq/gui-bahce-ozet.png"
                  alt="WalnutIQ Bahçe Özeti Ekranı"
                  fill
                  sizes="250px"
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>

              <div
                style={{
                  position: "relative",
                  width: "clamp(165px, 23vw, 240px)",
                  aspectRatio: "430 / 890",
                  transform: "translateY(-14px)",
                  filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.5))",
                }}
              >
                <Image
                  src="/images/walnutiq/gui-kamera-tac-sayim.png"
                  alt="WalnutIQ Kamera YZ Taç Sayımı Ekranı"
                  fill
                  sizes="250px"
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Turkish GUI Showcase */}
      <section
        id="arayuz-galerisi"
        className="section-padding"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge badge-primary">
              <Smartphone size={14} />
              <span>Türkçe Uygulama Arayüzü</span>
            </div>
            <h2 className="section-title">
              Güneş Işığında Okunabilen Akıllı Ceviz Bahçesi Deneyimi
            </h2>
            <p className="section-subtitle">
              Açık Ceviz Yeşili (Light Walnut Green) tasarım diliyle saha
              koşullarında göz yormayan WalnutIQ ekranlarını aşağıdan sekme
              seçerek veya görsellere tıklayarak yakından inceleyin.
            </p>
          </div>

          <WalnutIQShowcase />
        </div>
      </section>

      {/* 3. 6 Core Features */}
      <section
        className="section-padding"
        style={{ backgroundColor: "var(--bg-muted)" }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge badge-gold">
              <Sprout size={14} />
              <span>Temel Yetenekler</span>
            </div>
            <h2 className="section-title">
              Ceviz Yetiştiriciliğinin Her Aşaması Tek Uygulamada
            </h2>
            <p className="section-subtitle">
              İlkbahar budamasından sonbahar yer toplama ve toptan satışa kadar
              tüm süreci veriyle ve yapay zekayla yönetin.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {FEATURES.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="card-organic"
                  style={{ padding: "28px" }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "14px",
                      backgroundColor: feat.bg,
                      color: feat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "18px",
                    }}
                  >
                    <IconComp size={26} />
                  </div>
                  <h3
                    style={{
                      fontSize: "1.25rem",
                      color: "var(--primary-900)",
                      marginBottom: "10px",
                    }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.94rem",
                      lineHeight: 1.7,
                    }}
                  >
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 4-Step Orchard Workflow */}
      <section
        className="section-padding"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge badge-primary">
              <Tractor size={14} />
              <span>Adım Adım Kullanım</span>
            </div>
            <h2 className="section-title">Bahçede 4 Adımda WalnutIQ</h2>
            <p className="section-subtitle">
              Dakikalar içinde parselinizi tanımlayın, yıl boyu doğru zamanda doğru
              müdahaleyi yapın.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "22px",
            }}
          >
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="card-organic"
                style={{
                  padding: "26px",
                  background: "linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%)",
                  borderTop: "4px solid var(--primary-700)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "var(--primary-600)",
                    lineHeight: 1,
                    marginBottom: "12px",
                  }}
                >
                  {item.step}
                </div>
                <h3
                  style={{
                    fontSize: "1.18rem",
                    color: "var(--primary-900)",
                    marginBottom: "8px",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.92rem",
                    lineHeight: 1.65,
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Role Support: Growers & Wholesalers */}
      <section
        className="section-padding"
        style={{ backgroundColor: "var(--bg-main)" }}
      >
        <div className="container">
          <div className="section-header">
            <div className="badge badge-gold">
              <Handshake size={14} />
              <span>Çift Rol Mimarisi</span>
            </div>
            <h2 className="section-title">
              Üreticiler ve Toptancılar İçin Özel Çalışma Alanları
            </h2>
            <p className="section-subtitle">
              WalnutIQ hesabınızı seçiminize göre Bahçe Üreticisi, Toptancı Alıcı
              Masası veya her ikisini birden yöneten Çift Rol modunda kullanın.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "28px",
            }}
          >
            {/* Growers */}
            <div
              className="card-organic"
              style={{
                padding: "32px",
                border: "2px solid rgba(45, 106, 79, 0.25)",
                background: "linear-gradient(180deg, #ffffff 0%, #f4f8f1 100%)",
              }}
            >
              <div className="badge badge-primary" style={{ marginBottom: "14px" }}>
                <Sprout size={14} />
                <span>Ceviz Üreticileri &amp; Bahçe Sahipleri</span>
              </div>
              <h3
                style={{
                  fontSize: "1.45rem",
                  color: "var(--primary-900)",
                  marginBottom: "12px",
                }}
              >
                Bahçe Yönetimi, YZ Sayım ve Doğrudan Satış
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                Ağaç sayımı, bakım planı, sensör alarmı ve mahsul ilanı araçları
                tamamen üreticinin saha hızına göre sadeleştirilmiştir.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Parsel bazlı ağaç sayısı, çeşit ve tahmini rekolte kaydı",
                  "4 yönlü taç sayımı ve hasat sonrası yer cevizi tarayıcı",
                  "Satıcılar Salonunda diğer üreticilerle bakım ve verim paylaşımı",
                  "Kalibre, nem ve kırım test fotoğraflarıyla toptan ilan açma",
                ].map((line, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "flex-start", gap: "9px", fontSize: "0.92rem" }}
                  >
                    <CheckCircle2 size={17} color="var(--primary-600)" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Wholesalers */}
            <div
              className="card-organic"
              style={{
                padding: "32px",
                border: "2px solid rgba(201, 138, 44, 0.3)",
                background: "linear-gradient(180deg, #ffffff 0%, #fffaf2 100%)",
              }}
            >
              <div className="badge badge-gold" style={{ marginBottom: "14px" }}>
                <Store size={14} />
                <span>Toptancılar &amp; Alıcı Masası</span>
              </div>
              <h3
                style={{
                  fontSize: "1.45rem",
                  color: "var(--primary-900)",
                  marginBottom: "12px",
                }}
              >
                Bölgesel Arz Takibi &amp; Şeffaf Tedarik
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                Sadece alım yapan toptancılar için bahçe sensör kalabalığı
                gizlenir; Alıcı Masası, Aktif Alım Talepleri ve Bölgesel Piyasa
                Nabzı öne çıkar.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                  "Chandler, Howard ve diğer çeşitlerde bölgesel tonaj ve fiyat aralığı",
                  "Alım talebi oluşturma ve 'Nasıl Çalışırız' şeffaflık profili",
                  "Kabuklu ve kelebek iç ceviz lotlarında kırım ve nem kontrolü",
                  "Alıcılar Salonunda lojistik ve piyasa değerlendirmeleri",
                ].map((line, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "flex-start", gap: "9px", fontSize: "0.92rem" }}
                  >
                    <CheckCircle2 size={17} color="var(--accent-gold)" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Technology & Privacy Strip */}
      <section
        className="section-padding"
        style={{
          backgroundColor: "var(--primary-900)",
          color: "#ffffff",
        }}
      >
        <div className="container">
          <div className="section-header" style={{ marginBottom: "40px" }}>
            <div className="badge badge-gold">
              <ShieldCheck size={14} />
              <span>Teknoloji &amp; Veri Güvenliği</span>
            </div>
            <h2 className="section-title" style={{ color: "#ffffff" }}>
              Sahada Güvenilir, Veride Şeffaf Mimari
            </h2>
            <p className="section-subtitle" style={{ color: "#cbd5e1" }}>
              Modern mobil ve bulut altyapısı, üreticinin verisini koruyacak
              şekilde tasarlanmıştır.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              {
                icon: Smartphone,
                title: "Android & iOS Uyumlu",
                desc: "React Native ve Expo altyapısıyla hem Android hem iOS cihazlarda yüksek akıcılık.",
              },
              {
                icon: Cpu,
                title: "Cihaz İçi Kamera YZ",
                desc: "Kamera kareleri telefon üzerinde analiz edilir; internet harcamadan anlık sayım yapar.",
              },
              {
                icon: Lock,
                title: "14 Günlük Akıllı Temizlik",
                desc: "Buluta yedeklenen eski tarama önbellekleri 14 gün sonra telefon hafızasından otomatik silinir.",
              },
              {
                icon: Sparkles,
                title: "walnut.pinarlik.com Portalı",
                desc: "Mobil uygulamadaki ağaç, bakım ve ticaret verileriyle tam senkronize web yönetim portalı.",
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: "18px",
                    padding: "24px",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(207, 227, 196, 0.16)",
                      color: "#cfe3c4",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "14px",
                    }}
                  >
                    <IconComp size={22} />
                  </div>
                  <h3
                    style={{
                      fontSize: "1.12rem",
                      color: "#ffffff",
                      marginBottom: "8px",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "#cbd5e1",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section
        className="section-padding"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container" style={{ maxWidth: "900px" }}>
          <div className="section-header">
            <div className="badge badge-primary">
              <HelpCircle size={14} />
              <span>Sıkça Sorulan Sorular</span>
            </div>
            <h2 className="section-title">WalnutIQ Hakkında Merak Edilenler</h2>
            <p className="section-subtitle">
              Mobil uygulama kullanımı, çevrimdışı çalışma ve web portalı hakkında
              en sık sorulan sorular.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {WALNUTIQ_FAQ.map((item) => (
              <div
                key={item.q}
                className="card-organic"
                style={{ padding: "22px 24px" }}
              >
                <h3
                  style={{
                    fontSize: "1.12rem",
                    color: "var(--primary-900)",
                    marginBottom: "8px",
                  }}
                >
                  {item.q}
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                  }}
                >
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom CTA Banner */}
      <section
        className="section-padding"
        style={{
          backgroundColor: "var(--bg-muted)",
          borderTop: "1px solid var(--border-light)",
        }}
      >
        <div className="container">
          <div
            className="card-organic"
            style={{
              padding: "clamp(28px, 5vw, 52px)",
              background:
                "linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)",
              color: "#ffffff",
              textAlign: "center",
              border: "none",
            }}
          >
            <div className="badge badge-gold" style={{ marginBottom: "16px" }}>
              <Sparkles size={14} />
              <span>Pınarlık Ceviz Ekosistemi</span>
            </div>

            <h2
              style={{
                fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                color: "#ffffff",
                marginBottom: "14px",
              }}
            >
              WalnutIQ ile Bahçenizi Veriye Dayalı Yönetin
            </h2>

            <p
              style={{
                color: "#d8f3dc",
                fontSize: "1.02rem",
                lineHeight: 1.7,
                maxWidth: "680px",
                margin: "0 auto 28px auto",
              }}
            >
              Uygulama hakkında demo talep etmek, sensör entegrasyonu sormak veya
              Pınarlık&apos;ın yeni sezon doğal ceviz mahsullerini incelemek için
              bizimle hemen iletişime geçebilirsiniz.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <a
                href="https://walnut.pinarlik.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <span>walnut.pinarlik.com Portalı</span>
                <ExternalLink size={16} />
              </a>
              <a href="tel:05323739605" className="btn btn-white">
                <Phone size={16} />
                <span>0532 373 96 05</span>
              </a>
              <a
                href="https://wa.me/905323739605?text=Merhaba,%20WalnutIQ%20uygulamas%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} />
                <span>WhatsApp İletişim</span>
              </a>
              <Link
                href="/urunler"
                className="btn"
                style={{
                  border: "1.5px solid rgba(255,255,255,0.45)",
                  color: "#ffffff",
                  backgroundColor: "rgba(255,255,255,0.08)",
                }}
              >
                <span>Pınarlık Cevizlerini Gör</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
