import type { Article } from "./types";

/* Bals de 2026 dont la presse locale donne le jour exact (relevé du 23/12/2026, voir seo/presse-dates.json). */
const BALS: [string, string, string, string][] = [
  ["Mercredi 29 avril", "Lycée", "Gérardmer (Vosges)", "https://www.vosgesmatin.fr/education/2026/04/30/160-eleves-du-lycee-hotelier-de-gerardmer-sur-leur-31-pour-leur-bal-de-promo"],
  ["Vendredi 12 juin", "Collège", "Écuisses (Saône-et-Loire)", "https://www.lejsl.com/societe/2026/06/19/71-collegiens-pour-le-bal-de-fin-d-annee"],
  ["Jeudi 18 juin", "Lycée", "Jean-Marc-Boivin (Côte-d’Or)", "https://www.bienpublic.com/culture-loisirs/2026/06/18/les-eleves-du-lycee-jean-marc-boivin-font-leur-bal-de-promo"],
  ["Mardi 30 juin", "Collège", "Cornillon (Gard)", "https://tvsudmagazine.fr/2026/07/cornillon-les-eleves-de-3e-du-college-bernard-de-ventadour-ont-celebre-la-fin-du-college-lors-de-leur-traditionnel-bal/"],
  ["Mardi 30 juin", "Collège", "Millau (Aveyron)", "https://millavois.com/2026/07/02/millau-une-soiree-chic-et-pailletee-pour-le-bal-des-3e-du-college-marcel-aymard"],
  ["Mardi 30 juin", "Collège", "Vauvert (Gard)", "https://www.midilibre.fr/2026/07/06/avec-le-bal-de-promo-ils-ont-tourne-la-page-13454820.php"],
  ["Mardi 30 juin", "Collège", "Villerupt (Meurthe-et-Moselle)", "https://www.republicain-lorrain.fr/education/2026/07/03/brevet-en-poche-ou-presque-les-eleves-de-3-sup-e-sup-fetent-la-fin-du-college"],
  ["Mardi 30 juin", "Collège", "Figeac (Lot)", "https://www.ladepeche.fr/2026/07/10/au-college-masbou-les-3e-menent-le-bal-13462563.php"],
  ["Mercredi 1er juillet", "Collège", "Montrabé (Haute-Garonne)", "https://www.ladepeche.fr/2026/07/13/premier-bal-de-promo-pour-quitter-le-college-13466217.php"],
  ["Jeudi 2 juillet", "Collège", "Sombernon (Côte-d’Or)", "https://www.bienpublic.com/education/2026/07/04/les-troisiemes-se-sont-mis-sur-leur-31-pour-le-bal-de-fin-d-annee"],
  ["Jeudi 2 juillet", "Lycée", "Digoin (Saône-et-Loire)", "https://www.lejsl.com/education/2026/07/03/le-premier-bal-de-promo-du-lycee-a-fait-le-bonheur-des-100-eleves-presents"],
  ["Vendredi 3 juillet", "Collège", "Saint-Vit (Doubs)", "https://www.estrepublicain.fr/culture-loisirs/2026/07/02/le-bal-des-collegiens-2026-arrive-a-grands-pas"],
];

