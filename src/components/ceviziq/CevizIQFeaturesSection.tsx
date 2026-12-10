import React from "react";
import { Sprout, Tractor } from "lucide-react";
import { CEVIZIQ_FEATURES, CEVIZIQ_WORKFLOW_STEPS } from "@/data/cevizIQ";
import { CEVIZIQ_ICON_MAP } from "@/components/ceviziq/iconMap";

/** Core capabilities and 4-step orchard workflow sections for `/CevizIQ`. */
export default function CevizIQFeaturesSection() {
  return (
    <>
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
            {CEVIZIQ_FEATURES.map((feat) => {
              const IconComp = CEVIZIQ_ICON_MAP[feat.iconKey];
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
            {CEVIZIQ_WORKFLOW_STEPS.map((item) => (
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
    </>
  );
}
