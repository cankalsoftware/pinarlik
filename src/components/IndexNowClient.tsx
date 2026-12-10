"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Globe,
  Send,
  RefreshCw,
  MapPin,
  Search,
  Cpu,
  ArrowRight,
  ExternalLink,
  Lock,
} from "lucide-react";
import { INDEXNOW_URLS } from "@/lib/seo";

export default function IndexNowClient() {
  const [adminToken, setAdminToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    message: string;
    status?: number;
    submittedUrls?: string[];
    timestamp?: string;
  } | null>(null);

  const handleIndexNowSubmit = async () => {
    const token = adminToken.trim();
    if (!token) {
      setSubmitResult({
        success: false,
        message: "Lütfen işlem için yönetim anahtarını (INDEXNOW_ADMIN_TOKEN) giriniz.",
        submittedUrls: [],
        timestamp: new Date().toLocaleTimeString("tr-TR"),
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/indexnow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-indexnow-token": token,
        },
        body: JSON.stringify({ urls: INDEXNOW_URLS }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitResult({
          success: false,
          status: res.status,
          message: data.message || "IndexNow yetkilendirme veya istek hatası.",
          submittedUrls: [],
          timestamp: new Date().toLocaleTimeString("tr-TR"),
        });
        return;
      }

      setSubmitResult({
        success: Boolean(data.success),
        status: res.status,
        message:
          data.message ||
          "Tüm sayfalar IndexNow protokolü üzerinden arama motorlarına başarıyla iletildi.",
        submittedUrls: data.submittedUrls || INDEXNOW_URLS,
        timestamp: new Date().toLocaleTimeString("tr-TR"),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Bağlantı hatası";
      setSubmitResult({
        success: false,
        message: "İstek gönderilirken bir hata oluştu: " + msg,
        timestamp: new Date().toLocaleTimeString("tr-TR"),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: "var(--bg-main)", minHeight: "100vh" }}>
      {/* Header Banner */}
      <section style={{
        backgroundColor: "var(--primary-900)",
        color: "#ffffff",
        padding: "60px 0",
        position: "relative"
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "860px" }}>
          <div className="badge badge-gold" style={{ marginBottom: "14px" }}>
            <Globe size={14} />
            <span>Arama Motoru &amp; Yapay Zeka Optimizasyonu</span>
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)", color: "#ffffff", marginBottom: "14px" }}>
            IndexNow, AEO, GEO &amp; SEO Protokolü
          </h1>
          <p className="section-subtitle" style={{ color: "#cbd5e1", fontSize: "1.05rem", lineHeight: 1.7 }}>
            Pınarlık Doğal Gıda Ürünleri ve CevizIQ sayfalarını arama motorlarına (Google, Bing, Yandex, Seznam) ve yapay zeka arama motorlarına (ChatGPT Search, Perplexity, Gemini, Claude) anında ileten indeksleme ve GEO merkezi.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "1000px" }}>
          {/* IndexNow Interactive Action Card */}
          <div
            className="card-organic"
            style={{
              padding: "36px",
              marginBottom: "40px",
              border: "2px solid var(--primary-600)",
              background: "linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%)"
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginBottom: "24px" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary-700)", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase" }}>
                  <Sparkles size={16} /> Anlık İndeks Bildirimi
                </div>
                <h2 style={{ fontSize: "1.6rem", color: "var(--primary-900)", marginTop: "4px" }}>
                  IndexNow ile Tüm Sayfaları Bildir
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginTop: "6px", maxWidth: "600px" }}>
                  Yeni ürün, hasat dönemi veya CevizIQ sayfası güncellendiğinde Bing, Yandex, Seznam ve yapay zeka indeks botlarının sitenizi beklemeden taramasını sağlayın.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "260px" }}>
                <label
                  htmlFor="indexnow-admin-token"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    color: "var(--primary-800)",
                  }}
                >
                  <Lock size={14} />
                  <span>Yönetim Anahtarı (INDEXNOW_ADMIN_TOKEN)</span>
                </label>
                <input
                  id="indexnow-admin-token"
                  type="password"
                  autoComplete="off"
                  value={adminToken}
                  onChange={(e) => setAdminToken(e.target.value)}
                  placeholder="Sunucu yönetim anahtarını giriniz"
                  className="form-input"
                  style={{ padding: "10px 14px", fontSize: "0.9rem" }}
                />
                <button
                  onClick={handleIndexNowSubmit}
                  disabled={isSubmitting || !adminToken.trim()}
                  className="btn btn-gold"
                  style={{
                    padding: "14px 28px",
                    fontSize: "1rem",
                    fontWeight: 700,
                    boxShadow: "0 4px 15px rgba(201, 138, 44, 0.35)",
                    cursor: isSubmitting || !adminToken.trim() ? "not-allowed" : "pointer",
                    opacity: !adminToken.trim() && !isSubmitting ? 0.65 : 1,
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      <span>Gönderiliyor...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Arama Motorlarına Şimdi Bildir</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Submit Response Banner */}
            {submitResult && (
              <div
                style={{
                  padding: "18px 24px",
                  borderRadius: "14px",
                  backgroundColor: submitResult.success ? "#e8f5e9" : "#ffebee",
                  border: `1px solid ${submitResult.success ? "#81c784" : "#e57373"}`,
                  marginTop: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px"
                }}
              >
                <CheckCircle2 size={24} color={submitResult.success ? "#2e7d32" : "#c62828"} />
                <div>
                  <div style={{ fontWeight: 700, color: submitResult.success ? "#1b5e20" : "#b71c1c" }}>
                    {submitResult.message}
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "#555", marginTop: "2px" }}>
                    Son İşlem Zamanı: {submitResult.timestamp}
                    {submitResult.status ? ` • HTTP ${submitResult.status}` : ""} • Toplam{" "}
                    {submitResult.submittedUrls ? submitResult.submittedUrls.length : 0} URL bildirildi.
                  </div>
                </div>
              </div>
            )}

            {/* URL List */}
            <div style={{ marginTop: "28px" }}>
              <h3 style={{ fontSize: "1rem", color: "var(--primary-900)", marginBottom: "12px", fontWeight: 700 }}>
                📋 İndekslenen Sayfa Listesi ({INDEXNOW_URLS.length} Sayfa):
              </h3>
              <div style={{
                display: "grid",
                gap: "8px",
                backgroundColor: "#ffffff",
                padding: "16px",
                borderRadius: "12px",
                border: "1px solid var(--border-light)"
              }}>
                {INDEXNOW_URLS.map((url, index) => (
                  <div key={url} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.9rem", padding: "6px 0", borderBottom: index < INDEXNOW_URLS.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--primary-800)", fontFamily: "monospace" }}>
                      <CheckCircle2 size={16} color="#2d6a4f" />
                      <span>{url}</span>
                    </div>
                    <span className="badge badge-primary" style={{ fontSize: "0.72rem" }}>Yayında</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Machine-readable endpoints */}
            <div style={{
              marginTop: "22px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              alignItems: "center"
            }}>
              <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--primary-900)" }}>
                Yapay Zeka &amp; Tarayıcı Kaynakları:
              </span>
              {[
                { href: "/sitemap.xml", label: "sitemap.xml" },
                { href: "/robots.txt", label: "robots.txt" },
                { href: "/llms.txt", label: "llms.txt" },
                { href: "/llms-full.txt", label: "llms-full.txt" },
              ].map((resource) => (
                <a
                  key={resource.href}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "6px 12px",
                    borderRadius: "9999px",
                    backgroundColor: "#ffffff",
                    border: "1px solid var(--border-light)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--primary-800)",
                  }}
                >
                  <span>{resource.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Pillars of Modern Discovery: SEO, AEO, GEO */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginBottom: "40px"
          }}>
            {/* 1. SEO Card */}
            <div className="card-organic" style={{ padding: "28px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "14px",
                backgroundColor: "var(--primary-100)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--primary-800)",
                marginBottom: "16px"
              }}>
                <Search size={26} />
              </div>
              <h3 style={{ fontSize: "1.2rem", color: "var(--primary-900)", marginBottom: "8px" }}>
                SEO (Search Engine Optimization)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Her sayfa için benzersiz canonical URL, OpenGraph/Twitter kartları, semantik HTML5 başlık hiyerarşisi, `sitemap.xml` ve bot bazlı `robots.txt` kuralları yapılandırılmıştır.
              </p>
            </div>

            {/* 2. AEO Card */}
            <div className="card-organic" style={{ padding: "28px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "14px",
                backgroundColor: "#fef5e7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#c98a2c",
                marginBottom: "16px"
              }}>
                <Cpu size={26} />
              </div>
              <h3 style={{ fontSize: "1.2rem", color: "var(--primary-900)", marginBottom: "8px" }}>
                AEO (Answer Engine Optimization)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                Sayfalara özel `FAQPage`, `Product`, `HowTo`, `SoftwareApplication`, `SpeakableSpecification` ve `BreadcrumbList` JSON-LD şemalarıyla doğrudan yanıt motorlarına uyumludur.
              </p>
            </div>

            {/* 3. GEO Card */}
            <div className="card-organic" style={{ padding: "28px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "14px",
                backgroundColor: "var(--primary-100)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--primary-800)",
                marginBottom: "16px"
              }}>
                <MapPin size={26} />
              </div>
              <h3 style={{ fontSize: "1.2rem", color: "var(--primary-900)", marginBottom: "8px" }}>
                GEO (Generative &amp; Geographic SEO)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                `llms.txt` ve `llms-full.txt` dosyalarıyla ChatGPT Search, Perplexity, Gemini ve Claude için kaynak indekslemesi; Denizli Tavas Pınarlık (`37.5756, 29.0722`) koordinatlarıyla yerel otorite sağlanır.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Link href="/" className="btn btn-outline" style={{ padding: "12px 28px" }}>
              <span>Ana Sayfaya Dön</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
