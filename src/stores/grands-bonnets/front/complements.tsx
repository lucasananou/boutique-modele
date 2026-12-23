import type { ReactNode } from "react";
import { fibre, info, taillesDe, type Modele } from "./catalog";
import { eur } from "./prix";
import { BONNETS, DOS, modeles, poitrine } from "./tailles";

/* Textes sous la grille des rayons. Les nombres sont calculés sur les modèles en vente au moment de l'affichage. */

const A = ({ h, children }: { h: string; children: ReactNode }) => <a href={h}>{children}</a>;
type P = { l: Modele[] };
export const F = ({ m }: { m: Modele }) => <a href={`/produit/${m.slug}`}>{m.nom}</a>;
/** Lien vers un modèle cité, seulement s'il est encore en vente. */
export const Cite = ({ l, n }: P & { n: string }) => { const m = l.find((x) => x.nom === n); return m ? <F m={m} /> : <>{n}</>; };
/** Énumération : « A, B et C ». */
export const Liste = ({ l }: P) => <>{l.map((m, i) => <span key={m.id}>{i ? (i === l.length - 1 ? " et " : ", ") : ""}<F m={m} /></span>)}</>;
export const de = (l: Modele[], ...noms: string[]) => noms.flatMap((n) => l.find((m) => m.nom === n) ?? []);
/** Combien de modèles existent dans cette taille. */
export const en = (l: Modele[], t: string) => l.filter((m) => taillesDe(m).includes(t)).length;
export const enBonnet = (l: Modele[], b: string) => l.filter((m) => taillesDe(m).some((t) => t.endsWith(b)));
export const enDos = (l: Modele[], d: string) => l.filter((m) => taillesDe(m).some((t) => t.slice(0, -1) === d));
const type = (l: Modele[], c: string) => l.filter((m) => m.coque === c).length;
const sans = (l: Modele[]) => l.filter((m) => m.sans);
const plus = (l: Modele[], n: number) => [...l].sort((a, b) => taillesDe(b).length - taillesDe(a).length).slice(0, n);
const Trois = ({ l }: P) => <>{type(l, "souple")} souples, {type(l, "mousse")} en mousse fine, {type(l, "moulee")} {type(l, "moulee") > 1 ? "rembourrés" : "rembourré"}</>;

const REMONTE = "/conseils/soutien-gorge-qui-remonte-dans-le-dos", CONVERSION = "/conseils/taille-soutien-gorge-uk-us-france", BAILLE = "/conseils/soutien-gorge-qui-baille", ARMATURE = "/conseils/soutien-gorge-avec-ou-sans-armature", MOULE = "/conseils/bonnet-moule-mousse-ou-souple";

