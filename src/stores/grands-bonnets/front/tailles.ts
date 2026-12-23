/* Tailles françaises : tour de dos + bonnet. Règles et sources : guide des tailles (pages/Textes.tsx). */

export const DOS = ["80", "85", "90", "95", "100", "105", "110", "115", "120"];
export const BONNETS = ["F", "G", "H", "I", "J", "K", "L", "M"];

export interface Taille { d: string | null; b: string | null }
/** « 90G », « 90 », « G » ou « » → tour de dos et bonnet ; toute autre valeur est ignorée. */
export function lireTaille(s: string | undefined | null): Taille {
  const m = /^(\d{2,3})?([F-M])?$/.exec(s ?? "");
  return { d: m?.[1] && DOS.includes(m[1]) ? m[1] : null, b: m?.[2] ?? null };
}
export const ecrire = (t: Taille) => (t.d ?? "") + (t.b ?? "");

/** Taille européenne : tour de dos moins 15, même lettre. */
export const europe = (d: string) => String(+d - 15);
/** Centimètres. Identiques aux tableaux du fabricant sur les 1 360 tailles du catalogue. */
export const dessous = (d: string): [number, number] => [+d - 17, +d - 13];
export const poitrine = (d: string, b: string): [number, number] => { const x = +d + 7 + 2 * (b.charCodeAt(0) - 70); return [x, x + 2]; };
export const ecart = (b: string): [number, number] => { const x = 22 + 2 * (b.charCodeAt(0) - 70); return [x, x + 2]; };

/** Une des tailles `t` correspond-elle au dos et au bonnet demandés (chacun facultatif) ? */
export const va = (t: string[], d?: string | null, b?: string | null) => t.some((x) => (!d || (x.startsWith(d) && x.length === d.length + 1)) && (!b || x.endsWith(b)));
export const modeles = (n: number) => `${n} modèle${n > 1 ? "s" : ""}`;
