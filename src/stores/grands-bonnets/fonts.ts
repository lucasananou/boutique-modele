import localFont from "next/font/local";
import { Noto_Sans_Hebrew } from "next/font/google";

/*
 * Police de Grands Bonnets : Rubik variable (fichier de la maquette validée).
 * Contrat : --font-serif-src, --font-sans-src et --font-hebrew-src (src/app/globals.css).
 */
const serif = localFont({ src: "./Rubik.woff2", variable: "--font-serif-src", weight: "400 700", display: "swap", preload: false });
const sans = localFont({ src: "./Rubik.woff2", variable: "--font-sans-src", weight: "400 700", display: "swap" });
const hebrew = Noto_Sans_Hebrew({ variable: "--font-hebrew-src", subsets: ["hebrew"], display: "swap", preload: false });

// Le sitemap importe la vitrine depuis une route : next/font/local n'y est pas chargé, d'où le `?.`.
export const fontVariables = [serif, sans, hebrew].map((f) => f?.variable ?? "").join(" ").trim();
