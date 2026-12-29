"use client";

import React, { useEffect } from "react";
import { ADSENSE_CLIENT_ID } from "@/lib/seo";

interface AdSenseBannerProps {
  slotId?: string;
  format?: "auto" | "fluid" | "rectangle" | "horizontal";
  responsive?: boolean;
  className?: string;
}

export default function AdSenseBanner({
  slotId = "default-slot",
  format = "auto",
  responsive = true,
  className = "",
}: AdSenseBannerProps) {
  useEffect(() => {
    if (!ADSENSE_CLIENT_ID) return;
    try {
      if (typeof window !== "undefined") {
        ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle =
          (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || []).push({});
      }
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, []);

  if (!ADSENSE_CLIENT_ID) {
    return null;
  }

  return (
    <div
      className={`adsense-wrapper ${className}`}
      style={{
        margin: "16px 0",
        textAlign: "center",
        overflow: "hidden"
      }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
