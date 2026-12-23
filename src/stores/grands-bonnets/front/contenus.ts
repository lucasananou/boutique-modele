/* Rayons et textes de la vitrine. Les nombres viennent toujours du catalogue. */
import { BONNETS, DOS, ecart } from "./tailles";

export type Coque = "souple" | "mousse" | "moulee";
export type Famille = "noir" | "blanc" | "chair" | "couleur";
export const COQUES: Record<string, Coque> = { souples: "souple", "mousse-fine": "mousse", rembourres: "moulee" };
export const famille = (c: string): Famille => (c === "Noir" ? "noir" : ["Blanc", "Écru"].includes(c) ? "blanc" : ["Chair", "Noisette", "Chair et noir"].includes(c) ? "chair" : "couleur");
export const TYPES: [string, string][] = [["sans", "Sans armature"], ["souple", "Souple"], ["mousse", "Mousse fine"], ["moulee", "Rembourré"]];
export const COULEURS: [string, string][] = [["noir", "Noir"], ["blanc", "Blanc, écru"], ["chair", "Chair"], ["couleur", "Couleur"]];

/** Ce qu'un rayon retient : un type, une famille de couleurs, un bonnet ou des tours de dos. */
export interface Filtre { type?: string; couleur?: string; bonnet?: string; dos?: string[] }
export interface Rayon { slug: string; nom: string; titre: string; seo: string; description: string; texte: string; f: Filtre; suite: string; detail: string[] }

