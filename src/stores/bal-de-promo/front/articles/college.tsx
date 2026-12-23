import type { Article } from "./types";
import type { Robe } from "../catalog";
import { mesure } from "../catalog";
import { Cite, nb } from "../complements";

const SIMPLES: [string, string][] = [
  ["Meringue", "Col rond, petites manches, coupe droite"],
  ["Virevolte", "Sans manches, encolure ronde, jupe qui tourne"],
  ["Rosalie", "Une manche longue, jupe un peu évasée"],
  ["Ruban bleu", "Tulle, une manche bouffante, un nœud"],
  ["Champagne rosé", "Sequins, larges bretelles, dos couvert"],
  ["Miroir", "Midi, col rond, tissu brillant"],
  ["Lucioles", "Deux manches longues à sequins"],
  ["Tapis rouge", "Longue, encolure ronde, scintillante"],
];
const RAYON: Record<string, string> = { "robes-courtes": "Courte", "robes-midi": "Midi", "robes-longues": "Longue" };
const compte = (l: Robe[], f: (r: Robe) => boolean) => l.filter(f).length;

export const college: Article = {
  slug: "robe-bal-de-promo-3e",
  titre: "Quelle robe pour un bal de promo de 3e ?",
  seo: "Robe pour un bal de promo de 3e : comment la choisir",
  meta: "Bal de fin de 3e : quelle longueur, quel budget, quelle taille quand on commence au XS, et huit robes simples à porter comparées. À lire aussi par les parents.",
  chapo: "Une robe dans laquelle tu peux danser, t’asseoir par terre et rire sans la surveiller. Pour un bal de collège, courte ou midi suffit largement, et un budget de 80 à 110 € aussi. Voici comment choisir, avec les chiffres de nos propres robes.",
  carte: "Quelle robe pour un bal de 3e ?", resume: "Longueur, budget, taille : huit robes simples comparées.",
  date: "2026-12-23",
  image: { src: "college", alt: "Quatre robes courtes et midi côte à côte : volant vert menthe, patineuse rouge, une manche bordeaux et tulle bleu marine", legende: "Meringue, Virevolte, Rosalie et Ruban bleu, quatre robes de 79 à 119 €. Photos des fabricants." },
  sections: [
    { id: "regles", h: "Que demande le collège ?", court: "Ce que demande le collège", corps: () => <>
      <p>Commence par là, avant toute recherche. Le bal est organisé par ton établissement ou avec lui : il peut y avoir un thème, une couleur, ou des règles sur la tenue. <strong>Pose quatre questions : le lieu, l’horaire, le thème, ce qui n’est pas accepté.</strong></p>
      <p>Le lieu change tout. Dans une cour ou sur l’herbe, une robe longue traîne et se salit. Dans une salle des fêtes, tu peux tout te permettre, à condition de garder de quoi danser à plat.</p>
      <p>Tu ne connais pas encore le jour ? Regarde <a href="/conseils/date-bal-de-promo">quand ont lieu les bals de promo</a>.</p></> },
    { id: "longueur", h: "Longue, midi ou courte en 3e ?", court: "Longue, midi ou courte", corps: (l) => <>
      <p>Les trois sont possibles. Voici ce que chacune implique :</p>
      <ul className="puces"><li><strong><a href="/robes-courtes">Courte</a> :</strong> aucune retouche, facile à remettre. Vérifie-la assise.</li><li><strong><a href="/robes-midi">Midi</a> :</strong> sous le genou, habillée, pas de tissu à tenir. C’est notre conseil si tu hésites.</li><li><strong><a href="/robes-longues">Longue</a> :</strong> l’effet « grand soir », mais presque toujours un ourlet, donc un délai et un coût en plus.</li></ul>
      <p>Si tu rêves d’une robe de princesse, ne t’en prive pas. <Cite l={l} n="Première neige" /> coûte 99 € et <Cite l={l} n="Mirabelle" /> 109 €. Prévois juste quelqu’un pour t’aider dans l’escalier.</p></> },
    { id: "robes", h: "Huit robes simples à porter", court: "Huit robes comparées", corps: (l) => <>
      <p>Nous avons cherché dans notre catalogue celles qui demandent le moins d’attention pendant la soirée : <strong>pas de bustier à remonter, pas de laçage à resserrer</strong>.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Robe</th><th scope="col">Type</th><th scope="col">Ce qui la rend simple</th><th scope="col">Tailles</th><th scope="col">Prix</th></tr></thead><tbody>
        {SIMPLES.flatMap(([n, p]) => { const r = l.find((x) => x.nom === n); return r ? [<tr key={n}><td><a href={`/produit/${r.slug}`}>{n}</a></td><td>{RAYON[r.rayon]}</td><td>{p}</td><td>{r.tailles[0]} à {r.tailles[r.tailles.length - 1]}</td><td>{r.prix / 100} €</td></tr>] : []; })}
      </tbody></table></div>
      <p>Tu préfères les épaules nues ? C’est très bien aussi. Lis seulement <a href="/conseils/robe-bustier-qui-tient">comment vérifier qu’un bustier tient</a> avant d’enlever l’étiquette.</p></> },
    { id: "taille", h: "Quelle taille prendre quand on fait du XS ?", court: "Trouver sa taille", corps: (l) => { const xs = l.flatMap((r) => (r.tailles.includes("XS") ? [mesure(r, "XS", "poitrine")] : [])).filter((x): x is number => x !== null); return <>
      <p>Nos robes sont coupées en tailles adultes. Sur {l.length} modèles, {compte(l, (r) => r.tailles.includes("XS"))} existent en XS et {nb(compte(l, (r) => r.tailles.includes("XXS")), "seul")} en XXS, <Cite l={l} n="Mélodie" />. Mais un XS n’est pas une mesure : <strong>selon la robe, son tour de poitrine va de {Math.min(...xs)} à {Math.max(...xs)} cm</strong>.</p>
      <p>Oublie donc l’étiquette et les tailles « 14 ans » ou « 16 ans ». Mesure ta poitrine et ta taille avec un mètre ruban, garde 2 à 4 cm d’aisance et compare au tableau de la fiche. Tout est expliqué dans <a href="/guide-des-tailles">le guide des tailles</a>.</p>
      <p>Tu grandis encore ? Mesure-toi en mai, pas en janvier. Une robe un peu grande se reprend ; une robe trop petite, presque jamais.</p></>; } },
    { id: "budget", h: "Quel budget prévoir ?", court: "Le budget", corps: (l) => { const p = l.map((r) => r.prix / 100), m = [...p].sort((a, b) => a - b)[Math.floor(p.length / 2)]; return <>
      <p>Chez nous, les robes vont de {Math.min(...p)} à {Math.max(...p)} €, livraison comprise, et la moitié coûte {m} € ou moins. {compte(l, (r) => r.prix < 10000)} modèles sont <a href="/robes-moins-de-100-euros">à moins de 100 €</a>.</p>
      <p>Ajoute seulement ce qui manque vraiment : un ourlet pour une robe longue, et les frais de retour si la taille ne va pas. Les chaussures, le sac et les bijoux se prêtent entre sœurs, cousines et amies. <strong>Et une robe louée, prêtée ou d’occasion fait un aussi beau souvenir</strong> qu’une robe neuve.</p>
      <p>Pour amortir la tienne, choisis une robe courte et unie : elle ressortira à un mariage ou à Noël.</p></>; } },
    { id: "parents", h: "Pour les parents : trois points à vérifier", court: "Pour les parents", corps: () => <>
      <ul className="puces"><li><strong>La commande.</strong> Avant 18 ans, c’est à un parent de la passer et de la payer.</li><li><strong>Le retour.</strong> Vous avez 14 jours après la réception pour changer d’avis, robe non portée, frais de retour à votre charge. Les étapes sont dans <a href="/livraison-retours">livraison et retours</a>.</li><li><strong>L’essai en mouvement.</strong> Demandez-lui de s’asseoir, de lever les bras et de tourner sur place. Si elle tire sur le tissu, ce n’est pas la bonne robe, quelle que soit la photo.</li></ul>
      <p>Le reste est son choix. Vous pouvez parcourir ensemble <a href="/robes">toutes les robes</a> et noter les trois préférées avant de prendre les mesures.</p></> },
  ],
  methode: <>Prix, tailles et mesures calculés sur les robes en vente dans la boutique ; ils se mettent à jour avec le catalogue. Les huit robes sont choisies à la main, d’après leurs photos et la description du fabricant. Nous ne les avons pas portées. L’estimation de budget est la nôtre : elle ne vaut que pour cette boutique.</>,
  sources: [],
  robes: ["Meringue", "Virevolte", "Rosalie", "Ruban bleu"],
  rayons: [["/robes-courtes", "Robes courtes"], ["/robes-midi", "Robes midi"], ["/robes-moins-de-100-euros", "Moins de 100 €"], ["/robes-manches-longues", "Manches longues"]],
};
