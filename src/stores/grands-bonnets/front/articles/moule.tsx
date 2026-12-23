import type { Article } from "./types";
import { fibre } from "../catalog";
import { Cite, de, enBonnet, F, Liste } from "../complements";
import type { Coque } from "../contenus";
import { eur } from "../prix";
import { BONNETS } from "../tailles";

const T: [Coque, string][] = [["souple", "Souple"], ["mousse", "Mousse fine"], ["moulee", "Rembourré"]];

export const moule: Article = {
  slug: "bonnet-moule-mousse-ou-souple",
  titre: "Bonnet moulé, mousse fine ou souple : lequel choisir ?",
  seo: "Soutien-gorge à bonnet moulé : c’est quoi, pour qui ?",
  meta: "Un bonnet moulé est formé à chaud, sans couture. Pour quelle poitrine, face à la mousse fine ou au souple ? Le choix réel, bonnet par bonnet, du F au M.",
  chapo: "Un bonnet moulé est formé à chaud d’une seule pièce, donc sans couture. Il disparaît sous un tee-shirt, mais il impose sa forme. Au-delà du J, presque tout le choix se trouve dans les bonnets cousus.",
  carte: "Bonnet moulé, mousse ou souple ?", resume: "Ce que chaque forme fait, et jusqu’où elle va.",
  date: "2026-12-23",
  image: { src: "moule", alt: "Trois soutiens-gorge clairs portés : Nénuphar à coque moulée, Noisetier à mousse fine et Tilleul souple", legende: "De gauche à droite : Nénuphar, coque moulée ; Noisetier, mousse fine ; Tilleul, souple. Photos des fabricants." },
  sections: [
    { id: "definition", h: "Un bonnet moulé, c’est quoi ?", court: "Définition", corps: (l) => <>
      <p>Le tissu est chauffé sur une forme : il garde ensuite son arrondi, sans pince ni couture. Un bonnet <strong>cousu</strong> obtient le même volume en assemblant deux, trois ou quatre pièces.</p>
      <p>Moulé ne veut pas dire rembourré. Chez nous, trois modèles ont un bonnet moulé, et un seul a une coque garnie : <Cite l={l} n="Nénuphar" />. <Cite l={l} n="Perle" /> et <Cite l={l} n="Roseau" /> sont moulés sans mousse, donc classés parmi les souples. À l’inverse, <Cite l={l} n="Pétale" /> est rembourré et cousu en trois pièces.</p></> },
    { id: "comparer", h: "Moulé, mousse fine, souple : ce qui change", court: "Comparer", corps: () => <>
      <div className="tableau"><table><thead><tr><th scope="col">Type</th><th scope="col">Sous un vêtement ajusté</th><th scope="col">Ce qui donne la forme</th><th scope="col">Si la poitrine ne remplit pas le haut</th></tr></thead><tbody>
        <tr><th scope="row">Coque moulée</th><td>Lisse, rien ne se dessine</td><td>La coque</td><td>Un vide se voit</td></tr>
        <tr><th scope="row">Mousse fine</th><td>Bas lisse, haut parfois visible</td><td>La mousse en bas, la coupe en haut</td><td>Le haut suit un peu</td></tr>
        <tr><th scope="row">Souple cousu</th><td>Coutures et dentelle possibles</td><td>Les coutures</td><td>Le tissu suit</td></tr>
      </tbody></table></div>
      <p>Si le haut du bonnet reste vide sur vous, quelle que soit la marque, <a href="/conseils/soutien-gorge-qui-baille">commencez par le diagnostic du bonnet qui bâille</a>.</p></> },
    { id: "bonnets", h: "Jusqu’à quel bonnet chaque type existe-t-il ?", court: "Bonnet par bonnet", corps: (l) => <>
      <p>C’est la vraie différence pour une forte poitrine. Nous avons compté nos modèles, lettre par lettre :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Bonnet</th>{T.map(([k, n]) => <th scope="col" key={k}>{n}</th>)}</tr></thead><tbody>{BONNETS.map((b) => { const x = enBonnet(l, b); return <tr key={b}><th scope="row"><a href={`/bonnet-${b.toLowerCase()}`}>{b}</a></th>{T.map(([k]) => <td key={k}>{x.filter((m) => m.coque === k).length || "aucun"}</td>)}</tr>; })}</tbody></table></div>
      <p>Les rembourrés s’effacent dès le J. La mousse fine tient jusqu’au K. <strong>Au L et au M, le souple fait l’essentiel de l’offre.</strong> Ce compte vaut pour notre sélection, pas pour tout le marché ; il dit au moins où chercher d’abord.</p></> },
    { id: "pour-qui", h: "Soutien-gorge moulé : pour quelle poitrine ?", court: "Pour quelle poitrine", corps: (l) => <>
      <p>Pour une poitrine qui remplit déjà le bonnet de haut en bas. La coque ne s’adapte pas : elle convient si votre forme ressemble à la sienne. <Cite l={l} n="Nénuphar" /> existe du 85 au 100, en F et en G, avec une seule taille en 100.</p>
      <p>Si votre poitrine est plus pleine en bas, un <a href="/soutiens-gorge-souples">bonnet souple</a> à plusieurs pièces la relève sans laisser de vide. Si elle s’étale vers les côtés, cherchez un panneau latéral : <Liste l={de(l, "Émeraude", "Verveine", "Perle")} /> en ont un, d’après leur fabricant.</p></> },
    { id: "tee-shirt", h: "Invisible sous un tee-shirt : les solutions sans coque", court: "Sous un tee-shirt", corps: (l) => <>
      <p>Au-delà du G, notre coque lisse n’existe plus. Trois pistes restent :</p>
      <ul>
        <li>une surface unie, sans dentelle : <Liste l={de(l, "Galet", "Amande", "Sable")} /> ;</li>
        <li>un bonnet moulé sans mousse : <Cite l={l} n="Roseau" />, du F au J ;</li>
        <li>des coutures annoncées plates : <Cite l={l} n="Muguet" />, du F au K.</li>
      </ul>
      <p>Pour la couleur, un ton proche de votre peau se remarque moins qu’un blanc sous un tee-shirt blanc. Tous les tons clairs sont au rayon <a href="/soutiens-gorge-chair">chair</a>.</p></> },
    { id: "entretien", h: "Ranger et porter une coque", court: "Rangement", corps: (l) => <>
      <p>À plat, les deux bonnets côte à côte. Retourner une coque dans l’autre laisse un pli définitif : le fabricant de Nénuphar le déconseille explicitement. Un modèle souple, lui, se plie en deux sans dommage.</p>
      <p>Côté matière, aucun de nos rembourrés n’est en coton pur : <F m={l.find((m) => m.nom === "Réglisse") ?? l[0]} /> en contient {fibre(l.find((m) => m.nom === "Réglisse") ?? l[0], "coton")} %. Le rayon <a href="/coton">avec du coton</a> liste les doublures. Et côté prix, le type ne décide pas : les <a href="/soutiens-gorge-rembourres">rembourrés</a> commencent à {eur(Math.min(...l.filter((m) => m.coque === "moulee").map((m) => m.prix)))}, les souples à {eur(Math.min(...l.filter((m) => m.coque === "souple").map((m) => m.prix)))}.</p></> },
  ],
  methode: <>Le classement vient des fiches des fabricants : présence de mousse, coques garnies, bonnet formé à chaud. Le tableau par lettre est calculé en direct sur les modèles en vente. Les conseils de forme décrivent la construction des bonnets ; nous n’avons pas fait d’essai porté.</>,
  sources: [["https://www.elomilingerie.com/pages/bra-fitting-guide", "Elomi, comment vérifier un bonnet"]],
  modeles: ["Nénuphar", "Noisetier", "Tilleul", "Perle"],
  rayons: [["/soutiens-gorge-rembourres", "Rembourrés"], ["/soutiens-gorge-mousse-fine", "Mousse fine"], ["/soutiens-gorge-souples", "Souples"], ["/soutiens-gorge-chair", "Chair"]],
};