export const TOUS: Rayon = {
  slug: "soutiens-gorge", nom: "Tous les modèles", titre: "Tous les soutiens-gorge, du F au M", seo: "Soutiens-gorge grands bonnets, F à M", f: {},
  description: "Tous nos soutiens-gorge en bonnets F à M, tours de dos 80 à 120. Filtrez par taille, type et couleur : seuls les modèles disponibles s’affichent.",
  texte: "Commencez par votre taille : les modèles qui n’existent pas pour vous disparaissent.",
  suite: "Souple, mousse fine ou rembourré ?", detail: ["Souple : aucune mousse, la forme vient des coutures. C’est le type qui monte le plus haut en bonnets.", "Mousse fine : le bas du bonnet est doublé d’une mousse légère, le haut reste en dentelle, en voile ou en tulle.", "Rembourré : une coque garnie, qui garde sa forme même posée à plat."],
};
export const TYPE: Rayon[] = [
  { slug: "sans-armature", nom: "Sans armature", titre: "Soutiens-gorge sans armature", seo: "Soutien-gorge sans armature grand bonnet", f: { type: "sans" },
    description: "Soutiens-gorge sans armature en bonnets F à J : aucun fil métallique, bretelles larges, tours de dos 80 à 115.",
    texte: "Aucun fil métallique sous les bonnets. La tenue vient de la coupe et de bretelles larges.",
    suite: "Ce que nous appelons « sans armature »", detail: ["Seuls les modèles que le fabricant annonce sans armature sont ici. Quand il ne précise rien, nous l’écrivons sur la fiche et le modèle reste hors de ce rayon.", "Une baleine souple peut subsister sur les côtés : c’est indiqué dans le détail du modèle."] },
  { slug: "soutiens-gorge-souples", nom: "Souples", titre: "Soutiens-gorge souples, sans mousse", seo: "Soutien-gorge souple grand bonnet", f: { type: "souple" },
    description: "Soutiens-gorge souples sans mousse, du F au M : dentelle, tulle, broderie ou maille lisse, montés en plusieurs pièces.",
    texte: "Sans mousse : la forme vient surtout des coutures et des pièces du bonnet.",
    suite: "Pourquoi autant de coutures ?", detail: ["Beaucoup de bonnets souples sont assemblés en trois ou quatre pièces : c’est ce qui leur donne du volume sans mousse.", "Certains modèles, comme Émeraude, ajoutent un panneau sur le côté qui ramène la poitrine vers le devant."] },
  { slug: "soutiens-gorge-mousse-fine", nom: "Mousse fine", titre: "Soutiens-gorge en mousse fine", seo: "Soutien-gorge mousse fine grand bonnet", f: { type: "mousse" },
    description: "Soutiens-gorge à bas doublé de mousse fine, bonnets F à M : discrets sous un vêtement, avec un haut en dentelle, voile ou tulle.",
    texte: "Une mousse légère en bas du bonnet, un haut en dentelle, en voile ou en tulle.",
    suite: "Entre le souple et le rembourré", detail: ["La mousse fine lisse le bas du bonnet, sans coque rigide.", "Plusieurs modèles ont une doublure en coton : la composition exacte est sur chaque fiche."] },
  { slug: "soutiens-gorge-rembourres", nom: "Rembourrés", titre: "Soutiens-gorge rembourrés", seo: "Soutien-gorge rembourré grand bonnet", f: { type: "moulee" },
    description: "Soutiens-gorge à coques rembourrées en bonnets F à K : dentelle, motif végétal ou coque lisse sans couture.",
    texte: "Une coque garnie qui garde sa forme, en dentelle ou complètement lisse.",
    suite: "Ranger une coque", detail: ["Posez-la à plat, sans retourner un bonnet dans l’autre : la mousse garderait le pli.", "Nénuphar est le seul modèle entièrement lisse et sans couture. Les autres sont recouverts de dentelle."] },
];
export const COULEUR: Rayon[] = [
  { slug: "soutiens-gorge-noirs", nom: "Noir", titre: "Soutiens-gorge noirs, grands bonnets", seo: "Soutien-gorge noir grand bonnet", f: { couleur: "noir" },
    description: "Soutiens-gorge noirs en bonnets F à M : lisses, en dentelle, à voile ou sans armature. Choisissez votre taille, seuls les modèles disponibles restent.",
    texte: "Lisse, en dentelle, à voile ou à doubles bretelles : la couleur où vous avez le plus de choix.",
    suite: "Par lequel commencer ?", detail: ["Chêne couvre le plus grand nombre de tailles, du F au M. Galet convient si vous n’aimez pas la dentelle.", "Amande, Anémone et Roseau existent en noir sans armature."] },
  { slug: "soutiens-gorge-blancs", nom: "Blanc et écru", titre: "Soutiens-gorge blancs et écrus", seo: "Soutien-gorge blanc ou écru grand bonnet", f: { couleur: "blanc" },
    description: "Soutiens-gorge blancs et écrus pour grands bonnets : broderie, dentelle, plumetis ou voile, en souple, mousse fine ou rembourré.",
    texte: "Du blanc franc à l’écru, avec broderie, dentelle ou plumetis.",
    suite: "Blanc ou écru ?", detail: ["Le nom de la couleur est celui du fabricant. L’écru tire légèrement vers le jaune : regardez les photos de Sapin, Jasmin et Camélia.", "Sous un vêtement blanc, un ton proche de votre peau se voit souvent moins qu’un blanc."] },
  { slug: "soutiens-gorge-chair", nom: "Chair", titre: "Soutiens-gorge couleur chair", seo: "Soutien-gorge couleur chair grand bonnet", f: { couleur: "chair" },
    description: "Soutiens-gorge chair et noisette en bonnets F à M, lisses ou en dentelle, avec ou sans armature.",
    texte: "Des tons clairs et un ton noisette, à choisir au plus près de votre peau.",
    suite: "Chair, un nom pour plusieurs teintes", detail: ["Les fabricants donnent ce nom à des teintes claires, rosées ou dorées. Noisetier existe aussi en noisette, plus soutenu.", "Comparez les photos entre elles : l’écran modifie toujours un peu la couleur."] },
  { slug: "soutiens-gorge-couleur", nom: "En couleur", titre: "Soutiens-gorge de couleur, grands bonnets", seo: "Soutien-gorge de couleur grand bonnet", f: { couleur: "couleur" },
    description: "Vert sapin, bleu marine, fuchsia, gris bleuté, rose poudré ou brun : des soutiens-gorge de couleur en bonnets F à M.",
    texte: "Vert sapin, bleu marine, fuchsia, gris bleuté, rose poudré : la couleur existe aussi après le F.",
    suite: "Les tailles les plus larges en couleur", detail: ["Émeraude en vert sapin, Myrtille en bleu marine et Hortensia en gris bleuté vont jusqu’au bonnet M.", "Dahlia, en fuchsia, va lui aussi jusqu’au M."] },
];
const B: Record<string, [string, string[]]> = {
  F: ["Le premier bonnet de notre sélection, et le plus disponible.", ["Avec le G, c’est la seule lettre que nous proposons dans tous les tours de dos, du 80 au 120."]],
  G: ["Chaque modèle de la boutique existe dans au moins une taille en G.", ["Un 90G se porte avec 73 à 77 cm sous la poitrine et 99 à 101 cm à l’endroit le plus fort."]],
  H: ["Du choix dans les trois types de bonnets, souples, en mousse fine et rembourrés.", ["À partir du H, les tours de dos 115 se font rares et le 120 n’est plus disponible."]],
  I: ["Le I existe bien : c’est la lettre qui suit le H, 2 cm plus loin.", ["Vous trouverez encore des modèles sans armature dans cette lettre, Amande et Roseau."]],
  J: ["Plus de vingt modèles, dont deux sans armature.", ["C’est la dernière lettre pour laquelle nous avons des modèles sans armature."]],
  K: ["Surtout des modèles souples, montés en plusieurs pièces.", ["Les tours de dos vont du 80 au 105. Un seul modèle rembourré monte jusqu’au K : Pétale."]],
  L: ["Une dizaine de modèles, presque tous souples.", ["Le fabricant ne donne pas l’équivalent français de cette lettre. Nous appliquons la même règle qu’aux autres, et ses centimètres la confirment."]],
  M: ["Le plus grand bonnet que nous proposons.", ["Comme pour le L, l’équivalence française est la nôtre : vérifiez vos centimètres dans le tableau avant de commander.", "Au-delà du M, nous n’avons pas de modèle à vous proposer."]],
};
export const BONNET: Rayon[] = BONNETS.map((b) => ({
  slug: `bonnet-${b.toLowerCase()}`, nom: `Bonnet ${b}`, titre: `Soutiens-gorge bonnet ${b}`, seo: `Soutien-gorge bonnet ${b}`, f: { bonnet: b },
  description: `Soutiens-gorge en bonnet ${b} : modèles disponibles par tour de dos, et tableau des centimètres (${ecart(b)[0]} à ${ecart(b)[1]} cm d’écart avec la base du dos).`,
  texte: B[b][0], suite: `Le bonnet ${b} en centimètres`,
  detail: [`Un bonnet ${b} correspond à ${ecart(b)[0]} à ${ecart(b)[1]} cm de plus que la base du tour de dos. Cette base est le tour de dos français moins 15 : 75 cm pour un 90.`, ...B[b][1]],
}));
export const DOSR: Rayon[] = [
  { slug: "petit-dos-grand-bonnet", nom: "Dos 80 et 85", titre: "Petit dos, grand bonnet : 80 et 85", seo: "Soutien-gorge petit dos grand bonnet, 80 et 85", f: { dos: ["80", "85"] },
    description: "Soutiens-gorge pour petit dos et grand bonnet : tours de dos 80 et 85, bonnets F à M, avec les centimètres de chaque taille.",
    texte: "Un dos étroit et une poitrine volumineuse : ici, tout existe en 80 ou en 85.",
    suite: "Une bande qui remonte dans le dos ?", detail: ["C’est souvent le signe d’un tour de dos trop grand. En descendant d’un tour de dos, montez de deux ou trois lettres pour garder le même tour de poitrine.", "Exemple avec nos centimètres : le 90G va de 99 à 101 cm de tour de poitrine, le 85I de 98 à 100 cm."] },
  { slug: "dos-105-a-120", nom: "Dos 105 à 120", titre: "Grands tours de dos, du 105 au 120", seo: "Soutien-gorge dos 105, 110, 115 et 120", f: { dos: ["105", "110", "115", "120"] },
    description: "Soutiens-gorge en tours de dos 105, 110, 115 et 120, à partir du bonnet F. Centimètres et bonnets disponibles pour chaque taille.",
    texte: "Du 105 au 120, à partir du bonnet F. Le choix se réduit au 115 et au 120.",
    suite: "Des bretelles et des agrafes plus larges", detail: ["Sur plusieurs modèles, les bretelles s’élargissent et l’agrafe passe de deux à trois rangs dans les grandes tailles. C’est écrit dans le détail de chaque fiche."] },
];
export const RAYONS = [TOUS, ...TYPE, ...COULEUR, ...BONNET, ...DOSR];
export const PARCOURIR: [string, Rayon[]][] = [["Type", TYPE], ["Couleur", COULEUR], ["Bonnet", BONNET], ["Tour de dos", DOSR]];
export const rayonDuType = (c: Coque) => TYPE.find((r) => r.f.type === c)!;
export { BONNETS, DOS };
