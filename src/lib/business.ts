// Single source of truth for core business details
export interface SocialLink {
  name: string;
  href: string;
}

export interface BrandPalette {
  accent: string;
  onAccent: string;
  bg: string;
  ink: string;
  inkMuted: string;
}

export interface BusinessDetails {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  url: string;
  socials: SocialLink[];
  brand: BrandPalette;
}

export const business: BusinessDetails = {
  name: "Vellum",
  tagline: "An independent press for limited editions, residencies, and the quarterly journal of attentive reading.",
  email: "correspondence@vellum.palmstreetweb.design",
  phone: "(212) 555-0143",
  address: "142 Hudson Street, New York, NY 10013",
  url: "https://vellum.palmstreetweb.design",
  socials: [
    { name: "Instagram", href: "https://instagram.com/vellumpress" },
    { name: "Substack", href: "https://vellumpress.substack.com" },
    { name: "Twitter", href: "https://twitter.com/vellumpress" },
  ],
  brand: {
    accent: "#6E2A1F",
    onAccent: "#F6F1E6",
    bg: "#F6F1E6",
    ink: "#1A1612",
    inkMuted: "#6B5E51",
  },
};
