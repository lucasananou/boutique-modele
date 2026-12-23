/* Textes de la page /guide-des-tailles (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

/** [Taille, FR, Poitrine (cm), Taille (cm), Hanches (cm)] — mensurations du corps, indicatives. */
export const sizeRows = [
  ["XS", "34 - 36", "80 - 84", "62 - 66", "88 - 92"],
  ["S", "36 - 38", "84 - 88", "66 - 70", "92 - 96"],
  ["M", "38 - 40", "88 - 92", "70 - 74", "96 - 100"],
  ["L", "40 - 42", "92 - 98", "74 - 80", "100 - 106"],
  ["XL", "42 - 44", "98 - 104", "80 - 86", "106 - 112"],
  ["XXL", "44 - 46", "104 - 110", "86 - 92", "112 - 118"],
  ["3XL", "46 - 48", "110 - 116", "92 - 98", "118 - 124"],
];

const fr: { title: string; description: string; eyebrow: string; heroTitle: string; subtitle: string; measureTitle: string; measure: string; headers: string[]; lengthsTitle: string; lengths: string[][]; help: string; contact: string } = {
  title: "Guide des tailles",
  description: "Robes de bal de promo et de soirée.",
  eyebrow: "Bien choisir",
  heroTitle: "Guide des tailles",
  subtitle: "Un tableau de correspondance général, puis les mesures réelles de chaque robe sur sa fiche.",
  measureTitle: "Prendre vos mesures",
  measure: "Munissez-vous d'un mètre ruban. Mesurez votre tour de poitrine, votre tour de taille et votre tour de hanches, puis reportez-vous au tableau ci-dessous. Sur chaque fiche produit, les caractéristiques donnent aussi les mesures du vêtement lui-même, taille par taille : comparez-les à une robe qui vous va bien. En cas d'hésitation entre deux tailles, choisissez la plus grande.",
  headers: ["Taille", "FR", "Poitrine (cm)", "Taille (cm)", "Hanches (cm)"],
  lengthsTitle: "Longueurs & coupes",
  lengths: [
    ["Longueurs", "La longueur exacte de chaque pièce est indiquée sur sa fiche produit."],
    ["Tailles numériques", "Certains modèles sont proposés en tailles 36, 38, 40… Il s'agit de tailles polonaises : un 38 polonais correspond à peu près à un 40 français. Fiez-vous aux mesures en centimètres de la fiche."],
    ["Longueur", "La longueur indiquée va du haut de l'épaule à l'ourlet. Pour une robe longue, comparez-la à votre propre mesure épaule-cheville."],
  ],
  help: "Un doute sur votre taille ?",
  contact: "Nous contacter",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
