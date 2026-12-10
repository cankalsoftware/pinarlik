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
import CevizIQShowcase from "@/components/CevizIQShowcase";
import { CEVIZIQ_SCREENS } from "@/data/cevizIQ";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/data/site";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  toAbsoluteUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/CevizIQ",
  title: "CevizIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
  description:
    "Pınarlık tarafından ceviz üreticileri ve toptancılar için geliştirilen CevizIQ mobil uygulaması: Yapay zeka kamera ile ağaç ve yer cevizi sayımı, 12 aylık bakım takvimi, akıllı bahçe sensörleri, %100 çevrimdışı çalışma ve üreticiden satıcıya ceviz pazaryeri.",
  keywords: [
    "CevizIQ",
    "ceviz sayım uygulaması",
    "yapay zeka ceviz verim tahmini",
    "ceviz bahçesi bakım takvimi",
    "akıllı tarım sensörü",
    "ceviz pazaryeri",
    "Chandler ceviz bakımı",
    "Pınarlık mobil uygulama",
  ],
  ogImage: "/images/ceviziq/gui-bahce-ozet.png",
  ogImageWidth: 860,
  ogImageHeight: 1780,
  ogImageAlt: "CevizIQ Mobil Uygulama Bahçe Özeti Ekranı",
});

const FEATURES = [
  {
    icon: Camera,
    color: "#2d6a4f",
    bg: "#e6f0e0",
    title: "Yapay Zeka Taç Sayımı & Verim Tahmini",
    description:
      "Telefon kameranızı ağacın Kuzey, Doğu, Güney ve Batı yönlerine tutun. Yapay zeka yapraklar arasındaki cevizleri telefonunuzda sayar, yaprak kapanma payını hesaplayarak ağaç başına toplam adet ve tahmini kg verimini çıkarır.",
  },
  {
    icon: Search,
    color: "#8c5a32",
    bg: "#fbf3ea",
    title: "Hasat Sonrası Yer Cevizi Tarayıcı",
    description:
      "Ağaç silkeleme sonrası kuru yaprak, çim ve toprak arasında gizlenen cevizleri ekran üzerinde parlak çerçevelerle işaretler. Temiz kabuklu ve yeşil kabuğunda kalan cevizleri ayrı ayrı tespit eder.",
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
    title: "Akıllı Bahçe Sensörleri & 14 Günlük Hava",
    description:
      "30 cm kök bölgesi toprak nemi, toprak/hava sıcaklığı, güneş şiddeti ve don uyarılarını anlık hedeflerle yan yana gösterir. 14 günlük zirai hava tahminiyle görev zamanlamasını otomatik uyarlar.",
  },
  {
    icon: WifiOff,
    color: "#b45309",
    bg: "#fef3c7",
    title: "%100 Çevrimdışı Saha Kullanımı",
    description:
      "Şebekenin çekmediği dağ ve yayla bahçelerinde internet olmadan da kesintisiz çalışır. Bağlantı geldiğinde kayıtlarınız otomatik olarak yedeklenir; eski geçici dosyalar 14 gün sonra telefon hafızasından otomatik temizlenir.",
  },
  {
    icon: Store,
    color: "#3e6b30",
    bg: "#e6f0e0",
    title: "Üreticiden Satıcıya Ceviz Pazaryeri & Üretici Topluluğu",
    description:
      "Kalibre, iç dolgunluk ve nem değerleriyle doğrudan toptancıya mahsul ilanı açın. Üreticilere özel Satıcı Salonu, alıcılara özel Alıcı Salonu ve paylaşılabilir Ağaç Verim Kartları ile güvenle ticaret yapın.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Bahçe & Parsel Kurulumu",
    description:
      "Parsellerinizi, ceviz çeşidinizi (Chandler, Howard, Fernor vb.), dikim yılını ve toprak tipinizi girin; uygulama bakım takvimini ağacınızın yaşına göre otomatik ayarlasın.",
  },
  {
    step: "02",
    title: "Günlük Bakım & Sensör Takibi",
    description:
      "En yakın sulama, gübreleme veya budama görevini ana ekranda görün. Canlı hava durumuna göre 'UYGUN' ya da 'BEKLET' tavsiyesi ve görsel Chandler bakım rehberiyle hatasız uygulayın.",
  },
  {
    step: "03",
    title: "Yapay Zeka ile Tarama & Hasat",
    description:
      "Yazın 4 yönlü taç sayımıyla tahmini rekoltenizi ölçün, sonbahar silkelemesinde Yer Tarayıcıyı açarak toprak ve yaprak altında kalan tek bir cevizi bile bırakmayın.",
  },
  {
    step: "04",
    title: "Otomatik Yedekleme & Üreticiden Satıcıya Ticaret",
    description:
      "Bahçede aldığınız tüm kayıtlar internet bağlantısı geldiğinde otomatik olarak güvenle yedeklenir. Hazır hasadınızı yapay zeka destekli kalibre ve nem bilgileriyle doğrudan alıcılara sunun.",
  },
];

