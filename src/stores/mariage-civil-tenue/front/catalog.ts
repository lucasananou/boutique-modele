import { cache } from "react";
import { getAllProducts } from "@/lib/products";
import { variantPrice } from "@/lib/productUtils";
import type { Product } from "@/lib/types";
import { genre, ORDRE, teinte, type Genre } from "./contenus";

/* Catalogue de la vitrine : tenues actives lues en base. Une fiche = une teinte. */

export interface Photo { src: string; alt: string }
export interface Taille { id: string; taille: string; prix: number }
export interface Mesure { taille: string; valeurs: Record<string, string> }
export interface Tenue {
  id: string; slug: string; nom: string; type: string; prix: number; rayon: string; genre: Genre; couleur: string; teinte: string; manches: string;
  court: string; texte: string[]; matiere: [string, string][]; contenu: string; seul: string; nonCompris: string; note: string;
  images: Photo[]; tailles: Taille[]; mesures: Mesure[]; produit: Product;
}
/** Ce que la grille envoie au navigateur, rien de plus. */
export interface CarteTenue { slug: string; nom: string; type: string; prix: number; rayon: string; genre: Genre; couleur: string; teinte: string; manches: string; tailles: string[]; seul: string; img: string; dos?: string }

const detail = (p: Product, l: string) => p.details.find((d) => d.label === l)?.value ?? "";
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function versTenue(p: Product): Tenue {
  const dispo = p.variants.filter((v) => v.available).sort((a, b) => ORDRE.indexOf(a.sizeLabel ?? "") - ORDRE.indexOf(b.sizeLabel ?? ""));
  const couleur = dispo[0]?.colorName ?? "";
  const [nom, ...reste] = p.name.split(", ");
  return {
    id: p.id, slug: p.slug, nom, type: maj(reste.join(", ")), prix: p.price, rayon: p.category, genre: genre(p.category), couleur, teinte: teinte(couleur), manches: detail(p, "Manches"),
    court: p.shortDescription, texte: p.description.split(/\n+/).filter(Boolean),
    matiere: ([["Composition", "Matière"], ["Dentelle", "Dentelle"], ["Fond", "Fond"], ["Bas", "Bas"], ["Doublure", "Doublure"], ["À savoir", "À savoir"]] as const).flatMap(([l, n]) => { const v = detail(p, l); return v ? [[n, v] as [string, string]] : []; }),
    contenu: detail(p, "Contenu"), seul: detail(p, "Vendu seul"), nonCompris: detail(p, "Non compris"), note: detail(p, "Note mesures"),
    images: p.images.map(({ src, alt }) => ({ src, alt })),
    tailles: dispo.map((v) => ({ id: v.id, taille: v.sizeLabel ?? "", prix: variantPrice(p, v.id) })),
    mesures: p.details.flatMap((d) => {
      const m = d.label.match(/^Mesures (\S+)$/);
      return m && d.value.includes(" cm") ? [{ taille: m[1], valeurs: Object.fromEntries(d.value.split(" · ").flatMap((x) => { const k = x.match(/^(\S+) (.+) cm$/); return k ? [[k[1], k[2].replaceAll(".", ",").replace("/", " / ")]] : []; })) }] : [];
    }),
    produit: p,
  };
}

export const tenues = cache(async (): Promise<Tenue[]> => (await getAllProducts("fr")).map(versTenue).filter((t) => t.tailles.length > 0 && t.images.length > 0));
export const versCarte = (t: Tenue): CarteTenue => ({ slug: t.slug, nom: t.nom, type: t.type, prix: t.prix, rayon: t.rayon, genre: t.genre, couleur: t.couleur, teinte: t.teinte, manches: t.manches, tailles: t.tailles.map((x) => x.taille), seul: t.seul, img: t.images[0].src, dos: t.images[1]?.src });
