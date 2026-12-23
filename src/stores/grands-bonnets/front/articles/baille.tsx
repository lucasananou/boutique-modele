import type { Article } from "./types";
import { taillesDe, type Modele } from "../catalog";
import { Cite, de, Liste } from "../complements";
import { BONNETS } from "../tailles";

/** Part des tailles en vente pour lesquelles la lettre voisine existe aussi, dans le même modèle et le même dos. */
function voisines(l: Modele[], k: number): [number, number] {
  let n = 0, oui = 0;
  for (const m of l) { const t = new Set(taillesDe(m)); for (const x of t) { n++; if (t.has(x.slice(0, -1) + (BONNETS[BONNETS.indexOf(x.slice(-1)) + k] ?? "?"))) oui++; } }
  return [oui, n];
}

export const baille: Article = {
  slug: "soutien-gorge-qui-baille",
  titre: "Soutien-gorge qui bâille en haut ou sur les côtés : que faire ?",
  seo: "Soutien-gorge qui bâille : bonnet trop grand, ou forme ?",
  meta: "Un bonnet qui bâille en haut n’est pas toujours trop grand. Les gestes à faire d’abord, la taille à essayer ensuite, et les modèles à haut extensible.",
  chapo: "Avant de changer de taille, replacez la poitrine dans le bonnet et raccourcissez un peu les bretelles. S’il reste un vide partout, descendez d’une lettre. S’il n’est qu’en haut, c’est la forme du bonnet qu’il faut changer.",
  carte: "Un bonnet qui bâille : que faire ?", resume: "Trop grand, ou simplement pas la bonne forme pour vous.",
  date: "2026-12-23",
  image: { src: "baille", alt: "Trois schémas d’un bonnet vu de profil : un vide en haut, un bonnet bien rempli, un bonnet qui déborde", legende: "De profil : un vide en haut, un bonnet rempli, un bonnet trop petit. Schéma maison." },
  sections: [
    { id: "gestes", h: "Deux gestes avant de changer de taille", court: "Deux gestes", corps: () => <>
      <ol className="puces">
        <li><strong>Replacez la poitrine.</strong> Penchez-vous un peu, passez la main dans le bonnet et ramenez la poitrine depuis le côté, sous le bras, vers l’avant. Un vide en haut vient souvent de là.</li>
        <li><strong>Réglez les bretelles.</strong> Trop longues, elles laissent le haut du bonnet se décoller. Raccourcissez-les jusqu’à ce que deux doigts passent encore dessous, pas plus.</li>
      </ol>
      <p>Refermez, tenez-vous droite, regardez de face puis de profil. Si le vide a disparu, votre taille est bonne.</p></> },
    { id: "ou", h: "Où bâille-t-il ? Le diagnostic", court: "Le diagnostic", corps: () => <>
      <div className="tableau"><table><thead><tr><th scope="col">Ce que vous voyez</th><th scope="col">Cause probable</th><th scope="col">À essayer</th></tr></thead><tbody>
        <tr><th scope="row">Des plis partout</th><td>Bonnet trop grand</td><td>Même dos, une lettre de moins</td></tr>
        <tr><th scope="row">Un vide en haut seulement</th><td>Bonnet trop montant ou trop rigide pour votre forme</td><td>Même taille, haut extensible</td></tr>
        <tr><th scope="row">Un vide sur le côté, sous le bras</th><td>Poitrine non ramenée vers l’avant, ou bande lâche</td><td>Les gestes ci-dessus, puis le test de la bande</td></tr>
        <tr><th scope="row">D’un seul côté</th><td>Deux seins de volume différent</td><td>La taille du plus grand, et un haut extensible</td></tr>
        <tr><th scope="row">Vide en haut et bourrelet dessous ou sur le côté</th><td>Bonnet trop petit, tenu à distance</td><td>Même dos, une lettre de plus</td></tr>
      </tbody></table></div>
      <p>La dernière ligne surprend. Un bonnet trop petit ne se pose pas à plat : il flotte par endroits et comprime ailleurs. Le repère est au milieu, entre les deux bonnets. S’il ne touche pas le buste, montez d’une lettre au lieu de descendre.</p></> },
    { id: "lettre", h: "Une lettre de moins, cela change quoi ?", court: "Une lettre de moins", corps: (l) => { const [a, n] = voisines(l, -1); return <>
      <p>Chez nous, 2 cm de tour de poitrine : le 95H est prévu pour 106 à 108 cm, le 95G pour 104 à 106 cm. C’est peu, assez pour effacer un pli, pas pour rattraper un modèle qui n’a pas votre forme.</p>
      <p>Nous avons compté : sur les {n.toLocaleString("fr-FR")} tailles en vente, tous modèles confondus, {a.toLocaleString("fr-FR")} existent aussi une lettre en dessous dans le même modèle, soit {Math.round((a / n) * 100)} %. Dans les autres cas, il faut changer de modèle. <strong>Ne descendez pas de tour de dos pour régler un bonnet</strong> : ce sont deux réglages différents, comme l’explique <a href="/conseils/soutien-gorge-qui-remonte-dans-le-dos">l’article sur la bande qui remonte</a>.</p></>; } },
    { id: "extensible", h: "Les hauts extensibles, quand le vide est en haut", court: "Hauts extensibles", corps: (l) => <>
      <p>Un bord de bonnet élastique s’adapte à la poitrine au lieu d’imposer sa forme. Voici ceux dont le fabricant annonce un haut en matière extensible :</p>
      <ul>
        <li><Cite l={l} n="Noisetier" /> et <Cite l={l} n="Mûrier" /> : dentelle extensible.</li>
        <li><Cite l={l} n="Cèdre" /> : haut entièrement en tulle élastique.</li>
        <li><Cite l={l} n="Encre" /> et <Cite l={l} n="Glycine" /> : voile élastique.</li>
      </ul>
      <p>Si vos deux seins n’ont pas le même volume, plusieurs fabricants présentent leur haut souple comme une aide : c’est le cas pour <Liste l={de(l, "Edelweiss", "Pêcher", "Jasmin", "Lavande", "Laurier")} />. C’est leur affirmation, nous ne l’avons pas vérifiée sur vous.</p>
      <p>À l’inverse, une coque moulée garde sa forme et laisse voir le moindre vide. <a href="/conseils/bonnet-moule-mousse-ou-souple">Moulé, mousse ou souple</a> : le choix du bonnet est détaillé à part.</p></> },
    { id: "deborde", h: "Et quand la poitrine déborde ?", court: "S’il déborde", corps: (l) => { const [a, n] = voisines(l, 1); return <>
      <p>C’est le signe contraire : un bourrelet en haut du bonnet ou sous le bras. Gardez le tour de dos, montez d’une lettre, puis d’une deuxième si le bourrelet reste. Après le J, nos bonnets <a href="/soutiens-gorge-souples">souples</a> prennent le relais : ce sont eux qui montent le plus haut.</p>
      <p>Dans le même modèle, la lettre du dessus existe pour {Math.round((a / n) * 100)} % de nos tailles. Les gammes les plus continues sont celles de <Liste l={de(l, "Émeraude", "Hortensia", "Chêne", "Tilleul")} />.</p>
      <p>Une astuce circule : coudre une pince dans un bonnet trop grand. Cela supprime le pli, mais déforme la couture et empêche tout retour. Tant que les étiquettes sont en place, mieux vaut <a href="/livraison-retours">renvoyer et changer de lettre</a>.</p></>; } },
  ],
  methode: <>Le diagnostic reprend les signes décrits par les guides d’essayage d’Elomi et de Chantelle : poitrine entière dans le bonnet, milieu à plat, ni débordement ni tissu lâche. Les comptes viennent de notre catalogue et sont refaits à chaque affichage. Une taille est comptée une fois par modèle, quelle que soit sa couleur. Nous n’avons pas fait d’essai porté.</>,
  sources: [["https://www.elomilingerie.com/pages/bra-fitting-guide", "Elomi, guide d’essayage en cinq points"], ["https://www.chantelle.com/fr/guide-des-tailles", "Chantelle, ajuster son soutien-gorge"]],
  modeles: ["Noisetier", "Mûrier", "Cèdre", "Encre"],
  rayons: [["/soutiens-gorge-mousse-fine", "Mousse fine"], ["/dentelle", "Dentelle"], ["/soutiens-gorge-souples", "Souples"], ["/guide-des-tailles", "Guide des tailles"]],
};
