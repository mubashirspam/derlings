import { Pacifico, Fraunces, Manrope } from "next/font/google";

// Display script for the wordmark / seal monogram.
export const script = Pacifico({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

// Serif for headlines and the countdown numerals.
export const serif = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

// Body/UI sans.
export const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

// Combined CSS-variable class to apply on the page root.
export const fontVariables = `${script.variable} ${serif.variable} ${sans.variable}`;
