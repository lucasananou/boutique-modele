/* Textes de la page /livraison-retours (modèle neutre, à adapter). */
import type { Locale } from "@/lib/i18n";

const fr: Record<string, string | string[]> = {
  title: "Livraison & retours",
  description: "Livraison suivie offerte en France métropolitaine, retours acceptés sous 14 jours.",
  eyebrow: "Informations",
  subtitle: "Chaque commande est expédiée avec suivi. Vous disposez de 14 jours pour changer d'avis.",
  h2Shipping: "Livraison",
  shippingP1: "Nos robes sont expédiées depuis l'entrepôt de nos fabricants en Pologne, sous 1 à 3 jours ouvrés après la validation de votre commande. La livraison est offerte en France métropolitaine.",
  shippingItems: ["France métropolitaine : 3 à 5 jours ouvrés après l'expédition.", "Autres destinations : nous consulter avant de commander.", "Suivi de colis transmis dès l'expédition.", "Pour un mariage, commandez au moins trois semaines avant la date."],
  shippingP2: "Un numéro de suivi vous est communiqué par e-mail dès la prise en charge du colis.",
  h2Returns: "Retours & échanges",
  returnsP: "Vous disposez de 14 jours après réception pour changer d'avis. Contactez-nous avant tout envoi : nous vous indiquons l'adresse et la marche à suivre. Les frais de retour sont à votre charge.",
  returnsItems: ["Les articles doivent être non portés, non lavés, avec leurs étiquettes d'origine.", "Remboursement sous 14 jours après réception et contrôle.", "Pour un changement de taille, l'échange est possible dans la limite des stocks disponibles."],
  h2Payment: "Paiement",
  paymentP: "Réglez votre commande par carte bancaire, directement au moment du paiement.",
};

/* Les langues non activées (config.locales) reprennent le français. */
export const copy = { fr, en: fr, he: fr } satisfies Record<Locale, typeof fr>;
