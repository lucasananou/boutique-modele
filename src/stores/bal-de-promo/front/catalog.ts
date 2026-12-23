import { cache } from "react";
import { getAllProducts } from "@/lib/products";
import { variantPrice } from "@/lib/productUtils";
import type { Product } from "@/lib/types";
import { famille, TAILLES } from "./contenus";

/* Catalogue de la vitrine : robes actives lues en base. */

export interface Photo { src: string; alt: string; ia?: boolean }
export interface Coloris { nom: string; hex: string; famille: string; tailles: string[]; images: Photo[] }
export interface Declinaison { id: string; couleur: string; taille: string; prix: number }
/** Mesures d'une taille ; `couleur` quand le fabricant taille différemment selon le coloris. */
export interface Mesure { taille: string; couleur?: string; valeurs: Record<string, string> }
export interface Robe {
  id: string; slug: string; nom: string; type: string; prix: number; rayon: string; ample: boolean; court: string; texte: string[];
  matiere: string; doublure: string; noteLongueur: string; couleurs: Coloris[]; familles: string[]; declinaisons: Declinaison[]; tailles: string[]; mesures: Mesure[]; produit: Product;
}
/** Ce que la grille envoie au navigateur, rien de plus. */
export interface CarteRobe { slug: string; nom: string; type: string; prix: number; rayon: string; couleurs: { nom: string; hex: string; famille: string; tailles: string[]; img: string; dos?: string }[] }

const tri = (a: string, b: string) => TAILLES.indexOf(a) - TAILLES.indexOf(b);
const detail = (p: Product, l: string) => p.details.find((d) => d.label === l)?.value ?? "";

function versRobe(p: Product): Robe {
  const dispo = p.variants.filter((v) => v.available);
  const nomVariante = new Map(p.variants.map((v) => [v.id, v.colorName ?? ""]));
  const couleurs = [...new Set(dispo.map((v) => v.colorName ?? ""))].map((nom): Coloris => ({
    nom, famille: famille(nom), hex: dispo.find((v) => v.colorName === nom)?.colorHex ?? "#888",
    tailles: dispo.filter((v) => v.colorName === nom).map((v) => v.sizeLabel ?? "").sort(tri),
    images: p.images.filter((i) => i.variantId && nomVariante.get(i.variantId) === nom).map(({ src, alt }) => ({ src, alt, ia: /-ia-\d+\.webp$/.test(src) || undefined })),
  })).filter((c) => c.images.length > 0);
  const [nom, ...reste] = p.name.split(", ");
  const type = reste.join(", ");
  return {
    id: p.id, slug: p.slug, nom, type: type.charAt(0).toUpperCase() + type.slice(1), prix: p.price, rayon: p.category, ample: p.collection === "jupes-amples",
    court: p.shortDescription, texte: p.description.split(/\n+/).filter(Boolean),
    matiere: detail(p, "Composition"), doublure: detail(p, "Doublure"), noteLongueur: detail(p, "Longueur"),
    couleurs, familles: [...new Set(couleurs.map((c) => c.famille))], tailles: [...new Set(couleurs.flatMap((c) => c.tailles))].sort(tri),
    declinaisons: dispo.map((v) => ({ id: v.id, couleur: v.colorName ?? "", taille: v.sizeLabel ?? "", prix: variantPrice(p, v.id) })),
    mesures: p.details.flatMap((d) => {
      const m = d.label.match(/^Mesures (\S+)(?: \((.+)\))?$/);
      return m ? [{ taille: m[1], couleur: m[2], valeurs: Object.fromEntries(d.value.split(" · ").flatMap((x) => { const k = x.match(/^(\S+) (.+) cm$/); return k ? [[k[1], k[2]]] : []; })) }] : [];
    }),
    produit: p,
  };
}

export const robes = cache(async (): Promise<Robe[]> => (await getAllProducts("fr")).map(versRobe).filter((r) => r.couleurs.length > 0));
export const petite = (src: string) => src.replace(/\.webp$/, "-s.webp");
export const euros = (c: number) => (c % 100 ? (c / 100).toLocaleString("fr-FR", { minimumFractionDigits: 2 }) : String(c / 100)) + " €";
export const versCarte = (r: Robe): CarteRobe => ({ slug: r.slug, nom: r.nom, type: r.type, prix: r.prix, rayon: r.rayon, couleurs: r.couleurs.map((c) => ({ nom: c.nom, hex: c.hex, famille: c.famille, tailles: c.tailles, img: c.images[0].src, dos: c.images[1]?.src })) });

/** Mesure du vêtement dans une taille, en cm (borne basse d'une fourchette, devant de la robe pour « 87/102 »). */
export function mesure(r: Robe, taille: string, cle: "poitrine" | "taille" | "hanches" | "longueur"): number | null {
  const m = r.mesures.find((x) => x.taille === taille)?.valeurs[cle]?.match(/^\d+/);
  return m ? Number(m[0]) : null;
}
export const longueur = (r: Robe): number | null => mesure(r, "M", "longueur");
/** Longueur en M, comparable d'une robe à l'autre : celle que le fabricant mesure depuis l'épaule (les autres sont signalées sur la fiche). */
export const longueurEpaule = (r: Robe): number | null => (r.noteLongueur ? null : longueur(r));
export interface Bornes { min: number; max: number; rmin: Robe; rmax: Robe; n: number }
export function bornes(liste: Robe[], f: (r: Robe) => number | null): Bornes | null {
  const v = liste.flatMap((r) => { const x = f(r); return x === null ? [] : [{ x, r }]; }).sort((a, b) => a.x - b.x);
  return v.length ? { min: v[0].x, max: v[v.length - 1].x, rmin: v[0].r, rmax: v[v.length - 1].r, n: v.length } : null;
}
/** Du haut de l'épaule au sol, pieds nus, en cm : droite calculée sur 1 986 femmes (ANSUR II), écart-type d'environ 1,5 cm. */
export const epauleSol = (stature: number) => 0.8959 * stature - 9.36;
