import type { Article } from "./types";
import { epauleSol, tailleSol, type Tenue } from "../catalog";
import { Cite, Liste } from "../complements";
import { eur } from "../prix";

const STATURES = [155, 160, 165, 170, 175], TALONS = [1, 4, 6, 8];
const m = (s: number) => `1 m ${s - 100}`;
const PAIRES: [string, string, string][] = [["Alma", "Alba", "Même tissu, même écru : un vrai tailleur-jupe"], ["Thelma", "Anouk", "Gilet blanc, pantalon blanc cassé en lin : léger écart de ton"], ["Marlène", "Lison", "Deux blancs cassés, l’un en coton, l’autre en lin"], ["Marlène", "Anouk", "Blazer droit et pantalon souple, le plus décontracté"]];
const communes = (a: Tenue, b: Tenue) => a.tailles.map((x) => x.taille).filter((t) => b.tailles.some((y) => y.taille === t));

/** Ourlet : centimètres à couper pour finir 1 cm au-dessus du sol. */
const Tableau = ({ longueur, sol }: { longueur: number; sol: (s: number) => number }) => (
  <div className="tableau"><table><thead><tr><th scope="col">Vous mesurez</th>{TALONS.map((t) => <th scope="col" key={t}>{t === 1 ? "À plat (1 cm)" : `Talon ${t} cm`}</th>)}</tr></thead><tbody>{STATURES.map((s) => <tr key={s}><th scope="row">{m(s)}</th>{TALONS.map((t) => { const o = Math.round(longueur - (sol(s) + t - 1)); return <td key={t}>{o > 1 ? `${o} cm` : o < -1 ? `trop court de ${-o}` : "rien"}</td>; })}</tr>)}</tbody></table></div>
);

