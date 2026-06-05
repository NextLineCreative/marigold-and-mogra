export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  initials: string;
  accent: "rose" | "sage" | "gold" | "fern";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We came to Marigold & Mogra exhausted by a year of WhatsApp groups, and somehow they made the last six weeks the calmest of the whole wedding. On the day itself I didn't touch my phone once.",
    name: "Aditi & Vikram",
    detail: "Married at Jagmandir, Udaipur · Winter 2023",
    initials: "AV",
    accent: "gold",
  },
  {
    quote:
      "They planned a two-faith wedding for two hundred and eighty people and made it feel intimate. When the storm hit, they'd already solved it before we even knew there was a problem.",
    name: "Fatima & Rohan",
    detail: "Married in New Delhi · Autumn 2022",
    initials: "FR",
    accent: "rose",
  },
  {
    quote:
      "As the mother of the bride I expected to spend the wedding managing things. Instead I got to be a guest at my own daughter's shaadi. I will never be able to thank Meera and Aanya enough.",
    name: "Mrs. Reema Malhotra",
    detail: "Mother of the bride · Jaipur",
    initials: "RM",
    accent: "sage",
  },
  {
    quote:
      "I've shot over two hundred weddings and I ask who the planner is before I sign. When it's Marigold & Mogra, I say yes immediately. They run a calm, kind, ruthlessly organised set.",
    name: "Karan Sippy",
    detail: "Photographer, Reels & Frames",
    initials: "KS",
    accent: "gold",
  },
  {
    quote:
      "We had four hundred and fifty guests and a baraat on a horse, and it still felt handheld the whole way through. They thought about details we didn't know existed.",
    name: "Simran & Jai",
    detail: "Married in Chandigarh · Winter 2024",
    initials: "SJ",
    accent: "rose",
  },
];
