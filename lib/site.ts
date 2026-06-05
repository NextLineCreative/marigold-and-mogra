/**
 * Single source of truth for brand-level metadata used across SEO, Open Graph
 * and the footer.
 */
export const site = {
  name: "Marigold & Mogra",
  shortName: "Marigold & Mogra",
  legalName: "Marigold & Mogra Weddings LLP",
  tagline: "Weddings, tended like a garden.",
  description:
    "Marigold & Mogra is a garden-rooted wedding atelier in Udaipur. We plant, tend and grow slow, soulful Indian celebrations — mehndi to vidaai — one love story at a time, across India and beyond.",
  url: "https://marigoldandmogra.in",
  locale: "en_IN",
  email: "namaste@marigoldandmogra.in",
  phone: "+91 98290 04172",
  studio: "Gulab Bagh Road, Udaipur",
  region: "Udaipur, Rajasthan",
  founded: 2014,
  social: {
    instagram: "https://instagram.com/marigoldandmogra",
    pinterest: "https://pinterest.com/marigoldandmogra",
    journal: "https://marigoldandmogra.in/journal",
  },
} as const;

/** Satellite pages reachable from the tiny top-right menu. */
export const SATELLITE_NAV = [
  { href: "/packages", label: "Packages" },
  { href: "/stories", label: "Real Weddings" },
  { href: "/faq", label: "FAQ" },
  { href: "/inquiry", label: "Inquiry" },
] as const;
