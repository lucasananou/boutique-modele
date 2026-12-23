import { cache } from "react";
import { getAllProducts } from "@/lib/products";
import type { Product } from "@/lib/types";
import { COQUES, famille, type Coque, type Famille, type Filtre } from "./contenus";

/* Catalogue de la vitrine : modèles actifs lus en base. Une fiche = un modèle, plusieurs couleurs. */

export interface Photo { src: string; alt: string; ia: boolean }
/** Tailles en stock d'une couleur : [taille, identifiant de variante, stock]. */
export interface Couleur { nom: string; cle: string; hex: string; fam: Famille; photos: Photo[]; tailles: [string, string, number][] }
export interface Modele {
  id: string; slug: string; nom: string; type: string; complet: string; prix: number; coque: Coque; sans: boolean;
  court: string; texte: string[]; infos: [string, string][]; couleurs: Couleur[]; produit: Product;
}
/** Ce que la grille envoie au navigateur, rien de plus. n nom, k clé, h teinte, g famille, i photos, t tailles. */
export interface CarteM { s: string; n: string; ty: string; p: number; co: Coque; sa: boolean; r: string; c: { n: string; k: string; h: string; g: Famille; i: string[]; t: string[] }[] }

const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function versModele(p: Product): Modele {
  const couleurs: Couleur[] = [];
  const parVariante: Record<string, Couleur> = {};
  for (const v of p.variants) {
    const nom = v.colorName ?? "";
    let c = couleurs.find((x) => x.nom === nom);
    if (!c) couleurs.push((c = { nom, cle: (v.key ?? "").replace(/-[^-]+$/, ""), hex: v.colorHex ?? "#ffffff", fam: famille(nom), photos: [], tailles: [] }));
    parVariante[v.id] = c;
    if (v.available && (v.stock ?? 0) > 0 && v.sizeLabel) c.tailles.push([v.sizeLabel, v.id, v.stock ?? 0]);
  }
  for (const i of p.images) parVariante[i.variantId ?? ""]?.photos.push({ src: i.src, alt: i.alt, ia: i.src.endsWith("-ia.webp") });
  const [nom, ...reste] = p.name.split(", ");
  const infos = p.details.map((d) => [d.label, d.value] as [string, string]);
  return {
    id: p.id, slug: p.slug, nom, type: maj(reste.join(", ")), complet: p.name, prix: p.price, coque: COQUES[p.category] ?? "souple",
    sans: infos.some(([l, v]) => l === "Armature" && v === "Sans armature"), court: p.shortDescription, texte: p.description.split(/\n+/).filter(Boolean),
    infos, couleurs: couleurs.filter((c) => c.tailles.length && c.photos.length), produit: p,
  };
}

export const modelesEnVente = cache(async (): Promise<Modele[]> => (await getAllProducts("fr")).map(versModele).filter((m) => m.couleurs.length > 0));

/** « 80 à 115, F à M » */
export function gamme(t: string[]): string {
  const ds = [...new Set(t.map((x) => +x.slice(0, -1)))].sort((a, b) => a - b), bs = [...new Set(t.map((x) => x.slice(-1)))].sort();
  const u = (l: (string | number)[]) => (l.length > 1 ? `${l[0]} à ${l[l.length - 1]}` : String(l[0]));
  return `${u(ds)}, ${u(bs)}`;
}
export const minus = (src: string) => src.replace(/\.webp$/, "-s.webp");

/** Toutes les tailles en vente d'un modèle, couleurs confondues. */
export const taillesDe = (m: Modele) => [...new Set(m.couleurs.flatMap((c) => c.tailles.map((t) => t[0])))];
export const info = (m: Modele, l: string) => m.infos.find((x) => x[0] === l)?.[1] ?? "";
/** Part la plus haute d'une fibre dans la composition annoncée. */
export const fibre = (m: Modele, nom: string) => Math.max(0, ...m.infos.filter(([l]) => l.startsWith("Composition")).map(([, v]) => Number(v.match(new RegExp(`(\\d+) % ${nom}`))?.[1] ?? 0)));

/* Rayons « détail ». Dentelle et doublure en coton : relevées une à une dans les fiches du fabricant le 23/12/2026. */
const DENTELLE = ["Ronce", "Anémone", "Fougère", "Ombelle", "Ardoise", "Liseron", "Églantine", "Sapin", "Tilleul", "Chêne", "Myrtille", "Pivoine", "Noisetier", "Pétale", "Dahlia", "Châtaigne", "Bruyère", "Jasmin", "Lavande", "Glycine", "Mûrier", "Réglisse", "Camélia"];
const DOUBLES_COTON = ["Églantine", "Cèdre", "Edelweiss", "Pêcher", "Bruyère", "Jasmin", "Laurier", "Mûrier"];
export const DETAILS: Record<string, (m: Modele) => boolean> = {
  dentelle: (m) => DENTELLE.includes(m.nom),
  "bretelles-larges": (m) => /^Larges/.test(info(m, "Bretelles")) || m.nom === "Camélia",
  coton: (m) => fibre(m, "coton") >= 18 || DOUBLES_COTON.includes(m.nom),
  "moins-de-60": (m) => m.prix < 6000,
};

export function versCarte(m: Modele, f: Filtre = {}): CarteM | null {
  if (f.detail && !DETAILS[f.detail](m)) return null;
  if (f.type && (f.type === "sans" ? !m.sans : m.coque !== f.type)) return null;
  const c = m.couleurs.filter((x) => !f.couleur || x.fam === f.couleur).map((x) => ({
    n: x.nom, k: x.cle, h: x.hex, g: x.fam, i: x.photos.filter((p) => !p.ia).slice(0, 2).map((p) => p.src),
    t: x.tailles.map((t) => t[0]).filter((t) => (!f.bonnet || t.endsWith(f.bonnet)) && (!f.dos || f.dos.includes(t.slice(0, -1)))),
  })).filter((x) => x.t.length);
  return c.length ? { s: m.slug, n: m.nom, ty: m.type, p: m.prix, co: m.coque, sa: m.sans, r: gamme(c.flatMap((x) => x.t)), c } : null;
}
export const cartes = (l: Modele[], f: Filtre = {}) => {
  const c = l.flatMap((m) => versCarte(m, f) ?? []);
  // Rayon d'un bonnet : d'abord les modèles qui y couvrent le plus de tours de dos.
  const n = (x: CarteM) => new Set(x.c.flatMap((y) => y.t)).size;
  return f.bonnet ? c.sort((a, b) => n(b) - n(a)) : c;
};
