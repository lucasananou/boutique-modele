/* Textes de la page /guide-des-tailles (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

/** [Tour de dos français, européen, dessous de poitrine (cm)]. */
export const sizeRows = [
  ["80", "65", "63 - 67"], ["85", "70", "68 - 72"], ["90", "75", "73 - 77"], ["95", "80", "78 - 82"], ["100", "85", "83 - 87"],
  ["105", "90", "88 - 92"], ["110", "95", "93 - 97"], ["115", "100", "98 - 102"], ["120", "105", "103 - 107"],
];

const fr: { title: string; description: string; eyebrow: string; heroTitle: string; subtitle: string; measureTitle: string; measure: string; headers: string[]; lengthsTitle: string; lengths: string[][]; help: string; contact: string } = {
  title: "Guide des tailles",
  description: "Soutiens-gorge en bonnets F à M.",
  eyebrow: "Bien choisir",
  heroTitle: "Guide des tailles",
  subtitle: "Taille française, taille européenne et centimètres.",
  measureTitle: "Prendre vos mesures",
  measure: "Mesurez le tour sous la poitrine, bien ajusté, puis le tour à l'endroit le plus fort, sans serrer.",
  headers: ["Dos FR", "Dos EU", "Sous la poitrine (cm)"],
  lengthsTitle: "Bonnets",
  lengths: [["Bonnets", "Chaque bonnet compte 2 cm de tour de poitrine."]],
  help: "Un doute sur votre taille ?",
  contact: "Nous contacter",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
