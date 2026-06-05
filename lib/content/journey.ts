import { PHOTO } from "@/lib/images";

/* =========================================================================
   Copy for the home scroll-journey: hero + Chapters 01–03 and 06's
   newsletter. (Packages → packages.ts, weddings → stories.ts,
   testimonials → testimonials.ts.)
   ========================================================================= */

export const hero = {
  eyebrow: "An Udaipur wedding atelier · est. 2014",
  // Rendered with the "&" in script and "grown" underlined.
  headlineLead: "Some weddings are staged.",
  headlineScript: "Ours are grown.",
  body: "Marigold & Mogra is a small, garden-rooted planning studio in Udaipur. We tend each celebration the way you would a garden — slowly, with our hands in the soil — from the first mehndi to the last vidaai, until it becomes wholly, unmistakably yours.",
  primaryCta: { label: "Wander the journey", href: "#seed" },
  secondaryCta: { label: "Tell us your love story", href: "/inquiry" },
  scrollCue: "Scroll to plant the seed",
};

export const stats = [
  { value: "11", label: "seasons in bloom", suffix: "" },
  { value: "160", label: "weddings grown", suffix: "+" },
  { value: "20", label: "celebrations a year", suffix: " only" },
  { value: "1", label: "studio, two founders", suffix: "" },
];

/* — Chapter 01 · The Seed — philosophy ————————————————————————————— */
export const seed = {
  lead: "Every wedding begins the same way a garden does — as a single, quiet idea, held in two pairs of hands.",
  paragraphs: [
    "We don't believe a wedding can be ordered from a catalogue. It has to be grown from who you already are: the way your families tease each other across the table, the song that empties a sangeet floor, the city you first fell in love in.",
    "So we plant slowly. We follow what's in bloom rather than what's in fashion — genda and rose in the winter season, mogra and tuberose in the heat. We leave room for the unplanned: the toast that runs long, the chacha who knows every Kishore Kumar song, the monsoon cloud that arrives anyway.",
    "What grows is never the same twice. That is exactly the point.",
  ],
  tenets: [
    {
      name: "Seasonal",
      body: "We design around what the land is actually offering that month — marigold and gulab in peak wedding season, fragrant mogra and rajnigandha through summer. Nothing flown in, out of its season.",
    },
    {
      name: "Personal",
      body: "No house template stamped on top of you, and no two families flattened into one 'package'. We begin with your story — and your rituals — and let every choice grow outward from there.",
    },
    {
      name: "Unhurried",
      body: "We take a deliberately small number of weddings a year, even the grand, many-day ones, so yours is never one of three that weekend. You get our whole attention.",
    },
  ],
};

/* — Chapter 02 · Roots — the founders' story ——————————————————————— */
export const roots = {
  lead: "Marigold & Mogra grew from a crate of genda and a shared, slightly reckless idea.",
  story: [
    "Meera learned flowers in her grandmother's haveli courtyard garden in Rajasthan, where she was paid in strings of mogra to deadhead the roses. She arrived in Udaipur as a florist, certain she'd spend her life arranging other people's celebrations.",
    "Aanya ran events for a heritage hotel in Kochi before the lakes of Udaipur caught her too. The two met, improbably, fighting over the last crate of marigold at Jaipur's Phool Mandi on a wet monsoon morning in 2014. They split it down the middle and talked until the market closed.",
    "Six months later they planned a friend's wedding in a mango orchard — forty guests, one dholak, a tower of mithai on a charpai. By the time the last guest left, Marigold & Mogra existed. We've been growing it, carefully, ever since: from a desk above a flower shop to a small studio and a team we'd trust with our own families.",
  ],
  quote: {
    text: "We promised each other we'd stay small enough to remember every couple's name — and every flower we put in their hands.",
    attribution: "Meera & Aanya, founders",
  },
  portrait: { id: PHOTO.portraitNell, alt: "Meera and Aanya, the founders of Marigold & Mogra, in their Udaipur studio" },
  scene: { id: PHOTO.bouquetHands, alt: "Hands gathering a loose, seasonal bouquet of garden flowers" },
};

/* — Chapter 03 · Tending — the process, as growth stages ——————————— */
export type GrowthStage = {
  step: string;
  name: string;
  botanical: string;
  when: string;
  body: string;
  doing: string[];
};

export const tending: { lead: string; stages: GrowthStage[] } = {
  lead: "Planning with us unfolds in four seasons of growth. You're never more than one stage ahead of yourself.",
  stages: [
    {
      step: "01",
      name: "Sowing",
      botanical: "the seed goes in",
      when: "Weeks 1–3",
      body: "We begin with a long, unhurried conversation about the two of you — your families, your rituals, the feeling you want the days to leave behind. Not décor, not yet. By the end we've drawn the shape of the celebration and agreed on its soul.",
      doing: ["Love-story session", "Vision & guiding words", "Budget architecture", "City, dates & muhurat strategy"],
    },
    {
      step: "02",
      name: "Rooting",
      botanical: "roots reach down",
      when: "The long middle",
      body: "The structure goes in underground. We curate and book the people who'll bring it to life — caterer, pandit or qazi, décor, dhol, mehndi artist, photographer — build the full design world, and keep a living budget you can actually read.",
      doing: ["Vendor curation & booking", "Full décor & design direction", "Floor plans & flow", "Living budget & timeline"],
    },
    {
      step: "03",
      name: "Budding",
      botanical: "buds form, tight and green",
      when: "Final 8 weeks",
      body: "Everything tightens into a plan. We confirm every count and contract, write a minute-by-minute run of show for each function — mehndi, haldi, sangeet, the pheras, the reception — and run the rehearsals.",
      doing: ["Run-of-show for every function", "Vendor confirmations", "Final counts & seating", "Rehearsals & cue sheets"],
    },
    {
      step: "04",
      name: "Blooming",
      botanical: "everything opens at once",
      when: "The days themselves",
      body: "You wake up with nothing to manage. Our team is on the ground before the first delivery and stays past the last function — cueing the baraat and the dhol, steaming a lehenga, tucking your nani's brooch into the kalire, walking you to the vidaai.",
      doing: ["Full on-ground team", "Vendor & timeline direction", "Quiet problem-solving", "Pack-down & farewell"],
    },
  ],
};

/* — Chapter 06 · Forever — newsletter ("join the garden") —————————— */
export const newsletter = {
  eyebrow: "Join the garden",
  heading: "Letters from the studio",
  body: "Six seasonal letters a year — what's in bloom, a real wedding fresh from the field, and the rare open date before it's spoken for. No noise, ever.",
  placeholder: "you@example.com",
  cta: "Plant me in",
  fineprint: "We send roughly every other month. Unsubscribe with one tap; we'll still wish you well.",
  success: "Welcome to the garden — watch your inbox for the next letter.",
};
