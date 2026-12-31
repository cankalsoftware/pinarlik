"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/data/site";

export default function FloatingCallBar() {
  return (
    <aside
      aria-label="Hızlı İletişim Çubuğu"
      className="mobile-floating-bar"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 999,
        backgroundColor: "rgba(255, 255, 255, 0.96)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderTop: "1px solid var(--border-light)",
        boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.12)",
        padding: "10px 16px",
        transform: "translateZ(0)",
        willChange: "transform"
      }}
    >
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "10px",
        maxWidth: "500px",
        margin: "0 auto"
      }}>
        <a
          href={SITE_CONTACT.phoneHref}
          data-track-id="floating_bar_call"
          data-track-label="Hemen Ara (Mobil)"
          className="btn btn-primary"
          style={{
            padding: "12px 14px",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            borderRadius: "12px"
          }}
        >
          <Phone size={18} />
          <span>Hemen Ara</span>
        </a>

        <a
          href={buildWhatsAppUrl("Merhaba, Pınarlık Doğal Gıda ürünleriniz ve fiyatlar hakkında bilgi almak istiyorum.")}
          target="_blank"
          rel="noopener noreferrer"
          data-track-id="floating_bar_whatsapp"
          data-track-label="WhatsApp (Mobil)"
          className="btn btn-whatsapp"
          style={{
            padding: "12px 14px",
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            borderRadius: "12px"
          }}
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </a>
      </div>

      <style jsx>{`
        @media (min-width: 769px) {
          .mobile-floating-bar {
            display: none !important;
          }
        }
      `}</style>
    </aside>
  );
}