const TEXTES: Record<string, (l: Modele[], tout: Modele[]) => ReactNode> = {
  "soutiens-gorge": (l) => <>
    <h2>Souple, mousse fine ou rembourré ?</h2>
    <p>Nos {l.length} modèles se répartissent ainsi : <Trois l={l} />. Un bonnet <A h="/soutiens-gorge-souples">souple</A> doit sa forme à ses coutures. La <A h="/soutiens-gorge-mousse-fine">mousse fine</A> double le bas et laisse le haut léger. Un <A h="/soutiens-gorge-rembourres">rembourré</A> garde sa forme même posé à plat. <A h={MOULE}>Notre comparaison</A> dit ce que chacun devient quand le bonnet grandit.</p>
    <h2>Par où commencer ?</h2>
    <p>Par la taille, puis par le nombre de choix qu’elle vous laisse. Les gammes les plus larges sont <Liste l={plus(l, 4)} />. Si vous connaissez votre taille dans une marque anglaise ou américaine, passez d’abord par <A h={CONVERSION}>la conversion</A>. Si rien ne vous va jamais tout à fait, regardez <A h={REMONTE}>ce que fait la bande dans le dos</A>.</p></>,
  "sans-armature": (l) => <>
    <h2>Ce que nous appelons « sans armature »</h2>
    <p>Seuls les modèles que le fabricant annonce sans armature sont ici, soit {l.length} sur toute la boutique. Quand il ne précise rien, nous l’écrivons sur la fiche et le modèle reste hors de ce rayon. Une baleine souple peut subsister sur les côtés, c’est le cas d’<Cite l={l} n="Amande" />.</p>
    <h2>Lequel tient jusqu’à votre taille ?</h2>
    <p><Cite l={l} n="Amande" /> est le plus étendu, du 85 au 115 et jusqu’au J. <Cite l={l} n="Roseau" />, en forme de brassière, est le seul à commencer au 80. <Cite l={l} n="Anémone" /> s’arrête au G. Après le J, nous n’avons plus rien sans fil : <A h={ARMATURE}>avec ou sans armature</A>, l’article compare les deux solutions. Pour d’autres modèles confortables aux épaules, voyez les <A h="/bretelles-larges">bretelles larges</A>.</p></>,
  "soutiens-gorge-souples": (l) => <>
    <h2>Pourquoi autant de coutures ?</h2>
    <p>Beaucoup de bonnets souples sont assemblés en trois ou quatre pièces : c’est ce qui leur donne du volume sans mousse. <Cite l={l} n="Émeraude" /> et <Cite l={l} n="Verveine" /> ajoutent un panneau sur le côté, qui ramène la poitrine vers le devant. <Cite l={l} n="Perle" /> et <Cite l={l} n="Roseau" /> font exception : leur bonnet est moulé d’une seule pièce.</p>
    <h2>Le type qui va le plus loin</h2>
    <p>Au <A h="/bonnet-l">bonnet L</A>, {type(enBonnet(l, "L"), "souple")} de nos modèles sont souples ; au <A h="/bonnet-m">M</A>, {type(enBonnet(l, "M"), "souple")}. Vous craignez les coutures visibles sous une maille fine ? Prenez plutôt une <A h="/soutiens-gorge-mousse-fine">mousse fine</A>. Vous aimez l’ajouré ? Presque toute notre <A h="/dentelle">dentelle</A> est montée sur des bonnets souples ou à mousse fine.</p></>,
  "soutiens-gorge-mousse-fine": (l, tout) => <>
    <h2>Entre le souple et le rembourré</h2>
    <p>La mousse fine lisse le bas du bonnet, sans coque rigide. Le haut reste extensible ou léger : dentelle chez <Cite l={l} n="Noisetier" />, tulle chez <Cite l={l} n="Cèdre" />, voile chez <Cite l={l} n="Olivier" />. C’est utile si un <A h={BAILLE}>bonnet bâille</A> toujours un peu en haut. Deux jumeaux permettent de comparer : <Cite l={l} n="Laurier" /> a la mousse, <Cite l={tout} n="Mélèze" /> le même tulle géométrique sans elle.</p>
    <h2>Jusqu’à quel bonnet ?</h2>
    <p>Du F au K, le choix reste réel : {type(enBonnet(l, "K"), "mousse")} modèles en K. Au-delà, il ne reste que <Liste l={enBonnet(l, "L")} />. Plusieurs sont doublés de coton : ils sont réunis au rayon <A h="/coton">avec du coton</A>. Pour un effet plus lisse encore, comparez avec les <A h="/soutiens-gorge-rembourres">rembourrés</A>.</p></>,
  "soutiens-gorge-rembourres": (l) => <>
    <h2>Ranger une coque</h2>
    <p>Posez-la à plat, sans retourner un bonnet dans l’autre : la mousse garderait le pli. Le fabricant de <Cite l={l} n="Nénuphar" /> l’écrit noir sur blanc.</p>
    <h2>Lisse ou en dentelle</h2>
    <p><Cite l={l} n="Nénuphar" /> est le seul entièrement lisse et sans couture. Les autres portent de la dentelle, sur toute la coque ou en partie : <Liste l={l.filter((m) => m.nom !== "Nénuphar")} />. Une coque a sa forme à elle ; si votre poitrine ne la remplit pas en haut, un <A h="/soutiens-gorge-mousse-fine">bonnet à mousse fine</A> suit mieux. <A h={MOULE}>Moulé, mousse ou souple</A> : la comparaison complète est là.</p>
    <p>Un seul rembourré dépasse le bonnet I : <Liste l={enBonnet(l, "J")} />, jusqu’au <A h="/bonnet-k">K</A>.</p></>,
  "soutiens-gorge-noirs": (l) => <>
    <h2>Par lequel commencer ?</h2>
    <p><Cite l={l} n="Chêne" /> couvre le plus grand nombre de tailles, du F au M. <Cite l={l} n="Galet" /> convient si vous n’aimez pas la dentelle. <Cite l={l} n="Amande" />, <Cite l={l} n="Anémone" /> et <Cite l={l} n="Roseau" /> existent en noir <A h="/sans-armature">sans armature</A>.</p>
    <h2>Un noir n’en vaut pas un autre</h2>
    <p>Mat et sobre : <Liste l={de(l, "Chêne", "Houx")} />. Avec un détail doré : <Cite l={l} n="Cyprès" />. Graphique : <Liste l={de(l, "Chevron", "Laurier", "Mélèze")} />. À doubles bretelles : <Cite l={l} n="Genêt" />. Pour comparer les motifs de près, filtrez par type, ou passez par le rayon <A h="/dentelle">dentelle</A>. Un premier achat ? Les noirs les moins chers sont dans <A h="/moins-de-60-euros">moins de 60 €</A>.</p></>,
  "soutiens-gorge-blancs": (l) => <>
    <h2>Blanc ou écru ?</h2>
    <p>Le nom de la couleur est celui du fabricant. L’écru tire légèrement vers le jaune : regardez les photos de <Liste l={de(l, "Sapin", "Jasmin", "Camélia")} />. Les autres sont annoncés blancs.</p>
    <h2>Sous un vêtement blanc</h2>
    <p>Un ton proche de votre peau se voit souvent moins qu’un blanc : voyez le rayon <A h="/soutiens-gorge-chair">chair</A>. Si vous tenez au blanc, choisissez une surface unie, sans relief. <Cite l={l} n="Olivier" /> a le plus de tailles en blanc, {l.find((m) => m.nom === "Olivier")?.couleurs.find((c) => c.nom === "Blanc")?.tailles.length ?? 0}. <Cite l={l} n="Edelweiss" /> et <Cite l={l} n="Jasmin" /> sont doublés de <A h="/coton">coton</A>. <Cite l={l} n="Perle" />, en blanc, ne reste qu’en 80 et 85 : c’est un modèle pour <A h="/petit-dos-grand-bonnet">petit dos</A>.</p></>,
  "soutiens-gorge-chair": (l) => <>
    <h2>Chair, un nom pour plusieurs teintes</h2>
    <p>Les fabricants donnent ce nom à des teintes claires, rosées ou dorées. <Cite l={l} n="Noisetier" /> existe aussi en noisette, plus soutenu. Comparez les photos entre elles : l’écran modifie toujours un peu la couleur, et votre peau reste le meilleur repère.</p>
    <h2>Le plus discret sous un vêtement</h2>
    <p>Sans couture : <Cite l={l} n="Nénuphar" />, une <A h="/soutiens-gorge-rembourres">coque moulée</A>. Tout uni : <Liste l={de(l, "Amande", "Sable", "Saule")} />. Avec un petit motif serré : <Cite l={l} n="Trèfle" />. À l’inverse, une broderie comme celle d’<Cite l={l} n="Aubépine" /> se devine sous un tissu fin en haut du décolleté, pas en bas. Au-delà du J, <Cite l={l} n="Tilleul" /> a la gamme la plus large. Et si vous alternez deux tons, <Cite l={l} n="Bouleau" /> mêle le chair et le noir sur le même bonnet.</p></>,
  "soutiens-gorge-couleur": (l) => <>
    <h2>Les tailles les plus larges en couleur</h2>
    <p><Cite l={l} n="Émeraude" /> en vert sapin, <Cite l={l} n="Myrtille" /> en bleu marine et <Cite l={l} n="Hortensia" /> en gris bleuté vont jusqu’au bonnet M. <Cite l={l} n="Dahlia" />, en fuchsia, aussi, mais avec des trous dans la gamme : vérifiez votre taille avant de vous attacher à la couleur.</p>
    <h2>Une seule fois, ou tous les jours ?</h2>
    <p>Un bleu marine ou un vert sapin se portent comme un noir. Les tons poudrés, <Liste l={de(l, "Pivoine", "Muguet", "Pétale")} />, passent sous un chemisier clair mieux que les teintes franches. Si vous cherchez l’inverse, un ton qui disparaisse, c’est au rayon <A h="/soutiens-gorge-chair">chair</A>. Vous pouvez aussi rester dans le <A h="/soutiens-gorge-noirs">noir</A>, où le choix est le plus grand.</p></>,
  "bonnet-f": (l) => <>
    <h2>Bonnet F, c’est quoi au juste ?</h2>
    <p>Un F correspond à 22 à 24 cm de plus que la base du tour de dos. Cette base est le dos français moins 15 : 75 cm pour un 90. Un 90F, c’est donc 97 à 99 cm à l’endroit le plus fort. Dans une marque anglaise, cette taille s’écrit en général 34E ; dans une marque américaine, 34DDD. <A h={CONVERSION}>Le tableau complet est ici</A>.</p>
    <h2>Le bonnet où tout reste possible</h2>
    <p>Tous nos modèles existent en F : <Trois l={l} />. Avec le <A h="/bonnet-g">G</A>, c’est la seule lettre que nous proposons dans tous les tours de dos, du 80 au 120. Profitez-en pour choisir par forme plutôt que par défaut, puis vérifiez que <A h={BAILLE}>le bonnet ne bâille pas</A>.</p></>,
  "bonnet-g": (l) => <>
    <h2>Un 90G en centimètres</h2>
    <p>73 à 77 cm sous la poitrine, 99 à 101 cm à l’endroit le plus fort. L’écart avec la base du dos est de 24 à 26 cm, un cran de 2 cm au-dessus du <A h="/bonnet-f">F</A>. Attention à la lettre étrangère : le G français s’écrit F en taille anglaise et G en taille américaine, <A h={CONVERSION}>explications et exemples</A>.</p>
    <h2>Toutes les tailles n’offrent pas le même choix</h2>
    <p>{en(l, "90G")} modèles en 90G, {en(l, "95G")} en 95G, {en(l, "100G")} en 100G, mais {en(l, "115G")} en 115G et {en(l, "120G")} en 120G. Les trois modèles <A h="/sans-armature">sans armature</A> existent tous en G. Si votre bande remonte, ne changez pas seulement de dos : un 90G trop large se remplace plutôt par un <A h="/bonnet-h">85H ou un 85I</A>.</p></>,
  "bonnet-h": (l) => <>
    <h2>Le H, entre deux systèmes</h2>
    <p>Chez nous, un H correspond à 26 à 28 cm d’écart : 101 à 103 cm de tour de poitrine en 90. Sur une étiquette anglaise, cherchez plutôt FF, car le H anglais est trois crans plus grand. La confusion est facile entre deux marques : <A h={CONVERSION}>la conversion la règle</A>.</p>
    <h2>Le dernier bonnet avec toutes les formes en nombre</h2>
    <p><Trois l={l} /> : c’est encore équilibré. À partir du H, les tours de dos 115 se font rares et le 120 n’est plus disponible. En 115H, il reste {en(l, "115H")} modèles. Pour les autres <A h="/dos-105-a-120">grands tours de dos</A>, tout est réuni sur une page. Les rembourrés deviennent rares dès la lettre suivante, le <A h="/bonnet-i">I</A>.</p></>,
  "bonnet-i": (l) => <>
    <h2>Un I ou un H plus grand ?</h2>
    <p>Les marques anglaises n’ont pas de bonnet I : elles passent du HH au J. Nos fabricants, eux, l’utilisent : le I vaut 28 à 30 cm d’écart, soit 103 à 105 cm de tour de poitrine en 90. Si votre marque saute cette lettre, comparez les centimètres, pas l’alphabet. Un I français s’écrit G en taille anglaise.</p>
    <h2>Ce qui reste en I</h2>
    <p><Trois l={l} />. Vous trouverez encore du <A h="/sans-armature">sans armature</A>, <Liste l={sans(l)} />. Du côté des rembourrés : <Liste l={l.filter((m) => m.coque === "moulee")} />. Votre taille tombe entre deux lettres ? Regardez aussi le <A h="/bonnet-h">H</A> et le <A h="/bonnet-j">J</A> : 2 cm les séparent, à peine l’écart entre deux prises de mesure. En petit dos, <Liste l={de(l, "Chêne", "Émeraude", "Tilleul", "Hortensia")} /> existent en 80I et en 85I ; pour un 110I, il reste {en(l, "110I")} modèles, dont <Liste l={de(l, "Cyprès", "Muguet")} />.</p></>,
  "bonnet-j": (l) => <>
    <h2>La dernière lettre sans armature</h2>
    <p>En J, <Liste l={sans(l)} /> n’ont aucun fil métallique. Ensuite, ce choix n’existe plus chez nous. <Cite l={l} n="Amande" /> couvre le J du 85 au 100, <Cite l={l} n="Roseau" /> du 80 au 90.</p>
    <h2>30 à 32 cm d’écart</h2>
    <p>C’est 105 à 107 cm de tour de poitrine en 90J, 115 à 117 cm en 100J. Les Anglais écrivent GG, les Américains J. Côté formes : <Trois l={l} />. Un bonnet de cette profondeur se juge debout, puis assise : la poitrine doit rester entière dans le bonnet, sans pli ni débordement. Si ce n’est pas le cas, essayez le <A h="/bonnet-i">I</A> ou le <A h="/bonnet-k">K</A> avec <A h={BAILLE}>les bons signes en tête</A>.</p></>,
  "bonnet-k": (l) => <>
    <h2>Trois solutions pour un K</h2>
    <p>Souple, avec {type(l, "souple")} modèles. À mousse fine, avec <Liste l={l.filter((m) => m.coque === "mousse")} />. Rembourré, avec <Liste l={l.filter((m) => m.coque === "moulee")} /> seulement. Les tours de dos vont du 80 au 105.</p>
    <h2>Comparer avec une marque anglaise</h2>
    <p>Un K français correspond en général à un H anglais. Si vous portiez un 34H d’une marque britannique, commencez par un 90K : 107 à 109 cm de tour de poitrine, 73 à 77 cm dessous. <A h={CONVERSION}>Le convertisseur</A> donne les autres tailles. Une remarque de vocabulaire : certaines boutiques appellent « grandes tailles » les grands dos seulement. Ici, un <A h="/petit-dos-grand-bonnet">80K ou un 85K</A> se trouve aussi. Et si le K déborde, le <A h="/bonnet-l">L</A> existe.</p></>,
  "bonnet-l": (l) => <>
    <h2>Une lettre rare, sans équivalent officiel</h2>
    <p>Le fabricant ne donne pas l’équivalent français du L. Nous appliquons la même règle qu’aux autres bonnets, et ses centimètres la confirment : 34 à 36 cm d’écart, soit 109 à 111 cm en 90L. Vérifiez vos deux mesures avant de choisir.</p>
    <h2>Les {l.length} modèles en L</h2>
    <p>Souples : <Liste l={l.filter((m) => m.coque === "souple")} />. À mousse fine : <Liste l={l.filter((m) => m.coque === "mousse")} />. Le L s’arrête au tour de dos 100. Vous êtes à la limite ? Le <A h="/bonnet-k">K</A> offre presque le double de choix, et le <A h="/bonnet-m">M</A> prend le relais 2 cm plus loin. Pour comprendre pourquoi les coques disparaissent à ces tailles, lisez <A h={MOULE}>moulé, mousse ou souple</A>.</p></>,
  "bonnet-m": (l) => <>
    <h2>Le plus grand bonnet de la boutique</h2>
    <p>Au-delà du M, nous n’avons pas de modèle à vous proposer. Comme pour le L, l’équivalence française est la nôtre : 36 à 38 cm d’écart, 111 à 113 cm de tour de poitrine en 90M. Vérifiez vos centimètres dans le tableau avant de commander.</p>
    <h2>Noir, chair, ou enfin de la couleur</h2>
    <p>En M, vous n’êtes pas condamnée au beige : <Liste l={de(l, "Émeraude", "Myrtille", "Hortensia", "Dahlia", "Châtaigne")} /> existent en vert, en bleu, en gris bleuté, en fuchsia et en brun. En noir, <Liste l={de(l, "Chêne", "Houx", "Olivier")} />. Le M existe du 80 au 95 ; en 100, le <A h="/bonnet-l">bonnet L</A> est le plus grand. Un 36J anglais correspond en général à un 95M : <A h={CONVERSION}>voir la conversion</A>.</p></>,
  "petit-dos-grand-bonnet": (l, tout) => <>
    <h2>Une bande qui remonte dans le dos ?</h2>
    <p>C’est souvent le signe d’un tour de dos trop grand. En descendant d’un tour de dos, montez d’une lettre si le bonnet vous allait déjà, de deux ou trois si vous partez de vos centimètres : le 90G va de 99 à 101 cm de tour de poitrine, le 85I de 98 à 100. <A h={REMONTE}>Le détail, taille par taille, est ici</A>.</p>
    <h2>80 ou 85 : pas le même choix</h2>
    <p>{enDos(tout, "85").length} modèles existent en 85, {enDos(tout, "80").length} seulement en 80. Les plus complets dans ces deux dos : <Liste l={de(l, "Émeraude", "Hortensia", "Chêne", "Tilleul")} />. <Cite l={l} n="Réglisse" /> n’existe qu’en petits dos, du 80 au 90. Et si vous montez dans l’alphabet, continuez par le <A h="/bonnet-k">bonnet K</A> ou le <A h="/bonnet-l">L</A>.</p></>,
  "dos-105-a-120": (l, tout) => <>
    <h2>Des bretelles et des agrafes plus larges</h2>
    <p>Sur plusieurs modèles, les bretelles s’élargissent et l’agrafe passe de deux à trois rangs dans les grandes tailles. C’est écrit dans le détail de chaque fiche. Si vous voulez de la largeur à coup sûr, partez du rayon <A h="/bretelles-larges">bretelles larges</A>.</p>
    <h2>Combien de modèles à votre tour de dos ?</h2>
    <p>{enDos(tout, "105").length} en 105, {enDos(tout, "110").length} en 110, {enDos(tout, "115").length} en 115, {enDos(tout, "120").length} en 120 : <Liste l={enDos(tout, "120")} />. Sans armature, <Cite l={l} n="Amande" /> va jusqu’au 115 et <Cite l={l} n="Anémone" /> jusqu’au 110. <Cite l={l} n="Églantine" /> se ferme devant, en 105, 110, 115 et 120. Au-dessus du <A h="/bonnet-h">H</A>, le 115 et le 120 n’existent plus chez nous.</p></>,
  dentelle: (l) => <>
    <h2>Où est la dentelle ?</h2>
    <p>En bord de décolleté, au-dessus d’un bas lisse : <Liste l={de(l, "Sapin", "Tilleul", "Chêne", "Noisetier")} />. En bas, avec un haut en voile : <Liste l={de(l, "Fougère", "Ardoise", "Liseron")} />. Sur tout le bonnet : <Liste l={de(l, "Pétale", "Bruyère", "Châtaigne")} />. Jusque sur la bretelle : <Liste l={de(l, "Ronce", "Camélia")} />.</p>
    <h2>Est-ce qu’elle se voit, est-ce qu’elle gratte ?</h2>
    <p>Une dentelle en haut se devine sous une maille fine ; posée en bas, sous un pull, elle marque moins le décolleté mais dessine le bonnet. Pour la peau, regardez ce qu’il y a derrière : un voile fin chez <Cite l={l} n="Sapin" />, du <A h="/coton">coton</A> chez <Liste l={de(l, "Bruyère", "Mûrier", "Jasmin")} />. Une dentelle extensible, comme celle de <Cite l={l} n="Noisetier" />, s’adapte mieux qu’une dentelle fixe. Vous préférez l’uni ? Prenez <A h="/soutiens-gorge">tous les modèles</A> et cherchez « lisse ».</p></>,
  "bretelles-larges": (l, tout) => <>
    <h2>Larges, ou larges à partir d’une certaine taille ?</h2>
    <p>Les {l.length} modèles de ce rayon ont des bretelles annoncées larges dans toutes les tailles. D’autres s’élargissent avec la taille : <Liste l={tout.filter((m) => /largeur|grandes tailles$/i.test(info(m, "Bretelles")) && !l.includes(m)).slice(0, 7)} />. Leur fiche le dit.</p>
    <h2>Simples, doublées ou décorées</h2>
    <p>Doublées de mousse : <Liste l={de(l, "Olivier", "Dahlia", "Roseau")} />. Sans fil métallique en plus : <Liste l={sans(l)} />, du rayon <A h="/sans-armature">sans armature</A>. En dentelle : <Cite l={l} n="Camélia" />. Quand le fabricant le précise, ces bretelles ne se retirent pas. Une bretelle large ne rattrape pas une bande trop lâche : si vous devez la serrer à fond, <A h={REMONTE}>c’est le tour de dos qu’il faut revoir</A>. Pour un <A h="/dos-105-a-120">dos 105 et plus</A>, <Liste l={l.filter((m) => taillesDe(m).some((t) => t.startsWith("120")))} /> vont jusqu’au 120.</p></>,
  coton: (l) => <>
    <h2>Combien de coton, vraiment ?</h2>
    <p>Dans la matière : {[...l].filter((m) => fibre(m, "coton") >= 18).sort((a, b) => fibre(b, "coton") - fibre(a, "coton")).map((m, i, t) => <span key={m.id}>{i ? (i === t.length - 1 ? " et " : ", ") : ""}<F m={m} />, {fibre(m, "coton")} %</span>)}. Le reste est surtout du polyamide, et de l’élasthanne pour la tenue. Camélia change de composition selon la couleur : nous donnons ici la part la plus haute.</p>
    <h2>Le coton là où il touche la peau</h2>
    <p>D’autres modèles en contiennent peu, mais le placent à l’intérieur du bonnet : <Liste l={l.filter((m) => fibre(m, "coton") < 18)} />. Si c’est le contact que vous cherchez, regardez cette doublure avant le pourcentage. Aucun de nos soutiens-gorge n’est en coton pur : nous ne l’écrivons donc nulle part. Sans fil métallique et avec du coton, il y a <Cite l={l} n="Amande" />, au rayon <A h="/sans-armature">sans armature</A>. La plupart des autres ont une <A h="/soutiens-gorge-mousse-fine">mousse fine</A>.</p></>,
  "moins-de-60-euros": (l, tout) => <>
    <h2>Ce que vous payez en tout</h2>
    <p>De {eur(Math.min(...l.map((m) => m.prix)))} à {eur(Math.max(...l.map((m) => m.prix)))} le soutien-gorge, plus 6,90 € de livraison si vous n’en prenez qu’un. À partir de deux, <A h="/livraison-retours">la livraison est offerte</A>. Le retour, lui, reste à vos frais : mesurez-vous avant, <A h="/guide-des-tailles">le guide prend deux minutes</A>.</p>
    <h2>Moins cher, donc moins bien ?</h2>
    <p>La différence se voit surtout dans la gamme de tailles et le travail du bonnet. Ici, la plupart s’arrêtent au H ; seuls <Liste l={enBonnet(l, "J")} /> vont jusqu’au J. Pour refaire une base en plusieurs couleurs : <Liste l={l.filter((m) => m.couleurs.length > 1)} />. Au-delà du <A h="/bonnet-j">J</A>, nos prix commencent à {eur(Math.min(...enBonnet(tout, "K").map((m) => m.prix)))}. Vous cherchez du noir ? <Liste l={de(l, "Galet", "Ardoise")} />, puis tout le rayon <A h="/soutiens-gorge-noirs">noir</A>.</p></>,
};

