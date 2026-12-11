import React from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, MessageCircle, Phone, Sparkles } from "lucide-react";
import { CEVIZIQ_FAQ, CEVIZIQ_USER_PERSONAS } from "@/data/cevizIQ";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/data/site";
import { CEVIZIQ_ICON_MAP } from "@/components/ceviziq/iconMap";
import CevizIQWaitlistButton from "@/components/ceviziq/CevizIQWaitlistButton";

/** Persona FAQ card, FAQ list, and bottom contact CTA banner for `/CevizIQ`. */
export default function CevizIQFaqAndCta() {
  return (
    <>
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
                {CEVIZIQ_USER_PERSONAS.map((persona) => {
                  const IconComp = CEVIZIQ_ICON_MAP[persona.iconKey];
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
                href={buildWhatsAppUrl(
                  "Merhaba, CevizIQ uygulaması hakkında bilgi almak istiyorum."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} />
                <span>WhatsApp İletişim</span>
              </a>
              <CevizIQWaitlistButton
                label="Google Play Çıkışında Haber Ver"
                className="btn btn-gold"
              />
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
    </>
  );
}
