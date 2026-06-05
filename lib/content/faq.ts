export type FaqItem = {
  category: string;
  question: string;
  answer: string;
};

export const faqCategories = ["Getting started", "How we work", "Details & logistics"] as const;

export const faqs: FaqItem[] = [
  {
    category: "Getting started",
    question: "How far in advance should we reach out?",
    answer:
      "Most couples find us twelve to eighteen months ahead, and for full planning that's the sweet spot. Peak wedding season — roughly November through February — fills the fastest, so if your dates fall there, reach out early. That said, we keep a little room each season for shorter timelines, so ask anyway. The worst we can say is that we're full.",
  },
  {
    category: "Getting started",
    question: "How many weddings do you take each year?",
    answer:
      "Twenty, deliberately — even the grand, four-day ones. We'd rather turn away work than spread ourselves so thin that yours becomes one of three that weekend. When a season fills, it's genuinely full; we don't quietly add more.",
  },
  {
    category: "Getting started",
    question: "What does it cost to work with you?",
    answer:
      "Our packages begin at ₹2.5 lakh for month-of coordination, ₹7.5 lakh for partial planning and design, and ₹18 lakh for full planning. Where you land depends on scope, guest count, the number of functions and how much you'd like us to carry. You'll always get a clear, itemised proposal — GST included — before you commit to anything.",
  },
  {
    category: "Getting started",
    question: "Do you have a minimum budget?",
    answer:
      "We don't enforce a hard minimum, but we plan best for couples whose overall wedding budget starts around ₹50 lakh, simply because that's where our design and vendor relationships have the most room to work. For smaller, intimate celebrations, look at our intimate-wedding add-on — it's built exactly for that.",
  },
  {
    category: "How we work",
    question: "What's the difference between the three packages?",
    answer:
      "The Mogra is month-of coordination: you plan, we land the plane. The Guldasta is partial planning and design: we join early, shape the whole look and curate your vendors, then run every main function. The Bagh is full planning from the roka to the thank-you notes, including our in-house florals and décor and a personal attendant for the two of you. There's a full comparison on the Packages page.",
  },
  {
    category: "How we work",
    question: "Do you do the flowers and décor yourselves?",
    answer:
      "Often, yes — florals are in our name and our roots. Our in-house studio handles mandap, stage and installation; it's included with The Bagh and available as an add-on with the other packages. When a wedding calls for something outside our studio's hands — a very particular regional tradition, an enormous build — we curate and direct a specialist we trust.",
  },
  {
    category: "How we work",
    question: "Will you actually be there, across all the functions?",
    answer:
      "Always, with a team — from the mehndi to the vidaai. A lead planner you've worked with the whole way through is on the ground before the first delivery and stays past the last function, never a stranger handed your file the week before. Team size scales with the package, from two on The Mogra to six-plus on The Bagh.",
  },
  {
    category: "How we work",
    question: "Can you plan an interfaith or multi-regional wedding?",
    answer:
      "Yes, and gladly — they're some of our favourite weddings to make. We've planned Hindu-Muslim and Sikh-Christian celebrations, Tamil-Telugu and Punjabi-South pairings, and two-bride and two-groom weddings. We come to learn your rituals, not to flatten them into a house style, and we'll never assume which of you is doing what.",
  },
  {
    category: "Details & logistics",
    question: "Do you travel — can you plan a destination wedding?",
    answer:
      "We do, constantly. Udaipur and Rajasthan are home, but we regularly plan across India — Goa beaches, Kerala backwaters, the Himachal hills, palace cities — and have followed couples as far as a vineyard abroad. Travel and stay beyond Rajasthan is quoted simply and transparently, never marked up.",
  },
  {
    category: "Details & logistics",
    question: "What if it rains — or the muhurat is at four in the morning?",
    answer:
      "We plan for weather and for timing the way we plan for everything else: early and in writing. Every outdoor function has a real backup we'd be genuinely happy to use, and a dawn muhurat just means we're up before it. The call gets made on a clear timeline, with you, so nobody is refreshing a forecast at sunrise.",
  },
  {
    category: "Details & logistics",
    question: "Do you handle the whole weekend — mehndi, haldi, sangeet?",
    answer:
      "We love a full-weekend wedding. Mehndi, haldi, sangeet and the reception are built into The Bagh and available as add-ons otherwise. We can also handle guest hospitality — room blocks, shuttles, welcome hampers and a helpline that answers questions before they're asked.",
  },
  {
    category: "Details & logistics",
    question: "How do payments and contracts work?",
    answer:
      "A signed agreement and a 40% retainer reserve your dates; the balance is split into a small number of milestone payments, with the final one due two weeks before the wedding. Everything is itemised with GST, and you'll always know what's been spent and what's left. No surprises is a design principle for us, not just a billing one.",
  },
];
