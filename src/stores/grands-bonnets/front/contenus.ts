/* Rayons et textes de la vitrine. Les nombres viennent toujours du catalogue. Textes sous la grille : complements.tsx. */
import { BONNETS, DOS, ecart } from "./tailles";

export type Coque = "souple" | "mousse" | "moulee";
export type Famille = "noir" | "blanc" | "chair" | "couleur";
export const COQUES: Record<string, Coque> = { souples: "souple", "mousse-fine": "mousse", rembourres: "moulee" };
export const famille = (c: string): Famille => (c === "Noir" ? "noir" : ["Blanc", "Écru"].includes(c) ? "blanc" : ["Chair", "Noisette", "Chair et noir"].includes(c) ? "chair" : "couleur");
export const TYPES: [string, string][] = [["sans", "Sans armature"], ["souple", "Souple"], ["mousse", "Mousse fine"], ["moulee", "Rembourré"]];
export const COULEURS: [string, string][] = [["noir", "Noir"], ["blanc", "Blanc, écru"], ["chair", "Chair"], ["couleur", "Couleur"]];

/** Ce qu'un rayon retient : un type, une famille de couleurs, un bonnet, des tours de dos ou un détail (DETAILS, catalog.ts). */
export interface Filtre { type?: string; couleur?: string; bonnet?: string; dos?: string[]; detail?: string }
/** nom : menus. titre : H1. seo : title, 50 à 60 caractères. description : 120 à 160. */
export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string; f: Filtre }

