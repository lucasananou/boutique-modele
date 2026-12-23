/* Textes de la page /rendez-vous (contact) — modèle neutre, à adapter. */
import type { Locale } from "@/lib/i18n";

const fr: Record<string, string> = {
  title: "Nous contacter",
  description: "Une question sur une robe, une taille ou une commande ? Écrivez-nous.",
  eyebrow: "Une question ?",
  subtitle: "Une hésitation sur la taille, la couleur ou le délai de livraison avant le mariage ? Écrivez-nous.",
  contactEyebrow: "Nous joindre",
  body: "Indiquez le modèle qui vous intéresse et vos mesures : nous vous aidons à choisir la bonne taille.",
  response: "Nous répondons par e-mail, du lundi au vendredi.",
  whatsapp: "Par e-mail uniquement pour le moment.",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const pageCopy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
