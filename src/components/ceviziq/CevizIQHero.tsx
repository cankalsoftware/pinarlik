import React from "react";
import Image from "next/image";
import { MessageCircle, Smartphone, Sparkles } from "lucide-react";
import { CEVIZIQ_HERO_KPIS } from "@/data/cevizIQ";
import { buildWhatsAppUrl } from "@/data/site";
import CevizIQWaitlistButton from "@/components/ceviziq/CevizIQWaitlistButton";

/** Hero section for `/CevizIQ` displaying headline, CTAs, KPI pills, and dual phone previews. */
export default function CevizIQHero() {
  return (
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
                href={buildWhatsAppUrl(
                  "Merhaba, CevizIQ mobil uygulaması hakkında bilgi ve erken erişim talep ediyorum."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={17} />
                <span>Erken Erişim &amp; Bilgi</span>
              </a>
              <CevizIQWaitlistButton
                label="Google Play Çıkışında Haber Ver"
                className="btn btn-white"
              />
            </div>

            {/* Quick KPI Pills */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "10px",
              }}
            >
              {CEVIZIQ_HERO_KPIS.map((kpi) => (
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
  );
}
