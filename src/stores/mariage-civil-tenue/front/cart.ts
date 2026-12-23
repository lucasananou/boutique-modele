"use client";

/* Panier (navigateur). Les prix servent à l'affichage ; /api/checkout les recalcule depuis la base. */

export interface CartLine { productId: string; slug: string; variantId: string; nom: string; couleur: string; taille: string; seul: string; prix: number; quantity: number; img: string }
const CLE = "mariage-civil-tenue:panier";
const EVT = "mct:panier";

export function readCart(): CartLine[] {
  try {
    const x = JSON.parse(localStorage.getItem(CLE) || "[]");
    return Array.isArray(x) ? x.filter((l) => l?.variantId && l.quantity > 0) : [];
  } catch { return []; }
}
export function writeCart(lignes: CartLine[]) {
  try { localStorage.setItem(CLE, JSON.stringify(lignes)); } catch { /* navigation privée */ }
  window.dispatchEvent(new Event(EVT));
}
export function addLine(l: Omit<CartLine, "quantity">) {
  const c = readCart();
  const e = c.find((x) => x.variantId === l.variantId);
  if (e) e.quantity = Math.min(10, e.quantity + 1); else c.push({ ...l, quantity: 1 });
  writeCart(c);
}
export const setQuantity = (id: string, q: number) => writeCart(readCart().map((l) => (l.variantId === id ? { ...l, quantity: Math.min(10, q) } : l)).filter((l) => l.quantity > 0));
export const total = (c: CartLine[]) => c.reduce((s, l) => s + l.prix * l.quantity, 0);
export { eur } from "./prix";
export function subscribe(f: () => void) {
  window.addEventListener(EVT, f); window.addEventListener("storage", f);
  return () => { window.removeEventListener(EVT, f); window.removeEventListener("storage", f); };
}
