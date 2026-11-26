"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Smartphone,
  X,
} from "lucide-react";

import { WALNUTIQ_SCREENS } from "@/data/walnutIQ";

export default function WalnutIQShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeScreen = WALNUTIQ_SCREENS[activeIndex];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % WALNUTIQ_SCREENS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + WALNUTIQ_SCREENS.length) % WALNUTIQ_SCREENS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  const goPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + WALNUTIQ_SCREENS.length) % WALNUTIQ_SCREENS.length
    );

  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % WALNUTIQ_SCREENS.length);

  return (
    <div>
      {/* Interactive Screen Switcher Pills */}
      <div
        role="tablist"
        aria-label="WalnutIQ Uygulama Ekranları"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "34px",
        }}
      >
        {WALNUTIQ_SCREENS.map((screen, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                fontSize: "0.9rem",
                fontWeight: isActive ? 700 : 600,
                backgroundColor: isActive ? "var(--primary-800)" : "#ffffff",
                color: isActive ? "#ffffff" : "var(--primary-900)",
                border: isActive
                  ? "1.5px solid var(--primary-800)"
                  : "1.5px solid var(--border-light)",
                boxShadow: isActive
                  ? "0 6px 16px rgba(27, 67, 50, 0.22)"
                  : "var(--shadow-sm)",
                cursor: "pointer",
              }}
            >
              {idx + 1}. {screen.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Featured Interactive Spotlight Card */}
      <div
        className="card-organic"
        style={{
          padding: "clamp(22px, 4vw, 42px)",
          background: "linear-gradient(145deg, #ffffff 0%, #f4f8f1 100%)",
          border: "1.5px solid rgba(45, 106, 79, 0.22)",
          marginBottom: "56px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "36px",
            alignItems: "center",
          }}
        >
          {/* Left: Phone Preview */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background:
                "radial-gradient(circle at center, #dcead5 0%, #eff5ec 65%, transparent 100%)",
              borderRadius: "24px",
              padding: "20px 12px",
              position: "relative",
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`${activeScreen.title} görselini büyüt`}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "300px",
                aspectRatio: "430 / 890",
                cursor: "zoom-in",
                display: "block",
              }}
            >
              <Image
                src={activeScreen.image}
                alt={activeScreen.alt}
                fill
                sizes="(max-width: 768px) 80vw, 320px"
                style={{ objectFit: "contain" }}
                priority={activeIndex === 0}
              />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              className="btn btn-outline"
              style={{
                marginTop: "12px",
                padding: "8px 16px",
                fontSize: "0.84rem",
                backgroundColor: "#ffffff",
              }}
            >
              <Maximize2 size={15} />
              <span>Tam Ekran İncele</span>
            </button>
          </div>

          {/* Right: Turkish Description & Highlights */}
          <div>
            <div className="badge badge-primary" style={{ marginBottom: "14px" }}>
              <Smartphone size={14} />
              <span>{activeScreen.badge}</span>
            </div>

            <h3
              style={{
                fontSize: "clamp(1.55rem, 2.8vw, 2.05rem)",
                color: "var(--primary-900)",
                marginBottom: "14px",
              }}
            >
              {activeScreen.title}
            </h3>

            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1.02rem",
                lineHeight: 1.75,
                marginBottom: "24px",
              }}
            >
              {activeScreen.subtitle}
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "28px",
              }}
            >
              {activeScreen.highlights.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    backgroundColor: "#ffffff",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "1px solid var(--border-light)",
                  }}
                >
                  <CheckCircle2
                    size={18}
                    color="var(--primary-600)"
                    style={{ marginTop: "2px", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontSize: "0.93rem",
                      color: "var(--text-main)",
                      lineHeight: 1.5,
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Prev / Next Controls */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                paddingTop: "16px",
                borderTop: "1px solid var(--border-light)",
              }}
            >
              <span
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  color: "var(--text-muted)",
                }}
              >
                Ekran {activeIndex + 1} / {WALNUTIQ_SCREENS.length}
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={goPrev}
                  className="btn btn-outline"
                  style={{ padding: "9px 16px", fontSize: "0.88rem" }}
                >
                  <ChevronLeft size={16} />
                  <span>Önceki</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="btn btn-primary"
                  style={{ padding: "9px 18px", fontSize: "0.88rem" }}
                >
                  <span>Sonraki Ekran</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All 6 Screens Gallery Grid */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "22px",
          }}
        >
          <h3 style={{ fontSize: "1.55rem", color: "var(--primary-900)" }}>
            Tüm Uygulama Ekranları (6 Türkçe Arayüz)
          </h3>
          <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
            Büyütmek için herhangi bir ekrana tıklayın
          </span>
        </div>

        <div className="walnutiq-gallery-grid">
          {WALNUTIQ_SCREENS.map((screen, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxIndex(idx);
                }}
                className="card-organic walnutiq-gallery-card"
                style={{
                  textAlign: "left",
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                  border: isSelected
                    ? "2px solid var(--primary-700)"
                    : "1px solid var(--border-light)",
                  backgroundColor: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "360px",
                    backgroundColor: "#f4f8f1",
                    borderRadius: "16px",
                    padding: "12px",
                  }}
                >
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 340px"
                    style={{ objectFit: "contain", padding: "8px" }}
                  />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "var(--primary-700)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {screen.tabLabel}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.12rem",
                      fontWeight: 700,
                      color: "var(--primary-900)",
                      marginTop: "4px",
                      marginBottom: "6px",
                    }}
                  >
                    {screen.title}
                  </div>
                  <p
                    style={{
                      fontSize: "0.86rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    {screen.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={WALNUTIQ_SCREENS[lightboxIndex].title}
          onClick={() => setLightboxIndex(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            backgroundColor: "rgba(8, 23, 14, 0.86)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "24px",
              maxWidth: "920px",
              width: "100%",
              maxHeight: "92vh",
              overflowY: "auto",
              padding: "24px",
              position: "relative",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.45)",
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Kapat"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "40px",
                height: "40px",
                borderRadius: "9999px",
                backgroundColor: "var(--bg-muted)",
                color: "var(--primary-900)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={20} />
            </button>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "24px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "min(68vh, 620px)",
                  backgroundColor: "#f4f8f1",
                  borderRadius: "18px",
                }}
              >
                <Image
                  src={WALNUTIQ_SCREENS[lightboxIndex].image}
                  alt={WALNUTIQ_SCREENS[lightboxIndex].alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 420px"
                  style={{ objectFit: "contain", padding: "10px" }}
                />
              </div>

              <div style={{ paddingRight: "16px" }}>
                <div className="badge badge-primary" style={{ marginBottom: "10px" }}>
                  {WALNUTIQ_SCREENS[lightboxIndex].badge}
                </div>
                <h3
                  style={{
                    fontSize: "1.55rem",
                    color: "var(--primary-900)",
                    marginBottom: "12px",
                  }}
                >
                  {WALNUTIQ_SCREENS[lightboxIndex].title}
                </h3>
                <p
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.96rem",
                    lineHeight: 1.7,
                    marginBottom: "18px",
                  }}
                >
                  {WALNUTIQ_SCREENS[lightboxIndex].subtitle}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "22px" }}>
                  {WALNUTIQ_SCREENS[lightboxIndex].highlights.map((h, i) => (
                    <div
                      key={i}
                      style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.9rem" }}
                    >
                      <CheckCircle2 size={16} color="var(--primary-600)" style={{ marginTop: "3px", flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + WALNUTIQ_SCREENS.length) %
                        WALNUTIQ_SCREENS.length
                      )
                    }
                    className="btn btn-outline"
                    style={{ padding: "9px 16px", fontSize: "0.88rem" }}
                  >
                    <ChevronLeft size={16} />
                    <span>Önceki Ekran</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % WALNUTIQ_SCREENS.length)
                    }
                    className="btn btn-primary"
                    style={{ padding: "9px 16px", fontSize: "0.88rem" }}
                  >
                    <span>Sonraki Ekran</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .walnutiq-gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .walnutiq-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .walnutiq-gallery-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
