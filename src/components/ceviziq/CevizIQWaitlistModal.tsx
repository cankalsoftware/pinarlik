"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Loader2,
  Mail,
  Smartphone,
  X,
} from "lucide-react";
import { SITE_CONTACT } from "@/data/site";
import { CEVIZIQ_WAITLIST_OPEN_EVENT } from "@/components/ceviziq/CevizIQWaitlistButton";
import { trackEvent } from "@/lib/analytics";

const WAITLIST_SESSION_KEY = "ceviziq_waitlist_seen";

/** Pre-release modal informing visitors that CevizIQ is in development with a Google Play notify-me waitlist form. */
export default function CevizIQWaitlistModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const formLoadedAtRef = useRef<number>(0);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();

    const handleOpenRequest = () => {
      setIsOpen(true);
    };

    window.addEventListener(CEVIZIQ_WAITLIST_OPEN_EVENT, handleOpenRequest);

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(WAITLIST_SESSION_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    let timerId: number | undefined;
    if (!alreadySeen) {
      timerId = window.setTimeout(() => {
        setIsOpen(true);
        try {
          window.sessionStorage.setItem(WAITLIST_SESSION_KEY, "1");
        } catch {
          // Ignore storage restrictions cleanly.
        }
      }, 900);
    }

    return () => {
      window.removeEventListener(CEVIZIQ_WAITLIST_OPEN_EVENT, handleOpenRequest);
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    if (status === "error") {
      setStatus("idle");
      setFeedbackMessage("");
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submissionType: "ceviziq-waitlist",
          fullName,
          email,
          website,
          formLoadedAt: formLoadedAtRef.current || undefined,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        trackEvent({
          eventName: "form_submitted",
          sectionName: "ceviziq",
          elementId: "ceviziq_waitlist_submitted",
          elementLabel: "CevizIQ Bekleme Listesi",
        });
        setStatus("success");
        setFeedbackMessage(
          data.message ||
            "CevizIQ Google Play bildirim listesine kaydınız alındı."
        );
        setFullName("");
        setEmail("");
        setWebsite("");
      } else {
        setStatus("error");
        setFeedbackMessage(
          data.message ||
            `Talebiniz şu anda iletilemedi. Lütfen ${SITE_CONTACT.phoneDisplay} numarasından arayınız.`
        );
      }
    } catch {
      setStatus("error");
      setFeedbackMessage(
        `Bağlantı hatası oluştu. Lütfen ${SITE_CONTACT.phoneDisplay} numarasından bizimle iletişime geçiniz.`
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ceviziq-waitlist-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(8, 23, 14, 0.72)",
        backdropFilter: "blur(6px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        className="card-organic"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "520px",
          backgroundColor: "#ffffff",
          borderRadius: "24px",
          padding: "28px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.28)",
          border: "1px solid rgba(45, 106, 79, 0.18)",
        }}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Pencereyi kapat"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            width: "36px",
            height: "36px",
            borderRadius: "9999px",
            border: "1px solid var(--border-light)",
            backgroundColor: "#f8faf8",
            color: "var(--text-main)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <X size={18} />
        </button>

        <div
          className="badge"
          style={{
            backgroundColor: "#fef3c7",
            color: "#92400e",
            border: "1px solid #fde68a",
            marginBottom: "14px",
          }}
        >
          <Smartphone size={14} />
          <span>Geliştirme Aşamasında • Çok Yakında</span>
        </div>

        <h2
          id="ceviziq-waitlist-title"
          style={{
            fontSize: "1.45rem",
            color: "var(--primary-900)",
            lineHeight: 1.25,
            marginBottom: "10px",
          }}
        >
          CevizIQ Çok Yakında Google Play&apos;de!
        </h2>

        <p
          style={{
            fontSize: "0.95rem",
            color: "var(--text-muted)",
            lineHeight: 1.65,
            marginBottom: "20px",
          }}
        >
          CevizIQ mobil uygulamamız şu anda bahçelerimizdeki saha testleriyle
          geliştirilmeye devam etmektedir. Google Play indirme bağlantısı çok
          yakında burada paylaşılacaktır. Uygulama yayına alındığında ilk haberi
          almak için e-posta adresinizi bırakabilirsiniz.
        </p>

        {status === "success" ? (
          <div
            style={{
              backgroundColor: "#ecfdf5",
              border: "1px solid #a7f3d0",
              borderRadius: "16px",
              padding: "20px",
              textAlign: "center",
            }}
          >
            <CheckCircle2
              size={38}
              color="#059669"
              style={{ margin: "0 auto 10px auto" }}
            />
            <h3
              style={{
                fontSize: "1.05rem",
                color: "#065f46",
                marginBottom: "6px",
              }}
            >
              Kaydınız Alındı
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#047857",
                lineHeight: 1.55,
                marginBottom: "16px",
              }}
            >
              {feedbackMessage}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <span>Sayfayı İncelemeye Devam Et</span>
            </button>
          </div>
        ) : (
          <form method="post" onSubmit={handleSubmit}>
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-9999px",
                width: "1px",
                height: "1px",
                overflow: "hidden",
              }}
            >
              <label htmlFor="waitlist-website">Website</label>
              <input
                id="waitlist-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label
                htmlFor="waitlist-fullname"
                style={{
                  display: "block",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "var(--primary-900)",
                  marginBottom: "6px",
                }}
              >
                Ad Soyad (İsteğe bağlı)
              </label>
              <input
                id="waitlist-fullname"
                type="text"
                name="fullName"
                maxLength={120}
                placeholder="Örn. Ahmet Yılmaz"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                style={{
                  width: "100%",
                  padding: "11px 14px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  fontSize: "0.95rem",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label
                htmlFor="waitlist-email"
                style={{
                  display: "block",
                  fontSize: "0.84rem",
                  fontWeight: 600,
                  color: "var(--primary-900)",
                  marginBottom: "6px",
                }}
              >
                E-posta Adresiniz *
              </label>
              <div style={{ position: "relative" }}>
                <Mail
                  size={16}
                  color="var(--text-muted)"
                  style={{
                    position: "absolute",
                    left: "13px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="waitlist-email"
                  type="email"
                  name="email"
                  required
                  maxLength={160}
                  placeholder="ornek@eposta.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  style={{
                    width: "100%",
                    padding: "11px 14px 11px 38px",
                    borderRadius: "12px",
                    border: "1px solid var(--border-light)",
                    fontSize: "0.95rem",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            {status === "error" && feedbackMessage && (
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  backgroundColor: "#fef2f2",
                  border: "1px solid #fecaca",
                  color: "#991b1b",
                  borderRadius: "12px",
                  padding: "10px 12px",
                  fontSize: "0.86rem",
                  lineHeight: 1.45,
                  marginBottom: "14px",
                }}
              >
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{feedbackMessage}</span>
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn btn-primary"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  opacity: status === "loading" ? 0.75 : 1,
                }}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Kaydediliyor...</span>
                  </>
                ) : (
                  <>
                    <Bell size={16} />
                    <span>Yayına Girince Beni Bilgilendir</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-light)",
                  backgroundColor: "#ffffff",
                  color: "var(--text-muted)",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Şimdilik Sayfayı İncele
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
