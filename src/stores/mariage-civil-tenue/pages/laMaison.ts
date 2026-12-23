/* Textes de la page /la-maison (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

const fr: { title: string; description: string; heroTitle: string; subtitle: string; storyEyebrow: string; storyTitle: string; story1: string; story2: string; processEyebrow: string; processTitle: string; steps: string[][]; commitmentsEyebrow: string; commitmentsTitle: string; commitments: string[]; cta: string } = {
  title: "Tenues pour un mariage civil.",
  description: "Tenues pour un mariage civil.",
  heroTitle: "Une boutique pour un seul grand jour",
  subtitle: "Tenues pour un mariage civil.",
  storyEyebrow: "Notre démarche",
  storyTitle: "Trouver sa tenue sans courir les boutiques",
  story1: "Tenues pour un mariage civil.",
  story2: "Nos modèles sont confectionnés par des marques européennes et expédiés directement depuis leur entrepôt en Pologne. Pour chacun, nous publions les mesures réelles du vêtement, taille par taille : c'est le meilleur moyen de choisir à distance.",
  processEyebrow: "Notre exigence",
  processTitle: "Comment nous choisissons nos modèles",
  steps: [
    ["01", "La coupe", "Longueur midi ou longue, manches pour celles qui le souhaitent, décolletés mesurés."],
    ["02", "Les couleurs", "Tenues pour un mariage civil."],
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
