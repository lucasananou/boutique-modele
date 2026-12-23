import type { Article } from "./types";
import { epauleGenou, longueurEpaule, mesure, type Tenue } from "../catalog";
import { Cite, Liste, cm } from "../complements";

const G = epauleGenou(165);
const corps = (l: Tenue[]) => l.filter((t) => t.genre === "robe" || t.genre === "combinaison");
const LIGNES: [string, (t: Tenue) => boolean, string[]][] = [
  ["Les bras jusqu’au poignet", (t) => t.manches === "longues", ["Judith", "Yvonne", "Hortense"]],
  ["Le coude", (t) => t.manches === "trois-quarts" || t.manches === "longues", ["Marguerite", "Simone", "Noémie"]],
  ["Le genou", (t) => t.genre === "combinaison" ? t.nom !== "Charlie" : t.rayon !== "robes-au-genou" || (longueurEpaule(t) ?? 0) > G + 5, ["Édith", "Marguerite", "Ursule"]],
  ["Le coude et le genou", (t) => (t.manches === "trois-quarts" || t.manches === "longues") && (t.genre === "combinaison" ? t.nom !== "Charlie" : t.rayon !== "robes-au-genou"), ["Marguerite", "Violaine", "Ursule"]],
];

export const cinquante: Article = {
  slug: "robe-mariage-civil-50-ans",
  titre: "Quelle robe pour un mariage civil à 50 ou 60 ans ?",
  seo: "Robe de mariage civil à 50 ou 60 ans : comment choisir",
  meta: "Pas de règle d’âge, mais des choix concrets : ce que chaque robe couvre, comment elle tient à la taille, et le blanc pour un second mariage.",
  chapo: "Celle dans laquelle vous vous reconnaissez, et dans laquelle vous tenez de la mairie au dessert. Il n’y a pas de robe « pour 50 ans ». Il y a des questions plus utiles : ce que vous avez envie de couvrir, ce qui vous serre, et si vous voulez la remettre.",
  carte: "Quelle robe à 50 ou 60 ans ?", resume: "Ce que chaque robe couvre, la taille, et le blanc au second mariage.",
  date: "2026-12-23",
  image: { src: "cinquante", alt: "Une mariée aux cheveux gris en gilet et pantalon écrus, au bras de son mari dans une rue de centre-ville", legende: "L’ensemble Justine. Scène créée par intelligence artificielle d’après le modèle." },
  sections: [
    { id: "age", h: "Faut-il s’habiller autrement après 50 ans ?", court: "Une question d’âge ?", corps: () => <>
      <p>Non. On lit partout des listes d’interdits : pas trop court, pas trop près du corps, pas de blanc pur. Nous n’en ferons pas. Une robe droite qui s’arrête au-dessus du genou va très bien à une femme qui en porte toute l’année.</p>
      <p><strong>Partez plutôt de ce que vous mettez déjà.</strong> Sortez du placard la tenue de fête où vous vous sentez le mieux. Mesurez-la à plat : longueur, poitrine, taille. Cherchez ensuite les mêmes centimètres sur nos fiches. C’est plus fiable qu’un conseil par âge.</p></> },
    { id: "couvrir", h: "Que couvre vraiment chaque robe ?", court: "Bras, genou, décolleté", corps: (l) => { const c = corps(l); return <>
      <p>« Une robe qui couvre un peu » peut vouloir dire quatre choses. Voici le compte sur nos {c.length} robes et combinaisons :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Vous voulez couvrir</th><th scope="col">Modèles</th><th scope="col">Par exemple</th></tr></thead><tbody>{LIGNES.map(([n, f, ex]) => <tr key={n}><th scope="row">{n}</th><td>{c.filter(f).length}</td><td><Liste l={ex.flatMap((x) => c.filter((t) => t.nom === x))} /></td></tr>)}</tbody></table></div>
      <p>Le genou est compté pour une femme de 1 m 65. Attention aux <a href="/dentelle">manches en dentelle</a> : elles habillent le bras sans le cacher. Si seul le haut du bras vous gêne, une <a href="/tailleurs-et-vestes">veste ou un boléro</a> sur une robe sans manches offre beaucoup plus de choix, et s’enlève.</p></>; } },
    { id: "taille", h: "Et si la taille n’est plus la même ?", court: "La taille et le confort", corps: (l) => { const w = (n: string) => { const t = l.find((x) => x.nom === n); return t ? mesure(t, "M", "taille") : null; }; const g = w("Gisèle"), wa = l.find((x) => x.nom === "Wanda"); return <>
      <p>La poitrine et la taille n’évoluent pas toujours ensemble, et une robe cintrée devient vite inconfortable à table. Trois coupes laissent de la place au milieu :</p>
      <ul className="puces">
        <li><strong>La trapèze</strong>, qui ne touche que la poitrine : <Liste l={l.filter((t) => ["Jacqueline", "Simone", "Odile"].includes(t.nom))} />. Jacqueline taille grand et va jusqu’au 4XL.</li>
        <li><strong>La taille haute</strong>, cousue sous la poitrine : <Liste l={l.filter((t) => ["Estelle", "Fanny", "Suzanne"].includes(t.nom))} />.</li>
        <li><strong>La ceinture à nouer</strong> : <Cite l={l} n="Wanda" />{wa ? <>, {cm(mesure(wa, "S/M", "taille") ?? 126)} de tour de taille en S/M avant de la nouer</> : null}, ou <Cite l={l} n="Gisèle" />{g ? <>, élastique, {cm(g)} au repos en M</> : null}.</li>
      </ul>
      <p>Au-dessus du XXL, tout est réuni au rayon <a href="/grandes-tailles">du 3XL au 4XL</a>. Et pour vous mesurer sans vous tromper, suivez <a href="/guide-des-tailles">notre guide</a>.</p></>; } },
    { id: "second", h: "Peut-on porter du blanc pour un second mariage ?", court: "Le second mariage", corps: (l) => <>
      <p>Oui. Aucune couleur n’est demandée ni interdite à la mairie : la tenue ne figure pas parmi les conditions du mariage listées par <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F930" rel="noopener">Service Public</a>. Le reste est affaire de goût, et de ce que vous avez envie de raconter.</p>
      <p>Si le blanc franc ne vous dit rien, le crème d’<Cite l={l} n="Ursule" /> et d’<Cite l={l} n="Yvonne" /> ou l’écru de <Cite l={l} n="Suzanne" /> restent des couleurs de mariée. Voyez <a href="/conseils/blanc-casse-ivoire-ecru">la différence entre ces teintes</a>. Un seul détail sombre, comme le liseré noir d’<Cite l={l} n="Édith" />, suffit aussi à sortir du cliché.</p></> },
    { id: "remettre", h: "Quelle tenue pourrez-vous remettre ?", court: "La porter à nouveau", corps: (l) => <>
      <p>Une robe de mairie n’a ni traîne ni jupon : elle peut avoir une seconde vie. Les plus faciles à reporter, dans notre sélection :</p>
      <ul className="puces">
        <li><Cite l={l} n="Irène" />, avec ses poches, sur des collants opaques et des bottines ;</li>
        <li><Cite l={l} n="Judith" />, en maille, sous un long gilet de couleur ;</li>
        <li>une veste seule, <Cite l={l} n="Marlène" /> ou <Cite l={l} n="Régine" />, sur un jean ;</li>
        <li>le pantalon large, si vous préférez <a href="/conseils/se-marier-en-pantalon">vous marier en pantalon</a>.</li>
      </ul>
      <p>Pensez-y au moment de choisir la longueur : une robe midi se remet plus souvent qu’une robe longue.</p></> },
  ],
  methode: <>Les comptes sont faits sur les tenues en vente au moment où vous ouvrez la page, d’après les fiches des fabricants. La hauteur du genou, environ {Math.round(G)} cm sous le haut de l’épaule à 1 m 65, vient de l’enquête ANSUR II (1 986 femmes, militaires américaines) : c’est une moyenne. Une robe au genou n’est comptée comme couvrante qu’à partir de 5 cm de plus. Nous n’avons interrogé aucune cliente : la boutique vient d’ouvrir son site, ces conseils sont les nôtres.</>,
  sources: [["https://www.service-public.gouv.fr/particuliers/vosdroits/F930", "Service Public, Mariage en France"], ["https://tools.openlab.psu.edu/publicData/ANSUR_II_FEMALE_Public.csv", "Données ANSUR II, femmes (fichier CSV)"]],
  tenues: ["Marguerite", "Simone", "Yvonne", "Hortense"],
  rayons: [["/robes-midi", "Robes midi"], ["/manches-trois-quarts", "Manches trois-quarts"], ["/manches-longues", "Manches longues"], ["/grandes-tailles", "Du 3XL au 4XL"]],
};
