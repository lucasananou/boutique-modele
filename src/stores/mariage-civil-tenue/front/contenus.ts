/* Rayons, teintes, tailles et textes de la vitrine. */

export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string }

export const RAYONS: Rayon[] = [
  { slug: "robes-au-genou", nom: "Robes au genou", titre: "Robes de mariage civil au genou", seo: "Robe de mariage civil au genou", description: "Robes blanches et écrues au genou pour la mairie : droites, trapèze, en dentelle ou ceinturées. Longueur exacte de chaque taille en centimètres.", texte: "Droites, trapèze ou en dentelle, avec ou sans manches. La longueur exacte est indiquée taille par taille, sur chaque fiche." },
  { slug: "robes-midi", nom: "Robes midi", titre: "Robes midi pour la mairie", seo: "Robe midi blanche pour un mariage civil", description: "Robes midi blanches, écrues ou crème pour un mariage à la mairie : évasées, crayon, portefeuille ou en maille.", texte: "Entre le genou et la cheville : évasées, crayon ou portefeuille. Une longueur habillée, facile à porter toute la journée." },
  { slug: "robes-longues", nom: "Robes longues", titre: "Robes longues de mariage civil", seo: "Robe longue de mariage civil", description: "Robes longues blanches ou très claires pour un mariage civil, sans traîne : fendues, drapées ou en lin et viscose.", texte: "Fendues, drapées ou en lin et viscose, toutes sans traîne. Mesurez-vous de l’épaule au sol, avec vos chaussures." },
  { slug: "combinaisons", nom: "Combinaisons", titre: "Combinaisons de mariage civil", seo: "Combinaison blanche de mariage civil", description: "Combinaisons blanches et écrues pour se marier à la mairie : manches longues, dentelle, cape ou jambes larges.", texte: "Une seule pièce, l’allure d’un tailleur. À manches longues, à cape, en dentelle ou à jambes très larges." },
  { slug: "tailleurs-et-vestes", nom: "Tailleurs et vestes", titre: "Tailleurs et vestes de mariage civil", seo: "Tailleur et veste de mariage civil", description: "Ensemble gilet et pantalon, vestes, boléro et gilet long blancs ou écrus pour un mariage civil. Pièces vendues seules signalées.", texte: "L’ensemble Justine réunit gilet et pantalon. Les vestes, le boléro et le gilet long sont vendus seuls : c’est écrit sous chaque nom." },
  { slug: "jupes-et-pantalons", nom: "Jupes et pantalons", titre: "Jupes et pantalons pour la mairie", seo: "Jupe et pantalon clairs pour un mariage civil", description: "Jupe midi écrue et pantalons larges en lin et viscose pour composer sa tenue de mariage civil. Pièces vendues seules.", texte: "Trois pièces vendues seules, pour composer votre tenue avec une veste ou un gilet de la boutique." },
];
export const TOUTES: Rayon = { slug: "tenues", nom: "Toutes", titre: "Toutes les tenues de mariage civil", seo: "Toutes les tenues de mariage civil", description: "Toutes nos tenues blanches ou très claires pour la mairie. Filtrez par type, longueur, taille, teinte et manches.", texte: "Robes, combinaisons, tailleurs et pièces à associer. Commencez par votre taille, puis affinez." };
export const ROBES: Rayon = { slug: "robes", nom: "Robes", titre: "Robes de mariage civil", seo: "Robes blanches de mariage civil", description: "Robes de mariage civil au genou, midi et longues, en blanc, blanc cassé, écru ou beige très clair.", texte: "Au genou, midi ou longues, du blanc franc au beige très clair." };

export type Genre = "robe" | "combinaison" | "tailleur" | "bas";
export const GENRES: [Genre, string][] = [["robe", "Robes"], ["combinaison", "Combinaisons"], ["tailleur", "Tailleurs et vestes"], ["bas", "Jupes et pantalons"]];
export const genre = (rayon: string): Genre => (rayon.startsWith("robes") ? "robe" : rayon === "combinaisons" ? "combinaison" : rayon === "tailleurs-et-vestes" ? "tailleur" : "bas");
export const LONGUEURS: [string, string][] = [["robes-au-genou", "Robes au genou"], ["robes-midi", "Robes midi"], ["robes-longues", "Robes longues"]];
export const MANCHES: [string, string][] = [["sans", "Sans manches"], ["courtes", "Manches courtes"], ["trois-quarts", "Manches trois-quarts"], ["longues", "Manches longues"]];

/** Familles de teintes des filtres ; le nom exact de la teinte reste sur la fiche. */
export const TEINTES: [string, string, string][] = [["blanc", "Blanc", "#ffffff"], ["blanc-casse", "Blanc cassé", "#f3f1e8"], ["ecru", "Écru", "#e9e2d0"], ["beige-clair", "Crème et beige très clair", "#eedfd3"]];
export const teinte = (c: string) => (c === "Blanc" ? "blanc" : c === "Blanc cassé" ? "blanc-casse" : c.startsWith("Écru") ? "ecru" : "beige-clair");

/** Ordre d'affichage des étiquettes, tailles doubles comprises. */
export const ORDRE = ["XS", "S", "S/M", "M", "M/L", "L", "L/XL", "XL", "XXL", "2XL/3XL", "3XL", "4XL"];
/** Tailles proposées dans les filtres. Une taille double compte pour les deux tailles qu'elle couvre. */
export const TAILLES = ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"];
const COUVRE: Record<string, string[]> = { S: ["S/M"], M: ["S/M", "M/L"], L: ["M/L", "L/XL"], XL: ["L/XL"], XXL: ["2XL/3XL"], "3XL": ["2XL/3XL"] };
export const convient = (taille: string, tailles: string[]) => tailles.some((t) => t === taille || COUVRE[taille]?.includes(t));
export const modeles = (n: number) => `${n} modèle${n > 1 ? "s" : ""}`;
/** Vignettes « manches » de la maquette. */
export const VISUELS: Record<string, [string, string]> = {
  sans: ["c-227153-1", "Ambre, robe droite sans manches"], courtes: ["c-227768-1", "Ludivine, robe courte à manches ballon"],
  "trois-quarts": ["c-209089-1", "Wanda, robe ample à col bénitier"], longues: ["c-217281-1", "Ursule, robe midi à petits nœuds"],
};
