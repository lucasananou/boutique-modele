/* Rayons, couleurs et textes de la vitrine. `seo` = title entier (50 à 60 caractères), `meta` = description (120 à 160). */

export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string; hex?: string }

export const LONGUEURS: Rayon[] = [
  { slug: "robes-longues", nom: "Longues", titre: "Robes de bal longues", seo: "Robe de bal de promo longue : satin, tulle, voile, fendue", description: "Robes longues de bal de promo en satin, tulle ou voile, avec la longueur de chaque taille en centimètres et les modèles à vérifier avant l’ourlet.", texte: "Satin, tulle ou voile, jusqu’aux pieds. La plupart se raccourcissent : choisis d’abord tes chaussures." },
  { slug: "robes-midi", nom: "Midi", titre: "Robes de bal midi", seo: "Robe de bal de promo midi ou mi-longue, sous le genou", description: "Robes de bal de promo midi, entre le genou et la cheville : bustier, manches à sequins, grand nœud. Mesures en centimètres et prix, livraison offerte.", texte: "Sous le genou, au-dessus de la cheville. Habillée, et tu ne marches pas dessus." },
  { slug: "robes-courtes", nom: "Courtes", titre: "Robes de bal courtes", seo: "Robe de bal de promo courte : patineuse, sequins, tulle", description: "Robes courtes de bal de promo, patineuses, à sequins, en tulle ou à manches. La longueur exacte de chaque taille est donnée avant de commander.", texte: "Patineuse, à sequins ou à volants. La longueur exacte est sur chaque fiche, en centimètres." },
];

export const COULEURS: Rayon[] = [
  { slug: "noir", nom: "Noir", hex: "#1b1a1d", titre: "Robes de bal noires", seo: "Robe de bal de promo noire, longue, courte ou pailletée", description: "Robes noires de bal de promo : longues en voile ou en satin, courtes à sequins, à manches ou bustier. Tailles et mesures détaillées sur chaque fiche.", texte: "Au flash, le noir uni perd ses détails. Regarde la matière : le satin et les sequins accrochent la lumière." },
  { slug: "rouge", nom: "Rouge", hex: "#c8102e", titre: "Robes de bal rouges", seo: "Robe de bal de promo rouge vif, cerise ou rouge profond", description: "Robes rouges de bal de promo, du rouge vif au rouge cerise : longues, midi et courtes. Les teintes claires et les plus sombres sont nommées une par une.", texte: "Du rouge vif au rouge cerise. Avec des chaussures dorées ou argentées, tu n’as besoin de rien d’autre." },
  { slug: "bordeaux", nom: "Bordeaux", hex: "#5a0f24", titre: "Robes de bal bordeaux", seo: "Robe de bal de promo bordeaux, en satin ou à manches", description: "Robes bordeaux de bal de promo en satin, à manches ou en tulle, longues, midi et courtes. Mesures de chaque taille et livraison offerte en France.", texte: "Plus discret que le rouge, plus chaud que le noir. Va bien avec des bijoux dorés." },
  { slug: "rose", nom: "Rose", hex: "#e8479b", titre: "Robes de bal roses", seo: "Robe de bal de promo rose : pâle, fuchsia, vieux rose", description: "Robes roses de bal de promo : rose pâle, dragée, vieux rose, framboise ou fuchsia, en tulle, satin ou sequins. Trouve le bon rose avant de choisir la coupe.", texte: "Fuchsia, framboise, vieux rose, dragée. Le nom exact de chaque teinte est sur la fiche." },
  { slug: "lilas", nom: "Lilas et violet", hex: "#b79ad6", titre: "Robes de bal lilas et violettes", seo: "Robe de bal de promo lilas, violette ou prune, au choix", description: "Robes de bal de promo lilas, violettes et prune, longues, midi et courtes. Du pastel au scintillant, avec les tailles réellement disponibles par teinte.", texte: "Du lilas clair au prune scintillant. Se marie bien avec l’argenté." },
  { slug: "bleu", nom: "Bleu", hex: "#2b5fc4", titre: "Robes de bal bleues", seo: "Robe de bal de promo bleue : ciel, roi, marine ou nuit", description: "Robes bleues de bal de promo : bleu ciel, bleu roi, bleu marine, bleu nuit et lavande. Chaque nuance est listée avec ses modèles, longs, midi et courts.", texte: "Ciel, roi, marine, nuit ou lavande : c’est la couleur où tu as le plus de choix." },
  { slug: "vert", nom: "Vert", hex: "#1f6b4e", titre: "Robes de bal vertes", seo: "Robe de bal de promo verte : émeraude, sapin ou sauge", description: "Robes vertes de bal de promo : vert émeraude, sapin, sauge, menthe, canard et vert d’eau. Les modèles de chaque nuance, avec leurs mesures et leur prix.", texte: "Émeraude ou sapin pour une couleur profonde, sauge ou menthe pour une teinte douce." },
  { slug: "jaune", nom: "Jaune", hex: "#f3dd7a", titre: "Robes de bal jaunes", seo: "Robe de bal de promo jaune pastel ou citron, longue ou midi", description: "Robes jaunes de bal de promo, jaune pastel et jaune citron, en version longue ou midi. Une petite sélection, avec les mesures de chaque taille en centimètres.", texte: "Jaune pastel ou citron. Peu de modèles, et sans doute personne d’autre dans la même couleur." },
  { slug: "chocolat", nom: "Chocolat", hex: "#4a2f28", titre: "Robes de bal chocolat", seo: "Robe de bal de promo marron : chocolat, moka ou taupe", description: "Robes marron de bal de promo : chocolat, moka et taupe rosé, en satin, à manches fleuries ou fluides. Longues, midi et courtes, mesures à l’appui.", texte: "Chocolat, moka, taupe rosé : une alternative au noir, plus douce sur les photos." },
  { slug: "blanc-et-champagne", nom: "Blanc et champagne", hex: "#ead9bd", titre: "Robes de bal blanches et champagne", seo: "Robe de bal de promo blanche, champagne, dorée ou beige", description: "Robes de bal de promo blanches, champagne, dorées, beiges et argentées. Longues, midi et courtes, avec un conseil pour vérifier les tissus clairs.", texte: "Blanc, champagne, doré, beige rosé, argent. Enfile-la en plein jour avant le bal, pour vérifier le tissu." },
];

