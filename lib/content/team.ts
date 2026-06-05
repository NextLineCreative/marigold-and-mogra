import { PHOTO } from "@/lib/images";

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  /** A small botanical flourish — their flower of choice. */
  inBloom: string;
  portrait: { id: string; alt: string };
};

export const team: TeamMember[] = [
  {
    name: "Meera Rathore",
    role: "Co-founder · Creative Director",
    bio: "Meera learned flowers in her grandmother's haveli courtyard garden and never quite left it. She draws every design concept by hand and still ties most of the bridal kalire and bouquets herself.",
    inBloom: "Mogra (jasmine)",
    portrait: { id: PHOTO.portraitNell, alt: "Portrait of Meera Rathore, co-founder and creative director" },
  },
  {
    name: "Aanya Nair",
    role: "Co-founder · Head of Planning",
    bio: "Aanya ran events for a heritage hotel in Kochi before the lakes of Udaipur caught her. She is the reason the timelines hold, the baraat arrives, and the rain plan is already in motion before the first cloud.",
    inBloom: "Gulab (rose)",
    portrait: { id: PHOTO.portraitSaoirse, alt: "Portrait of Aanya Nair, co-founder and head of planning" },
  },
  {
    name: "Tara Menon",
    role: "Lead Planner",
    bio: "A former theatre stage manager, Tara can read a room and a run-of-show at the same time. If you've ever wondered who's quietly cueing the dhol, it's her.",
    inBloom: "Rajnigandha (tuberose)",
    portrait: { id: PHOTO.portraitTeam1, alt: "Portrait of Tara Menon, lead planner" },
  },
  {
    name: "Kabir Khanna",
    role: "Floral & Décor Director",
    bio: "Kabir runs our cutting garden and the studio it feeds. He sources from Rajasthan growers by name and believes a mandap should look like it was gathered, not built.",
    inBloom: "Genda (marigold)",
    portrait: { id: PHOTO.portraitTeam2, alt: "Portrait of Kabir Khanna, floral and décor director" },
  },
];
