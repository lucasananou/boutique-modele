"use client";

/* Panier (navigateur). Prix et port servent à l'affichage ; /api/checkout recalcule tout depuis la base. */

export interface CartLine { productId: string; slug: string; variantId: string; nom: string; couleur: string; cle: string; taille: string; prix: number; max: number; quantity: number; img: string }
const CLE = "grands-bonnets:panier";
const EVT = "gb:panier";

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
const borne = (l: CartLine, q: number) => Math.min(10, l.max, q);
/** Ajoute une unité. Faux si le stock de cette taille est déjà dans le panier. */
export function addLine(l: Omit<CartLine, "quantity">): boolean {
  const c = readCart(), e = c.find((x) => x.variantId === l.variantId);
  if (e) { const q = borne({ ...e, max: l.max }, e.quantity + 1); if (q === e.quantity) return false; Object.assign(e, l, { quantity: q }); } else c.push({ ...l, quantity: 1 });
  writeCart(c);
  return true;
}
export const setQuantity = (id: string, q: number) => writeCart(readCart().map((l) => (l.variantId === id ? { ...l, quantity: borne(l, q) } : l)).filter((l) => l.quantity > 0));
export const total = (c: CartLine[]) => c.reduce((s, l) => s + l.prix * l.quantity, 0);
export const unites = (c: CartLine[]) => c.reduce((s, l) => s + l.quantity, 0);
export function subscribe(f: () => void) {
  window.addEventListener(EVT, f); window.addEventListener("storage", f); window.addEventListener("pageshow", f);
  return () => { window.removeEventListener(EVT, f); window.removeEventListener("storage", f); window.removeEventListener("pageshow", f); };
}
