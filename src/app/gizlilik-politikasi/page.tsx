/**
 * Content: Turkish KVKK, Privacy, and Cookie Policy page disclosing transient SMTP inquiry handling, GA4/AdSense consent, Instagram links, and user rights.
 * Functions: PrivacyPolicyPage()
 */
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin, Cookie, FileText, Users } from "lucide-react";
import { CookiePreferencesButton } from "@/components/CookieConsentBanner";
import { INSTAGRAM_PROFILE_URL } from "@/data/instagram";
import { SITE_CONTACT } from "@/data/site";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gizlilik-politikasi",
  title: "Gizlilik, KVKK ve Çerez Politikası",
  description:
    "Pınarlık Doğal Gıda Ürünleri kişisel verilerin korunması (6698 sayılı KVKK), iletişim formu işleme ilkeleri, Google Analytics, Google AdSense çerez tercihleri ve ziyaretçi hakları bilgilendirmesi.",
  keywords: [
    "pınarlık gizlilik politikası",
    "pınarlık kvkk",
    "çerez politikası",
    "kişisel verilerin korunması",
  ],
});

const sectionCardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid var(--border-light)",
  borderRadius: "16px",
  padding: "28px",
  boxShadow: "0 4px 16px rgba(27, 67, 50, 0.05)",
};

