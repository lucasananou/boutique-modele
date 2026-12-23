import { store } from "@/stores";

/**
 * Règle de port de la boutique (config.commerce.shipping), en unités mineures de
 * la devise du catalogue. Fonction pure, partagée par le checkout (qui fait foi)
 * et par l'affichage du panier : un seul calcul, donc un seul montant.
 */
export function shippingCost(quantity: number, amount: number): number {
  const rule = store.commerce.shipping;
  if (!rule || quantity <= 0) return 0;
  if (rule.freeFromQuantity && quantity >= rule.freeFromQuantity) return 0;
  if (rule.freeOver !== null && amount >= rule.freeOver) return 0;
  return rule.flatRate;
}
