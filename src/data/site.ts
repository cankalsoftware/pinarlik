export interface SiteAddress {
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  countryCode: string;
  countryName: string;
  shortDisplay: string;
  fullDisplay: string;
}

export interface PrimaryNavLink {
  href: string;
  label: string;
  footerLabel: string;
}

export interface InquiryOption {
  value: string;
  label: string;
}

export const SITE_CONTACT = {
  phoneDisplay: "0532 373 96 05",
  phoneHref: "tel:05323739605",
  phoneE164: "+905323739605",
  whatsappDigits: "905323739605",
  email: "bilgi@pinarlik.com",
  emailHref: "mailto:bilgi@pinarlik.com",
  address: {
    streetAddress: "Pınarlık Mahallesi, Bahçeler Mevkii",
    locality: "Tavas",
    region: "Denizli",
    postalCode: "20500",
    countryCode: "TR",
    countryName: "Türkiye",
    shortDisplay: "Denizli / Tavas / Pınarlık",
    fullDisplay: "Pınarlık, Tavas, Denizli, Türkiye",
  } satisfies SiteAddress,
} as const;

/** Build a WhatsApp chat URL with an optional pre-filled UTF-8 message. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONTACT.whatsappDigits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const PRIMARY_NAV_LINKS: readonly PrimaryNavLink[] = [
  { href: "/", label: "Ana Sayfa", footerLabel: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünlerimiz", footerLabel: "Tüm Ürünlerimiz" },
  { href: "/hakkimizda", label: "Hakkımızda", footerLabel: "Hakkımızda & Bahçemiz" },
  { href: "/zaman-cizelgesi", label: "Zaman Çizelgesi", footerLabel: "Hasat Zaman Çizelgesi" },
  { href: "/galeri", label: "Galeri & Instagram", footerLabel: "Fotoğraf Galerisi & Instagram" },
  { href: "/CevizIQ", label: "CevizIQ", footerLabel: "CevizIQ Mobil Uygulaması" },
  { href: "/iletisim", label: "İletişim", footerLabel: "İletişim & Sipariş Talebi" },
] as const;

export const CONTACT_EXTRA_INQUIRY_OPTIONS: readonly InquiryOption[] = [
  { value: "Toptan Alım ve Ticari Satış", label: "Toptan Alım / Bayilik Talebi" },
  { value: "Genel Bilgi", label: "Diğer / Genel Bilgi" },
] as const;
