import { site } from "@/lib/site";

/**
 * Organisation / LocalBusiness structured data for richer search results.
 * Rendered once, site-wide, from the root layout.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WeddingPlanner",
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    foundingDate: String(site.founded),
    slogan: site.tagline,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gulab Bagh Road",
      addressLocality: "Udaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    areaServed: ["Udaipur", "Rajasthan", "Goa", "Kerala", "India"],
    sameAs: [site.social.instagram, site.social.pinterest],
  };

  return (
    <script
      type="application/ld+json"
      // Structured data is static and trusted (no user input).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
