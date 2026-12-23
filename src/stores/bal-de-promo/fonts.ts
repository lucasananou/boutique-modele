import { Noto_Sans_Hebrew, Red_Hat_Display } from "next/font/google";

/*
 * Polices de Bal de promo : une seule famille, Red Hat Display (variable).
 * Contrat : --font-serif-src, --font-sans-src et --font-hebrew-src (src/app/globals.css).
 */
const serif = Red_Hat_Display({ variable: "--font-serif-src", subsets: ["latin"], display: "swap", preload: false });
const sans = Red_Hat_Display({ variable: "--font-sans-src", subsets: ["latin"], display: "swap" });
const hebrew = Noto_Sans_Hebrew({ variable: "--font-hebrew-src", subsets: ["hebrew"], display: "swap", preload: false });

export const fontVariables = `${serif.variable} ${sans.variable} ${hebrew.variable}`;
