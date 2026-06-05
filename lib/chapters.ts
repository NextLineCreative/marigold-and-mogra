/**
 * The spine of the site. These six chapters define the home scroll-journey,
 * the buds on the growing vine, and the dots on the mobile stem. Order matters.
 */
export type Chapter = {
  /** DOM id of the chapter <section>, also the hash target. */
  id: string;
  /** Two-digit chapter number, e.g. "01". */
  number: string;
  /** Display title shown in the sticky header and on the bud tooltip. */
  title: string;
  /** One-line description used for the bud's aria-label. */
  blurb: string;
};

export const CHAPTERS: Chapter[] = [
  { id: "seed", number: "01", title: "The Seed", blurb: "Our philosophy — where every wedding begins" },
  { id: "roots", number: "02", title: "Roots", blurb: "The founders' story" },
  { id: "tending", number: "03", title: "Tending", blurb: "How we work, told in growth stages" },
  { id: "bloom", number: "04", title: "In Bloom", blurb: "Our three planning packages" },
  { id: "garden", number: "05", title: "The Garden", blurb: "Real weddings we have grown" },
  { id: "forever", number: "06", title: "Forever", blurb: "Kind words & joining the garden" },
];

export const CHAPTER_IDS = CHAPTERS.map((c) => c.id);
