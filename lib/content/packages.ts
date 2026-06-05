import { PHOTO } from "@/lib/images";

export type Package = {
  slug: string;
  name: string;
  /** What the tier actually is, in plain words. */
  kind: string;
  /** Botanical motif that represents the tier on its blooming card. */
  flower: string;
  priceFrom: number;
  priceNote: string;
  /** One sentence for the In-Bloom chapter card. */
  bloom: string;
  /** Longer summary for the /packages page. */
  summary: string;
  idealFor: string;
  inclusions: string[];
  /** Shown as "Everything in X, plus" on the page. */
  buildsOn?: string;
  featured?: boolean;
  image: { id: string; alt: string };
};

export const packages: Package[] = [
  {
    slug: "the-mogra",
    name: "The Mogra",
    kind: "Month-of coordination",
    flower: "Mogra",
    priceFrom: 250000,
    priceNote: "starting investment",
    bloom: "A small, hand-tied gathering of help for couples who've planned it themselves and want a steady hand for the finish.",
    summary:
      "You've done the planning and loved it — now hand us the final weeks so you can stop carrying the file and start being a guest at your own wedding. We step in, learn everything you've built, tie up every loose thread and run the days themselves.",
    idealFor: "Self-planners who want to actually enjoy the final stretch and the functions.",
    inclusions: [
      "We join six weeks before the wedding",
      "Two planning meetings + a venue recce",
      "Full review of every vendor contract",
      "Vendor confirmations & final logistics",
      "A run-of-show for each function, to the minute",
      "Rehearsals the day before",
      "Lead coordinator + one assistant on the day",
      "Unlimited calls through the final stretch",
    ],
    image: { id: PHOTO.peonies, alt: "A soft posy of garden blooms in pale pink and cream" },
  },
  {
    slug: "the-guldasta",
    name: "The Guldasta",
    kind: "Partial planning & design",
    flower: "Gulab",
    priceFrom: 750000,
    priceNote: "starting investment",
    bloom: "Our most-chosen package — a full, gathered bouquet of design and vendor curation, with you holding the stems.",
    summary:
      "The middle path, and the one most couples choose. We come in early enough to shape the whole design world and curate the people who'll build it, then carry the planning alongside you and run every main function with a full team. You make the decisions; we make them easy.",
    idealFor: "Couples who want design and direction without surrendering every decision.",
    buildsOn: "The Mogra",
    featured: true,
    inclusions: [
      "We join six to nine months out",
      "Full décor & design direction, palette & mood",
      "Curation & booking of up to eight vendors",
      "Monthly planning meetings",
      "Floor plans, layouts & guest flow",
      "A living budget you can actually read",
      "Lead planner + team across the main functions",
    ],
    image: { id: PHOTO.gardenRose, alt: "A lush gathered bouquet of blush and cream roses" },
  },
  {
    slug: "the-bagh",
    name: "The Bagh",
    kind: "Full planning & design",
    flower: "Genda",
    priceFrom: 1800000,
    priceNote: "starting investment",
    bloom: "The whole garden, tended end to end — bespoke design, our own florals & décor studio, and every logistic carried for you from the roka to the thank-you notes.",
    summary:
      "From the night of the roka to the morning-after breakfast, there is nothing for you to manage. A bespoke design concept, florals and mandap by our own studio, an unlimited vendor team, guest hospitality and travel, and a personal attendant for the two of you across every function. The fullest expression of what we do.",
    idealFor: "Couples who want a singular, fully-designed celebration and their weekends back.",
    buildsOn: "The Guldasta",
    inclusions: [
      "From the roka to the thank-you notes",
      "Unlimited meetings & communication",
      "A bespoke design concept, drawn for you",
      "Florals, mandap & décor by our in-house studio",
      "Full vendor team, no cap",
      "Mehndi, haldi, sangeet & reception, all designed",
      "Guest hospitality, room blocks & travel",
      "On-ground team of six-plus; travel across India included",
      "A personal attendant for the two of you, every function",
    ],
    image: { id: PHOTO.tablescape, alt: "An abundant garden installation of seasonal florals and greenery" },
  },
];

export type ComparisonRow = {
  feature: string;
  posy: string;
  bouquet: string;
  garden: string;
};

export const comparison: ComparisonRow[] = [
  { feature: "When we begin", posy: "6 weeks out", bouquet: "6–9 months", garden: "From the roka" },
  { feature: "Planning meetings", posy: "Two", bouquet: "Monthly", garden: "Unlimited" },
  { feature: "Décor & design direction", posy: "—", bouquet: "Full", garden: "Bespoke" },
  { feature: "Vendor curation", posy: "Review only", bouquet: "Up to 8", garden: "Unlimited" },
  { feature: "Florals, mandap & décor studio", posy: "Add-on", bouquet: "Add-on", garden: "Included, bespoke" },
  { feature: "Floor plans & guest flow", posy: "Yes", bouquet: "Yes", garden: "Yes" },
  { feature: "Run-of-show & rehearsals", posy: "Yes", bouquet: "Yes", garden: "Yes" },
  { feature: "Mehndi, haldi & sangeet", posy: "—", bouquet: "Add-on", garden: "All included" },
  { feature: "Guest hospitality & travel", posy: "—", bouquet: "—", garden: "Included" },
  { feature: "On-ground team", posy: "2", bouquet: "4", garden: "6+" },
  { feature: "On-site across", posy: "Wedding day", bouquet: "Main functions", garden: "Every function" },
  { feature: "Personal attendant for the couple", posy: "—", bouquet: "—", garden: "Yes" },
];

export type AddOn = {
  name: string;
  priceFrom: number;
  description: string;
};

export const addOns: AddOn[] = [
  { name: "Florals & Décor Studio", priceFrom: 600000, description: "Our in-house florals, mandap and stage — genda and mogra grown in the cutting garden and sourced from Rajasthan growers." },
  { name: "Mehndi Function Design", priceFrom: 250000, description: "The mehndi designed with the same care as the wedding — décor, seating, dholak corner, chaat and all." },
  { name: "Sangeet Production", priceFrom: 350000, description: "The whole show: stage, sound, lights and a clean liaison with your choreographer and performers." },
  { name: "Haldi Morning", priceFrom: 150000, description: "A slow, golden morning of haldi and marigold, designed so the photos look like a painting." },
  { name: "Invitation & Trousseau Stationery", priceFrom: 120000, description: "Invites through name tags and the e-vite, on handmade paper with calligraphy by hand." },
  { name: "Honeymoon Concierge", priceFrom: 85000, description: "We plan the after, too — itineraries, reservations and a soft landing wherever you're headed." },
  { name: "Intimate Wedding & Court Marriage", priceFrom: 300000, description: "Up to fifty guests, fully designed — a courtyard, a terrace, a hill-station verandah." },
  { name: "Guest Hospitality Desk", priceFrom: 200000, description: "Room blocks, shuttles, welcome hampers and a guest helpline that answers questions before they're asked." },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
