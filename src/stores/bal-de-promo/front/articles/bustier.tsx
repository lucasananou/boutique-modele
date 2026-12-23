import type { Article } from "./types";
import { mesure } from "../catalog";
import { Cite } from "../complements";

/* Maintien relevé fiche par fiche : photos du dos et description du fabricant. */
const T: [string, string, string][] = [
  ["Sérénade", "Amovibles", "Laçage réglable"], ["Bouquet", "Amovibles", "Zip"], ["Éventail", "Amovibles", "Zip"], ["Gala", "Amovibles", "Zip"], ["Ondine", "Amovibles", "Zip"], ["Frou-frou", "Amovibles", "Zip"], ["Pétillante", "Amovibles", "Zip"],
  ["Camélia", "Aucune", "Zip et laçage"], ["Pop", "Aucune", "Zip et laçage"], ["Première", "Aucune", "Laçage réglable"], ["Chantilly", "Aucune", "Zip et ceinture nouée"], ["Cerise noire", "Aucune", "Zip"], ["Nœud-nœud", "Aucune", "Zip, bustier structuré"],
];

export const bustier: Article = {
  slug: "robe-bustier-qui-tient",
  titre: "Comment faire tenir une robe bustier ?",
  seo: "Comment faire tenir une robe bustier toute la soirée ?",
  meta: "Une robe bustier tient par la taille, pas par le haut. Quatre tests à faire chez toi, cinq solutions si elle glisse, et nos 13 modèles comparés un par un.",
  chapo: "Une robe bustier tient par la taille. Si elle glisse, c’est le plus souvent qu’elle est trop large à cet endroit, pas en haut. Voici comment le vérifier chez toi en deux minutes, et quoi faire si elle descend quand même.",
  carte: "Faire tenir une robe bustier", resume: "Quatre tests, cinq solutions et nos 13 modèles comparés.",
  date: "2026-12-23",
  image: { src: "bustier", alt: "Schéma d’un bustier vu de face : une bande serrée à la taille marquée « ici, ça tient » et le bord du haut marqué « ici, ça suit »", legende: "Un bustier s’appuie sur la taille. Le haut ne fait que suivre. Schéma maison." },
  sections: [
    { id: "pourquoi", h: "Pourquoi une robe bustier tombe-t-elle ?", court: "Pourquoi elle tombe", corps: () => <>
      <p>Sans bretelles, le poids de la jupe tire vers le bas. Quelque chose doit le retenir : c’est l’appui du tissu au creux de la taille. <strong>Trop d’aisance à la taille, et toute la robe descend</strong>, même si le haut serre.</p>
      <p>C’est pour cela qu’une robe longue glisse plus qu’une courte : elle pèse davantage. Et que serrer très fort en haut ne sert à rien, sauf à gêner la respiration.</p></> },
    { id: "taille", h: "Choisir la bonne taille : mesure la taille, pas seulement la poitrine", court: "Choisir la bonne taille", corps: (l) => { const v = T.flatMap(([n]) => { const r = l.find((x) => x.nom === n), t = r && mesure(r, "M", "taille"); return t ? [[n, t] as [string, number]] : []; }).sort((a, b) => a[1] - b[1]); return <>
      <p>Pour une robe à bretelles, nous conseillons 2 à 4 cm d’aisance. Pour un bustier, <strong>reste à 2 cm ou moins au tour de taille</strong>. Entre deux tailles, prends celle qui va à la taille et fais ajuster le haut.</p>
      <p>Et compare les robes une par une : en M, le tour de taille de nos bustiers va de {v[0][1]} cm (<Cite l={l} n={v[0][0]} />) à {v[v.length - 1][1]} cm (<Cite l={l} n={v[v.length - 1][0]} />). La façon de te mesurer est dans <a href="/guide-des-tailles">le guide des tailles</a>.</p></>; } },
    { id: "tests", h: "Quatre tests à faire chez toi avant le bal", court: "Quatre tests", corps: () => <>
      <p>Garde l’étiquette, ferme la robe jusqu’en haut et fais-les dans l’ordre :</p>
      <ol className="puces"><li><strong>Lève les bras dix fois.</strong> Le bord du haut peut bouger d’un doigt, pas de trois.</li><li><strong>Saute sur place cinq fois.</strong> Si tu as le réflexe de rattraper la robe, elle est trop grande.</li><li><strong>Assieds-toi et respire à fond.</strong> Le haut ne doit ni bâiller devant, ni te couper le souffle.</li><li><strong>Danse une chanson entière.</strong> Ensuite seulement, regarde-toi dans le miroir.</li></ol>
      <p>Un test raté ? Tu as <a href="/livraison-retours">14 jours pour renvoyer la robe</a>, à condition qu’elle n’ait pas été portée au-delà de l’essai.</p></> },
    { id: "solutions", h: "Robe bustier qui tombe : cinq solutions", court: "Cinq solutions", corps: () => <>
      <ul className="puces"><li><strong>Mettre les bretelles.</strong> Plusieurs modèles en ont d’amovibles. Personne ne les remarquera, et tu n’y penseras plus.</li><li><strong>Resserrer le laçage.</strong> Commence par le milieu du dos, à la taille, puis remonte. Il faut quelqu’un pour le faire. Resserre une fois après le repas.</li><li><strong>Faire reprendre la taille.</strong> C’est la vraie réparation, chez une couturière. Deux pinces suffisent souvent.</li><li><strong>Coudre un ruban intérieur.</strong> Un ruban plat, fixé à la couture de taille et fermé par une agrafe, porte le poids à la place du tissu.</li><li><strong>Ajouter une bande antidérapante</strong>, en silicone, à l’intérieur du bord haut. Essaie-la d’abord une heure : elle peut irriter.</li></ul>
      <p>Nous déconseillons le ruban adhésif et les épingles de sûreté. L’un se décolle dès qu’on a chaud, les autres tirent sur le tissu et peuvent s’ouvrir.</p></> },
    { id: "modeles", h: "Nos robes bustier : bretelles et laçage", court: "Nos 13 modèles", corps: (l) => <>
      <p>Voici nos modèles qui se portent sans bretelles, hors cols posés sur les bras, avec ce qui les tient :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Robe</th><th scope="col">Bretelles</th><th scope="col">Dos</th><th scope="col">Poitrine en M</th><th scope="col">Taille en M</th></tr></thead><tbody>{T.flatMap(([n, b, d]) => { const r = l.find((x) => x.nom === n); return r ? [<tr key={n}><td><a href={`/produit/${r.slug}`}>{n}</a></td><td>{b}</td><td>{d}</td><td>{mesure(r, "M", "poitrine")} cm</td><td>{mesure(r, "M", "taille")} cm</td></tr>] : []; })}</tbody></table></div>
      <p><strong>Si c’est ton premier bustier, prends un modèle à bretelles amovibles.</strong> <Cite l={l} n="Sérénade" /> est la seule à réunir les bretelles et le laçage. <Cite l={l} n="Première" /> mérite une vraie vérification : 74 cm de poitrine en M, c’est très peu.</p>
      <p>Tu préfères ne pas y penser du tout ? Une <a href="/robes-manches-longues">robe à manches longues</a> ou à larges bretelles, comme <Cite l={l} n="Mimosa" />, tient toute seule.</p></> },
    { id: "bijoux", h: "Quel bijou avec une robe bustier ?", court: "Quel bijou", corps: () => <>
      <p>Un seul point fort. Soit un collier court, posé à la base du cou, avec des boucles discrètes. Soit de grandes boucles et rien au cou. Si le bustier est déjà décoré d’une fleur ou d’un plissé, choisis la deuxième option.</p>
      <p>Pour rester dans les robes au décor simple, regarde les <a href="/robes-midi">robes midi</a> ou les <a href="/robes-en-satin">robes en satin</a>.</p></> },
  ],
  methode: <>Bretelles, fermetures et laçages relevés le 23 décembre 2026 sur les descriptions des fabricants et les photos. Mesures du vêtement en taille M, données par les fabricants. Le seuil de 2 cm et les quatre tests sont nos conseils : nous n’avons pas porté ces robes. Si une robe te serre au point de gêner ta respiration, enlève-la.</>,
  sources: [],
  robes: ["Sérénade", "Éventail", "Camélia", "Chantilly"],
  rayons: [["/robes-longues", "Robes longues"], ["/robes-midi", "Robes midi"], ["/robes-courtes", "Robes courtes"], ["/guide-des-tailles", "Guide des tailles"]],
};
