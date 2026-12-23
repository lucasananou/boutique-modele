/* Textes de la page /la-maison (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

const fr: { title: string; description: string; heroTitle: string; subtitle: string; storyEyebrow: string; storyTitle: string; story1: string; story2: string; processEyebrow: string; processTitle: string; steps: string[][]; commitmentsEyebrow: string; commitmentsTitle: string; commitments: string[]; cta: string } = {
  title: "Robes de bal de promo et de soirée.",
  description: "Robes de bal de promo et de soirée.",
  heroTitle: "Une boutique pour un seul grand jour",
  subtitle: "Robes de bal de promo et de soirée.",
  storyEyebrow: "Notre démarche",
  storyTitle: "Trouver sa tenue sans courir les boutiques",
  story1: "Robes de bal de promo et de soirée.",
  story2: "Nos modèles sont confectionnés par des marques européennes et expédiés directement depuis leur entrepôt en Pologne. Pour chacun, nous publions les mesures réelles du vêtement, taille par taille : c'est le meilleur moyen de choisir à distance.",
  processEyebrow: "Notre exigence",
  processTitle: "Comment nous choisissons nos modèles",
  steps: [
    ["01", "La coupe", "Longueur midi ou longue, manches pour celles qui le souhaitent, décolletés mesurés."],
    ["02", "Les couleurs", "Robes de bal de promo et de soirée."],
    ["03", "Les tailles", "Des modèles disponibles en plusieurs tailles, avec leurs mesures détaillées."],
    ["04", "La livraison", "Colis suivi, offert en France métropolitaine."],
  ],
  commitmentsEyebrow: "Nos engagements",
  commitmentsTitle: "Ce que nous vous garantissons",
  commitments: ["Des mesures réelles sur chaque fiche", "Une livraison suivie offerte", "Des retours acceptés sous 14 jours", "Une réponse à chaque question"],
  cta: "Découvrir la boutique",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