const USER_PERSONAS = [
  {
    icon: Sprout,
    tag: "Başlangıç",
    color: "#2d6a4f",
    bg: "#e6f0e0",
    title: "Yeni Başlayan Üreticiler",
    description:
      "İlk kez ceviz bahçesi kuranlar için sulama, budama ve gübreleme adımlarını resimli rehberlerle kolayca gösterir.",
  },
  {
    icon: CalendarDays,
    tag: "Orta Seviye",
    color: "#1b4332",
    bg: "#d8f3dc",
    title: "Gelişen & Orta Ölçekli Yetiştiriciler",
    description:
      "Mevcut bahçesinde verimi artırmak isteyen üreticiler için hava durumuna uyumlu bakım planı ve yapay zeka ile rekolte takibi sunar.",
  },
  {
    icon: Store,
    tag: "Uzman & Toptancı",
    color: "#8c5a32",
    bg: "#fbf3ea",
    title: "Uzman Üreticiler & Toptancılar",
    description:
      "Çok parselli profesyonel bahçeler ve toptan alıcılar için parsel verim kıyaslaması, sensör takibi ve üreticiden satıcıya doğrudan ticaret imkanı sağlar.",
  },
];

const CEVIZIQ_FAQ = [
  {
    q: "CevizIQ internet olmayan ceviz bahçelerinde çalışır mı?",
    a: "Evet. CevizIQ internet çekmeyen bahçeler düşünülerek tasarlanmıştır. Kamera ile yapay zeka ceviz sayımı tamamen telefonunuzda çalışır; ağaç taramaları, bakım kayıtları ve sensör notları cihazınıza kaydedilir ve internet bağlantısı bulunduğunda otomatik olarak yedeklenir.",
  },
  {
    q: "Kamera görüntüleri buluta yükleniyor mu, gizliliğim nasıl korunuyor?",
    a: "Yapay zeka ceviz sayımı ve yer tarama işlemleri doğrudan telefonunuzda gerçekleştirilir. Fotoğraflar veya ağaç verim kartları yalnızca siz açıkça yedek almak ya da topluluk ve pazaryeri bölümünde paylaşmak istediğinizde aktarılır. Ayrıca uygulama içinden dilediğiniz zaman verilerinizi dışa aktarabilir veya hesabınızı silebilirsiniz.",
  },
  {
    q: "Hangi ceviz çeşitleri ve bahçe ölçekleri için uygundur?",
    a: "Başta Chandler olmak üzere Howard, Hartley, Tulare, Fernor ve Serr gibi çeşitler için parsel bazlı ağaç yaşı ve verim takibi yapılabilir. Hem birkaç dönümlük aile bahçeleri hem de çok parselli ticari ceviz işletmeleri için uygundur.",
  },
  {
    q: "Akıllı bahçe sensörleri olmadan da uygulamayı kullanabilir miyim?",
    a: "Elbette. Toprak nemi ve hava istasyonu sensörleri isteğe bağlıdır. Sensörünüz olmasa bile konumunuza göre canlı zirai hava durumu ve 14 günlük yağış/don tahmini sayesinde sulama ve ilaçlama önerileri otomatik çalışmaya devam eder.",
  },
];

