import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Sprout, Phone, ShieldCheck, Sun, Mountain, Award, Heart, MapPin } from "lucide-react";
import { SITE_CONTACT } from "@/data/site";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/hakkimizda",
  title: "Hakkımızda & Bahçemiz",
  description:
    "Denizli Tavas Pınarlık Mahallesi'nde geleneksel ve katkısız tarım yöntemleriyle Chetner ceviz, güneşte kuru erik ve ham yayla balı yetiştiren aile işletmemizin hikayesi.",
  keywords: [
    "pınarlık hakkımızda",
    "tavas ceviz bahçesi",
    "denizli pınarlık mahallesi",
    "doğal tarım aile işletmesi",
    "güneşte doğal kurutma",
  ],
  ogImage: "/images/sera_l.jpg",
  ogImageAlt: "Pınarlık Bahçemiz ve Doğal Tarım Alanı - Tavas Denizli",
});

export default function AboutPage() {
  const aboutPageSchema = buildWebPageJsonLd({
    path: "/hakkimizda",
    name: "Hakkımızda & Bahçemiz | Pınarlık Doğal Gıda Ürünleri",
    description:
      "Denizli Tavas Pınarlık yaylasında katkısız, doğal güneşte kurutmalı ve damla sulamalı geleneksel ceviz ve meyve üretimi.",
    pageType: "AboutPage",
    mainEntityId: `${SITE_URL}/#organization`,
  });

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: "Ana Sayfa", path: "" },
    { name: "Hakkımızda", path: "/hakkimizda" },
  ]);

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />

      {/* Header Banner */}
      <section style={{
        backgroundColor: "var(--primary-900)",
        color: "#ffffff",
        padding: "60px 0",
        position: "relative"
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "800px" }}>
          <div className="badge badge-gold" style={{ marginBottom: "14px" }}>
            <Mountain size={14} />
            <span>Denizli Pınarlık Yaylası</span>
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "14px" }}>
            Toprağa Saygı, Sofralara Doğallık
          </h1>
          <p className="section-subtitle" style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Pınarlık Doğal Gıda Ürünleri olarak, Denizli&apos;nin eşsiz coğrafyasında kimyasal katkılardan uzak, geleneksel yöntemlerle en saf mahsulleri üretiyoruz.
          </p>
        </div>
      </section>

      {/* Main Story Content */}
      <section className="section-padding">
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "50px",
            alignItems: "center",
            marginBottom: "60px"
          }}>
            {/* Story Text */}
            <div>
              <div className="badge badge-primary" style={{ marginBottom: "14px" }}>
                <Sprout size={14} />
                <span>Hikayemiz</span>
              </div>
              <h2 className="section-title" style={{ fontSize: "2.2rem", color: "var(--primary-900)", marginBottom: "20px", marginTop: 0 }}>
                Pınarlık&apos;ın Bereketli Topraklarında Yeşeren Emek
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "16px" }}>
                Denizli&apos;nin Tavas ilçesine bağlı Pınarlık beldesi; yüksek rakımı, temiz dağ havası, kireçli ve verimli toprak yapısıyla ceviz ve meyve yetiştiriciliği için Türkiye&apos;nin en elverişli mikroklimalarından birine sahiptir.
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "24px" }}>
                Yıllardır ailemizin gözü gibi baktığı ceviz bahçelerimizde ve meyve bağlarımızda endüstriyel tarım kimyasallarına, sentetik koruyuculara ve yapay renklendiricilere yer vermiyoruz. Ağacın ihtiyacı olan suyu dağ kaynaklarımızdan damla sulamayla karşılıyor, toprağımızı doğal hayvan gübresi ve organik kompostla besliyoruz.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "28px" }}>
                <div style={{ padding: "16px", backgroundColor: "#ffffff", borderRadius: "14px", border: "1px solid var(--border-light)" }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--primary-700)" }}>%100</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "4px" }}>Doğal Köy Mahsulü</div>
                </div>
                <div style={{ padding: "16px", backgroundColor: "#ffffff", borderRadius: "14px", border: "1px solid var(--border-light)" }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--accent-amber)" }}>0%</div>
                  <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "4px" }}>Katkı &amp; Koruyucu</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <a href={SITE_CONTACT.phoneHref} className="btn btn-primary">
                  <Phone size={18} />
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>
                <Link href="/galeri" className="btn btn-outline">
                  <span>Bahçe Fotoğraflarımızı Gör</span>
                </Link>
              </div>
            </div>

            {/* Visual Mosaic */}
            <div style={{ position: "relative" }}>
              <div style={{
                position: "relative",
                height: "420px",
                width: "100%",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "var(--shadow-lg)"
              }}>
                <Image
                  src="/images/sera_l.jpg"
                  alt="Pınarlık Bahçemiz ve Tarım Alanı"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div style={{
                position: "absolute",
                bottom: "-25px",
                left: "-20px",
                backgroundColor: "#ffffff",
                padding: "20px 24px",
                borderRadius: "18px",
                boxShadow: "var(--shadow-md)",
                border: "1px solid var(--border-light)",
                maxWidth: "260px"
              }}
              className="hide-mobile"
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, color: "var(--primary-800)" }}>
                  <Award size={20} color="var(--accent-gold)" />
                  <span>Doğal Lezzet Ödülü</span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "4px" }}>
                  Müşterilerimizin güveni ve memnuniyeti en büyük referansımızdır.
                </p>
              </div>
            </div>
          </div>

          {/* Pillars of Production */}
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "24px",
            padding: "45px 35px",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-sm)",
            marginBottom: "40px"
          }}>
            <div className="section-header" style={{ marginBottom: "35px" }}>
              <h3 style={{ fontSize: "1.8rem", color: "var(--primary-900)" }}>Üretim İlkelerimiz</h3>
              <p className="section-subtitle">Tarladan sofraya her aşamada taviz vermediğimiz değerlerimiz</p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px"
            }}>
              <div style={{ display: "flex", gap: "14px" }}>
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "var(--primary-100)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--primary-800)",
                  flexShrink: 0
                }}>
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", color: "var(--primary-900)", marginBottom: "6px" }}>İlaçsız &amp; Katkısız</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Ağaçlarımıza ve mahsullerimize sentetik hormon veya yapay kimyasal katkılar temas ettirmiyoruz.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px" }}>
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "#fef5e7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#c98a2c",
                  flexShrink: 0
                }}>
                  <Sun size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", color: "var(--primary-900)", marginBottom: "6px" }}>Güneşte Doğal Kurutma</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Eriklerimizi ve cevizlerimizi endüstriyel fırınlarda değil, doğal güneş sergilerinde kurutuyoruz.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "14px" }}>
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "var(--primary-100)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--primary-800)",
                  flexShrink: 0
                }}>
                  <Heart size={22} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.1rem", color: "var(--primary-900)", marginBottom: "6px" }}>El Emeği ile Ayıklama</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Kelebek iç cevizlerimizi makinelerle parçalamadan, el emeğiyle tek tek ayıklayarak bütünlüğünü koruyoruz.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* GEO / AEO Factual Summary Block */}
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "24px",
            padding: "36px",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-sm)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <MapPin size={22} color="var(--primary-700)" />
              <h3 style={{ fontSize: "1.45rem", color: "var(--primary-900)" }}>
                Pınarlık Hakkında Hızlı Bilgiler
              </h3>
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}>
              {[
                {
                  label: "Üretim Konumu",
                  value: "Pınarlık Mahallesi, Tavas, Denizli (37.5756° N, 29.0722° E)",
                },
                {
                  label: "Ana Mahsuller",
                  value: "Chetner/Chandler Ceviz, Kelebek İç Ceviz, Güneşte Kuru Erik, Ham Bal",
                },
                {
                  label: "Dijital Bahçe Teknolojisi",
                  value: "CevizIQ Mobil Uygulaması (Android & iOS)",
                },
                {
                  label: "Sipariş & Gönderim",
                  value: `${SITE_CONTACT.phoneDisplay} • Türkiye'nin 81 iline doğrudan üreticiden kargo`,
                },
              ].map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    backgroundColor: "var(--bg-main)",
                    padding: "16px",
                    borderRadius: "14px",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--primary-700)", textTransform: "uppercase", marginBottom: "4px" }}>
                    {fact.label}
                  </div>
                  <div style={{ fontSize: "0.92rem", color: "var(--primary-900)", fontWeight: 600, lineHeight: 1.5 }}>
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