export const quand: Article = {
  slug: "date-bal-de-promo",
  titre: "Quand est le bal de promo en France ?",
  seo: "Quand est le bal de promo en France ? Les dates 2027",
  meta: "En France, chaque collège et lycée fixe la date de son bal de promo. Les jours relevés dans la presse en 2026, les examens de 2027 et quand choisir ta robe.",
  chapo: "Il n’y a pas de date nationale : chaque collège ou lycée choisit la sienne. La plupart des bals tombent entre la mi-juin et le début du mois de juillet, souvent juste après le dernier examen. En 2027, regarde d’abord du 28 juin au 2 juillet.",
  carte: "Quand est le bal de promo ?", resume: "Les jours choisis en 2026, les examens de 2027 et ton compte à rebours.",
  date: "2026-12-23",
  image: { src: "quand", alt: "Frise de juin et juillet 2027 : écrits du bac du 14 au 18 juin, brevet du 24 au 28 juin, semaine probable des bals du 28 juin au 2 juillet, résultats du bac le 6 juillet", legende: "Les examens de 2027 et la semaine où nous attendons le plus de bals. Schéma maison." },
  sections: [
    { id: "date", h: "Y a-t-il une date officielle ?", court: "Une date officielle ?", corps: () => <>
      <p>Non. Le bal de promo n’est pas une fête du calendrier scolaire. Il est organisé par un établissement, des élèves, des parents ou une association, qui réservent la salle quand elle est libre. <strong>La seule date qui compte est celle que ton établissement annonce</strong> : demande à la vie scolaire, aux délégués ou au conseil de la vie collégienne ou lycéenne.</p>
      <p>Certains lycées fêtent la fin de l’année bien plus tôt, au printemps, avant les révisions.</p></> },
    { id: "2026", h: "Quand ont eu lieu les bals en 2026 ?", court: "Les bals de 2026", corps: () => <>
      <p>Nous avons cherché dans la presse locale les bals de 2026 dont le jour exact est écrit. En voici douze.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Jour</th><th scope="col">Niveau</th><th scope="col">Où</th></tr></thead><tbody>{BALS.map(([j, n, o, u]) => <tr key={u}><td>{j}</td><td>{n}</td><td><a href={u} rel="noopener">{o}</a></td></tr>)}</tbody></table></div>
      <p><strong>Neuf sur douze tiennent en quatre jours, du 30 juin au 3 juillet.</strong> Cinq collèges ont même choisi le mardi 30 juin, le jour où le brevet se terminait. Autre constat : aucun n’a eu lieu un samedi ou un dimanche.</p>
      <p>Douze bals ne font pas une statistique nationale. Mais si ton établissement n’a encore rien dit, c’est le meilleur indice que nous ayons trouvé.</p></> },
    { id: "2027", h: "Bal de promo 2027 : les dates à surveiller", court: "Les dates de 2027", corps: () => <>
      <div className="tableau"><table><thead><tr><th scope="col">Date en 2027</th><th scope="col">Ce qui se passe</th><th scope="col">Pour ton bal</th></tr></thead><tbody>
        <tr><td>Lundi 14 juin</td><td>Philosophie</td><td>Peu probable cette semaine-là</td></tr>
        <tr><td>16, 17 et 18 juin</td><td>Spécialités du bac</td><td>Possible en terminale à partir du 18 au soir</td></tr>
        <tr><td>Du 21 juin au 2 juillet</td><td>Grand oral</td><td>Chacun passe à une date différente</td></tr>
        <tr><td>24, 25 et 28 juin</td><td>Écrits du brevet</td><td><strong>En 3e, vise du 28 juin au 2 juillet</strong></td></tr>
        <tr><td>Mardi 6 juillet</td><td>Résultats du bac</td><td>Possible, mais aucun de nos douze bals de 2026 n’a attendu les résultats</td></tr>
      </tbody></table></div>
      <p>Les dates d’examen sont celles de la métropole, au calendrier publié pour 2027. La troisième colonne est notre déduction, à partir de ce qui s’est passé en 2026.</p></> },
    { id: "rebours", h: "Quand choisir sa robe ?", court: "Quand choisir sa robe", corps: () => <>
      <p>Prenons un bal le jeudi 1er juillet 2027. Nos colis mettent 7 à 15 jours. Voici le calcul à l’envers :</p>
      <ul className="puces"><li><strong>Avant le 20 mai, six semaines :</strong> tranquille. Tu peux renvoyer la robe, en recevoir une autre et faire un ourlet.</li><li><strong>Le 10 juin, trois semaines :</strong> dernière limite raisonnable, pour une robe qui n’a pas besoin de retouche.</li><li><strong>Après le 16 juin :</strong> quinze jours de livraison te mènent au jour du bal. Trop risqué, passe plutôt en magasin.</li></ul>
      <p>Si tu grandis encore, ne prends pas tes mesures en janvier pour juillet. Attends le mois de mai, puis suis <a href="/guide-des-tailles">notre guide des tailles</a>. Pour une robe longue, pense aussi à la couturière : <a href="/conseils/chaussures-robe-longue">les chaussures se choisissent avant l’ourlet</a>.</p>
      <p>Notre boutique n’a pas encore ouvert ses commandes. Tu peux déjà <a href="/robes">comparer les robes et leurs mesures</a>.</p></> },
    { id: "3e-terminale", h: "Collège ou lycée : le même bal ?", court: "Collège ou lycée", corps: () => <>
      <p>Pas tout à fait. En 3e, c’est souvent une soirée à la salle des fêtes ou au collège, encadrée par des adultes et qui finit tôt. En terminale, il peut y avoir un dîner, une salle louée, une fin plus tardive. <strong>Demande l’heure de fin et le lieu avant de choisir la longueur de ta robe</strong> : une pelouse ou un gymnase ne se traversent pas comme un parquet.</p>
      <p>Pour le collège, nous avons un guide à part : <a href="/conseils/robe-bal-de-promo-3e">quelle robe pour un bal de 3e</a>.</p></> },
  ],
  methode: <>Relevé du 23 décembre 2026 dans Google Actualités, avec les mots « bal de promo », « bal des 3e », « bal du bac » et « bal de fin d’année », d’avril à juillet 2026. Nous avons gardé seulement les articles qui donnent le jour du bal, et déduit la date quand ils écrivent « jeudi soir ». Les bals dont la presse ne parle pas nous échappent.</>,
  sources: [["https://www.cidj.com/s-orienter/au-college/dates-brevet", "Dates du brevet 2027 (CIDJ)"], ["https://www.cidj.com/s-orienter/apres-la-3eme/dates-du-bac", "Dates du bac 2027 (CIDJ)"], ["https://www.letudiant.fr/bac/bac-2027-on-connait-enfin-les-dates-des-epreuves.html", "Résultats du bac 2027 (L’Étudiant)"]],
  robes: ["Slow", "Coquelicot", "Lucioles", "Marquise"],
  rayons: [["/robes-longues", "Robes longues"], ["/robes-midi", "Robes midi"], ["/robes-courtes", "Robes courtes"], ["/couleurs", "Choisir par couleur"]],
};
