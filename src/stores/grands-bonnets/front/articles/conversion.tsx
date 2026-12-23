import type { Article } from "./types";
import { taillesDe, type Modele } from "../catalog";
import { BONS, DOSC } from "../conversion";
import { Convertisseur } from "../Convertisseur";
import { ecart } from "../tailles";

const parTaille = (l: Modele[]) => l.reduce<Record<string, number>>((n, m) => { for (const t of taillesDe(m)) n[t] = (n[t] ?? 0) + 1; return n; }, {});

export const conversion: Article = {
  slug: "taille-soutien-gorge-uk-us-france",
  titre: "Taille de soutien-gorge UK, US et France : la conversion",
  seo: "Taille soutien-gorge UK, US, France : tableau et calcul",
  meta: "Convertir une taille de soutien-gorge anglaise ou américaine en taille française, du F au M : tableau, convertisseur, et le piège de la lettre H.",
  chapo: "Un 34FF anglais correspond en général à un 90H français, et un 34H américain aussi. Le tour de dos se convertit sans surprise. La lettre, elle, change de valeur après le D, et pas de la même façon à Londres et à New York.",
  carte: "Taille UK, US et France : la conversion", resume: "Du 34FF au 90H, avec un convertisseur et les centimètres.",
  date: "2026-12-23",
  image: { src: "conversion", alt: "Trois étiquettes pour une même taille : 34FF au Royaume-Uni, 34H aux États-Unis et 90H en France", legende: "Une même taille, trois étiquettes. Schéma maison, d’après les tableaux de Freya, Elomi et Curvy Kate." },
  sections: [
    { id: "convertir", h: "Convertir votre taille", court: "Convertisseur", corps: (l) => <>
      <p>Indiquez la taille lue sur l’étiquette. Le résultat donne la taille française, puis les centimètres qui lui correspondent chez nous.</p>
      <Convertisseur tailles={parTaille(l)} />
      <p>La taille européenne est la plus simple : même lettre, et 15 de plus au tour de dos. Un 75H européen est un 90H français. C’est elle que vous lirez sur l’étiquette de nos modèles.</p></> },
    { id: "bonnets", h: "Tableau des bonnets, du F au M", court: "Tableau des bonnets", corps: () => <>
      <p>Les Anglais doublent certaines lettres et n’utilisent pas le I. Les Américains écrivent DDD, puis suivent l’alphabet.</p>
      <div className="tableau"><table><thead><tr><th scope="col">France, Europe</th><th scope="col">Royaume-Uni</th><th scope="col">États-Unis</th><th scope="col">Écart ici</th></tr></thead><tbody>{BONS.map(([f, u, a]) => <tr key={f}><th scope="row">{f}</th><td>{u}</td><td>{a}</td><td>{ecart(f).join(" à ")} cm</td></tr>)}</tbody></table></div>
      <p>« Écart ici » : la différence, dans nos tailles, entre le tour de poitrine et le tour de dos européen. Et avant le F ? Un D est un D partout, puis le DD anglais ou américain devient un E français.</p></> },
    { id: "dos", h: "Tableau des tours de dos", court: "Tableau des dos", corps: () => <>
      <div className="tableau"><table><thead><tr><th scope="col">France</th><th scope="col">Royaume-Uni, États-Unis</th><th scope="col">Europe</th></tr></thead><tbody>{DOSC.map(([f, u, e]) => <tr key={f}><th scope="row">{f}</th><td>{u}</td><td>{e}</td></tr>)}</tbody></table></div>
      <p>Les tailles anglaises et américaines viennent des pouces, avancent de 2 en 2, et les nôtres de 5 en 5. Deux pouces font 5,08 cm : l’équivalence tient sur toute la ligne.</p></> },
    { id: "piege", h: "Le piège du 36H", court: "Le piège du 36H", corps: () => <>
      <p>Un <strong>36H américain</strong> donne un 95H français. Un <strong>36H anglais</strong> donne un 95K. Même étiquette, trois bonnets d’écart. Avant de convertir, regardez donc d’où vient la marque, pas où vous l’avez achetée.</p>
      <p>Freya, Fantasie et Elomi, par exemple, annoncent utiliser les tailles anglaises sur tous leurs modèles. Un bon indice : si la gamme contient un FF, un GG ou un HH, elle est en tailles anglaises.</p>
      <p>Vous tombez ensuite sur la page de votre lettre, par exemple le <a href="/bonnet-h">bonnet H</a> ou le <a href="/bonnet-k">bonnet K</a>, et vous voyez ce qui existe à votre tour de dos.</p></> },
    { id: "desaccords", h: "Pourquoi deux tableaux se contredisent parfois", court: "Les désaccords", corps: () => <>
      <p>Nous avons comparé les tableaux de cinq marques anglaises. Freya, Elomi et Curvy Kate disent la même chose, lettre pour lettre. Fantasie s’en écarte à partir du HH, qu’elle range encore en K français. Scantilly, la seconde ligne de Curvy Kate, saute le I et place le G anglais en J.</p>
      <p>Autre source d’écart : le cran. Un bonnet anglais ou américain avance d’un pouce, soit 2,54 cm. Le nôtre avance de 2 cm. Sur cinq lettres, cela fait 2,7 cm de différence, plus qu’un de nos bonnets. <strong>Plus la lettre est haute, moins la conversion est sûre</strong> : si le bonnet converti déborde, montez d’une lettre avant de changer de modèle.</p></> },
    { id: "france", h: "Même entre marques françaises, la lettre varie", court: "Entre marques françaises", corps: () => <>
      <p>Chez Chantelle, chaque bonnet ajoute 3 cm. Chez nos fabricants, 2 cm. Voici ce que cela donne en 90, à centimètres égaux :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Chantelle</th><th scope="col">Tour de poitrine</th><th scope="col">La taille d’ici qui a les mêmes centimètres</th></tr></thead><tbody>
        <tr><th scope="row">90E</th><td>98 à 100 cm</td><td>90F ou 90G</td></tr>
        <tr><th scope="row">90F</th><td>101 à 103 cm</td><td>90H</td></tr>
        <tr><th scope="row">90G</th><td>104 à 106 cm</td><td>90I ou 90J</td></tr>
        <tr><th scope="row">90H</th><td>107 à 109 cm</td><td>90K</td></tr>
        <tr><th scope="row">90I</th><td>110 à 112 cm</td><td>90L ou 90M</td></tr>
      </tbody></table></div>
      <p>Ce tableau est notre calcul, pas un équivalent officiel. Le décalage est le même dans les autres tours de dos. Il explique qu’une femme en 90F depuis des années ait besoin d’un H ici, sans avoir changé. Deux mesures tranchent : <a href="/guide-des-tailles">voici comment les prendre</a>. Et si la bande vous paraît large, lisez <a href="/conseils/soutien-gorge-qui-remonte-dans-le-dos">que faire quand elle remonte dans le dos</a>.</p></> },
  ],
  methode: <>Nous avons relevé le 23 décembre 2026 les tableaux de taille de cinq marques anglaises et celui de Chantelle. Notre tableau reprend l’équivalence sur laquelle trois d’entre eux s’accordent. Les centimètres « ici » sont ceux des fabricants de nos modèles, contrôlés taille par taille. La comparaison avec Chantelle est un calcul : pour chaque taille, nous cherchons laquelle des nôtres couvre le milieu de son intervalle.</>,
  sources: [["https://www.freyalingerie.com/pages/international-lingerie-size-guide", "Freya, tailles internationales"], ["https://www.elomilingerie.com/pages/lingerie-international-size-guide", "Elomi"], ["https://www.curvykate.com/pages/bra-fitting-size-guide", "Curvy Kate et Scantilly"], ["https://www.fantasie.com/pages/international-size-guide", "Fantasie"], ["https://www.chantelle.com/fr/guide-des-tailles", "Chantelle, guide des tailles"], ["https://en.wikipedia.org/wiki/Bra_size", "Wikipédia, crans de bonnet par pays"]],
  modeles: ["Émeraude", "Tilleul", "Noisetier", "Hortensia"],
  rayons: [["/bonnet-g", "Bonnet G"], ["/bonnet-h", "Bonnet H"], ["/bonnet-i", "Bonnet I"], ["/guide-des-tailles", "Guide des tailles"]],
};
