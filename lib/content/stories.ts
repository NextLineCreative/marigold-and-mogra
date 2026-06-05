import { PHOTO } from "@/lib/images";

export type Credit = { role: string; name: string };

export type Story = {
  slug: string;
  couple: string;
  venue: string;
  location: string;
  season: string;
  date: string;
  year: number;
  guests: number;
  /** Theme accent used on the story page; maps to a palette token. */
  accent: "rose" | "sage" | "gold" | "fern";
  /** Masonry tile shape on the index. */
  aspect: "tall" | "wide" | "square";
  palette: string[];
  florals: string[];
  excerpt: string;
  quote: { text: string; attribution: string };
  narrative: string[];
  hero: { id: string; alt: string };
  gallery: { id: string; alt: string }[];
  credits: Credit[];
};

export const stories: Story[] = [
  {
    slug: "aditi-and-vikram",
    couple: "Aditi & Vikram",
    venue: "Jagmandir Island",
    location: "Udaipur, Rajasthan",
    season: "Winter",
    date: "December 2023",
    year: 2023,
    guests: 350,
    accent: "gold",
    aspect: "tall",
    palette: ["Marigold", "Deep red", "Gold", "Ivory"],
    florals: ["Genda (marigold)", "Gulab (rose)", "Mogra", "Rajnigandha"],
    excerpt:
      "A December wedding by Lake Pichola, where the baraat came across the water by boat and the pheras happened at sunrise.",
    quote: {
      text: "They planned three hundred and fifty people across four days, and somehow it felt like a house party.",
      attribution: "Aditi & Vikram",
    },
    narrative: [
      "Aditi and Vikram both grew up in Udaipur, so coming home to marry by the lake was less a decision than an inevitability. Our job was mostly to get out of the lake's way.",
      "We built the four days around the water: a boat baraat across Lake Pichola, a mandap of marigold and mogra on the ghat, the pheras at first light when the palace turns gold. Three hundred and fifty guests, four functions, one thunderstorm we had a plan for — and the whole point of all of it was two families becoming one over endless cups of chai.",
      "By the last vidaai nobody was sitting on their own side of the family any more. Some weddings you design from nothing; this one, you simply protect.",
    ],
    hero: { id: PHOTO.stringLights, alt: "A lakeside celebration strung with warm lights at dusk" },
    gallery: [
      { id: PHOTO.gardenRose, alt: "Roses in deep red and blush" },
      { id: PHOTO.longTable, alt: "A long banquet table laid under warm lights" },
      { id: PHOTO.coupleDance, alt: "The couple dancing under string lights at night" },
      { id: PHOTO.candles, alt: "Clusters of warm candles and diyas" },
    ],
    credits: [
      { role: "Photography", name: "Reels & Frames" },
      { role: "Venue", name: "Jagmandir Island, Udaipur" },
      { role: "Planning & décor", name: "Marigold & Mogra" },
      { role: "Catering", name: "Khaas Bagh" },
      { role: "Sangeet", name: "Manganiyar folk + DJ Aqeel" },
    ],
  },
  {
    slug: "fatima-and-rohan",
    couple: "Fatima & Rohan",
    venue: "A private farmhouse",
    location: "Chhatarpur, New Delhi",
    season: "Autumn",
    date: "November 2022",
    year: 2022,
    guests: 280,
    accent: "rose",
    aspect: "wide",
    palette: ["Ivory", "Sage", "Blush", "Gold"],
    florals: ["Gulab (rose)", "Jasmine", "Rajnigandha", "Foliage"],
    excerpt:
      "A two-faith celebration on a Delhi farm — a nikah on Friday, pheras on Sunday, and one extremely happy mehndi in between.",
    quote: {
      text: "Two faiths, two families, one impossibly loud dance floor. They held all of it.",
      attribution: "Fatima & Rohan",
    },
    narrative: [
      "Fatima and Rohan asked for a wedding that belonged to both of them entirely — a nikah and a Hindu ceremony, neither watered down. We gave it a weekend and a Delhi farmhouse.",
      "Friday's nikah sat under a canopy of jasmine; Sunday's mandap and pheras under a sky of marigold. The mehndi and sangeet in between ran past two in the morning. A November thunderstorm rerouted the baraat indoors with ninety seconds' notice; almost nobody noticed, which is the whole job.",
      "Two hundred and eighty guests, two ceremonies, a dinner where the toasts came in three languages. By the last function the families had stopped keeping score.",
    ],
    hero: { id: PHOTO.tablescape, alt: "A lush ceremony installation of seasonal florals and greenery" },
    gallery: [
      { id: PHOTO.peonies, alt: "Blowsy garden roses in bloom" },
      { id: PHOTO.toast, alt: "Guests raising a toast at a celebration" },
      { id: PHOTO.placeSetting, alt: "A place setting in ivory and gold" },
      { id: PHOTO.ringsBlooms, alt: "Wedding rings resting among small blooms" },
    ],
    credits: [
      { role: "Photography", name: "The Newby Eyes" },
      { role: "Venue", name: "A private farmhouse, Chhatarpur" },
      { role: "Planning & décor", name: "Marigold & Mogra" },
      { role: "Catering", name: "Dilli Darbar" },
      { role: "Music", name: "Sufi qawwali + dhol" },
    ],
  },
  {
    slug: "priya-and-arjun",
    couple: "Priya & Arjun",
    venue: "A private beach villa",
    location: "Morjim, Goa",
    season: "Late Winter",
    date: "January 2023",
    year: 2023,
    guests: 120,
    accent: "sage",
    aspect: "tall",
    palette: ["Shell", "Sea-glass", "Sun-gold", "White"],
    florals: ["Frangipani", "Jasmine", "Palm", "Orchids"],
    excerpt:
      "A barefoot beach wedding in Goa, where the pheras faced the sea and the sangeet became a bonfire.",
    quote: {
      text: "We wanted sand between our toes and our grandmothers happy. We somehow got both.",
      attribution: "Priya & Arjun",
    },
    narrative: [
      "Priya and Arjun, a Mumbai couple worn out by the idea of a banquet hall, married on a Goa beach with the tide going out behind them. The brief was unusual and exact: don't make it look like a shaadi.",
      "So we leaned all the way into the place. Frangipani and jasmine instead of heavy arrangements, a mandap of driftwood and palm, long susegad afternoons, the pheras timed to the sunset. The sangeet on the sand turned, as it should, into a bonfire and a feni-fuelled dance floor.",
      "When the toasts landed at dusk the planning was over and it was just two families barefoot at the shore on a perfect evening.",
    ],
    hero: { id: PHOTO.coastalGrass, alt: "Coastal grasses by the water at dusk" },
    gallery: [
      { id: PHOTO.bouquetHands, alt: "Hands tying a loose seasonal bouquet" },
      { id: PHOTO.gardenPath, alt: "A path leading toward the water" },
      { id: PHOTO.ceremonyChairs, alt: "Ceremony seating dressed with petals" },
      { id: PHOTO.vows, alt: "A couple exchanging vows outdoors" },
    ],
    credits: [
      { role: "Photography", name: "Tinted Frames" },
      { role: "Venue", name: "A private villa, Morjim" },
      { role: "Planning & décor", name: "Marigold & Mogra" },
      { role: "Catering", name: "Coastal table by Gunpowder" },
      { role: "Music", name: "Goan trumpet + DJ" },
    ],
  },
  {
    slug: "ananya-and-karthik",
    couple: "Ananya & Karthik",
    venue: "A heritage tharavadu",
    location: "near Kochi, Kerala",
    season: "Spring",
    date: "April 2023",
    year: 2023,
    guests: 250,
    accent: "fern",
    aspect: "square",
    palette: ["Jasmine white", "Leaf green", "Gold", "Kumkum red"],
    florals: ["Mallipoo (jasmine)", "Rose", "Banana leaf", "Lotus"],
    excerpt:
      "A South-Indian wedding wrapped in jasmine and banana leaf — a muhurtam at dawn, a sadhya served on the floor.",
    quote: {
      text: "Every aunt cried, the filter coffee never stopped, and the mallipoo smelled like my whole childhood.",
      attribution: "Ananya & Karthik",
    },
    narrative: [
      "Ananya is Tamil, Karthik is Telugu, and they wanted both their traditions whole, not blended into something neither family recognised. We found them a heritage tharavadu near Kochi and let the green of Kerala do most of the work.",
      "A muhurtam at dawn under what felt like a kilometre of jasmine; a sadhya served on banana leaf to two hundred and fifty guests sitting cross-legged on the floor; a nadaswaram that needed no microphone. Both grandmothers' kanjeevarams made an appearance, and so did a great deal of filter coffee.",
      "It was the most unhurried big wedding we've ever made — and proof that 250 guests can still feel like one large, slightly emotional family.",
    ],
    hero: { id: PHOTO.greenhouse, alt: "A lush green heritage setting for a wedding" },
    gallery: [
      { id: PHOTO.fernForest, alt: "Unfurling green foliage in soft light" },
      { id: PHOTO.pressedFlowers, alt: "A soft scatter of jasmine and petals" },
      { id: PHOTO.tablescape, alt: "A floral installation in white and green" },
      { id: PHOTO.centerpiece, alt: "A bright floral centrepiece" },
    ],
    credits: [
      { role: "Photography", name: "Lightbucket" },
      { role: "Venue", name: "A heritage tharavadu, near Kochi" },
      { role: "Planning & décor", name: "Marigold & Mogra" },
      { role: "Catering", name: "Sadhya by Kappa & Co" },
      { role: "Music", name: "Nadaswaram ensemble" },
    ],
  },
  {
    slug: "simran-and-jai",
    couple: "Simran & Jai",
    venue: "A palace hotel",
    location: "Chandigarh, Punjab",
    season: "Winter",
    date: "February 2024",
    year: 2024,
    guests: 450,
    accent: "rose",
    aspect: "wide",
    palette: ["Phulkari pink", "Gold", "Marigold", "Maroon"],
    florals: ["Marigold garlands", "Gerbera", "Rose", "Genda"],
    excerpt:
      "Four hundred and fifty people, a baraat on a white horse, and enough dhol to wake all of Chandigarh.",
    quote: {
      text: "They warned us a Punjabi wedding can't be elegant. Ours was — and still the loudest in the city.",
      attribution: "Simran & Jai",
    },
    narrative: [
      "Simran and Jai wanted the big, golden Punjabi wedding done with taste — not turned down a notch. We took them at their word and then kept it tasteful at full volume.",
      "A jaago at midnight, a baraat on a white horse behind a moving wall of dhol, an anand karaj at the gurudwara at first light, and a reception that simply refused to end. Marigold on every surface, phulkari over every chair, four hundred and fifty plates of food and not one of them late.",
      "It was our largest wedding of the year and, against the odds, one of the calmest to run — because the plan had been budding quietly for eight months before anyone heard a single dhol.",
    ],
    hero: { id: PHOTO.toast, alt: "A large celebration mid-toast under warm light" },
    gallery: [
      { id: PHOTO.stringLights, alt: "Festive lights strung above a reception" },
      { id: PHOTO.ceremonyAisle, alt: "A flower-lined ceremony aisle" },
      { id: PHOTO.weddingCake, alt: "Gold-banded wedding rings" },
      { id: PHOTO.winterEvergreen, alt: "Pink blossoms and foliage" },
    ],
    credits: [
      { role: "Photography", name: "Frames & Co" },
      { role: "Venue", name: "A palace hotel, Chandigarh" },
      { role: "Planning & décor", name: "Marigold & Mogra" },
      { role: "Catering", name: "Bhai Sahib Caterers" },
      { role: "Music", name: "Dhol + Punjabi DJ" },
    ],
  },
  {
    slug: "aaria-and-sam",
    couple: "Aaria & Sam",
    venue: "A hillside homestay",
    location: "Kasauli, Himachal Pradesh",
    season: "Spring",
    date: "May 2023",
    year: 2023,
    guests: 30,
    accent: "fern",
    aspect: "tall",
    palette: ["Pine green", "Mist", "Blush", "White"],
    florals: ["Wild rose", "Deodar pine", "Rhododendron", "Foraged"],
    excerpt:
      "Thirty people, a deodar forest, a short hike to the mandap. Our smallest wedding, and quietly one of our favourites.",
    quote: {
      text: "We were afraid small would feel like less. It felt like exactly enough.",
      attribution: "Aaria & Sam",
    },
    narrative: [
      "Aaria and Sam wanted to begin their marriage out of breath and laughing, so we planned an intimate wedding at a homestay in the Himachal hills — mostly a matter of getting thirty people safely up to a mandap among the deodars, and then getting ourselves out of the way.",
      "Wild rose and rhododendron, foraged pine, vows in air thin enough to need catching, and a bonfire supper back at the homestay afterward with exactly one toast each.",
      "It was the smallest wedding we've ever made, and it rhymed with the mango-orchard wedding that started Marigold & Mogra a decade earlier. We didn't say so at the time. We just drove down the hill very happy.",
    ],
    hero: { id: PHOTO.orchard, alt: "Golden-hour light across a hillside" },
    gallery: [
      { id: PHOTO.springBranches, alt: "Foraged flowering branches" },
      { id: PHOTO.wildflowers, alt: "A handful of hill wildflowers" },
      { id: PHOTO.vows, alt: "A couple exchanging vows outdoors" },
      { id: PHOTO.meadow, alt: "A soft mountain meadow in late light" },
    ],
    credits: [
      { role: "Film", name: "Hillsong Films" },
      { role: "Stay", name: "A homestay, Kasauli" },
      { role: "Planning & florals", name: "Marigold & Mogra" },
      { role: "Supper", name: "Open-fire by Ember & Ash" },
    ],
  },
];

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

export const storySlugs = stories.map((s) => s.slug);
