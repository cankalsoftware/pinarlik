"use client";

import React from "react";
import { Bell } from "lucide-react";

export const CEVIZIQ_WAITLIST_OPEN_EVENT = "ceviziq:open-waitlist";

interface CevizIQWaitlistButtonProps {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Client trigger button that opens the CevizIQ pre-launch waitlist modal via custom window event. */
export default function CevizIQWaitlistButton({
  label = "Google Play Çıkışında Haber Ver",
  className = "btn btn-white",
  style,
}: CevizIQWaitlistButtonProps) {
  const handleClick = () => {
    window.dispatchEvent(new CustomEvent(CEVIZIQ_WAITLIST_OPEN_EVENT));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      style={style}
    >
      <Bell size={16} />
      <span>{label}</span>
    </button>
  );
}
