import type { Article } from "./types";
import { Cite, cm } from "../complements";
import { mesure } from "../catalog";

export const duree: Article = {
  slug: "duree-mariage-civil",
  titre: "Combien de temps dure un mariage civil ?",
  seo: "Combien de temps dure un mariage civil à la mairie ?",
  meta: "Comptez 15 à 20 minutes de cérémonie. Les durées publiées par trois mairies, le déroulé, les témoins et un horaire à rebours pour vous habiller.",
  chapo: "Entre 15 et 20 minutes, d’après les mairies qui l’écrivent. Il faut y ajouter l’arrivée, 10 à 15 minutes avant, puis les photos sur le parvis : gardez près d’une heure et demie entre le départ de chez vous et la fin, si vous habitez à côté.",
  carte: "Combien de temps dure un mariage civil ?", resume: "Durées publiées par des mairies, déroulé et horaire à rebours.",
  date: "2026-12-23",
  image: { src: "duree", alt: "Frise d’un mariage célébré à 11 h : habillage à 9 h 15, départ à 10 h 20, arrivée à 10 h 45, cérémonie de 11 h à 11 h 20, photos jusqu’à 11 h 45", legende: "Un exemple pour une cérémonie à 11 h. Schéma maison, à décaler selon votre trajet." },
  sections: [
    { id: "duree", h: "Combien de minutes dure la cérémonie ?", court: "La durée exacte", corps: () => <>
      <p>Aucune durée légale n’existe à notre connaissance : chaque mairie organise ses créneaux. Nous avons interrogé les sites officiels de plus de 150 villes ; une partie n’a pas répondu, et la plupart des autres n’en parlent pas. Trois donnent un chiffre :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Mairie</th><th scope="col">Durée annoncée</th></tr></thead><tbody>
        <tr><th scope="row"><a href="https://www.merignac.com/demarches/etat-civil/mariage" rel="noopener">Mérignac</a></th><td>15 minutes</td></tr>
        <tr><th scope="row"><a href="https://www.thionville.fr/annuaires/services/detail/service-mariages-pacs" rel="noopener">Thionville</a></th><td>environ 20 minutes</td></tr>
        <tr><th scope="row"><a href="https://www.aixenprovence.fr/IMG/pdf/dossier_de_mariage_2024_2.pdf" rel="noopener">Aix-en-Provence</a></th><td>20 minutes au plus</td></tr>
      </tbody></table></div>
      <p>Trois villes, c’est peu pour une règle, mais elles disent la même chose. <strong>Demandez la durée de votre créneau en déposant le dossier</strong>, surtout si vous prévoyez une musique, un discours ou une lecture.</p></> },
    { id: "arriver", h: "À quelle heure faut-il arriver ?", court: "L’heure d’arrivée", corps: () => <>
      <p>Dix à quinze minutes avant, tous ensemble. <a href="https://www.saint-maur.com/fileadmin/mediatheque/Dossier_Formalites_avant_le_mariage_2023_-_A4.pdf" rel="noopener">Saint-Maur-des-Fossés</a> demande 10 minutes, <a href="https://www.montpellier.fr/sites/default/files/2025-12/WEB-DOSSIER%20COMPLET%20MARIAGE-A4-12-25-NG.pdf" rel="noopener">Montpellier</a> et <a href="https://www.narbonne.fr/sites/default/files/users/admin/administration/dossier_de_mariage_29062026.pdf" rel="noopener">Narbonne</a> en demandent 15.</p>
      <p>Le retard se paie : à Montpellier, il « expose à attendre la fin des célébrations prévues dans la journée » ou à un report. <strong>Les témoins comptent autant que vous</strong>, la cérémonie ne commence pas sans eux. Donnez-leur une heure de rendez-vous avancée d’un quart d’heure.</p></> },
    { id: "deroulement", h: "Comment se déroule un mariage à la mairie ?", court: "Le déroulement", corps: () => <>
      <p>Le mariage est célébré par le maire ou un adjoint, en présence des deux époux et des témoins, dans une salle ouverte au public. Le <a href="https://www.nanterre.fr/fileadmin/mediatheque/Catalogue_des_demarches/Demarches_administratives/Mariage-pacs/Guide_des_epoux_2024.pdf" rel="noopener">guide des époux de Nanterre</a> et le <a href="https://www.valenciennes.fr/wp-content/uploads/2024/03/guide-du-mariage-2023BD.pdf" rel="noopener">guide de Valenciennes</a> détaillent la suite :</p>
      <ol className="puces"><li><strong>La lecture d’articles du Code civil</strong> sur les droits et devoirs des époux (212 à 215) et l’autorité parentale (371-1).</li><li><strong>La question du contrat de mariage.</strong> Elle est posée même si la mairie connaît la réponse.</li><li><strong>Les consentements.</strong> C’est le « oui », puis la déclaration d’union au nom de la loi.</li><li><strong>La lecture et la signature de l’acte</strong>, par les époux, les témoins et l’élu.</li><li><strong>L’échange des alliances</strong>, si vous le souhaitez, et la remise du livret de famille.</li></ol>
      <p>L’ordre peut varier. Pour votre tenue, retenez surtout que vous serez assise, puis debout, puis penchée sur une table.</p></> },
    { id: "temoins", h: "Combien de témoins faut-il ?", court: "Les témoins", corps: () => <>
      <p>Deux au minimum, quatre au maximum, pour le couple. <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F1248" rel="noopener">Service Public</a> précise qu’ils sont choisis ensemble, qu’ils ont au moins 18 ans ou sont émancipés, et que leur présence est nécessaire jusqu’à la signature.</p>
      <p>Chacun vient avec l’original de sa pièce d’identité. <strong>Mettez un message de rappel la veille</strong> : c’est l’oubli le plus facile à éviter.</p></> },
    { id: "horaire", h: "À quelle heure commencer à s’habiller ?", court: "L’horaire à rebours", corps: (l) => { const s = l.find((t) => t.nom === "Bettina"); const b = s && mesure(s, "M", "longueur"); return <>
      <p>Voici un horaire pour une cérémonie à 11 h, avec un quart d’heure de trajet et dix minutes de marge :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Heure</th><th scope="col">Étape</th></tr></thead><tbody>
        <tr><th scope="row">9 h 15</th><td>Coiffure finie, vous enfilez la tenue. Pour un zip au dos, comme sur <Cite l={l} n="Hortense" />, il faut une deuxième personne</td></tr>
        <tr><th scope="row">9 h 45</th><td>Bijoux, chaussures, papiers, dernier coup de vapeur</td></tr>
        <tr><th scope="row">10 h 20</th><td>Départ</td></tr>
        <tr><th scope="row">10 h 45</th><td>Arrivée, appel des témoins</td></tr>
        <tr><th scope="row">11 h</th><td>Cérémonie</td></tr>
        <tr><th scope="row">11 h 20</th><td>Sortie, photos sur le parvis</td></tr>
        <tr><th scope="row">11 h 45</th><td>Départ pour le déjeuner</td></tr>
      </tbody></table></div>
      <p>La veille, faites trois essais avec la robe : s’asseoir, signer debout penchée, descendre un escalier. {b ? <>Une robe courte comme <Cite l={l} n="Bettina" />, {cm(b)} en M, remonte une fois assise ; </> : null}une <a href="/robes-midi">robe midi</a> pose rarement ce problème. En hiver, gardez votre manteau jusqu’à la porte de la salle, ou choisissez des <a href="/manches-longues">manches longues</a>.</p>
      <p>Notre livraison prend 7 à 15 jours. En comptant un essai, une retouche et un changement de taille éventuel, commandez au moins un mois avant : les délais sont dans <a href="/livraison-retours">livraison et retours</a>.</p></>; } },
  ],
  methode: <>Relevé fait le 23 décembre 2026 sur les sites officiels des mairies. Nous n’avons gardé que les durées écrites noir sur blanc. Certains documents datent de 2023 à 2025 : vérifiez toujours auprès de votre mairie. L’horaire à rebours est notre conseil, pas une règle.</>,
  sources: [["https://www.service-public.gouv.fr/particuliers/vosdroits/F930", "Service Public, Mariage en France"], ["https://www.service-public.gouv.fr/particuliers/vosdroits/F1248", "Service Public, Témoins d’un mariage"], ["https://www.merignac.com/demarches/etat-civil/mariage", "Ville de Mérignac"], ["https://www.thionville.fr/annuaires/services/detail/service-mariages-pacs", "Ville de Thionville"], ["https://www.aixenprovence.fr/IMG/pdf/dossier_de_mariage_2024_2.pdf", "Ville d’Aix-en-Provence, dossier de mariage"]],
  tenues: ["Marguerite", "Ambre", "Judith", "Géraldine"],
  rayons: [["/robes-midi", "Robes midi"], ["/robes-au-genou", "Robes au genou"], ["/manches-longues", "Manches longues"], ["/livraison-retours", "Livraison et retours"]],
};
