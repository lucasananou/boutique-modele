import type { Article } from "./types";
import type { Robe } from "../catalog";
import { Cite } from "../complements";

const n = (l: Robe[], f: (r: Robe) => boolean) => l.filter(f).length;

export const defroisser: Article = {
  slug: "defroisser-robe-satin-tulle",
  titre: "Comment défroisser une robe en satin ou en tulle ?",
  seo: "Comment défroisser une robe en satin, tulle ou polyester",
  meta: "Cintre, vapeur, puis fer au plus bas à l’envers : la méthode pour défroisser une robe en satin, en tulle ou en polyester, et ce qui abîme les sequins.",
  chapo: "Suspends-la, laisse agir la vapeur de la salle de bain, puis lisse à la main. Le fer vient en dernier, au réglage le plus bas, sur l’envers et avec un linge entre les deux. Sur du tulle ou des sequins, pas de fer du tout.",
  carte: "Défroisser une robe en satin ou en tulle", resume: "La méthode par tissu, du cintre au fer, et ce qu’il ne faut pas faire.",
  date: "2026-12-23",
  image: { src: "defroisser", alt: "Schéma en quatre étapes : cintre une nuit, vapeur de la douche, défroisseur à distance, fer au plus bas avec un linge", legende: "Du plus doux au plus risqué. Arrête-toi à la première étape qui suffit. Schéma maison." },
  sections: [
    { id: "matiere", h: "D’abord, lis l’étiquette : c’est sans doute du polyester", court: "Lire l’étiquette", corps: (l) => { const p = n(l, (r) => /^polyester/.test(r.matiere)), c = n(l, (r) => /^coton/.test(r.matiere)), s = l.length - p - c; return <>
      <p>« Satin », « tulle » et « voile » décrivent la façon dont le tissu est fait, pas la fibre. Et c’est la fibre qui supporte, ou non, la chaleur. Nous avons compté dans notre catalogue : <strong>sur {l.length} robes de bal, {p} sont surtout en polyester</strong>, {c === 1 ? "une seule" : c} surtout en coton, <Cite l={l} n="Tutu" />, et {s} n’ont pas de composition transmise par le fabricant.</p>
      <p>Le GINETEX, l’organisme des symboles d’entretien, conseille pour le polyester de lisser les plis à la main, puis de repasser « au réglage le plus bas possible » si cela ne suffit pas. L’étiquette cousue dans ta robe a toujours le dernier mot :</p>
      <ul className="puces"><li><strong>Fer barré :</strong> pas de repassage.</li><li><strong>Fer à un point :</strong> 120 °C au plus.</li><li><strong>Fer à deux points :</strong> 160 °C au plus, avec un linge humide.</li></ul></>; } },
    { id: "etapes", h: "La méthode en quatre étapes", court: "Les quatre étapes", corps: () => <>
      <p>Commence dès que tu ouvres le colis, pas la veille du bal.</p>
      <ol className="puces"><li><strong>Une nuit sur un cintre.</strong> Large et rembourré si possible, sans que la robe touche le sol. Beaucoup de plis partent seuls.</li><li><strong>La vapeur de la douche.</strong> Accroche la robe dans la salle de bain, loin du jet, porte fermée, dix minutes d’eau chaude. Coupe l’eau, lisse de haut en bas avec les mains sèches.</li><li><strong>Le défroisseur à main.</strong> Essaie sur une couture intérieure. Reste à une dizaine de centimètres, sur l’envers, sans t’arrêter au même endroit.</li><li><strong>Le fer, en dernier.</strong> Réglage le plus bas, robe à l’envers, linge de coton fin entre le fer et le tissu. Pose et soulève, ne fais pas glisser.</li></ol>
      <p>Laisse ensuite la robe refroidir et sécher sur son cintre avant de l’enfiler. Un tissu encore tiède reprend un pli tout de suite.</p></> },
    { id: "satin", h: "Comment défroisser une robe en satin ?", court: "Le satin", corps: (l) => <>
      <p>Le satin montre tout : les plis, mais aussi les traces d’eau et la marque du fer. <strong>Travaille toujours sur l’envers</strong>, et évite les gouttes : vide bien le défroisseur avant de commencer. Si une auréole apparaît, laisse sécher avant de juger.</p>
      <p>Une jupe ample se défroisse panneau par panneau. Pour <Cite l={l} n="Minuit" /> ou <Cite l={l} n="Clair de lune" />, compte un bon quart d’heure à deux, une personne qui tend le tissu, l’autre qui passe la vapeur. Toutes nos <a href="/robes-en-satin">robes en satin</a> sont concernées.</p></> },
    { id: "tulle", h: "Comment défroisser une robe en tulle ou en voile ?", court: "Le tulle et le voile", corps: (l) => <>
      <p>Jamais de fer directement : un tulle synthétique est fin, plein d’air, et peut fondre avant que tu t’en rendes compte. La vapeur suffit. Sépare les couches et commence par celle du dessous, la plus rigide : <strong>si elle se remet en forme, les autres suivent</strong>.</p>
      <p>Pour une robe à étages comme <Cite l={l} n="Pivoine" /> ou <Cite l={l} n="Première neige" />, retourne la jupe et suspends-la la tête en bas une heure. Le volume revient avec la gravité. Tu retrouves ces modèles dans les <a href="/jupes-amples">robes de princesse</a>.</p></> },
    { id: "sequins", h: "Sequins, velours, fleurs en relief : sans contact", court: "Sequins et velours", corps: (l) => <>
      <ul className="puces"><li><strong>Sequins :</strong> pas de fer, et pas de vapeur collée au tissu. La chaleur peut les ternir ou les déformer. Un cintre et du temps.</li><li><strong>Velours :</strong> vapeur sur l’envers, puis brosse dans le sens du poil. Un fer l’écrase.</li><li><strong>Fleurs et volants sculptés :</strong> remets-les en forme avec les doigts, dans la vapeur.</li></ul>
      <p>Chez nous, cela concerne par exemple <Cite l={l} n="Polaire" />, en velours à sequins, et <Cite l={l} n="Bouquet" />, avec ses manches en pétales. Les autres modèles brillants sont au rayon <a href="/robes-a-paillettes">paillettes</a>.</p></> },
    { id: "jour-j", h: "Le jour du bal : arriver sans plis", court: "Le jour du bal", corps: () => <>
      <p>Transporte la robe suspendue, sous une housse, plutôt que pliée. Enfile-la le plus tard possible. En voiture, remonte la jupe sur les genoux au lieu de t’asseoir dessus. Et garde un petit linge sec dans ton sac, pour tamponner une goutte.</p>
      <p>Avant tout ça, vérifie que l’ourlet est bon : <a href="/conseils/chaussures-robe-longue">quelles chaussures avec une robe longue</a>. Et si la robe est un bustier, fais <a href="/conseils/robe-bustier-qui-tient">les quatre tests de maintien</a> avant de la défroisser, pas après.</p></> },
  ],
  methode: <>Compositions comptées sur les fiches de la boutique, telles que les fabricants les transmettent. Températures et conseils pour le polyester : GINETEX. Les étapes, les durées et les distances sont nos conseils pratiques, pas des essais en laboratoire. Dans le doute, demande à un pressing.</>,
  sources: [["https://clevercare.info/fr/matieres/how-to-iron-polyester/", "Repasser le polyester (clevercare.info, GINETEX)"], ["https://clevercare.info/fr/care-symbols-index/", "Index des symboles d’entretien (clevercare.info, GINETEX)"]],
  robes: ["Minuit", "Pivoine", "Polaire", "Satine"],
  rayons: [["/robes-en-satin", "Robes en satin"], ["/jupes-amples", "Princesse et jupes amples"], ["/robes-a-paillettes", "Paillettes"], ["/robes-longues", "Robes longues"]],
};
