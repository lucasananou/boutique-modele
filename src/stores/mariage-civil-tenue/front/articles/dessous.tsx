import type { Article } from "./types";
import { Cite, Liste } from "../complements";
import type { Tenue } from "../catalog";

const dbl = (t: Tenue) => t.matiere.some(([n, v]) => n === "Fond" || (n === "Doublure" && v !== "Non"));
/* Écart de couleur (CIELAB) calculé par lancement-5/mariage-civil-tenue/seo/calculs.py, tissu 50 % réfléchi, 40 % transmis. */
const ECARTS: [string, string, string, string, string][] = [["Très claire", "5,8", "11,4", "12,4", "moins de 3"], ["Claire à mate", "11,1", "7,3", "8,4", "moins de 5"], ["Brune", "15,2", "2,9", "2", "moins de 2"], ["Très foncée", "16,2", "4", "0,3", "moins de 1"]];

export const dessous: Article = {
  slug: "que-porter-sous-une-robe-blanche",
  titre: "Que porter sous une robe blanche ?",
  seo: "Que porter sous une robe blanche ? La couleur qui marche",
  meta: "Pas du blanc : des dessous proches de votre teint. Notre calcul pour quatre carnations, l’astuce du rouge vérifiée, et les robes déjà doublées.",
  chapo: "Des sous-vêtements de la couleur de votre peau, lisses et sans couture. Pas des blancs : sous un tissu blanc un peu fin, le blanc se voit davantage. Nous l’avons calculé pour plusieurs carnations, et l’astuce du rouge ne marche pas pour tout le monde.",
  carte: "Que porter sous une robe blanche ?", resume: "La bonne couleur selon votre teint, calcul à l’appui.",
  date: "2026-12-23",
  image: { src: "dessous", alt: "Simulation d’un tissu blanc posé sur quatre carnations, avec un dessous blanc, rouge, noir ou de la couleur de la peau", legende: "Simulation : un tissu blanc fin sur quatre carnations. Plus le carré se détache, plus le dessous se voit. Schéma maison." },
  sections: [
    { id: "couleur", h: "Quelle couleur de sous-vêtement sous une robe blanche ?", court: "La bonne couleur", corps: () => <>
      <p>La plus proche de votre peau, pas la plus proche de la robe. Un tissu blanc fin laisse passer une partie de la lumière. Ce que l’œil repère, c’est la <strong>différence entre la peau et le sous-vêtement</strong>, vue à travers. Plus l’écart est petit, moins on voit.</p>
      <p>Voici cet écart, calculé pour un même tissu blanc fin. Autour de 2, il faut chercher pour le voir ; au-delà de 10, il saute aux yeux.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Votre peau</th><th scope="col">Dessous blanc</th><th scope="col">Rouge foncé</th><th scope="col">Noir</th><th scope="col">Ton proche du vôtre</th></tr></thead><tbody>{ECARTS.map(([p, b, r, n, t]) => <tr key={p}><th scope="row">{p}</th><td>{b}</td><td>{r}</td><td>{n}</td><td>{t}</td></tr>)}</tbody></table></div>
      <p>Le mot « chair » des étiquettes est trompeur : il désigne souvent un beige rosé clair. Posez le tissu sur l’intérieur de votre bras, c’est le meilleur nuancier.</p></> },
    { id: "rouge", h: "Le rouge est-il vraiment invisible ?", court: "L’astuce du rouge", corps: () => <>
      <p>Cela dépend de votre teint. Sur une peau brune, un rouge foncé se voit très peu, 2,9 dans notre calcul contre 15,2 pour du blanc. L’astuce est donc juste dans ce cas.</p>
      <p><strong>Sur une peau très claire, c’est l’inverse</strong> : le rouge se voit deux fois plus que le blanc, 11,4 contre 5,8. Si vous avez la peau claire, laissez le rouge pour une autre robe. Le noir suit la même logique : discret sur une peau brune ou très foncée, déconseillé sur une peau claire.</p></> },
    { id: "doublees", h: "Quelles robes sont déjà doublées ?", court: "Les robes doublées", corps: (l) => { const r = l.filter((t) => t.genre === "robe"), d = r.filter(dbl); return <>
      <p>Une doublure règle presque tout. Sur nos {r.length} robes, {d.length} sont annoncées doublées ou à deux épaisseurs par le fabricant : <Liste l={d} />.</p>
      <p><Cite l={l} n="Bettina" /> est la seule que le fabricant dit non doublée. Pour les autres, il ne précise rien : nous ne pouvons pas vous promettre qu’elles sont opaques. <strong>Faites le test de la fenêtre</strong> : robe enfilée, dos à la lumière, et une photo au téléphone prise de face. Recommencez avec le flash, celui des invités.</p>
      <p>Il manque un peu d’opacité ? Un fond de robe à votre teinte coûte moins cher qu’une retouche, et se coupe à la bonne longueur.</p></>; } },
    { id: "coupes", h: "Quel soutien-gorge selon la coupe ?", court: "Selon la coupe", corps: (l) => <>
      <div className="tableau"><table><thead><tr><th scope="col">Coupe</th><th scope="col">Ce qui se porte dessous</th><th scope="col">Exemples</th></tr></thead><tbody>
        <tr><th scope="row">Côtés en dentelle</th><td>Dos et côtés étroits, ton de peau</td><td><Liste l={l.filter((t) => ["Solange", "Audrey"].includes(t.nom))} /></td></tr>
        <tr><th scope="row">Dos ouvert</th><td>Modèle adhésif, ou à bande très basse</td><td><Cite l={l} n="Salomé" />, <Cite l={l} n="Tatiana" /></td></tr>
        <tr><th scope="row">Épaule nue ou sous l’épaule</th><td>Bustier sans bretelles</td><td><Liste l={l.filter((t) => ["Nadège", "Aurore", "Corinne"].includes(t.nom))} /></td></tr>
        <tr><th scope="row">Décolleté croisé</th><td>Forme plongeante, ou caraco fin</td><td><Liste l={l.filter((t) => ["Violaine", "Maud", "Zélie"].includes(t.nom))} /></td></tr>
        <tr><th scope="row">Maille ajustée</th><td>Bords plats, sans couture</td><td><Cite l={l} n="Judith" /></td></tr>
      </tbody></table></div>
      <p>Mesurez-vous avec ce que vous porterez le jour même : un bustier déplace la poitrine de plusieurs centimètres. Le <a href="/guide-des-tailles">guide des tailles</a> explique où passer le mètre.</p></> },
    { id: "pantalon", h: "Et sous un pantalon ou une jupe claire ?", court: "Pantalon et jupe", corps: (l) => <>
      <p>Même règle pour la couleur, avec un piège en plus : les poches. Leur fond se devine sous un tissu fin, et une couturière peut le remplacer par un tissu de votre teinte. Regardez aussi le haut des cuisses, là où le tissu se tend quand vous êtes assise.</p>
      <p>Pour <Liste l={l.filter((t) => ["Anouk", "Lison"].includes(t.nom))} />, en viscose et lin, prenez une culotte à bord franc coupé, sans dentelle : le relief se voit avant la couleur. Les autres bas sont au rayon <a href="/jupes-et-pantalons">jupes et pantalons</a>, et la <a href="/dentelle">dentelle</a> a ses propres règles.</p></> },
  ],
  methode: <>C’est un calcul, pas un essai porté. Nous avons simulé un tissu blanc qui renvoie 50 % de la lumière et en laisse passer 40 %, posé sur quatre teintes de l’échelle de carnations Monk (2, 5, 7 et 9), puis sur un dessous blanc, rouge foncé, noir ou de la nuance voisine. L’écart est mesuré dans l’espace de couleur CIELAB, le 23 décembre 2026. Avec un tissu un peu plus épais ou plus fin, les chiffres changent ; nous avons refait le calcul avec deux autres tissus et les conclusions sont les mêmes. Un vrai tissu a aussi un grain et des plis : faites toujours le test de la fenêtre.</>,
  sources: [["https://en.wikipedia.org/wiki/Monk_Skin_Tone_Scale", "Échelle de carnations Monk (codes couleur)"]],
  tenues: ["Ursule", "Aurore", "Pénélope", "Judith"],
  rayons: [["/robes", "Toutes les robes"], ["/dentelle", "Dentelle"], ["/robes-longues", "Robes longues"], ["/guide-des-tailles", "Guide des tailles"]],
};
