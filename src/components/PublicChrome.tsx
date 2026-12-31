/**
 * Content: Conditional shell wrapper hiding storefront chrome, GA4, AdSense, CookieConsentBanner, and PageViewTracker strictly on /admin routes.
 * Functions: PublicChrome(props), PublicTrackers(props)
 */
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCallBar from "@/components/FloatingCallBar";
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import { PageViewTracker } from "@/components/PageViewTracker";

export function PublicTrackers({
  gaMeasurementId,
  adSenseClientId,
}: {
  gaMeasurementId: string;
  adSenseClientId: string | null;
}) {
  const pathname = usePathname() || "/";
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  return (
    <>
      <PageViewTracker />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaMeasurementId}');
        `}
      </Script>
      {adSenseClientId ? (
        <Script
          id="google-adsense"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adSenseClientId}`}
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
      ) : null}
    </>
  );
}

export function PublicChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <ScrollToTop />
      <FloatingCallBar />
      <CookieConsentBanner />
    </>
  );
}
