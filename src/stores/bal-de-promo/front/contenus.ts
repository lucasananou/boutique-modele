/* Rayons, couleurs et textes de la vitrine. */

export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string; hex?: string }

export const LONGUEURS: Rayon[] = [
  { slug: "robes-longues", nom: "Longues", titre: "Robes de bal longues", seo: "Robe de bal de promo longue", description: "Robes de bal de promo longues : satin, tulle, fendues ou à grand volant. Longueur en centimètres sur chaque fiche.", texte: "Satin, tulle ou voile, jusqu’aux pieds. Compare la longueur de la fiche à ta mesure épaule-sol, avec tes chaussures." },
  { slug: "robes-midi", nom: "Midi", titre: "Robes de bal midi", seo: "Robe de bal de promo midi", description: "Robes de bal de promo midi, entre le genou et la cheville : bustier, manches pailletées, grand nœud.", texte: "Sous le genou, au-dessus de la cheville. Habillée, et tu ne marches pas dessus." },
  { slug: "robes-courtes", nom: "Courtes", titre: "Robes de bal courtes", seo: "Robe de bal de promo courte", description: "Robes de bal de promo courtes : patineuses, sequins, tulle, manches fleuries. Mesures de chaque taille.", texte: "Patineuse, à sequins ou à volants. La longueur exacte est sur chaque fiche, en centimètres." },
];

export const COULEURS: Rayon[] = [
  { slug: "noir", nom: "Noir", hex: "#1b1a1d", titre: "Robes de bal noires", seo: "Robe de bal de promo noire", description: "Robes de bal de promo noires, longues, midi et courtes : satin, voile, sequins, manches fleuries.", texte: "Au flash, le noir uni perd ses détails. Regarde la matière : le satin et les sequins accrochent la lumière." },
  { slug: "rouge", nom: "Rouge", hex: "#c8102e", titre: "Robes de bal rouges", seo: "Robe de bal de promo rouge", description: "Robes de bal de promo rouges, du rouge vif au rouge cerise, longues, midi et courtes.", texte: "Du rouge vif au rouge cerise. Avec des chaussures dorées ou argentées, tu n’as besoin de rien d’autre." },
  { slug: "bordeaux", nom: "Bordeaux", hex: "#5a0f24", titre: "Robes de bal bordeaux", seo: "Robe de bal de promo bordeaux", description: "Robes de bal de promo bordeaux, en satin, en crêpe ou pailletées, longues, midi et courtes.", texte: "Plus discret que le rouge, plus chaud que le noir. Va bien avec des bijoux dorés." },
  { slug: "rose", nom: "Rose", hex: "#e8479b", titre: "Robes de bal roses", seo: "Robe de bal de promo rose", description: "Robes de bal de promo roses : fuchsia, framboise, vieux rose, rose dragée ou poudré.", texte: "Fuchsia, framboise, vieux rose, dragée. Le nom exact de chaque teinte est sur la fiche." },
  { slug: "lilas", nom: "Lilas et violet", hex: "#b79ad6", titre: "Robes de bal lilas et violettes", seo: "Robe de bal de promo lilas ou violette", description: "Robes de bal de promo lilas, violettes et prune, longues, midi et courtes.", texte: "Du lilas clair au prune scintillant. Se marie bien avec l’argenté." },
  { slug: "bleu", nom: "Bleu", hex: "#2b5fc4", titre: "Robes de bal bleues", seo: "Robe de bal de promo bleue", description: "Robes de bal de promo bleues : bleu ciel, bleu roi, bleu marine, bleu nuit et lavande.", texte: "Ciel, roi, marine, nuit ou lavande : c’est la couleur où tu as le plus de choix." },
  { slug: "vert", nom: "Vert", hex: "#1f6b4e", titre: "Robes de bal vertes", seo: "Robe de bal de promo verte", description: "Robes de bal de promo vertes : émeraude, sapin, sauge, menthe, canard et vert d’eau.", texte: "Émeraude ou sapin pour une couleur profonde, sauge ou menthe pour une teinte douce." },
  { slug: "jaune", nom: "Jaune", hex: "#f3dd7a", titre: "Robes de bal jaunes", seo: "Robe de bal de promo jaune", description: "Robes de bal de promo jaune pastel et jaune citron, longues et midi.", texte: "Jaune pastel ou citron. Peu de modèles, et sans doute personne d’autre dans la même couleur." },
  { slug: "chocolat", nom: "Chocolat", hex: "#4a2f28", titre: "Robes de bal chocolat", seo: "Robe de bal de promo marron chocolat", description: "Robes de bal de promo chocolat, moka et taupe rosé, longues, midi et courtes.", texte: "Chocolat, moka, taupe rosé : une alternative au noir, plus douce sur les photos." },
  { slug: "blanc-et-champagne", nom: "Blanc et champagne", hex: "#ead9bd", titre: "Robes de bal blanches et champagne", seo: "Robe de bal de promo blanche ou champagne", description: "Robes de bal de promo blanches, champagne, dorées, beiges et argentées.", texte: "Blanc, champagne, doré, beige rosé, argent. Pense à des sous-vêtements couleur peau." },
];

export const TOUTES: Rayon = { slug: "robes", nom: "Toutes les robes", titre: "Toutes les robes de bal", seo: "Toutes les robes de bal de promo", description: "Toutes nos robes de bal de promo. Filtre par couleur, taille et longueur, compare les mesures en centimètres.", texte: "Commence par ta couleur, puis garde seulement les robes qui existent dans ta taille." };
export const AMPLES: Rayon = { slug: "jupes-amples", nom: "Jupes amples", titre: "Robes de bal à jupe ample", seo: "Robe de bal de promo à jupe ample", description: "Robes de bal de promo à jupe ample : tulle, satin, patineuses et robes de princesse, longues, midi et courtes.", texte: "Tulle, satin, patineuses : des jupes avec du volume, pour tourner sur la piste." };

/** Famille d'un coloris : mêmes règles que construire.py (blanc et champagne réunis). */
export function famille(c: string): string {
  if (/^(Noir|Gris anthracite)/.test(c)) return "noir";
  if (/^Rouge/.test(c)) return "rouge";
  if (/^Bordeaux/.test(c)) return "bordeaux";
  if (/^(Rose|Fuchsia|Vieux rose|Framboise)/.test(c)) return "rose";
  if (/^(Lilas|Violet|Prune)/.test(c)) return "lilas";
  if (/^Bleu/.test(c)) return "bleu";
  if (/^Vert/.test(c)) return "vert";
  if (/^Jaune/.test(c)) return "jaune";
  if (/^(Chocolat|Moka|Taupe)/.test(c)) return "chocolat";
  return "blanc-et-champagne";
}
export const TAILLES = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];
