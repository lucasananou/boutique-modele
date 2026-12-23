import type { ReactNode } from "react";
import { bornes, epauleGenou, epauleSol, longueurEpaule, mesure, nombre, tailleSol, type Tenue } from "./catalog";
import { ORDRE } from "./contenus";
import { eur } from "./prix";

/* Textes sous la grille des rayons. Les nombres sont calculés sur les tenues en vente au moment de l'affichage. */

const A = ({ h, children }: { h: string; children: ReactNode }) => <a href={h}>{children}</a>;
export const cm = (n: number) => `${nombre(n)} cm`;
const NOMBRES = ["aucun", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
export const nb = (n: number, mot = "modèle") => `${NOMBRES[n] ?? n} ${mot}${n > 1 ? "s" : ""}`;
export const Maj = (s: string) => s[0].toUpperCase() + s.slice(1);
type P = { l: Tenue[] };
export const F = ({ t }: { t: Tenue }) => <a href={`/produit/${t.slug}`}>{t.nom}</a>;
/** Lien vers une tenue citée, seulement si elle est encore en vente. */
export const Cite = ({ l, n }: P & { n: string }) => { const t = l.find((x) => x.nom === n); return t ? <F t={t} /> : <>{n}</>; };
/** Énumération : « A, B et C ». */
export const Liste = ({ l }: P) => <>{l.map((t, i) => <span key={t.id}>{i ? (i === l.length - 1 ? " et " : ", ") : ""}<F t={t} /></span>)}</>;
const de = (l: Tenue[], ...noms: string[]) => l.filter((t) => noms.includes(t.nom));
const rayon = (l: Tenue[], slug: string) => l.filter((t) => t.rayon === slug);
const xl = (t: Tenue, x: string) => t.tailles.some((y) => y.taille.includes(x));

type Texte = (l: Tenue[], tout: Tenue[]) => ReactNode;
const TEXTES: Record<string, Texte> = {
  tenues: (l) => <>
    <h2>Robe, combinaison ou tailleur ?</h2>
    <p>Nous avons {l.filter((t) => t.genre === "robe").length} <A h="/robes">robes</A>, {rayon(l, "combinaisons").length} <A h="/combinaisons">combinaisons</A>, {rayon(l, "tailleurs-et-vestes").length} <A h="/tailleurs-et-vestes">vestes et ensembles</A> et {rayon(l, "jupes-et-pantalons").length} <A h="/jupes-et-pantalons">bas à associer</A>. Si vous portez des pantalons toute l’année, commencez par là : vous serez plus à l’aise dans une tenue qui vous ressemble. Notre guide pour <A h="/conseils/se-marier-en-pantalon">se marier en pantalon</A> compare les trois solutions.</p>
    <h2>Chercher par ce qui compte pour vous</h2>
    <p>Une saison : les <A h="/manches-longues">manches longues</A> pour l’hiver, le <A h="/lin">lin</A> pour l’été. Une matière : la <A h="/dentelle">dentelle</A>. Une taille : le rayon <A h="/grandes-tailles">du 3XL au 4XL</A>. Un budget : les <A h="/moins-de-110-euros">tenues à moins de 110 €</A>.</p>
    <p>Et si vous ne savez pas encore par où commencer, nos <A h="/conseils">conseils</A> prennent les questions dans l’ordre.</p></>,
  robes: (l) => { const L = bornes(l, longueurEpaule)!; return <>
    <h2>Trois longueurs, trois allures</h2>
    <p>De la plus courte, <F t={L.tmin} />, {cm(L.min)} en taille M, à la plus longue, <F t={L.tmax} />, {cm(L.max)}. Les <A h="/robes-au-genou">robes courtes et au genou</A> sont les plus nombreuses, {rayon(l, "robes-au-genou").length} modèles. Les <A h="/robes-midi">midi</A> couvrent le genou et se passent souvent d’ourlet. Les <A h="/robes-longues">longues</A> n’ont pas de traîne : vous monterez les marches de la mairie sans aide.</p>
    <h2>Avant la longueur, la coupe</h2>
    <p>Une robe trapèze ne touche ni la taille ni les hanches : seule la poitrine compte pour choisir la taille. Un fourreau ou une robe crayon demande trois mesures justes. Si vous hésitez entre deux tailles, la première pardonne, la seconde non.</p>
    <p>Pour les bras, partez des <A h="/manches">manches</A> ; pour le tissu, de la <A h="/dentelle">dentelle</A> ou du <A h="/lin">lin</A>. Vous vous mariez à 50 ou 60 ans ? <A h="/conseils/robe-mariage-civil-50-ans">Nos repères sont ici</A>.</p></>; },
  "robes-au-genou": (l) => { const L = bornes(l, longueurEpaule)!, g = Math.round(epauleGenou(165)); return <>
    <h2>Au-dessus ou au-dessous du genou ?</h2>
    <p>Cela dépend de vous autant que de la robe. Pour une femme de 1 m 65, le milieu du genou se trouve en moyenne à {g} cm du haut de l’épaule. En M, nos robes vont de {cm(L.min)} (<F t={L.tmin} />) à {cm(L.max)} (<F t={L.tmax} />). Sous {g} cm, l’ourlet s’arrête donc au-dessus du genou ; au-delà, il le couvre.</p>
    <h2>Trapèze, droite ou ajustée</h2>
    <p>Les trapèzes effleurent le corps : <Liste l={de(l, "Jacqueline", "Bettina", "Pénélope")} />. <Cite l={l} n="Ambre" /> et <Cite l={l} n="Irène" /> tombent droit, et la seconde a des poches. <Cite l={l} n="Solange" />, <Cite l={l} n="Maud" /> et <Cite l={l} n="Clémence" /> suivent la ligne des hanches.</p>
    <p>Une robe courte remonte quand on s’assoit, et vous serez assise une partie de la cérémonie. Faites l’essai sur une chaise. Pour couvrir le genou à coup sûr, voyez les <A h="/robes-midi">robes midi</A> ; pour couvrir le coude, les <A h="/manches-trois-quarts">manches trois-quarts</A>.</p></>; },
  "robes-midi": (l) => { const L = bornes(l, longueurEpaule)!; return <>
    <h2>Évasée ou crayon, pour marcher et s’asseoir</h2>
    <p>Une jupe évasée laisse passer un grand pas : <Liste l={de(l, "Marguerite", "Édith", "Ursule", "Barbara")} />. Une jupe crayon se resserre, et sa fente fait tout le travail : <Liste l={de(l, "Mélanie", "Yvonne")} /> s’ouvrent au dos. <Cite l={l} n="Judith" /> compte sur la souplesse de sa maille.</p>
    <h2>Mi-longue, combien de centimètres ?</h2>
    <p>De {cm(L.min)} (<F t={L.tmin} />) à {cm(L.max)} (<F t={L.tmax} />) en M, mesurés depuis l’épaule. Deux modèles se portent sous l’épaule et ne se comparent pas : <Liste l={de(l, "Rebecca", "Corinne")} />. Leur longueur est probablement prise depuis le haut du buste.</p>
    <p>Une midi se porte avec presque toutes les chaussures, plates comprises. Ajoutez une <A h="/tailleurs-et-vestes">veste courte ou un boléro</A> s’il fait frais. Vous pouvez aussi comparer avec les <A h="/robes-au-genou">robes au genou</A> et les <A h="/robes-longues">robes longues</A>.</p></>; },
  "robes-longues": (l) => { const L = bornes(l, longueurEpaule)!; return <>
    <h2>L’ourlet, selon votre taille</h2>
    <p>Du haut de l’épaule au sol, on compte en moyenne {Math.round(epauleSol(160))} cm à 1 m 60 et {Math.round(epauleSol(170))} cm à 1 m 70, pieds nus. En M, nos robes longues vont de {cm(L.min)} (<F t={L.tmin} />) à {cm(L.max)} (<F t={L.tmax} />). La plus courte s’arrête à la cheville ; la plus longue demande un ourlet à la plupart des femmes.</p>
    <h2>Cérémonie ou jardin</h2>
    <p>Pour l’escalier d’honneur : <Liste l={de(l, "Aurore", "Frédérique", "Élégie", "Eugénie")} />, fendues. Pour un déjeuner dehors : <Liste l={de(l, "Flore", "Salomé")} />, en viscose et <A h="/lin">lin</A>. <Cite l={l} n="Dorothée" /> a l’une des jupes les plus amples.</p>
    <p>Toutes ne sont pas blanches : regardez le nom de la teinte, puis notre comparaison du <A h="/conseils/blanc-casse-ivoire-ecru">blanc cassé, de l’ivoire et de l’écru</A>. Si vous préférez ne rien tenir en marchant, les <A h="/robes-midi">robes midi</A> sont plus simples.</p></>; },
  combinaisons: (l) => { const L = bornes(l.filter((t) => t.nom !== "Charlie"), longueurEpaule)!; return <>
    <h2>Vérifiez la hauteur avant la taille</h2>
    <p>Une combinaison tient aux épaules et à l’entrejambe : si le buste est trop court, aucune retouche simple ne l’arrange. En M, les modèles à jambes longues mesurent de {cm(L.min)} à {cm(L.max)} de l’épaule au bas de jambe. L’ourlet, lui, se raccourcit sans difficulté : notre guide pour <A h="/conseils/se-marier-en-pantalon">se marier en pantalon</A> donne les centimètres à couper.</p>
    <h2>Six modèles, six partis pris</h2>
    <p><Cite l={l} n="Hortense" /> est la plus couvrante, <Cite l={l} n="Paloma" /> la plus ample. <Cite l={l} n="Noémie" /> et <Cite l={l} n="Audrey" /> jouent la <A h="/dentelle">dentelle</A>, la première en haut, la seconde sur les côtés. <Cite l={l} n="Géraldine" /> porte une cape, et des poches. <Cite l={l} n="Charlie" /> est un short qui ressemble à une robe.</p>
    <p>Pensez aussi au moment le moins romantique de la journée : il faut presque tout ouvrir pour passer aux toilettes. Demandez à une amie de repérer le zip avec vous. Sinon, un <A h="/tailleurs-et-vestes">tailleur</A> donne la même allure en deux pièces.</p></>; },
  "tailleurs-et-vestes": (l) => { const v = l.filter((t) => t.seul); return <>
    <h2>Un ensemble complet, {nb(v.length, "pièce")} à associer</h2>
    <p><Cite l={l} n="Justine" /> est le seul tailleur-pantalon vendu en entier, gilet et pantalon. Pour une veste avec une jupe, prenez le boléro <Cite l={l} n="Alma" /> et la <A h="/produit/jupe-midi-a-plis-et-poches-alba">jupe Alba</A>, taillés dans le même tissu. Les autres pièces se posent sur une robe ou sur un <A h="/jupes-et-pantalons">pantalon</A>.</p>
    <h2>Longue ou courte, la veste ?</h2>
    <p>Une veste qui s’arrête à la taille laisse la robe s’évaser : <Liste l={de(l, "Alma", "Prune")} />, moins de 48 cm de long en M. Une veste aux hanches va mieux sur un pantalon ou une robe droite : <Liste l={de(l, "Nora", "Marlène")} />. <Cite l={l} n="Régine" />, à basque, se place entre les deux.</p>
    <p>Une veste écrue sur une robe blanche se voit : lisez <A h="/conseils/blanc-casse-ivoire-ecru">comment accorder deux blancs</A> avant de mélanger. Et si vous voulez une tenue d’un seul tenant, regardez les <A h="/combinaisons">combinaisons</A>.</p></>; },
  "jupes-et-pantalons": (l, tout) => <>
    <h2>Trois bas, et ce qui va avec</h2>
    <p><Cite l={l} n="Alba" />, écrue, à plis et à poches, forme un tailleur avec le boléro <Cite l={tout} n="Alma" />. <Cite l={l} n="Anouk" /> et <Cite l={l} n="Lison" /> sont blanc cassé, en viscose et <A h="/lin">lin</A> : le premier est long et souple, le second s’arrête au-dessus de la cheville.</p>
    <h2>La longueur, du creux de la taille au sol</h2>
    <p>Il y a en moyenne {Math.round(tailleSol(160))} cm entre la taille et le sol à 1 m 60, {Math.round(tailleSol(170))} cm à 1 m 70. Anouk mesure {cm(mesure(l.find((t) => t.nom === "Anouk") ?? l[0], "M", "longueur") ?? 100)}, Lison {cm(mesure(l.find((t) => t.nom === "Lison") ?? l[0], "M", "longueur") ?? 90)} : la première peut toucher le sol, la seconde jamais.</p>
    <p>Les hauts des photos ne sont pas vendus. Un top blanc uni, une chemise de soie ou un <A h="/tailleurs-et-vestes">gilet de la boutique</A> font l’affaire. Toutes les associations possibles sont dans <A h="/conseils/se-marier-en-pantalon">notre guide du pantalon</A> ; pour une seule pièce, voyez les <A h="/combinaisons">combinaisons</A>.</p></>,
  "manches-longues": (l) => <>
    <h2>Qu’est-ce qui tient vraiment chaud ?</h2>
    <p>Pas la longueur de la manche, mais ce qu’il y a dedans. <Liste l={de(l, "Ursule", "Yvonne")} /> sont doublées. <Cite l={l} n="Judith" /> est en maille, à 70 % de coton. <Cite l={l} n="Hortense" /> couvre aussi les jambes. À l’inverse, <Cite l={l} n="Clémence" /> a des manches de <A h="/dentelle">dentelle</A> : elles habillent, elles ne réchauffent pas.</p>
    <h2>Une robe d’été et une veste, l’autre solution</h2>
    <p>{Maj(nb(rayon(l, "tailleurs-et-vestes").length, "pièce"))} de ce rayon se posent sur une robe sans manches : <Liste l={rayon(l, "tailleurs-et-vestes")} />. Vous l’enlevez dans la salle, vous la remettez pour les photos dehors. Vérifiez les teintes : trois de ces vestes sont écrues, une est blanc cassé, une blanche.</p>
    <p>En hiver, c’est entre la voiture et la salle que l’on a froid. Prévoyez un manteau clair ou une étole, et des bas dans votre sac. La cérémonie elle-même est courte : voici <A h="/conseils/duree-mariage-civil">combien de temps elle dure</A>. Pour la mi-saison, les <A h="/manches-trois-quarts">manches trois-quarts</A> suffisent.</p></>,
  "manches-trois-quarts": (l) => <>
    <h2>Ajustées, froncées ou à volant</h2>
    <p>La manche s’arrête sous le coude, mais sa forme change tout. Droite et sobre : <Liste l={de(l, "Jacqueline", "Simone", "Irène", "Karen")} />. Froncée à l’épaule : <Cite l={l} n="Violaine" />. Gonflée : <Cite l={l} n="Corinne" />. Finie par un volant : <Cite l={l} n="Pénélope" />, dont le fabricant donne la longueur de manche, 51 cm.</p>
    <h2>Sous un manteau, attention au volume</h2>
    <p>Une manche ample se tasse dans une veste ajustée et ressort froissée. Avec <Liste l={de(l, "Corinne", "Wanda")} />, préférez une cape ou une étole. Avec une manche droite, tout passe.</p>
    <p>C’est aussi la bonne longueur pour montrer une montre, un bracelet ou l’alliance sur les photos de signature. Vous voulez le poignet couvert ? Voyez les <A h="/manches-longues">manches longues</A>. Vous cherchez une robe à col ? <Cite l={l} n="Jacqueline" /> et <Cite l={l} n="Simone" /> sont au rayon des <A h="/robes-au-genou">robes au genou</A>.</p></>,
  dentelle: (l) => <>
    <h2>Où est la dentelle ?</h2>
    <p>Partout : <Cite l={l} n="Clémence" />. En couche sur un fond uni : <Liste l={de(l, "Mélanie", "Pénélope")} />. Sur les côtés seulement : <Liste l={de(l, "Solange", "Audrey")} />. Sur les bras : <Cite l={l} n="Nora" />. Sur tout le haut : <Cite l={l} n="Noémie" />. De face, certaines de ces tenues paraissent presque unies.</p>
    <h2>Ce qu’elle laisse voir</h2>
    <p>Une dentelle cousue sur un fond opaque ne montre rien. Sur les manches, l’ourlet ou les flancs, elle est à même la peau. Pour <Liste l={de(l, "Solange", "Audrey")} />, choisissez donc un soutien-gorge dont les côtés ne dépassent pas, et une teinte <A h="/conseils/que-porter-sous-une-robe-blanche">proche de votre peau plutôt que blanche</A>.</p>
    <p>Bagues, bracelets et ongles accrochent les fils : enfilez vos bijoux après la robe. La plupart de ces dentelles contiennent du polyamide et 10 % d’élasthanne : elles suivent le mouvement sans se tendre beaucoup. Pour un tissu uni, voyez les <A h="/robes-midi">robes midi</A> ou les <A h="/combinaisons">combinaisons</A>.</p></>,
  lin: (l) => <>
    <h2>30 % ou 15 % de lin</h2>
    <p>Aucune de nos pièces n’est en lin pur. <Liste l={l.filter((t) => t.matiere.some(([, v]) => /30 % lin/.test(v)))} /> en contiennent 30 %, le reste en viscose. <Cite l={l} n="Salomé" /> en a 15 %, avec une doublure en coton. La viscose donne le tombé, le lin donne le grain.</p>
    <h2>Est-ce que ça se froisse ?</h2>
    <p>Oui, surtout assise. Dans la voiture, étalez la jupe au lieu de la plier. Suspendez le vêtement la veille, et gardez un défroisseur à portée de main. Sur <Cite l={l} n="Salomé" />, les rayures font oublier les plis.</p>
    <p>Pour un ensemble d’été, le pantalon <Cite l={l} n="Anouk" /> ou <Cite l={l} n="Lison" /> se porte avec le <A h="/produit/gilet-long-a-ceinture-thelma">gilet Thelma</A> : voyez les <A h="/jupes-et-pantalons">jupes et pantalons</A>. Attention à la teinte, le lin tire vers <A h="/conseils/blanc-casse-ivoire-ecru">l’écru</A>. En <A h="/robes-longues">robe longue</A>, regardez <Cite l={l} n="Flore" />.</p></>,
  "grandes-tailles": (l) => { const B = bornes(l, (t) => mesure(t, "3XL", "poitrine"))!; const q = l.filter((t) => xl(t, "4XL")); return <>
    <h2>La même lettre, vingt centimètres d’écart</h2>
    <p>En 3XL, le tour de poitrine du vêtement va de {cm(B.min)} (<F t={B.tmin} />) à {cm(B.max)} (<F t={B.tmax} />). La lettre ne suffit donc pas : comparez les centimètres. {Maj(nb(q.length))} vont jusqu’au 4XL, <Liste l={q} />. <Cite l={l} n="Wanda" /> existe en taille double 2XL/3XL, 146 cm de poitrine.</p>
    <h2>Taille libre ou taille marquée</h2>
    <p>Sans couture à la taille : <Liste l={de(l, "Jacqueline", "Simone", "Odile", "Irène")} />. Froncées sous la poitrine : <Liste l={de(l, "Estelle", "Fanny")} />. Avec une ceinture à nouer : <Liste l={de(l, "Gisèle", "Wanda")} />. Drapée et ajustée : <Cite l={l} n="Frédérique" />, la seule robe longue du rayon.</p>
    <p>En pantalon, <Cite l={l} n="Justine" /> réunit gilet et bas en 3XL. Prenez vos mesures avec <A h="/guide-des-tailles">notre guide</A>. Pour poser une veste sur une robe, <Liste l={de(l, "Régine", "Marlène")} /> montent aussi au 3XL. Voyez également les <A h="/manches-trois-quarts">manches trois-quarts</A> et les <A h="/robes-au-genou">robes au genou</A>.</p></>; },
  "moins-de-110-euros": (l) => { const p = bornes(l, (t) => t.prix)!; return <>
    <h2>Ce que vous payez, et ce qui s’ajoute</h2>
    <p>De {eur(p.min)} à {eur(p.max)}, livraison comprise. Comptez en plus une retouche éventuelle, à faire chiffrer avant, et le retour, à vos frais si vous changez d’avis. Les robes au genou évitent souvent l’ourlet ; <Cite l={l} n="Dorothée" />, longue de 154 cm, en demande presque toujours un.</p>
    <h2>Des robes qui resservent</h2>
    <p>Une robe de mairie n’est pas condamnée au placard. <Cite l={l} n="Irène" />, avec ses poches, se remet avec des bottines. <Cite l={l} n="Suzanne" />, en maille de coton, devient une robe d’été. <Cite l={l} n="Régine" /> va sur un jean. À prix égal, c’est la meilleure économie.</p>
    <p>Attention aux pièces vendues seules : <Liste l={l.filter((t) => t.seul)} />. Pour habiller les bras à petit prix, voyez les <A h="/manches-trois-quarts">manches trois-quarts</A> ; pour tout comparer, <A h="/tenues">toutes les tenues</A> se trient par prix. Le rayon <A h="/grandes-tailles">du 3XL au 4XL</A> a aussi plusieurs modèles à 109 €.</p></>; },
};

const etendue = (b: { min: number; max: number } | null) => (b ? (b.min === b.max ? cm(b.min) : `${nombre(b.min)} à ${cm(b.max)}`) : null);

/** Texte et chiffres du rayon, sous la grille. */
export function Complement({ slug, liste, tout }: { slug: string; liste: Tenue[]; tout: Tenue[] }) {
  const T = TEXTES[slug];
  if (!T || !liste.length) return null;
  const prix = bornes(liste, (t) => t.prix)!, robes = liste.filter((t) => t.genre !== "bas" && t.genre !== "tailleur");
  const B = bornes(robes, (t) => mesure(t, "M", "poitrine")), W = bornes(liste.filter((t) => t.nom !== "Violaine"), (t) => mesure(t, "M", "taille"));
  const tailles = new Set(liste.flatMap((t) => t.tailles.map((x) => x.taille))), ordre = ORDRE.filter((t) => tailles.has(t) && !t.includes("/"));
  const L = ["robes-au-genou", "robes-midi", "robes-longues"].includes(slug) ? bornes(liste, longueurEpaule) : null;
  const doublees = liste.filter((t) => t.matiere.some(([n, v]) => n === "Fond" || (n === "Doublure" && v !== "Non"))).length;
  return (
    <section className="recit">
      <div className="recit__texte">{T(liste, tout)}</div>
      <div><h2>Ce rayon en chiffres</h2>
        <dl className="infos">
          <div><dt>Modèles</dt><dd>{liste.length}</dd></div>
          <div><dt>Prix</dt><dd>{eur(prix.min)}{prix.max > prix.min ? ` à ${eur(prix.max)}` : ""}, livraison comprise</dd></div>
          <div><dt>Tailles</dt><dd>{ordre[0]} à {ordre[ordre.length - 1]}, selon les modèles</dd></div>
          {L && <div><dt>Longueur</dt><dd>{etendue(L)} en M, depuis l’épaule</dd></div>}
          {B && <div><dt>Poitrine</dt><dd>{etendue(B)} en M</dd></div>}
          {W && <div><dt>Taille</dt><dd>{etendue(W)} en M</dd></div>}
          {doublees > 0 && <div><dt>Doublure</dt><dd>{doublees} {doublees > 1 ? "modèles doublés ou à deux épaisseurs" : "modèle doublé ou à deux épaisseurs"}, d’après le fabricant</dd></div>}
        </dl>
        <p className="gris-txt">Mesures du vêtement, données par le fabricant et calculées sur les tenues en vente. <A h="/guide-des-tailles">Prendre vos mesures</A></p>
      </div>
    </section>
  );
}
