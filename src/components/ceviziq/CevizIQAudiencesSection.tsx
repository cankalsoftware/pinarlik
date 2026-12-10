import React from "react";
import { CheckCircle2, Handshake, ShieldCheck, Sprout, Store } from "lucide-react";
import {
  CEVIZIQ_GROWER_POINTS,
  CEVIZIQ_TRUST_ITEMS,
  CEVIZIQ_WHOLESALER_POINTS,
} from "@/data/cevizIQ";
import { CEVIZIQ_ICON_MAP } from "@/components/ceviziq/iconMap";

/** Grower/wholesaler workspace cards and data privacy strip for `/CevizIQ`. */
export default function CevizIQAudiencesSection() {
  return (
    <>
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
                {CEVIZIQ_GROWER_POINTS.map((line, i) => (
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
                {CEVIZIQ_WHOLESALER_POINTS.map((line, i) => (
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
            {CEVIZIQ_TRUST_ITEMS.map((item) => {
              const IconComp = CEVIZIQ_ICON_MAP[item.iconKey];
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
    </>
  );
}
