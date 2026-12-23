/** Vente ouverte seulement avec NEXT_PUBLIC_VENTE_OUVERTE=1 (lue à la construction) : sinon catalogue consultable, aucune commande possible. */
export const venteOuverte = process.env.NEXT_PUBLIC_VENTE_OUVERTE === "1";
export const BIENTOT = "Ouverture bientôt";
