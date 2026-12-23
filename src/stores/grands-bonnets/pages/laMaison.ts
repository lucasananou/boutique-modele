/* Textes de la page /la-maison (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

const fr: { title: string; description: string; heroTitle: string; subtitle: string; storyEyebrow: string; storyTitle: string; story1: string; story2: string; processEyebrow: string; processTitle: string; steps: string[][]; commitmentsEyebrow: string; commitmentsTitle: string; commitments: string[]; cta: string } = {
  title: "Soutiens-gorge en bonnets F à M.",
  description: "Soutiens-gorge en bonnets F à M.",
  heroTitle: "Une boutique qui commence au bonnet F",
  subtitle: "Soutiens-gorge en bonnets F à M.",
  storyEyebrow: "Notre démarche",
  storyTitle: "Choisir d'abord sa taille",
  story1: "Soutiens-gorge en bonnets F à M.",
  story2: "Chaque fiche affiche les centimètres de la taille choisie et la taille européenne écrite sur l'étiquette.",
  processEyebrow: "Notre exigence",
  processTitle: "Comment nous choisissons nos modèles",
  steps: [
    ["01", "La coupe", "Souple, en mousse fine ou rembourré."],
    ["02", "Les couleurs", "Soutiens-gorge en bonnets F à M."],
    ["03", "Les tailles", "Des modèles disponibles en plusieurs tailles, avec leurs mesures détaillées."],
    ["04", "La livraison", "Colis suivi, 6,90 €, offert dès 2 soutiens-gorge."],
  ],
  commitmentsEyebrow: "Nos engagements",
  commitmentsTitle: "Ce que nous vous garantissons",
  commitments: ["Les centimètres de chaque taille", "Une livraison offerte dès 2 soutiens-gorge", "Des retours acceptés sous 14 jours", "Une réponse à chaque question"],
  cta: "Découvrir la boutique",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