export const TOUTES: Rayon = { slug: "robes", nom: "Toutes les robes", titre: "Toutes les robes de bal", seo: "Toutes nos robes de bal de promo, par taille et couleur", description: "Toutes nos robes de bal de promo sur une page. Filtre par couleur, taille et longueur, compare les mesures en centimètres et trie par prix croissant.", texte: "Commence par ta couleur, puis garde seulement les robes qui existent dans ta taille." };

/* Styles : chaque rayon répond à une recherche relevée dans les suggestions Google du 23/12/2026. Noms choisis à la main d'après photos et descriptions. */
export const STYLES: Rayon[] = [
  { slug: "jupes-amples", nom: "Princesse et jupes amples", titre: "Robes de bal princesse et jupes amples", seo: "Robe de bal de promo princesse, en tulle ou jupe ample", description: "Robes de princesse et jupes amples pour le bal de promo : tulle à étages, satin, patineuses. Lesquelles ont le plus de volume, lesquelles tournent le mieux.", texte: "Tulle, satin, patineuses : des jupes avec du volume, pour tourner sur la piste." },
  { slug: "robes-a-paillettes", nom: "Paillettes", titre: "Robes de bal à paillettes", seo: "Robe de bal de promo à paillettes, sequins ou scintillante", description: "Robes de bal de promo à paillettes : sequins de haut en bas, manches pailletées ou tissu scintillant. Longues, midi et courtes, avec conseils d’entretien.", texte: "Sequins partout, manches pailletées ou tissu scintillant : trois façons de briller, plus ou moins fort." },
  { slug: "robes-en-satin", nom: "Satin", titre: "Robes de bal en satin", seo: "Robe de bal de promo en satin, longue, fluide ou bustier", description: "Robes de bal de promo en satin, longues ou courtes : drapées, à jupe ample, à dos lacé ou bustier. Matière, mesures et conseils contre les plis.", texte: "Un tissu lisse qui prend la lumière. Il montre aussi les plis : sors la robe de son colis dès qu’elle arrive." },
  { slug: "robes-manches-longues", nom: "Manches longues", titre: "Robes de bal à manches longues", seo: "Robe de bal de promo à manches longues, une ou deux", description: "Robes de bal de promo à manches longues : deux manches à sequins ou une seule manche et une épaule nue. Longues, midi et courtes, idéales en soirée fraîche.", texte: "Deux manches transparentes à sequins, ou une seule manche et une épaule nue." },
  { slug: "robes-grandes-tailles", nom: "Du 3XL au 5XL", titre: "Robes de bal en grande taille", seo: "Robe de bal de promo en grande taille, du 3XL au 5XL", description: "Robes de bal de promo disponibles en 3XL, 4XL et 5XL, longues et courtes. Les mesures du vêtement et les couleurs vraiment en stock dans ces tailles.", texte: "Tous les modèles qui existent en 3XL, 4XL ou 5XL. Les mêmes robes que dans les autres rayons, au même prix." },
  { slug: "robes-moins-de-100-euros", nom: "Moins de 100 €", titre: "Robes de bal à moins de 100 €", seo: "Robe de bal de promo pas chère : modèles sous 100 euros", description: "Robes de bal de promo pas chères : tous nos modèles à moins de 100 €, livraison comprise. Longues, midi et courtes, avec les frais à prévoir en plus.", texte: "Livraison comprise en France métropolitaine. Le prix affiché est celui que tu paies." },
];
const DANS: Record<string, string[]> = {
  "robes-a-paillettes": ["Disco", "Comète", "Prisme", "Nuit prune", "Étincelle", "Lucioles", "Cinéma", "Paillette", "Boule à facettes", "Champagne rosé", "Polaire", "Tapis rouge", "Miroir", "Première neige"],
  "robes-en-satin": ["Pop", "Minuit", "Guimauve", "Camélia", "Bonbon", "Satine", "Clair de lune", "Marquise"],
  "robes-manches-longues": ["Étincelle", "Cinéma", "Lucioles", "Opéra", "Rosalie", "Disco", "Prisme", "Première neige"],
};
/** Une robe appartient-elle à ce style ? */
export function duStyle(slug: string, r: { nom: string; ample: boolean; tailles: string[]; prix: number }): boolean {
  if (slug === "jupes-amples") return r.ample;
  if (slug === "robes-grandes-tailles") return r.tailles.some((t) => /^[3-5]XL$/.test(t));
  if (slug === "robes-moins-de-100-euros") return r.prix < 10000;
  return DANS[slug]?.includes(r.nom) ?? false;
}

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