export const pantalon: Article = {
  slug: "se-marier-en-pantalon",
  titre: "Se marier en pantalon à la mairie",
  seo: "Se marier en pantalon : femme, tailleur ou combinaison ?",
  meta: "Oui, une femme peut se marier en pantalon. Tailleur, combinaison ou deux pièces : prix complets, tailles communes et ourlet à prévoir selon le talon.",
  chapo: "Oui, vous pouvez vous marier en pantalon : aucune tenue n’est imposée dans les conditions du mariage publiées par Service Public. Reste à choisir entre une combinaison, un ensemble et deux pièces achetées séparément. Voici ce que cela change pour le prix, la taille et l’ourlet.",
  carte: "Se marier en pantalon", resume: "Combinaison, ensemble ou deux pièces : prix, tailles et ourlet.",
  date: "2026-12-23",
  image: { src: "pantalon", alt: "Quatre tenues de mariée en pantalon de la boutique : Hortense, Paloma, Justine et Géraldine", legende: "Hortense, Paloma, Justine et Géraldine. Photos des fabricants." },
  sections: [
    { id: "droit", h: "Peut-on se marier en pantalon ?", court: "A-t-on le droit ?", corps: () => <>
      <p>Oui. La question fait sourire, elle a pourtant occupé le Sénat. Une ordonnance du préfet de police de Paris, datée du 7 novembre 1800, obligeait les femmes à demander une autorisation pour s’habiller en homme.</p>
      <p>En 2013, le ministère des Droits des femmes a répondu à un sénateur que ce texte était incompatible avec l’égalité inscrite dans la Constitution, donc <strong>implicitement abrogé et « dépourvu de tout effet juridique »</strong>. La <a href="https://www.senat.fr/questions/base/2012/qSEQ120700692.html" rel="noopener">réponse est en ligne</a>. Rien, dans les règles du mariage civil, ne vous demande une robe.</p></> },
    { id: "choix", h: "Combinaison, ensemble ou deux pièces ?", court: "Les trois solutions", corps: (l) => { const c = l.filter((t) => t.rayon === "combinaisons"), p = c.map((t) => t.prix), j = l.find((t) => t.nom === "Justine"); return <>
      <ul className="puces">
        <li><strong>La <a href="/combinaisons">combinaison</a></strong>, de {eur(Math.min(...p))} à {eur(Math.max(...p))}. Une seule taille pour le haut et le bas, rien à coordonner. Elle convient si vos mesures correspondent à une même ligne du tableau. Modèles : <Liste l={c} />.</li>
        <li><strong>L’ensemble vendu complet.</strong> {j ? <>Chez nous, c’est <Cite l={l} n="Justine" />, {eur(j.prix)} les deux pièces. C’est notre tailleur le moins cher, à condition de porter la même taille en haut et en bas.</> : <>Nous n’en avons pas en ce moment.</>}</li>
        <li><strong>Deux pièces séparées.</strong> Plus cher, mais vous prenez un haut en M et un bas en L si besoin, et chaque pièce ressert seule.</li>
      </ul>
      <p>Comparez vos hanches et votre poitrine au <a href="/guide-des-tailles">guide des tailles</a>. Deux tailles d’écart ? Les pièces séparées vous éviteront une grosse retouche.</p></>; } },
    { id: "associer", h: "Quelles pièces vont ensemble ?", court: "Les associations", corps: (l) => <>
      <p>Nous avons croisé nos vestes et nos bas selon la teinte, la matière et les tailles en vente :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Haut et bas</th><th scope="col">Total</th><th scope="col">Tailles communes</th><th scope="col">Pourquoi</th></tr></thead><tbody>{PAIRES.flatMap(([a, b, pq]) => { const x = l.find((t) => t.nom === a), y = l.find((t) => t.nom === b); return x && y ? [<tr key={a + b}><th scope="row"><Cite l={l} n={a} /> + <Cite l={l} n={b} /></th><td>{eur(x.prix + y.prix)}</td><td>{communes(x, y).join(", ") || "aucune"}</td><td>{pq}</td></tr>] : []; })}</tbody></table></div>
      <p>La première ligne est une jupe, pour celles qui hésitent. Le top à porter sous la veste n’est pas compris. Les noms de teintes se ressemblent plus que les tissus : lisez <a href="/conseils/blanc-casse-ivoire-ecru">comment accorder blanc cassé et écru</a>.</p></> },
    { id: "ourlet", h: "Quelle longueur, avec quel talon ?", court: "L’ourlet et le talon", corps: (l) => <>
      <p>Nos combinaisons <Cite l={l} n="Hortense" /> et <Cite l={l} n="Paloma" /> mesurent 155,5 cm en M, de l’épaule au bas de jambe. Voici ce qu’il faut couper pour finir à 1 cm du sol :</p>
      <Tableau longueur={155.5} sol={epauleSol} />
      <p><strong>En dessous de 1 m 75, prévoyez un ourlet, même avec 8 cm de talon.</strong> Choisissez donc la chaussure avant la couturière. Et vérifiez l’entrejambe avant tout : un bas de jambe se coupe, un buste trop court ne se rallonge pas.</p>
      <p>Pour un pantalon seul, on part de la taille. Voici le calcul pour <Cite l={l} n="Anouk" />, 100 cm :</p>
      <Tableau longueur={100} sol={tailleSol} />
      <p>« Trop court » ne veut pas dire raté : un pantalon qui montre la cheville est un choix, comme <Cite l={l} n="Lison" />, 90 cm, faite pour cela.</p></> },
    { id: "chaussures", h: "Et avec un pantalon, quelles chaussures ?", court: "Chaussures et bouquet", corps: (l) => <>
      <p>Jambe très large : bout pointu, qui dépasse de l’ourlet et allonge. Jambe droite : tout va, y compris un mocassin fin. Jambe courte : une bride à la cheville, ou une ballerine. Évitez la semelle compensée sous un tissu fluide, il s’y accroche.</p>
      <p>Le bouquet se tient plus bas qu’avec une robe, à hauteur de ceinture. Petit et rond, il ne cache pas le boutonnage. Et prévoyez une vraie poche ou une pochette : {l.some((t) => t.nom === "Géraldine") ? <><Cite l={l} n="Géraldine" /> a des poches, </> : null}<Cite l={l} n="Audrey" /> n’en a pas.</p></> },
  ],
  methode: <>Prix et tailles lus dans la boutique au moment où vous ouvrez la page. Ourlet calculé le 23 décembre 2026 : longueur du vêtement, moins la hauteur de l’épaule ou de la taille au sol, moins le talon, plus 1 cm. Ces hauteurs viennent des mesures publiques de 1 986 femmes de l’enquête américaine ANSUR II, menée auprès de militaires. C’est une moyenne : votre buste peut être plus long ou plus court, et un pantalon à taille haute se porte un peu au-dessus de ce repère. Nous n’avons pas porté ces tenues.</>,
  sources: [["https://www.senat.fr/questions/base/2012/qSEQ120700692.html", "Sénat, réponse du 31 janvier 2013"], ["https://www.service-public.gouv.fr/particuliers/vosdroits/F930", "Service Public, Mariage en France"], ["https://tools.openlab.psu.edu/publicData/ANSUR_II_FEMALE_Public.csv", "Données ANSUR II, femmes (fichier CSV)"]],
  tenues: ["Justine", "Paloma", "Hortense", "Thelma"],
  rayons: [["/combinaisons", "Combinaisons"], ["/tailleurs-et-vestes", "Tailleurs et vestes"], ["/jupes-et-pantalons", "Jupes et pantalons"], ["/lin", "Lin et été"]],
};
