import { shippingCost } from "@/lib/shipping";
import { store } from "@/stores";
import { eur } from "./prix";

/* Textes du port, tirés de la règle que le checkout applique (config.commerce.shipping). */
const regle = store.commerce.shipping!;
export const TARIF = eur(regle.flatRate);
export const PORT = `Livraison ${TARIF}, offerte dès ${regle.freeFromQuantity} soutiens-gorge`;
export const portDe = (quantite: number, montant: number) => shippingCost(quantite, montant);