export default function PrivacyPolicyPage() {
  const webPageSchema = buildWebPageJsonLd({
    path: "/gizlilik-politikasi",
    name: "Gizlilik, KVKK ve Çerez Politikası | Pınarlık Doğal Gıda Ürünleri",
    description:
      "6698 sayılı KVKK kapsamında veri sorumlusu bilgileri, iletişim formu verilerinin korunması ve çerez tercihleri.",
    mainEntityId: `${SITE_URL}/#organization`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Gizlilik ve Çerez Politikası", path: "/gizlilik-politikasi" },
  ]);

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      {/* Header Banner */}
      <section
        style={{
          backgroundColor: "var(--primary-900)",
          color: "#ffffff",
          padding: "56px 0",
        }}
      >
        <div className="container" style={{ maxWidth: "820px", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "999px",
              backgroundColor: "rgba(216, 243, 220, 0.14)",
              color: "#d8f3dc",
              fontSize: "0.84rem",
              fontWeight: 600,
              marginBottom: "16px",
            }}
          >
            <ShieldCheck size={16} aria-hidden="true" />
            <span>6698 Sayılı KVKK Aydınlatma Metni</span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
              lineHeight: 1.2,
              marginBottom: "14px",
              color: "#ffffff",
            }}
          >
            Gizlilik, KVKK ve Çerez Politikası
          </h1>
          <p style={{ color: "#e2e8f0", fontSize: "1.02rem", lineHeight: 1.65, marginBottom: "14px" }}>
            Pınarlık Doğal Gıda Ürünleri olarak ziyaretçilerimizin gizliliğine ve
            kişisel verilerinin güvenliğine önem veriyoruz. Son güncelleme:{" "}
            <strong>29 Aralık 2026</strong>.
          </p>
          <Link
            href="/privacy-policy"
            style={{
              display: "inline-block",
              color: "#faedcd",
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            UK &amp; International Visitors: English Privacy &amp; Cookie Policy
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div
          className="container"
          style={{
            maxWidth: "860px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* 1. Veri Sorumlusu */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Users size={20} aria-hidden="true" />
              <span>1. Veri Sorumlusu</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "14px" }}>
              6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu{" "}
              <strong>Pınarlık Doğal Gıda Ürünleri</strong>&apos;dir.
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                color: "var(--text-main)",
                fontSize: "0.95rem",
              }}
            >
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MapPin size={16} aria-hidden="true" color="#2d6a4f" />
                <span>{SITE_CONTACT.address.fullDisplay}</span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Phone size={16} aria-hidden="true" color="#2d6a4f" />
                <a
                  href={SITE_CONTACT.phoneHref}
                  style={{ color: "var(--primary-800)", fontWeight: 600 }}
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Mail size={16} aria-hidden="true" color="#2d6a4f" />
                <a
                  href={SITE_CONTACT.emailHref}
                  style={{ color: "var(--primary-800)", fontWeight: 600 }}
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
            </ul>
          </article>

          {/* 2. İletişim Formu & CevizIQ Bildirim Listesi */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <FileText size={20} aria-hidden="true" />
              <span>2. Hangi Bilgileri Nasıl İşliyoruz?</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              Web sitemizde kullanıcı hesabı veya üyelik sistemi bulunmamaktadır.{" "}
              <Link
                href="/iletisim"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                İletişim ve Sipariş Formu
              </Link>{" "}
              veya{" "}
              <Link
                href="/CevizIQ"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                CevizIQ
              </Link>{" "}
              yayın bildirim listesi üzerinden paylaştığınız ad, telefon, e-posta ve
              mesaj bilgileri yalnızca talebinize yanıt verebilmek amacıyla şifreli
              e-posta bağlantısıyla tarafımıza iletilir. Bu bilgiler web sitemizde ayrı
              bir müşteri veritabanında saklanmaz ve sistem hata kayıtlarına yazılmaz.
            </p>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              Bilgileriniz hiçbir şekilde üçüncü kişi veya reklam ağlarına satılmaz.
              Sipariş ve bilgilendirme görüşmeleri doğrudan telefon veya WhatsApp
              üzerinden yürütülür.
            </p>
          </article>

          {/* 3. Çerezler, Google Analytics ve Google AdSense */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Cookie size={20} aria-hidden="true" />
              <span>3. Çerezler, Google Analytics ve Google AdSense</span>
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              Ziyaretçi deneyimini ölçmek amacıyla <strong>Google Analytics</strong>{" "}
              hizmetinden yararlanıyoruz. Varsayılan olarak analitik ve reklam
              çerezleri kapalı başlar ve yalnızca açık onayınızı verdiğinizde
              etkinleştirilir. <strong>Google AdSense</strong> şu anda canlı sitede
              pasiftir; ileride yeniden etkinleştirilmesi halinde yalnızca onayınızla
              çalışacaktır.
            </p>
            <ul
              style={{
                paddingLeft: "20px",
                color: "var(--text-main)",
                lineHeight: 1.75,
                marginBottom: "18px",
              }}
            >
              <li>
                <strong>Zorunlu tercih kaydı:</strong> Çerez tercihinizi hatırlamak
                için tarayıcınızda yalnızca <em>onay verildi / reddedildi</em> bilgisi
                saklanır.
              </li>
              <li>
                <strong>Çerezsiz toplam düğme ve sayfa sayıları:</strong> Ziyaretçi
                onayı olmasa bile hangi sayfanın ve hangi düğmenin toplam kaç kez
                tıklandığı, <em>çerez, tarayıcı kaydı, IP adresi veya kişisel bilgi
                kullanılmadan</em> yalnızca günlük toplam sayı olarak tutulur.
              </li>
              <li>
                <strong>Onaya bağlı sayfa geçiş analizi:</strong> Yalnızca onay
                vermeniz halinde geçici sekme içi anonim bir geçiş numarasıyla
                sayfalar arası tıklama sırası ölçülür; onayınızı geri aldığınızda
                bu kayıt hemen silinir.
              </li>
              <li>
                <strong>Google Analytics:</strong> Onayınız halinde hangi sayfaların
                incelendiğini anonim istatistikler halinde görmemizi sağlar.
              </li>
              <li>
                <strong>Google AdSense:</strong> Onayınız halinde Google tarafından
                ilgi alanlarınıza göre reklam gösterimi ve ölçümü yapılabilir. Kişiselleştirilmiş
                reklam tercihlerinizi{" "}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--primary-800)",
                    textDecoration: "underline",
                    fontWeight: 600,
                  }}
                >
                  Google Reklam Ayarları
                </a>{" "}
                üzerinden dilediğiniz zaman yönetebilir veya{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--primary-800)",
                    textDecoration: "underline",
                    fontWeight: 600,
                  }}
                >
                  Google Gizlilik ve Reklam Politikası
                </a>{" "}
                sayfasını inceleyebilirsiniz.
              </li>
            </ul>
            <CookiePreferencesButton />
          </article>

          {/* 4. Instagram Bağlantıları */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
              }}
            >
              4. Instagram ve Dış Bağlantılar
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              Galeri sayfamızda yer alan güncel bahçe paylaşımları resmi{" "}
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                Instagram hesabımızdan
              </a>{" "}
              sunucumuz üzerinden yalnızca herkese açık gönderi bilgileri olarak
              alınır. Instagram, WhatsApp veya Google Haritalar gibi dış bağlantılara
              tıkladığınızda ilgili platformların kendi gizlilik politikaları geçerlidir.
            </p>
          </article>

          {/* 5. KVKK Madde 11 Hakları */}
          <article style={sectionCardStyle}>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--primary-900)",
                fontSize: "1.45rem",
                marginBottom: "12px",
              }}
            >
              5. 6698 Sayılı KVKK Madde 11 Kapsamındaki Haklarınız
            </h2>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7, marginBottom: "12px" }}>
              Kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme,
              amacına uygun kullanılıp kullanılmadığını kontrol etme, eksik veya hatalı
              işlenmişse düzeltilmesini ve şartları oluştuğunda silinmesini veya yok
              edilmesini isteme haklarına sahipsiniz.
            </p>
            <p style={{ color: "var(--text-main)", lineHeight: 1.7 }}>
              Taleplerinizi{" "}
              <a
                href={SITE_CONTACT.emailHref}
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                {SITE_CONTACT.email}
              </a>{" "}
              e-posta adresine veya{" "}
              <a
                href={SITE_CONTACT.phoneHref}
                style={{
                  color: "var(--primary-800)",
                  textDecoration: "underline",
                  fontWeight: 600,
                }}
              >
                {SITE_CONTACT.phoneDisplay}
              </a>{" "}
              numaralı hattımıza iletebilirsiniz.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