export default function CevizIQPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/CevizIQ#software`,
    name: "CevizIQ: Ceviz Bakımı ve Yapay Zeka Sayımı",
    softwareVersion: "1.0.0",
    operatingSystem: "Android, iOS",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Tarım ve Bahçe Yönetimi",
    inLanguage: "tr-TR",
    url: `${SITE_URL}/CevizIQ`,
    description:
      "Ceviz üreticileri için yapay zeka kamera sayımı, hasat yer cevizi tarayıcı, 12 aylık bakım takvimi, akıllı sensör takibi ve üreticiden satıcıya ceviz pazaryeri uygulaması.",
    featureList: FEATURES.map((f) => f.title),
    screenshot: CEVIZIQ_SCREENS.map((s) => toAbsoluteUrl(s.image)),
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
    path: "/CevizIQ",
    name: "CevizIQ Mobil Uygulaması | Yapay Zeka Ceviz Sayımı & Bahçe Bakımı",
    description:
      "Android ve iOS için geliştirilen CevizIQ ceviz bahçesi yönetim ve yapay zeka verim sayım uygulaması tanıtım sayfası.",
    mainEntityId: `${SITE_URL}/CevizIQ#software`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "CevizIQ Mobil Uygulaması", path: "/CevizIQ" },
  ]);

  const faqSchema = buildFaqJsonLd([
    {
      question: "CevizIQ kimler için uygundur?",
      answer:
        "CevizIQ her seviyeden ceviz üreticisi ve toptancı için tasarlanmıştır: Yeni başlayan üreticilere resimli bakım rehberleriyle adım adım yol gösterir; orta ölçekli yetiştiricilere hava durumuna uyumlu bakım planı ve yapay zeka verim takibi sunar; uzman üreticiler ve toptancılar için çok parselli yönetim, akıllı sensör takibi ve üreticiden satıcıya doğrudan ticaret imkanı sağlar.",
    },
    ...CEVIZIQ_FAQ.map((item) => ({ question: item.q, answer: item.a })),
  ]);

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Bahçede 4 Adımda CevizIQ Nasıl Kullanılır?",
    description:
      "Parsel kurulumundan günlük bakım takibine, yapay zeka kamera sayımından üreticiden satıcıya ticarete CevizIQ kullanım adımları.",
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
                CevizIQ: Yapay Zeka Destekli{" "}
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
                geliştirilen <strong>CevizIQ</strong>; kamerayla ağaç taç ve yer
                cevizi sayımını, 12 aylık akıllı bakım takvimini, toprak/hava
                sensörlerini ve doğrudan üreticiden satıcıya ceviz pazaryerini
                cebinize getirir.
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
                  <span>Uygulama Detayları</span>
                </a>
                <a
                  href={buildWhatsAppUrl("Merhaba, CevizIQ mobil uygulaması hakkında bilgi ve erken erişim talep ediyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>Erken Erişim &amp; Bilgi</span>
                </a>
              </div>

              {/* Quick KPI Pills */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "10px",
                }}
              >
                {[
                  { label: "4 Yönlü Yapay Zeka", sub: "Taç & Yer Tarama" },
                  { label: "%100 Çevrimdışı", sub: "İnternetsiz Kullanım & Yedek" },
                  { label: "12 Aylık Takvim", sub: "Yaşa & Havaya Uyumlu" },
                  { label: "Akıllı Sensör Desteği", sub: "Nem, Güneş & Don İzleme" },
                  { label: "Her Seviyeye Rehber", sub: "Başlangıçtan Uzmana Adım Adım" },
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
                  src="/images/ceviziq/gui-bahce-ozet.png"
                  alt="CevizIQ Bahçe Özeti Ekranı"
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
                  src="/images/ceviziq/gui-kamera-tac-sayim.png"
                  alt="CevizIQ Yapay Zeka Taç Sayımı Ekranı"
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
              <span>Uygulama Detayları</span>
            </div>
            <h2 className="section-title">
              Güneş Işığında Okunabilen Akıllı Ceviz Bahçesi Deneyimi
            </h2>
            <p className="section-subtitle">
              Açık Ceviz Yeşili tasarım diliyle saha koşullarında göz yormayan
              CevizIQ ekranlarını aşağıdan sekme seçerek veya görsellere
              tıklayarak yakından inceleyin.
            </p>
          </div>

          <CevizIQShowcase />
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
            <h2 className="section-title">Bahçede 4 Adımda CevizIQ</h2>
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
              <span>Üretici &amp; Toptancı Modu</span>
            </div>
            <h2 className="section-title">
              Üreticiler ve Toptancılar İçin Özel Çalışma Alanları
            </h2>
            <p className="section-subtitle">
              CevizIQ hesabınızı seçiminize göre Bahçe Üreticisi, Toptancı Alıcı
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
                Bahçe Yönetimi, Yapay Zeka Sayımı ve Doğrudan Satış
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

      {/* 6. Trust & Privacy Strip */}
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
              <span>Güvenilirlik &amp; Veri Gizliliği</span>
            </div>
            <h2 className="section-title" style={{ color: "#ffffff" }}>
              Sahada Güvenilir, Veride Şeffaf Kullanım
            </h2>
            <p className="section-subtitle" style={{ color: "#cbd5e1" }}>
              Uygulamamız, üreticinin emeğini ve bahçe verilerini koruyacak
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
                desc: "Hem Android hem iPhone telefonlarda hızlı, sade ve akıcı kullanım sunar.",
              },
              {
                icon: Cpu,
                title: "Telefon Üzerinde Hızlı Sayım",
                desc: "Kamera görüntüleri doğrudan telefonunuzda işlenir; internet harcamadan anlık ceviz sayımı yapar.",
              },
              {
                icon: Lock,
                title: "14 Günlük Akıllı Hafıza Temizliği",
                desc: "Yedeklenen eski tarama dosyaları 14 gün sonra telefon hafızasından otomatik olarak temizlenir.",
              },
              {
                icon: Sparkles,
                title: "Tam Veri Kontrolü & Gizlilik",
                desc: "Bahçe fotoğraflarınız ve verileriniz yalnızca sizin izninizle paylaşılır; dilediğiniz zaman dışa aktarabilir veya silebilirsiniz.",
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
            <h2 className="section-title">CevizIQ Hakkında Merak Edilenler</h2>
            <p className="section-subtitle">
              Mobil uygulama kullanımı, çevrimdışı çalışma ve bahçe takibi
              hakkında en sık sorulan sorular.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div
              id="kimler-icin"
              className="card-organic"
              style={{
                padding: "24px",
                border: "1.5px solid rgba(45, 106, 79, 0.22)",
                background: "linear-gradient(180deg, #ffffff 0%, #f8fbf7 100%)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.12rem",
                  color: "var(--primary-900)",
                  marginBottom: "8px",
                }}
              >
                CevizIQ kimler için uygundur?
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.95rem",
                  lineHeight: 1.7,
                }}
              >
                İster ilk fidanlarınızı yeni dikmiş olun, ister yıllardır büyük
                bahçeler yönetin veya toptan alım yapın — CevizIQ her adımda
                yanınızdaki rehberdir.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "12px",
                  marginTop: "16px",
                }}
              >
                {USER_PERSONAS.map((persona) => {
                  const IconComp = persona.icon;
                  return (
                    <div
                      key={persona.title}
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid var(--border-light)",
                        borderRadius: "14px",
                        padding: "16px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          marginBottom: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "10px",
                            backgroundColor: persona.bg,
                            color: persona.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <IconComp size={17} />
                        </div>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: persona.color,
                            backgroundColor: persona.bg,
                            padding: "3px 10px",
                            borderRadius: "9999px",
                          }}
                        >
                          {persona.tag}
                        </span>
                      </div>

                      <h4
                        style={{
                          fontSize: "0.98rem",
                          fontWeight: 700,
                          color: "var(--primary-900)",
                          marginBottom: "6px",
                        }}
                      >
                        {persona.title}
                      </h4>
                      <p
                        style={{
                          fontSize: "0.87rem",
                          color: "var(--text-muted)",
                          lineHeight: 1.6,
                        }}
                      >
                        {persona.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {CEVIZIQ_FAQ.map((item) => (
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
              CevizIQ ile Bahçenizi Veriye Dayalı Yönetin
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
              Uygulama hakkında bilgi almak, bahçeniz için deneme talep etmek
              veya Pınarlık&apos;ın yeni sezon doğal ceviz mahsullerini
              incelemek için bizimle hemen iletişime geçebilirsiniz.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              <a href={SITE_CONTACT.phoneHref} className="btn btn-white">
                <Phone size={16} />
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl("Merhaba, CevizIQ uygulaması hakkında bilgi almak istiyorum.")}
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
