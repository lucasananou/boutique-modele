import type { Article } from "./types";
import { Cite, Liste } from "../complements";

export const teintes: Article = {
  slug: "blanc-casse-ivoire-ecru",
  titre: "Blanc cassé, ivoire, écru : quelle différence ?",
  seo: "Différence entre blanc cassé, ivoire et écru : le guide",
  meta: "Du plus blanc au plus jaune : blanc, blanc cassé, ivoire, écru. Nous avons mesuré la teinte de 50 tenues sur leurs photos, et le nom ne suffit pas.",
  chapo: "En théorie, le blanc cassé est un blanc à peine teinté, l’ivoire est plus chaud, l’écru est la couleur d’un tissu non blanchi. En pratique, chaque marque nomme comme elle veut. Nous avons mesuré nos photos : certains « écrus » y sont aussi blancs que des « blancs ».",
  carte: "Blanc cassé, ivoire ou écru ?", resume: "La différence, mesurée sur 50 tenues, et comment les accorder.",
  date: "2026-12-23",
  image: { src: "teintes", alt: "Échelle de teintes du blanc au crème : Paloma, Marguerite, Bettina, Alma, Suzanne et Rebecca, placées selon leur part de jaune", legende: "Six tenues placées selon le jaune mesuré sur leur photo. Les couleurs sont accentuées pour être visibles à l’écran. Schéma maison." },
  sections: [
    { id: "difference", h: "Que veut dire chaque mot ?", court: "Les définitions", corps: () => <>
      <ul className="puces">
        <li><strong>Blanc, ou blanc optique :</strong> aucune trace de jaune, parfois un reflet bleu.</li>
        <li><strong>Blanc cassé :</strong> un blanc auquel on a retiré sa froideur. Seul, il paraît blanc. C’est à côté d’une chemise blanche qu’on le voit.</li>
        <li><strong>Ivoire :</strong> plus chaud, jaune ou rosé, du nom de la matière.</li>
        <li><strong>Écru :</strong> à l’origine, ce n’est pas une couleur mais un état. Le <a href="https://www.cnrtl.fr/definition/%C3%A9cru" rel="noopener">dictionnaire du CNRTL</a> parle de toile « qui n’a pas subi l’opération du blanchiment ». Aujourd’hui, le mot désigne tout ton de lin ou de coton naturel.</li>
      </ul>
      <p>Aucune norme ne fixe ces noms pour les vêtements, à notre connaissance. Deux marques peuvent donc vendre le même tissu sous deux mots.</p></> },
    { id: "mesure", h: "Le nom correspond-il à la couleur ?", court: "Ce que montrent 50 photos", corps: (l) => <>
      <p>Pas toujours. Nous avons lu la couleur de 50 de nos tenues sur la photo du fabricant, au milieu du vêtement. Le chiffre ci-dessous est la part de jaune : à 0, le gris est neutre ; en dessous, il tire vers le bleu ; au-dessus, vers le jaune.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Nom de la teinte</th><th scope="col">Tenues</th><th scope="col">Du moins au plus jaune</th><th scope="col">Au milieu</th></tr></thead><tbody>
        <tr><th scope="row">Blanc</th><td>26</td><td>−2,3 à 1,3</td><td>−0,1</td></tr>
        <tr><th scope="row">Blanc cassé</th><td>7</td><td>−0,4 à 3,5</td><td>1</td></tr>
        <tr><th scope="row">Écru</th><td>10</td><td>0,3 à 7,1</td><td>1,8</td></tr>
        <tr><th scope="row">Crème, ivoire, beige clair, écru rayé</th><td>7</td><td>1,5 à 6,1</td><td>3,8</td></tr>
      </tbody></table></div>
      <p>L’ordre des mots est juste en moyenne, pas au cas par cas. <Cite l={l} n="Bettina" />, vendue en écru, mesure 0,3 : moins que <Cite l={l} n="Judith" />, vendue en blanc, à 1,3. L’écart est faible, dans la marge d’erreur d’une photo : disons qu’elles ont le même blanc sous deux noms. <Cite l={l} n="Violaine" />, en blanc cassé, est aussi neutre que nos blancs. À l’opposé, <Cite l={l} n="Corinne" /> est un écru franc, à 7,1.</p>
      <p><strong>Regardez donc la photo avant le mot</strong>, et le tissu en plein jour dès que vous l’avez en main.</p></> },
    { id: "accorder", h: "Peut-on mélanger blanc et écru ?", court: "Mélanger deux blancs", corps: (l) => <>
      <p>Oui, si l’écart a l’air voulu. Ce qui gêne, c’est la presque ressemblance : une veste un peu plus jaune que la robe fait paraître la robe grise, ou la veste sale. Deux façons de s’en sortir :</p>
      <ul className="puces">
        <li><strong>Rester très proche.</strong> Une robe <Cite l={l} n="Ambre" /> avec la veste <Cite l={l} n="Nora" />, deux blancs. Ou un seul tissu, comme le boléro <Cite l={l} n="Alma" /> et la jupe <Cite l={l} n="Alba" />.</li>
        <li><strong>S’éloigner franchement.</strong> Une veste <Cite l={l} n="Régine" />, écrue à 4,2, sur une robe <Cite l={l} n="Édith" />, blanche à −2,3. Reprenez alors l’écru aux chaussures ou au ruban du bouquet.</li>
      </ul>
      <p>Une matière différente aide aussi : on accepte mieux deux tons entre une maille et une dentelle qu’entre deux crêpes. Toutes nos <a href="/tailleurs-et-vestes">vestes sont ici</a>.</p></> },
    { id: "choisir", h: "Quelle teinte choisir pour la mairie ?", court: "Choisir la sienne", corps: (l) => <>
      <ul className="puces">
        <li><strong>Votre conjoint porte une chemise blanche :</strong> prenez un blanc ou un blanc cassé peu jaune. Avec une robe crème, proposez-lui une chemise ivoire.</li>
        <li><strong>Vous vous mariez dehors, en été :</strong> le blanc optique éblouit sur les photos. Un ton de lin, comme <Cite l={l} n="Flore" /> ou <Cite l={l} n="Carmen" />, garde du relief.</li>
        <li><strong>La salle est éclairée au plafonnier jaune :</strong> tout se réchauffe. Un écru y paraît beige, un blanc y paraît ivoire.</li>
        <li><strong>Vous ne voulez pas de blanc du tout :</strong> <Liste l={l.filter((t) => ["Rebecca", "Tatiana", "Eugénie", "Dorothée"].includes(t.nom))} /> sont des beiges très clairs.</li>
      </ul>
      <p>Un essai simple à la maison : posez une feuille de papier blanc sur le tissu, près d’une fenêtre, sans lampe. Si le tissu jaunit d’un coup, il jaunira aussi à côté d’une chemise.</p></> },
  ],
  methode: <>Mesure du 23 décembre 2026. Nous avons pris la valeur médiane des pixels du buste sur la première photo de chaque tenue, dans l’espace de couleur CIELAB : le chiffre donné est l’axe b*, du bleu au jaune. Six tenues sur 56 sont écartées, parce que leur fond de photo est coloré ou sombre. C’est une mesure de la photo, pas du tissu : l’éclairage du studio peut la décaler d’un ou deux points. Elle sert à comparer, pas à certifier une couleur.</>,
  sources: [["https://www.cnrtl.fr/definition/%C3%A9cru", "CNRTL, définition d’« écru »"]],
  tenues: ["Violaine", "Bettina", "Ursule", "Suzanne"],
  rayons: [["/robes", "Toutes les robes"], ["/tailleurs-et-vestes", "Tailleurs et vestes"], ["/lin", "Lin et été"], ["/robes-longues", "Robes longues"]],
};
