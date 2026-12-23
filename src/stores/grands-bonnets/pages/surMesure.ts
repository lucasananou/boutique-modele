/* Textes de la page /services/sur-mesure (modèle neutre, à adapter ou retirer du menu). */
import type { Locale } from "@/lib/i18n";

const fr: { title: string; description: string; eyebrow: string; subtitle: string; cta: string; imageAlt: string; steps: string[][] } = {
  title: "Conseil avant commande",
  description: "Un doute sur une taille ou une couleur ? Nous vous aidons à choisir avant de commander.",
  eyebrow: "Service",
  subtitle: "Envoyez-nous le modèle repéré et vos mesures. Nous vous répondons avec la taille conseillée.",
  cta: "Nous contacter",
  imageAlt: "Conseil avant commande",
  steps: [
    ["01", "Votre demande", "Décrivez-nous votre besoin."],
    ["02", "Conseil", "Nous vous orientons vers la solution la plus adaptée."],
    ["03", "Votre choix", "Vous commandez en connaissant la taille conseillée."],
    ["04", "Livraison", "Colis suivi, 6,90 €, offert dès 2 soutiens-gorge."],
  ],
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
