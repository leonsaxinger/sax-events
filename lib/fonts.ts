import { Anton, Space_Grotesk, Anybody, Plus_Jakarta_Sans, Martian_Mono, Big_Shoulders, Instrument_Serif } from "next/font/google";

// Display face — loud, condensed, high-impact. Built for shouty party
// headlines like "NEXT GENERATION PARTYING". Single weight (400) by design.
export const display = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

// Body face — Space Grotesk: distinctive geometric grotesk with real
// personality (matches the party energy) while staying very legible.
export const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

/* ---- Redesign v2 ------------------------------------------------------
   Anybody: variable WIDTH (50–150) + weight. The width axis is the type
   personality of the redesign — condensed and expanded cuts of the same
   face set against each other like on a club flyer. */

export const wide = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-wide",
  display: "swap",
});

export const text = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const mono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* ---- Entwurf 2 ("Poster-Druck") -------------------------------------- */
export const poster = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-poster",
  display: "swap",
});

export const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});
