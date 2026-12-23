import type { ReactNode } from "react";
import type { Modele } from "../catalog";

export interface Section { id: string; h: string; court: string; corps: (modeles: Modele[]) => ReactNode }
export interface Article {
  slug: string; titre: string; seo: string; meta: string; chapo: string;
  /** Carte de l'accueil, des rayons et de la page Conseils. */
  carte: string; resume: string; date: string;
  image: { src: string; alt: string; legende: string };
  sections: Section[];
  /** Comment les chiffres ont été obtenus. */
  methode: ReactNode;
  sources: [string, string][];
  /** Noms des modèles montrés en fin d'article. */
  modeles: string[];
  rayons: [string, string][];
}