export const TOUS: Rayon = {
  slug: "soutiens-gorge", nom: "Tous les modèles", titre: "Tous les soutiens-gorge, du F au M", seo: "Soutien-gorge grande poitrine : tous nos modèles, F à M", f: {},
  description: "Tous nos soutiens-gorge pour grande poitrine, en bonnets F à M et dos 80 à 120. Filtrez par taille, type et couleur : seul ce qui existe s’affiche.",
  texte: "Commencez par votre taille : les modèles qui n’existent pas pour vous disparaissent.",
};
export const TYPE: Rayon[] = [
  { slug: "sans-armature", nom: "Sans armature", titre: "Soutiens-gorge sans armature", seo: "Soutien-gorge sans armature, grand bonnet du F au J", f: { type: "sans" },
    description: "Soutiens-gorge grand bonnet sans armature, du F au J, dos 80 à 115 : aucun fil métallique sous la poitrine, des bretelles larges, prix unique de 59,90 €.",
    texte: "Aucun fil métallique sous les bonnets. La tenue vient de la coupe et de bretelles larges." },
  { slug: "soutiens-gorge-souples", nom: "Souples", titre: "Soutiens-gorge souples, sans mousse", seo: "Soutien-gorge souple sans mousse, grands bonnets F à M", f: { type: "souple" },
    description: "Soutiens-gorge souples pour grands bonnets, du F au M : dentelle, tulle, broderie ou maille lisse. Le type de bonnet qui offre le plus de choix après le J.",
    texte: "Sans mousse : la forme vient surtout des coutures et des pièces du bonnet." },
  { slug: "soutiens-gorge-mousse-fine", nom: "Mousse fine", titre: "Soutiens-gorge en mousse fine", seo: "Soutien-gorge à mousse fine pour grands bonnets, F à M", f: { type: "mousse" },
    description: "Soutiens-gorge à bonnets doublés d’une mousse fine, du F au M : le bas est lisse, le haut en dentelle, en voile ou en tulle. Tailles et mesures en cm.",
    texte: "Une mousse légère en bas du bonnet, un haut le plus souvent en dentelle, en voile ou en tulle." },
  { slug: "soutiens-gorge-rembourres", nom: "Rembourrés", titre: "Soutiens-gorge rembourrés", seo: "Soutien-gorge rembourré ou à coque, grands bonnets F à K", f: { type: "moulee" },
    description: "Soutiens-gorge à coques rembourrées pour grands bonnets, du F au K : en dentelle, à motif végétal, ou moulé sans couture pour les tee-shirts ajustés.",
    texte: "Une coque garnie qui garde sa forme, en dentelle ou complètement lisse." },
];
export const COULEUR: Rayon[] = [
  { slug: "soutiens-gorge-noirs", nom: "Noir", titre: "Soutiens-gorge noirs, grands bonnets", seo: "Soutien-gorge noir grande taille, en bonnets F à M", f: { couleur: "noir" },
    description: "Soutiens-gorge noirs en grandes tailles, bonnets F à M : lisses, en dentelle, à voile ou sans armature. Choisissez votre taille, le reste disparaît.",
    texte: "Lisse, en dentelle, à voile ou à doubles bretelles : la couleur où vous avez le plus de choix." },
  { slug: "soutiens-gorge-blancs", nom: "Blanc et écru", titre: "Soutiens-gorge blancs et écrus", seo: "Soutien-gorge blanc grande taille ou écru, bonnets F à M", f: { couleur: "blanc" },
    description: "Soutiens-gorge blancs et écrus en grandes tailles, bonnets F à M : broderie, dentelle, plumetis ou voile, en souple, en mousse fine ou rembourrés.",
    texte: "Du blanc franc à l’écru, avec broderie, dentelle ou plumetis." },
  { slug: "soutiens-gorge-chair", nom: "Chair", titre: "Soutiens-gorge couleur chair", seo: "Soutien-gorge couleur chair pour grands bonnets, F à M", f: { couleur: "chair" },
    description: "Soutiens-gorge chair et noisette pour grands bonnets, du F au M : lisses ou en dentelle, avec ou sans armature. Les teintes changent d’un modèle à l’autre.",
    texte: "Des tons clairs et un ton noisette, à choisir au plus près de votre peau." },
  { slug: "soutiens-gorge-couleur", nom: "En couleur", titre: "Soutiens-gorge de couleur, grands bonnets", seo: "Soutien-gorge de couleur pour grands bonnets, F à M", f: { couleur: "couleur" },
    description: "Vert sapin, bleu marine, fuchsia, gris bleuté, rose poudré ou brun : des soutiens-gorge de couleur en grands bonnets, du F au M, tours de dos 80 à 120.",
    texte: "Vert sapin, bleu marine, fuchsia, gris bleuté, rose poudré : la couleur existe aussi après le F." },
];
/** [title, phrase sous le titre]. */
const B: Record<string, [string, string]> = {
  F: ["Soutien-gorge bonnet F : tous les modèles, dos 80 à 120", "Le premier bonnet de notre sélection, et le plus disponible."],
  G: ["Soutien-gorge bonnet G : le plus de choix, dos 80 à 120", "Chaque modèle de la boutique existe dans au moins une taille en G."],
  H: ["Soutien-gorge bonnet H : tailles du 80H au 115H en stock", "Du choix dans les trois types de bonnets, souples, en mousse fine et rembourrés."],
  I: ["Soutien-gorge bonnet I : du 80I au 110I, avec les mesures", "Le I existe bien : c’est la lettre qui suit le H, 2 cm plus loin."],
  J: ["Soutien-gorge bonnet J : dos 80 à 110, sans armature aussi", "Pour savoir si vous êtes en J : mesurez le tour sous la poitrine puis le tour de poitrine au plus fort, l'écart entre les deux donne la lettre (30 à 32 cm pour un J). Plus de vingt modèles, dont deux sans armature."],
  K: ["Soutien-gorge bonnet K : modèles et mesures, dos 80 à 105", "Surtout des modèles souples, montés en plusieurs pièces."],
  L: ["Soutien-gorge bonnet L : du 80L au 100L, mesures en cm", "Une dizaine de modèles, presque tous souples et montés en plusieurs pièces."],
  M: ["Soutien-gorge bonnet M : notre plus grand bonnet, en cm", "Le plus grand bonnet que nous proposons."],
};
const SUITE: Record<string, string> = { F: "les trois types de bonnets, avec ou sans armature", G: "tous nos modèles, avec ou sans armature", H: "souples, mousse fine et rembourrés", I: "souples pour la plupart, deux sans armature", J: "souples pour la plupart, deux sans armature", K: "surtout des modèles souples, un rembourré", L: "surtout des modèles souples, mousse fine en plus", M: "souples, avec un modèle à mousse fine" };
export const BONNET: Rayon[] = BONNETS.map((b) => ({
  slug: `bonnet-${b.toLowerCase()}`, nom: `Bonnet ${b}`, titre: `Soutiens-gorge bonnet ${b}`, seo: B[b][0], f: { bonnet: b }, texte: B[b][1],
  description: `Soutiens-gorge en bonnet ${b} : ${SUITE[b]}. Un ${b} correspond à ${ecart(b)[0]} à ${ecart(b)[1]} cm d’écart. Tableau des tailles par tour de dos.`,
}));
export const DOSR: Rayon[] = [
  { slug: "petit-dos-grand-bonnet", nom: "Dos 80 et 85", titre: "Petit dos, grand bonnet : 80 et 85", seo: "Soutien-gorge petit dos, grand bonnet : du 80F au 85M", f: { dos: ["80", "85"] },
    description: "Soutiens-gorge pour petit tour de dos et grand bonnet : 80 et 85, du F au M, avec les centimètres de chaque taille et le nombre de modèles disponibles.",
    texte: "Un dos étroit et une poitrine volumineuse : ici, tout existe en 80 ou en 85." },
  { slug: "dos-105-a-120", nom: "Dos 105 à 120", titre: "Grands tours de dos, du 105 au 120", seo: "Soutien-gorge grande taille : dos 105, 110, 115 et 120", f: { dos: ["105", "110", "115", "120"] },
    description: "Soutiens-gorge en 105, 110, 115 et 120, à partir du bonnet F. Centimètres de chaque taille, bonnets disponibles et modèles sans armature jusqu’au 115.",
    texte: "Du 105 au 120, à partir du bonnet F. Le choix se réduit au 115 et au 120." },
];
export const DETAIL: Rayon[] = [
  { slug: "dentelle", nom: "En dentelle", titre: "Soutiens-gorge en dentelle", seo: "Soutien-gorge dentelle grande taille, bonnets F à M", f: { detail: "dentelle" },
    description: "Soutiens-gorge en dentelle pour grandes tailles, du F au M : en haut, en bas ou sur tout le bonnet, doublée ou non. Où elle se place, modèle par modèle.",
    texte: "En bord de décolleté, en bas ou sur tout le bonnet : la dentelle n’est pas au même endroit partout." },
  { slug: "bretelles-larges", nom: "Bretelles larges", titre: "Soutiens-gorge à bretelles larges", seo: "Soutien-gorge à bretelles larges pour grande poitrine", f: { detail: "bretelles-larges" },
    description: "Soutiens-gorge à bretelles larges dans toutes les tailles, pour grande poitrine : simples, doublées de mousse ou recouvertes de dentelle, bonnets F à M.",
    texte: "Des bretelles larges dès la plus petite taille, et pas seulement dans les grandes." },
  { slug: "coton", nom: "Avec du coton", titre: "Soutiens-gorge avec du coton", seo: "Soutien-gorge en coton grande taille : la part réelle", f: { detail: "coton" },
    description: "Soutiens-gorge grandes tailles avec du coton : jusqu’à 25 % dans la matière, ou une doublure en coton contre la peau. Aucun n’est 100 % coton.",
    texte: "Jusqu’à 25 % de coton dans la matière, ou une doublure en coton contre la peau. Aucun n’est 100 % coton." },
  { slug: "moins-de-60-euros", nom: "Moins de 60 €", titre: "Soutiens-gorge à moins de 60 €", seo: "Soutien-gorge grand bonnet pas cher : moins de 60 €", f: { detail: "moins-de-60" },
    description: "Soutiens-gorge grand bonnet à moins de 60 € : souples, à mousse fine ou rembourré, du F au J, dont tous les sans armature. Livraison offerte dès deux.",
    texte: "Nos prix les plus bas, livraison en plus pour un seul article, offerte dès deux." },
];
export const RAYONS = [TOUS, ...TYPE, ...COULEUR, ...BONNET, ...DOSR, ...DETAIL];
export const PARCOURIR: [string, Rayon[]][] = [["Type", TYPE], ["Couleur", COULEUR], ["Bonnet", BONNET], ["Tour de dos", DOSR], ["Détail", DETAIL]];
export const rayonDuType = (c: Coque) => TYPE.find((r) => r.f.type === c)!;
export { BONNETS, DOS };
