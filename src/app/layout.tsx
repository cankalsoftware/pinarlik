import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCallBar from "@/components/FloatingCallBar";
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import JsonLd from "@/components/JsonLd";
import { SITE_CONTACT } from "@/data/site";
import { ADSENSE_CLIENT_ID, GA_MEASUREMENT_ID, SITE_URL } from "@/lib/seo";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "optional",
  variable: "--font-jakarta",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  display: "optional",
  variable: "--font-playfair",
});

export const viewport: Viewport = {
  themeColor: "#1b4332",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pınarlık Doğal Gıda Ürünleri | Yerli Doğal Ceviz & Güneşte Kurutulmuş Erik",
    template: "%s | Pınarlık Doğal Gıda Ürünleri"
  },
  description: `Denizli Pınarlık'ın bereketli topraklarından yeni sezon ince kabuklu doğal ceviz, ayıklanmış kelebek iç ceviz, güneşte kurutulmuş erik, doğal bal ve taze mevsimlik köy mahsulleri. Fiyat ve sipariş için: ${SITE_CONTACT.phoneDisplay}.`,
  keywords: [
    "pınarlık",
    "pınarlık doğal gıda",
    "doğal ceviz",
    "ince kabuklu ceviz",
    "ayıklanmış iç ceviz",
    "kelebek iç ceviz",
    "güneşte kurutulmuş erik",
    "kuru erik",
    "denizli ceviz",
    "tavas pınarlık",
    "doğal bal",
    "yayla balı",
    "mevsimlik taze meyve",
    "köy ürünleri",
    "katkısız gıda",
    "toptan ceviz",
    "chandler ceviz",
    "CevizIQ",
    "ceviz sayım uygulaması",
    "yapay zeka tarım"
  ],
  authors: [{ name: "Pınarlık Doğal Gıda Ürünleri", url: SITE_URL }],
  creator: "Pınarlık Doğal Gıda",
  publisher: "Pınarlık Doğal Gıda",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "Pınarlık Doğal Gıda Ürünleri | Chetner İnce Kabuklu Ceviz & Güneşte Kuru Erik",
    description: `Denizli Pınarlık'tan yeni hasat Chetner cinsi ince kabuklu ceviz, içi bembeyaz kelebek iç ceviz, güneşte kurutulmuş doğal erik ve saf bal. Sipariş: ${SITE_CONTACT.phoneDisplay}.`,
    url: SITE_URL,
    siteName: "Pınarlık Doğal Gıda Ürünleri",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/images/ic_ceviz_kelebek.jpg",
        width: 1200,
        height: 630,
        alt: "Pınarlık Doğal Gıda Ürünleri - Kelebek İç Ceviz ve Doğal Hasat",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pınarlık Doğal Gıda Ürünleri | Doğal Ceviz & Kuru Erik",
    description: `Denizli Pınarlık'tan yeni sezon doğal ceviz ve güneşte kurutulmuş erik. Sipariş Hattı: ${SITE_CONTACT.phoneDisplay}.`,
    images: ["/images/ic_ceviz_kelebek.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "TR-20",
    "geo.placename": "Denizli, Tavas, Pınarlık",
    "geo.position": "37.5756;29.0722",
    "ICBM": "37.5756, 29.0722",
    ...(ADSENSE_CLIENT_ID ? { "google-adsense-account": ADSENSE_CLIENT_ID } : {}),
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${plusJakartaSans.variable} ${playfairDisplay.variable}`}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt - Pınarlık Yapay Zeka Özeti"
        />

        {/* Google Analytics Tag (gtag.js) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500
            });
            try {
              if (window.localStorage.getItem('pinarlik_cookie_consent') === 'granted') {
                gtag('consent', 'update', {
                  ad_storage: 'granted',
                  ad_user_data: 'granted',
                  ad_personalization: 'granted',
                  analytics_storage: 'granted'
                });
              }
            } catch (e) {}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        {/* Google AdSense Script (opt-in only when NEXT_PUBLIC_ADSENSE_PUB_ID is configured) */}
        {ADSENSE_CLIENT_ID ? (
          <Script
            id="google-adsense"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
            strategy="lazyOnload"
            crossOrigin="anonymous"
          />
        ) : null}
      </head>
      <body>
        <JsonLd />
        <Navbar />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
        <FloatingCallBar />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
