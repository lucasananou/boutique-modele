/* Rayons, teintes, tailles et textes de la vitrine. `seo` = title entier (50 à 60 caractères), `description` = meta (120 à 160). */

export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string }

export const RAYONS: Rayon[] = [
  { slug: "robes-au-genou", nom: "Robes au genou", titre: "Robes de mariage civil courtes et au genou", seo: "Robe de mariage civil courte ou au genou, XS à 4XL", description: "Robes courtes et au genou pour un mariage civil : trapèze, droites, en dentelle ou ceinturées. La longueur de chaque taille est donnée en centimètres.", texte: "Droites, trapèze ou en dentelle, avec ou sans manches. La longueur est indiquée taille par taille, sur chaque fiche." },
  { slug: "robes-midi", nom: "Robes midi", titre: "Robes midi pour la mairie", seo: "Robe midi de mariage civil : évasée, crayon ou en maille", description: "Robes mi-longues blanches, écrues ou crème pour se marier à la mairie : évasées, crayon, portefeuille ou en maille. Mesures et prix, livraison offerte.", texte: "Entre le genou et la cheville : évasées, crayon ou portefeuille. Une longueur habillée, facile à porter toute la journée." },
  { slug: "robes-longues", nom: "Robes longues", titre: "Robes longues de mariage civil", seo: "Robe longue de mariage civil, sans traîne ni jupon", description: "Robes longues pour un mariage civil : fendues, drapées ou en lin et viscose, toutes sans traîne. Longueurs réelles et ourlet à prévoir selon la taille.", texte: "Fendues, drapées ou en lin et viscose, toutes sans traîne. Mesurez-vous de l’épaule au sol, avec vos chaussures." },
  { slug: "combinaisons", nom: "Combinaisons", titre: "Combinaisons de mariage civil", seo: "Combinaison blanche de mariage civil, à pantalon ou short", description: "Combinaisons blanches et écrues pour se marier à la mairie : manches longues, dentelle, cape, jambes larges ou short. Hauteur totale en centimètres.", texte: "Une seule pièce, l’allure d’un tailleur. À manches longues, à cape, en dentelle ou à jambes très larges." },
  { slug: "tailleurs-et-vestes", nom: "Tailleurs et vestes", titre: "Tailleurs et vestes de mariage civil", seo: "Tailleur de mariage civil pour femme, vestes et boléro", description: "Ensemble gilet et pantalon, blazers, boléro et gilet long, blancs ou écrus, pour une mariée en tailleur. Les pièces vendues seules sont signalées.", texte: "Pour une mariée en tailleur plutôt qu'en robe : l'ensemble Justine réunit gilet et pantalon, et se repasse plus facilement qu'une robe après un trajet. Les vestes, le boléro et le gilet long sont vendus seuls, et se portent aussi après le mariage ; c'est écrit sous chaque nom." },
  { slug: "jupes-et-pantalons", nom: "Jupes et pantalons", titre: "Jupes et pantalons pour la mairie", seo: "Jupe ou pantalon de mariage civil, écru et blanc cassé", description: "Jupe midi écrue à poches et pantalons larges en lin et viscose, pour composer sa tenue de mariage civil avec une veste, un boléro ou un gilet.", texte: "Trois pièces vendues seules, pour composer votre tenue avec une veste ou un gilet de la boutique." },
];
export const TOUTES: Rayon = { slug: "tenues", nom: "Toutes", titre: "Toutes les tenues de mariage civil", seo: "Tenue de mariage civil pour femme : robes et tailleurs", description: "Toutes nos tenues de mariée pour la mairie, blanches ou très claires. Filtrez par type, longueur, taille, teinte et manches, puis comparez les mesures.", texte: "Robes, combinaisons, tailleurs et pièces à associer. Commencez par votre taille, puis affinez." };
export const ROBES: Rayon = { slug: "robes", nom: "Robes", titre: "Robes de mariage civil", seo: "Robes blanches de mariage civil, courtes, midi, longues", description: "Robes blanches de mariage civil au genou, midi et longues, du blanc franc au beige très clair. Comparez les longueurs, les manches et les mesures.", texte: "Au genou, midi ou longues, du blanc franc au beige très clair." };