export const Texte = ({ slug, liste, tout }: { slug: string; liste: Modele[]; tout: Modele[] }) => <>{TEXTES[slug]?.(liste, tout)}</>;

/** « 80 à 120 », « F à M » */
const suite = (t: string[]) => (t.length > 1 ? `${t[0]} à ${t[t.length - 1]}` : t[0]);
/** Le rayon en chiffres, calculé en direct. */
export function Chiffres({ liste }: { liste: Modele[] }) {
  const t = new Set(liste.flatMap(taillesDe)), p = liste.map((m) => m.prix), [a, b] = [Math.min(...p), Math.max(...p)];
  const dos = DOS.filter((d) => [...t].some((x) => x.slice(0, -1) === d)), bon = BONNETS.filter((x) => [...t].some((y) => y.endsWith(x)));
  const cm = [...t].map((x) => poitrine(x.slice(0, -1), x.slice(-1))), s = sans(liste).length;
  const top = [...t].map((x) => [x, en(liste, x)] as [string, number]).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], "fr", { numeric: true })).slice(0, 3);
  return (
    <div><h2>Ce rayon en chiffres</h2>
      <dl className="infos">
        <div><dt>Modèles</dt><dd>{liste.length}</dd></div>
        <div><dt>Prix</dt><dd>{a === b ? eur(a) : `${eur(a)} à ${eur(b)}`}</dd></div>
        <div><dt>Tailles</dt><dd>{t.size}, dos {suite(dos)}, bonnets {suite(bon)}</dd></div>
        <div><dt>Poitrine</dt><dd>{Math.min(...cm.map((x) => x[0]))} à {Math.max(...cm.map((x) => x[1]))} cm</dd></div>
        <div><dt>Le plus de choix</dt><dd>{top.map(([x, n]) => `${x} (${n})`).join(", ")}</dd></div>
        <div><dt>Armature</dt><dd>{s ? `${modeles(s)} sans` : "Aucun modèle annoncé sans"}</dd></div>
      </dl>
      <p className="tableau__note">D’après les fabricants. <a href="/guide-des-tailles">Se mesurer</a></p></div>
  );
}
