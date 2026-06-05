import { Cormorant, EB_Garamond, Pinyon_Script } from "next/font/google";

/**
 * Display serif — high-contrast, romantic. Used for chapter titles and headings.
 */
export const cormorant = Cormorant({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

/**
 * Body serif — warm, legible at length. Used for running copy.
 */
export const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
});

/**
 * Script accent — used sparingly for single-word flourishes ("bloom", "forever").
 */
export const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  variable: "--font-pinyon",
});

export const fontVariables = `${cormorant.variable} ${ebGaramond.variable} ${pinyonScript.variable}`;