/* Rayons transversaux : chacun répond à une recherche relevée dans les suggestions Google du 23/12/2026. */
export const STYLES: Rayon[] = [
  { slug: "manches-longues", nom: "Manches longues et hiver", titre: "Tenues de mairie à manches longues", seo: "Robe de mariage civil à manches longues, pour l’hiver", description: "Robes, combinaison et vestes à manches longues pour un mariage civil d’hiver : tissu doublé, maille ou dentelle, avec ce qui couvre vraiment les bras.", texte: "Des robes, une combinaison et des vestes pour couvrir les bras, en hiver ou par choix." },
  { slug: "manches-trois-quarts", nom: "Manches trois-quarts", titre: "Tenues de mairie à manches trois-quarts", seo: "Robe de mariage civil à manches 3/4 : trapèze ou midi", description: "Robes et combinaisons de mariage civil à manches trois-quarts : trapèze, midi, en dentelle ou à col. Elles couvrent le coude sans veste, en toute saison.", texte: "Le coude couvert, le poignet libre : une manche qui se passe de veste une bonne partie de l’année." },
  { slug: "dentelle", nom: "Dentelle", titre: "Tenues de mariage civil en dentelle", seo: "Robe de mariage civil en dentelle, courte, midi, combi", description: "Robes, combinaisons et veste en dentelle pour un mariage civil. Où se trouve la dentelle, ce qu’elle laisse voir et ce qui est doublé, modèle par modèle.", texte: "Sur les manches, sur les côtés ou de haut en bas : la dentelle n’est jamais placée au même endroit." },
  { slug: "lin", nom: "Lin et été", titre: "Tenues de mariage civil en lin", seo: "Robe de mariage civil en lin et viscose, pour l’été", description: "Robes et pantalons en lin et viscose pour un mariage civil d’été : la part exacte de lin, ce qui se froisse et ce qui se compose avec un gilet.", texte: "Du lin mélangé à de la viscose, pour les mariages de juin à septembre." },
  { slug: "grandes-tailles", nom: "Du 3XL au 4XL", titre: "Tenues de mariage civil en grande taille", seo: "Robe de mariage civil grande taille : modèles 3XL et 4XL", description: "Tenues de mariage civil disponibles en 3XL et 4XL : robes trapèze, robe longue, ensemble pantalon et vestes. Tour de poitrine réel de chaque vêtement.", texte: "Tous les modèles qui existent en 3XL ou en 4XL, au même prix que dans les autres tailles." },
  { slug: "moins-de-110-euros", nom: "Moins de 110 €", titre: "Tenues de mariage civil à moins de 110 €", seo: "Robe de mariage civil pas chère : modèles sous 110 euros", description: "Robes, jupe et vestes de mariage civil à moins de 110 €, livraison comprise en France. Ce que le prix change, et les frais à prévoir en plus.", texte: "Livraison comprise en France métropolitaine. Les vestes et la jupe sont vendues seules." },
];
const DENTELLE = ["Mélanie", "Solange", "Nora", "Audrey", "Noémie", "Pénélope", "Clémence"];
/** Une tenue appartient-elle à ce rayon transversal ? */
export function duStyle(slug: string, t: { nom: string; manches: string; prix: number; tailles: { taille: string }[]; matiere: [string, string][] }): boolean {
  if (slug === "manches-longues") return t.manches === "longues";
  if (slug === "manches-trois-quarts") return t.manches === "trois-quarts";
  if (slug === "dentelle") return DENTELLE.includes(t.nom);
  if (slug === "lin") return t.matiere.some(([n, v]) => n === "Matière" && /\blin\b/.test(v));
  if (slug === "grandes-tailles") return t.tailles.some((x) => /[34]XL/.test(x.taille));
  if (slug === "moins-de-110-euros") return t.prix < 11000;
  return false;
}
/** Page propre à une longueur de manches, quand elle existe. */
export const PAGE_MANCHES: Record<string, string> = { longues: "/manches-longues", "trois-quarts": "/manches-trois-quarts" };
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
/** Vignettes « manches » de la maquette. */
export const VISUELS: Record<string, [string, string]> = {
  sans: ["c-227153-1", "Ambre, robe droite sans manches"], courtes: ["c-227768-1", "Ludivine, robe courte à manches ballon"],
  "trois-quarts": ["c-209089-1", "Wanda, robe ample à col bénitier"], longues: ["c-217281-1", "Ursule, robe midi à petits nœuds"],
};
