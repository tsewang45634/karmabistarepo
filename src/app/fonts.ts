import { Inter, Inter_Tight } from "next/font/google";

// Self-hosted at build time by next/font: visitors' browsers never contact Google.

/** Display face for headings: a tighter cut of Inter, bold and compact. */
export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
