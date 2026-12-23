import type { Article } from "./types";
import { info } from "../catalog";
import { Cite, en, Liste, de } from "../complements";
import { BONNETS, modeles, poitrine } from "../tailles";

const LIGNES: [string, string][] = [["90", "F"], ["90", "G"], ["90", "H"], ["95", "F"], ["95", "G"], ["100", "F"], ["100", "G"], ["105", "F"]];
const plus = (b: string, k: number) => BONNETS[BONNETS.indexOf(b) + k];

export const remonte: Article = {
  slug: "soutien-gorge-qui-remonte-dans-le-dos",
  titre: "Soutien-gorge qui remonte dans le dos : quelle taille essayer ?",
  seo: "Soutien-gorge qui remonte dans le dos : la bonne taille",
  meta: "La bande de votre soutien-gorge remonte dans le dos ? Elle est sans doute trop large. Le test des deux doigts et la taille à essayer, en centimètres.",
  chapo: "Une bande qui remonte est le plus souvent trop large. Descendez d’un tour de dos et montez d’une ou deux lettres : un 90G devient un 85H ou un 85I. Voici comment choisir entre les deux.",
  carte: "Il remonte dans le dos : quelle taille essayer ?", resume: "Le test des deux doigts, puis les tailles voisines en centimètres.",
  date: "2026-12-23",
  image: { src: "remonte", alt: "Deux schémas d’un soutien-gorge vu de dos : la bande remonte en arc sur le premier, elle reste horizontale sur le second", legende: "À gauche, une bande trop large. À droite, une bande à la bonne taille, horizontale. Schéma maison." },
  sections: [
    { id: "pourquoi", h: "Pourquoi mon soutien-gorge remonte dans le dos", court: "La cause", corps: () => <>
      <p>La bande doit rester au même niveau devant et derrière. Si elle est trop large, rien ne la retient : le poids des bonnets tire vers l’avant et le dos monte. Les guides d’essayage des marques le disent simplement. Pour Elomi, une bande qui remonte signifie que le tour de dos est trop grand.</p>
      <p><strong>Faites le test des deux doigts.</strong> Glissez-les sous la bande, dans le dos. Ils doivent passer. Si vous pouvez écarter la bande de plus de 5 cm, elle est trop large.</p>
      <p>Regardez aussi vos bretelles. Très serrées, elles tirent le dos vers le haut et masquent le vrai problème. Relâchez-les, puis observez la bande dans un miroir, de profil.</p></> },
    { id: "taille", h: "Quelle taille essayer à la place ?", court: "La taille à essayer", corps: (l) => <>
      <p>Descendre d’un tour de dos sans changer de lettre donne un bonnet plus petit. Il faut donc monter dans l’alphabet en même temps.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Vous portez</th><th scope="col">Essayez d’abord</th><th scope="col">Ou, si le bonnet serre</th></tr></thead><tbody>{LIGNES.map(([d, b]) => { const v = String(+d - 5), c = (x: string) => <>{v}{x}<small>{poitrine(v, x).join(" à ")} cm, {modeles(en(l, v + x))}</small></>; return <tr key={d + b}><th scope="row">{d}{b}<small>{poitrine(d, b).join(" à ")} cm</small></th><td>{c(plus(b, 1))}</td><td>{c(plus(b, 2))}</td></tr>; })}</tbody></table></div>
      <p>Les centimètres sont ceux du tour de poitrine prévu pour chaque taille. Le nombre de modèles est celui de la boutique aujourd’hui.</p></> },
    { id: "lettres", h: "Une lettre de plus, ou deux ?", court: "Une ou deux lettres", corps: () => <>
      <p>La règle classique dit une seule. On parle de tailles sœurs, ou équivalentes : 90G et 85H ont un bonnet de même volume, sur deux bandes différentes. C’est le bon choix <strong>si vos bonnets actuels vous vont</strong>, sans pli ni débordement.</p>
      <p>Les centimètres racontent autre chose. Avec des bonnets espacés de 2 cm, passer du 90G au 85H fait perdre 3 cm de tour de poitrine. Le 85I n’en perd qu’un. <strong>Si vos bonnets actuels sont déjà justes, prenez deux lettres.</strong></p>
      <p>Chantelle, dont les bonnets sont espacés de 3 cm, conseille une lettre : l’écart y est plus faible. La bonne réponse dépend donc de la marque, d’où l’intérêt de <a href="/guide-des-tailles">reprendre vos deux mesures</a>.</p></> },
    { id: "bras", h: "Il remonte quand je lève les bras", court: "Bras levés", corps: () => <>
      <p>Un léger mouvement est normal. Ce qui compte, c’est ce qui se passe après : la bande doit revenir seule à sa place. Si vous devez la tirer vers le bas chaque fois, revenez au test des deux doigts.</p>
      <p>Si c’est le <strong>devant</strong> qui remonte et que le bas du bonnet passe sur la poitrine, la cause est différente : le bonnet est trop petit. Gardez le tour de dos et montez d’une lettre. Le cas inverse, un vide en haut du bonnet, est traité dans <a href="/conseils/soutien-gorge-qui-baille">l’article sur le bonnet qui bâille</a>.</p></> },
    { id: "neuf", h: "Neuf, sur quelle agrafe le fermer ?", court: "Quelle agrafe", corps: (l) => <>
      <p>Sur la plus large. L’élastique se détend avec le temps, et les autres crans servent à compenser. Un soutien-gorge neuf qui ne tient que sur le cran le plus serré est donc déjà trop grand.</p>
      <p>Trois positions sont annoncées sur {l.filter((m) => /3 positions/.test(info(m, "Fermeture"))).length} de nos modèles. Pour les autres, le fabricant ne le dit pas toujours. Plusieurs ont aussi des côtés baleinés, prévus pour que le dos ne roule pas : <Liste l={de(l, "Ardoise", "Cèdre", "Dahlia")} />.</p></> },
    { id: "mesure", h: "Pourtant, je me suis mesurée", court: "Les limites du mètre", corps: (l) => <>
      <p>C’est possible, et fréquent. En Australie, des chercheuses ont vérifié la taille de 104 femmes en 2010 : 85 % portaient un soutien-gorge mal ajusté, et le mètre seul ne suffisait pas à trouver la bonne taille. Au Royaume-Uni, une étude de 2012 menée avec 45 femmes a montré que la méthode traditionnelle surestimait le tour de dos et sous-estimait le bonnet.</p>
      <p>Prenez donc vos mesures comme un point de départ, puis jugez sur vous. Pour un petit dos, tout ce qui existe en 80 et 85 est <a href="/petit-dos-grand-bonnet">réuni sur une page</a>. <Cite l={l} n="Chêne" /> et <Cite l={l} n="Émeraude" /> vont du F au M dans ces deux tailles : pratiques pour essayer deux lettres du même modèle.</p></> },
  ],
  methode: <>Les centimètres et le nombre de modèles viennent de notre catalogue, calculés en direct. Nous n’avons pas fait d’essai porté. Le test et les signes d’une bande trop large sont repris des guides d’Elomi et de Chantelle, les deux études de leurs résumés publiés. Cet article parle d’ajustement, pas de santé : pour une douleur, demandez à un professionnel de santé.</>,
  sources: [["https://www.elomilingerie.com/pages/bra-fitting-guide", "Elomi, guide d’essayage"], ["https://www.chantelle.com/fr/guide-des-tailles", "Chantelle, équivalences de tailles"], ["https://pubmed.ncbi.nlm.nih.gov/20451452/", "McGhee et Steele, 2010"], ["https://pubmed.ncbi.nlm.nih.gov/22397508/", "White et Scurr, 2012"], ["https://en.wikipedia.org/wiki/Bra_size", "Wikipédia, tailles sœurs"]],
  modeles: ["Chêne", "Émeraude", "Verveine", "Cèdre"],
  rayons: [["/petit-dos-grand-bonnet", "Dos 80 et 85"], ["/bonnet-h", "Bonnet H"], ["/bretelles-larges", "Bretelles larges"], ["/guide-des-tailles", "Guide des tailles"]],
};
