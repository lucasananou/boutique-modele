import type { Article } from "./types";
import { bornes, epauleSol, longueurEpaule } from "../catalog";
import { Cite, Liste } from "../complements";

const STATURES = [155, 160, 165, 170, 175], TALONS = [1, 4, 6, 8];
const m = (s: number) => `1 m ${s - 100}`;
/** Centimètres à couper pour que l'ourlet s'arrête 2 cm au-dessus du sol. */
const ourlet = (robe: number, stature: number, talon: number) => Math.round(robe - (epauleSol(stature) + talon - 2));

export const chaussures: Article = {
  slug: "chaussures-robe-longue",
  titre: "Quelles chaussures avec une robe longue ?",
  seo: "Quelles chaussures avec une robe longue ? Talon et ourlet",
  meta: "Talon ou plat avec une robe longue ? Choisis les chaussures avant l’ourlet. Le calcul en centimètres selon ta taille, la couleur, et comment danser avec.",
  chapo: "Celles que tu garderas aux pieds toute la soirée. Avec une robe longue, on voit à peine la chaussure, mais sa hauteur décide de l’ourlet : change de talon après la retouche et la robe traîne, ou devient trop courte. Choisis donc les chaussures d’abord.",
  carte: "Quelles chaussures avec une robe longue ?", resume: "Talon, ourlet, couleur, et comment danser sans marcher dessus.",
  date: "2026-12-23",
  image: { src: "chaussures", alt: "Schéma : la même robe de 152 cm portée à 1 m 65 avec 1, 4 et 8 cm de talon ; il reste 15, 12 et 8 cm à couper", legende: "La même robe, trois talons : même à 8 cm, il reste de l’ourlet à faire. Schéma maison, 1 m 65." },
  sections: [
    { id: "talon", h: "Quelle hauteur de talon pour une robe longue ?", court: "Quelle hauteur de talon", corps: (l) => { const b = bornes(l.filter((r) => r.rayon === "robes-longues"), longueurEpaule)!; return <>
      <p>On lit souvent qu’il « faut » des talons. Nos chiffres disent autre chose. En taille M, nos robes longues mesurées depuis l’épaule font de {b.min} à {b.max} cm, le plus souvent autour de 152. Voici ce qu’il resterait à couper sur une robe de 152 cm :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Ta taille</th>{TALONS.map((t) => <th scope="col" key={t}>{t === 1 ? "À plat (1 cm)" : `Talon ${t} cm`}</th>)}</tr></thead><tbody>{STATURES.map((s) => <tr key={s}><th scope="row">{m(s)}</th>{TALONS.map((t) => { const o = ourlet(152, s, t); return <td key={t}>{o > 1 ? `${o} cm` : "rien"}</td>; })}</tr>)}</tbody></table></div>
      <p><strong>En dessous de 1 m 70, même 8 cm de talon ne suffisent pas à éviter l’ourlet.</strong> Alors autant choisir une hauteur que tu sais porter, et faire couper la robe à la bonne longueur.</p>
      <p>Au-dessus de 1 m 70, l’ourlet devient petit, parfois inutile avec un talon. Vérifie dans l’autre sens : <a href="/produit/robe-longue-blanche-a-sequins-polaire">Polaire</a>, la plus courte de nos longues, s’arrête à la cheville quand on est grande.</p></>; } },
    { id: "ordre", h: "Dans quel ordre faire les choses ?", court: "Chaussures, puis ourlet", corps: () => <>
      <ol className="puces"><li><strong>Choisis les chaussures</strong> et marche une heure avec, chez toi.</li><li><strong>Enfile la robe avec elles.</strong> Tiens-toi droite, sans regarder tes pieds : le tissu bouge dès que tu te penches.</li><li><strong>Fais épingler l’ourlet à 2 cm du sol</strong>, devant comme derrière. C’est notre repère pour ne pas marcher dessus.</li><li><strong>Monte trois marches.</strong> Si tu écrases le tissu, remonte d’un centimètre.</li></ol>
      <p>Garde 6 semaines avant le bal pour l’ensemble, retouche comprise : le calcul est dans <a href="/conseils/date-bal-de-promo">quand choisir sa robe</a>.</p></> },
    { id: "changer", h: "Peut-on passer du talon au plat pendant la soirée ?", court: "Passer au plat", corps: () => <>
      <p>C’est le piège classique. Tu enlèves 8 cm de talon à minuit, et l’ourlet réglé à 2 cm du sol se retrouve avec 6 cm de tissu par terre. Trois solutions :</p>
      <ul className="puces"><li><strong>Régler l’ourlet sur la chaussure plate</strong> si tu comptes danser longtemps. Avec les talons, on verra tes pieds, et ce n’est pas grave.</li><li><strong>Choisir un seul talon bas et large</strong>, 3 à 5 cm, gardé du début à la fin.</li><li><strong>Prendre une <a href="/robes-midi">robe midi</a></strong> : tu changes de chaussures quand tu veux, l’ourlet n’en sait rien.</li></ul></> },
    { id: "couleur", h: "Quelle couleur de chaussures ?", court: "Quelle couleur", corps: () => <>
      <p>Avec une robe longue, la chaussure se devine. Un métal ou un ton proche de ta peau va presque toujours. Nos associations :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Robe</th><th scope="col">Chaussures</th></tr></thead><tbody>
        <tr><th scope="row"><a href="/couleur/noir">Noire</a></th><td>Argent, doré, ou noir verni</td></tr>
        <tr><th scope="row"><a href="/couleur/bleu">Bleu marine ou nuit</a></th><td>Argent ; le noir se confond, le marron tranche trop</td></tr>
        <tr><th scope="row"><a href="/couleur/bordeaux">Bordeaux</a></th><td>Doré, ou bordeaux dans le même ton</td></tr>
        <tr><th scope="row"><a href="/couleur/vert">Verte</a></th><td>Doré</td></tr>
        <tr><th scope="row"><a href="/couleur/rose">Rose</a> ou <a href="/couleur/lilas">lilas</a></th><td>Argent, ou un beige proche de ta peau</td></tr>
        <tr><th scope="row"><a href="/robes-en-satin">En satin</a></th><td>Mates : deux surfaces brillantes se disputent l’œil</td></tr>
      </tbody></table></div>
      <p>C’est une affaire de goût, pas une règle. Des baskets blanches propres sous une robe longue, ça marche aussi, surtout au collège.</p></> },
    { id: "danser", h: "Comment danser avec une robe longue ?", court: "Danser avec une robe longue", corps: (l) => { const L = l.filter((r) => r.rayon === "robes-longues"), sans = L.filter((r) => ["Pivoine", "Première neige", "Polaire"].includes(r.nom)); return <>
      <p>Regarde d’abord la jupe. Sur nos {L.length} robes longues, {L.length - sans.length} s’ouvrent sur une jambe ou devant : la fente donne de la place au genou. Trois n’en ont pas, <Liste l={sans} />.</p>
      <ul className="puces"><li><strong>Jupe fendue :</strong> avance la jambe du côté de la fente et fais de petits pas chassés. Le tissu suit.</li><li><strong>Jupe ample :</strong> prends-la à une main, sur le côté, à hauteur de cuisse, et lève de dix centimètres. Pour tourner, lâche tout.</li><li><strong>Jupe droite, sans fente :</strong> reste sur des pas courts, ou réserve-la à un bal où l’on dîne.</li><li><strong>Dans l’escalier :</strong> à deux mains devant pour monter. Pour descendre, c’est l’arrière qu’il faut retenir.</li></ul>
      <p>Les robes les plus faciles à danser sont fluides et fendues : <Cite l={l} n="Slow" />, <Cite l={l} n="Mélodie" />, <Cite l={l} n="Clair de lune" />. Répète une chanson entière à la maison, robe et chaussures aux pieds. C’est le seul essai qui compte.</p></>; } },
    { id: "automne", h: "Quelles chaussures avec une robe longue d’automne ou d’été ?", court: "Automne ou été", corps: () => <>
      <p>La saison du bal change surtout le trajet jusqu’à la salle, pas le principe : chaussures d’abord, ourlet ensuite (voir plus haut). En automne ou en hiver, prévois une paire de rechange plates ou des chaussons pour le trajet si la soirée est pluvieuse ou froide, et change juste avant d’entrer — l’ourlet réglé sur tes chaussures de soirée reste le bon repère, pas celui de tes bottes.</p>
      <p>En été, la chaussure ouverte (sandale à talon ou nu-pied) va avec la plupart de nos robes longues ; vérifie seulement qu’elle tient bien au pied si tu comptes danser, pour les mêmes raisons qu’à la rubrique « danser » ci-dessus.</p></> },
  ],
  methode: <>Calcul du 23 décembre 2026 : longueur de la robe, moins la hauteur du haut de l’épaule au sol, moins le talon, plus 2 cm. La hauteur d’épaule vient des mesures publiques de 1 986 femmes de l’enquête américaine ANSUR II, menée auprès de militaires adultes : c’est une moyenne, et à 15 ans ton corps peut s’en écarter. Nous avons laissé de côté les robes mesurées sous le bras et celles sans bretelles fixes. Les couleurs et les pas de danse sont nos conseils, pas des mesures.</>,
  sources: [["https://tools.openlab.psu.edu/publicData/ANSUR_II_FEMALE_Public.csv", "Données ANSUR II, femmes (Penn State, fichier CSV)"]],
  robes: ["Slow", "Mélodie", "Clair de lune", "Polaire"],
  rayons: [["/robes-longues", "Robes longues"], ["/jupes-amples", "Jupes amples"], ["/robes-midi", "Robes midi"], ["/guide-des-tailles", "Guide des tailles"]],
};
