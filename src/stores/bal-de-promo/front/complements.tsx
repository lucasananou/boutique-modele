import type { ReactNode } from "react";
import { bornes, epauleSol, euros, longueurEpaule, mesure, type Robe } from "./catalog";

/* Textes sous la grille des rayons. Les nombres sont calculés sur les robes en vente au moment de l'affichage. */

const A = ({ h, children }: { h: string; children: ReactNode }) => <a href={h}>{children}</a>;
const cm = (n: number) => `${n} cm`;
const NOMBRES = ["aucun", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
export const nb = (n: number, mot = "modèle") => `${NOMBRES[n] ?? n} ${mot}${n > 1 ? "s" : ""}`;
const Maj = (s: string) => s[0].toUpperCase() + s.slice(1);
const F = ({ r }: { r: Robe }) => <a href={`/produit/${r.slug}`}>{r.nom}</a>;
type P = { l: Robe[] };
/** Lien vers une robe citée, seulement si elle est encore en vente. */
export const Cite = ({ l, n }: P & { n: string }) => { const r = l.find((x) => x.nom === n); return r ? <F r={r} /> : <>{n}</>; };
/** Énumération de robes : « A, B et C ». */
export const Liste = ({ l }: P) => <>{l.map((r, i) => <span key={r.id}>{i ? (i === l.length - 1 ? " et " : ", ") : ""}<F r={r} /></span>)}</>;
const teinte = (l: Robe[], m: RegExp) => l.filter((r) => r.couleurs.some((c) => m.test(c.nom)));
const seule = (l: Robe[], slug: string) => l.filter((r) => r.rayon === slug);

type Texte = (l: Robe[], tout: Robe[]) => ReactNode;
const TEXTES: Record<string, Texte> = {
  robes: (l) => { const L = bornes(seule(l, "robes-longues"), longueurEpaule)!; return <>
    <h2>Par quoi commencer ?</h2>
    <p>Par la taille, si tu veux éviter les déceptions : toutes les robes n’existent pas du XS au 5XL. Puis par la longueur. Les <A h="/robes-longues">longues</A> vont de {cm(L.min)} à {cm(L.max)} en M, les <A h="/robes-midi">midi</A> s’arrêtent sous le genou, les <A h="/robes-courtes">courtes</A> au-dessus ou autour.</p>
    <h2>Chercher par style</h2>
    <p>Tu veux briller ? Va voir les <A h="/robes-a-paillettes">paillettes</A> ou le <A h="/robes-en-satin">satin</A>. Tu rêves de volume ? Les <A h="/jupes-amples">robes de princesse et jupes amples</A>. Pour couvrir les bras, il y a les <A h="/robes-manches-longues">manches longues</A>. Et pour le budget, les <A h="/robes-moins-de-100-euros">robes à moins de 100 €</A> ou, côté tailles, le rayon <A h="/robes-grandes-tailles">du 3XL au 5XL</A>.</p>
    <p>Tu pars plutôt d’une teinte ? Tout est rangé <A h="/couleurs">par couleur</A>. Et si tu ne sais pas encore quoi porter, commence par nos <A h="/conseils">conseils pour s’habiller</A>, dont un guide pour <A h="/conseils/robe-bal-de-promo-3e">choisir sa robe en 3e</A>.</p></>; },
  "robes-longues": (l) => { const L = bornes(l, longueurEpaule)!, s = Math.round(epauleSol(165)); return <>
    <h2>Trop longue, c’est normal</h2>
    <p>En taille M, nos robes mesurées depuis l’épaule font de {cm(L.min)} (<F r={L.rmin} />) à {cm(L.max)} (<F r={L.rmax} />). Or, pour une fille de 1 m 65, il y a en moyenne {cm(s)} entre le haut de l’épaule et le sol. L’ourlet fait donc partie du projet, pas des imprévus. Décide d’abord <A h="/conseils/chaussures-robe-longue">quelles chaussures porter avec ta robe longue</A> : c’est leur hauteur qui fixe l’ourlet.</p>
    <h2>Avec ou sans fente ?</h2>
    <p>Presque toutes s’ouvrent sur une jambe ou devant, ce qui aide à marcher. Trois font exception : <Liste l={l.filter((r) => ["Pivoine", "Première neige", "Polaire"].includes(r.nom))} />. Si tu veux de l’ampleur, regarde les <A h="/jupes-amples">jupes amples</A> ; si tu veux une ligne lisse, le <A h="/robes-en-satin">satin</A>.</p>
    <p>Tu hésites à gérer du tissu toute la soirée ? Les <A h="/robes-midi">robes midi</A> sont aussi habillées et ne touchent pas le sol.</p></>; },
  "robes-midi": (l) => { const L = bornes(l, longueurEpaule)!; return <>
    <h2>Midi, mi-longue : où s’arrête-t-elle ?</h2>
    <p>Entre le dessous du genou et la cheville. Parmi celles mesurées depuis l’épaule, la plus courte est <F r={L.rmin} />, {cm(L.min)} en M, et la plus longue <F r={L.rmax} />, {cm(L.max)}. <Cite l={l} n="Chantilly" /> et <Cite l={l} n="Cerise noire" /> affichent 88 cm, mais mesurés sous le bras : elles arrivent bien sous le genou.</p>
    <h2>Pourquoi la choisir pour un bal ?</h2>
    <p>Pas d’ourlet à prévoir dans la plupart des cas, pas de tissu à tenir dans l’escalier, et tu peux passer aux chaussures plates en cours de soirée sans rien changer. Pour tourner, prends une jupe évasée comme <Cite l={l} n="Coquelicot" /> ; pour un dîner, une coupe droite comme <Cite l={l} n="Miroir" /> ou <Cite l={l} n="Paquet-surprise" />.</p>
    <p>Plus court ? Voici les <A h="/robes-courtes">robes courtes</A>. Plus solennel ? Les <A h="/robes-longues">longues</A>. Deux modèles d’ici sont sans bretelles : lis <A h="/conseils/robe-bustier-qui-tient">comment faire tenir une robe bustier</A>.</p></>; },
  "robes-courtes": (l) => { const L = bornes(l, longueurEpaule)!; return <>
    <h2>Courte, mais de combien ?</h2>
    <p>Le mot cache de vraies différences. Mesurées depuis l’épaule, nos robes courtes vont de {cm(L.min)} (<F r={L.rmin} />) à {cm(L.max)} (<F r={L.rmax} />) en M. Le plus sûr : mesure à plat une robe que tu portes déjà et avec laquelle tu t’assieds sans y penser, puis compare.</p>
    <h2>Patineuse, droite ou à volants</h2>
    <p>La patineuse s’évase à la taille et tourne : <Liste l={l.filter((r) => ["Guimauve", "Étoile", "Virevolte"].includes(r.nom))} />. La droite est plus calme : <Cite l={l} n="Meringue" />, <Cite l={l} n="Champagne rosé" />. Les volants donnent du volume sans jupon : <Cite l={l} n="Macaron" />.</p>
    <p>C’est souvent le choix le plus simple pour un <A h="/conseils/robe-bal-de-promo-3e">bal de fin de 3e</A>. Pour couvrir les bras, croise avec les <A h="/robes-manches-longues">manches longues</A> ; pour couvrir le genou, passe aux <A h="/robes-midi">midi</A>.</p></>; },
  "jupes-amples": (l) => <>
    <h2>L’effet princesse, du plus fort au plus léger</h2>
    <p>Le plus de volume : <Cite l={l} n="Première neige" />, dont la jupe est soutenue par un tulle rigide, puis <Cite l={l} n="Pivoine" />, à plusieurs étages. <Cite l={l} n="Minuit" /> joue la quantité de satin, avec deux poches cachées. <Cite l={l} n="Slow" /> et <Cite l={l} n="Mélodie" /> restent fluides : de l’ampleur, sans gonfler.</p>
    <h2>Avant de choisir du tulle</h2>
    <p>Pense au trajet : une jupe à étages prend une place entière dans la voiture. Pense aussi au colis, le tulle arrive plié et <A h="/conseils/defroisser-robe-satin-tulle">se défroisse à la vapeur, jamais au fer chaud</A>. Le soir même, une jupe ample se tient à deux mains dans l’escalier.</p>
    <p>{Maj(nb(seule(l, "robes-courtes").length))} de ce rayon sont courts et tournent tout aussi bien. Tu peux aussi filtrer les <A h="/robes-longues">robes longues</A> ou regarder le <A h="/robes-en-satin">satin</A>.</p></>,
  "robes-a-paillettes": (l) => <>
    <h2>Trois niveaux de brillance</h2>
    <p><b>Partout :</b> <Cite l={l} n="Boule à facettes" />, <Cite l={l} n="Champagne rosé" /> et <Cite l={l} n="Polaire" /> sont couvertes de sequins. <b>Sur les manches :</b> <Cite l={l} n="Étincelle" />, <Cite l={l} n="Cinéma" />, <Cite l={l} n="Lucioles" />, <Cite l={l} n="Disco" /> et <Cite l={l} n="Prisme" />, avec un corps uni. <b>Dans le tissu :</b> <Cite l={l} n="Paillette" />, <Cite l={l} n="Nuit prune" />, <Cite l={l} n="Tapis rouge" />, qui scintillent sans sequins visibles.</p>
    <h2>Noir pailleté ou rose pailleté ?</h2>
    <p>En noir : <Liste l={teinte(l, /^Noir/)} />. En rose : <Liste l={teinte(l, /^(Rose|Fuchsia)/)} />. Sous un éclairage de fête, une robe à sequins renvoie la lumière par points ; un <A h="/robes-en-satin">satin</A>, par grandes surfaces.</p>
    <p>Ne pose jamais un fer sur des sequins : notre guide pour <A h="/conseils/defroisser-robe-satin-tulle">défroisser une robe</A> dit quoi faire à la place. Si tu veux surtout les bras couverts, va aux <A h="/robes-manches-longues">manches longues</A>.</p></>,
  "robes-en-satin": (l) => <>
    <h2>Satin fluide ou satin qui se tient</h2>
    <p><Cite l={l} n="Satine" /> suit la ligne du corps et demande une taille juste. <Cite l={l} n="Clair de lune" />, <Cite l={l} n="Marquise" /> et <Cite l={l} n="Minuit" /> ont une jupe ample. <Cite l={l} n="Camélia" /> et <Cite l={l} n="Pop" />, sans bretelles, sont décorées d’une grande fleur drapée : la première est longue, la seconde courte.</p>
    <h2>Du polyester, pas de la soie</h2>
    <p>Satin est le nom d’un tissage, pas d’une fibre. Quand le fabricant donne la composition, c’est du polyester avec un peu d’élasthanne. Il se lave et se défroisse donc comme un synthétique : <A h="/conseils/defroisser-robe-satin-tulle">vapeur et chaleur basse</A>, en suivant l’étiquette. Une goutte d’eau peut laisser une auréole : tamponne, ne frotte pas.</p>
    <p>Pour la couleur, le satin fonctionne bien en teinte profonde : <A h="/couleur/bordeaux">bordeaux</A>, <A h="/couleur/vert">vert émeraude ou sapin</A>. Tu préfères un tissu scintillant ? Voici les <A h="/robes-a-paillettes">paillettes</A>, et ici les <A h="/jupes-amples">jupes amples</A>.</p></>,
  "robes-manches-longues": (l) => <>
    <h2>Une manche ou deux ?</h2>
    <p>Trois robes ont deux manches longues, transparentes et piquées de sequins : <Liste l={l.filter((r) => ["Étincelle", "Cinéma", "Lucioles"].includes(r.nom))} />, en longue, midi et courte. Les autres n’en ont qu’une, avec l’épaule opposée nue : <Liste l={l.filter((r) => !["Étincelle", "Cinéma", "Lucioles"].includes(r.nom))} />.</p>
    <h2>Est-ce que ça tient chaud ?</h2>
    <p>Pas vraiment. Une manche transparente habille le bras, elle n’isole pas. Pour un bal en plein hiver ou un retour tard dans la nuit, prévois une veste courte ou une grande étole, et vérifie qu’elle passe par-dessus la fleur ou le volant d’épaule.</p>
    <p>Le fabricant ne donne pas le tour de bras : lève et plie le coude dès l’essayage. À voir aussi, les <A h="/robes-a-paillettes">robes à paillettes</A> et les <A h="/robes-longues">robes longues</A>.</p></>,
  "robes-grandes-tailles": (l) => { const P4 = bornes(l, (r) => mesure(r, "3XL", "poitrine"))!, c5 = l.filter((r) => r.tailles.includes("5XL")), c4 = l.filter((r) => r.tailles.includes("4XL")); return <>
    <h2>Jusqu’où vont les tailles ?</h2>
    <p>{Maj(nb(l.length))} montent au moins au 3XL, {nb(c4.length)} au 4XL et {c5.length === 1 ? "un seul" : nb(c5.length)} au 5XL : <Liste l={c5} />, 122 cm de poitrine. En 3XL, le tour de poitrine du vêtement va de {cm(P4.min)} (<F r={P4.rmin} />) à {cm(P4.max)} (<F r={P4.rmax} />). Prends ton mètre, <A h="/guide-des-tailles">suis le guide</A> et compare aux centimètres.</p>
    <h2>Toutes les couleurs ne suivent pas</h2>
    <p>Une robe peut exister en 4XL dans une teinte et s’arrêter avant dans une autre. Filtre par taille juste au-dessus : la photo affichée est celle d’une couleur disponible dans ta taille. <Cite l={l} n="Marquise" /> est la plus complète, avec ses cinq couleurs en 3XL.</p>
    <p>Pour affiner, regarde les <A h="/jupes-amples">jupes amples</A>, les <A h="/robes-en-satin">robes en satin</A> ou les <A h="/robes-manches-longues">manches longues</A>.</p></>; },
  "robes-moins-de-100-euros": (l) => { const p = bornes(l, (r) => r.prix)!; return <>
    <h2>Ce que tu paies vraiment</h2>
    <p>De {euros(p.min)} à {euros(p.max)}, livraison comprise. Garde un peu de marge pour deux choses : l’ourlet d’une robe longue, à faire chiffrer avant, et le retour, à ta charge si tu changes d’avis. {Maj(nb(seule(l, "robes-longues").length))} sont longs, {seule(l, "robes-courtes").length} sont courts : les courts évitent souvent la retouche.</p>
    <h2>Moins chère, qu’est-ce qui change ?</h2>
    <p>Souvent le nombre de tailles ou de couleurs, pas le travail du modèle. <Cite l={l} n="Flamant" /> et <Cite l={l} n="Opéra" /> sont doublées, <Cite l={l} n="Première neige" /> a un vrai jupon de tulle. Vérifie donc en premier que ta taille est là.</p>
    <p>L’autre façon de dépenser moins, c’est de remettre la robe : une <A h="/robes-courtes">robe courte</A> unie ressert plus facilement qu’une robe de princesse, et une <A h="/robes-midi">robe midi</A> encore plus. Pour un bal de collège, lis <A h="/conseils/robe-bal-de-promo-3e">notre guide de la robe de 3e</A>. Tous les prix sont dans <A h="/robes">toutes les robes</A>.</p></>; },
  noir: (l) => <>
    <h2>Longue, courte ou pailletée</h2>
    <p>En noir et en long : <Liste l={seule(teinte(l, /^Noir/), "robes-longues")} />. En court : <Liste l={seule(teinte(l, /^Noir/), "robes-courtes")} />. La seule couverte de sequins est <Cite l={l} n="Boule à facettes" /> ; les autres robes qui brillent sont au rayon <A h="/robes-a-paillettes">paillettes</A>.</p>
    <h2>Pour ne pas disparaître sur la photo</h2>
    <p>Sur un fond sombre, une robe noire mate se fond dans le décor. Choisis un détail qui accroche la lumière, une fleur, un laçage, un ruban, ou place-toi devant un mur clair. Presque aussi sombre, mais avec une vraie teinte : le <A h="/couleur/bordeaux">bordeaux</A> et le <A h="/couleur/bleu">bleu nuit</A>.</p></>,
  rouge: (l) => <>
    <h2>Rouge vif ou rouge profond ?</h2>
    <p>Les plus vifs : <Cite l={l} n="Opéra" />, <Cite l={l} n="Prisme" />, <Cite l={l} n="Coquelicot" />. Les plus sombres : <Cite l={l} n="Ondine" />, <Cite l={l} n="Virevolte" /> et surtout <Cite l={l} n="Satine" />, vendue en « rouge cerise », presque un bordeaux. Le mot « rouge » ne suffit pas, regarde la photo de la bonne couleur.</p>
    <h2>Avec quoi le porter ?</h2>
    <p>Un seul métal, doré ou argenté, et des chaussures simples. Si plusieurs amies viennent en rouge, joue sur la coupe : <A h="/robes-courtes">courte</A>, <A h="/robes-midi">midi</A> ou <A h="/robes-longues">longue</A>, vous n’aurez pas l’air en uniforme. Plus doux, il y a le <A h="/couleur/rose">rose</A> ; plus discret, le <A h="/couleur/bordeaux">bordeaux</A>.</p></>,
  bordeaux: (l) => <>
    <h2>Satin, manches ou tulle</h2>
    <p>En satin, le bordeaux garde du relief : <Liste l={l.filter((r) => ["Satine", "Clair de lune", "Marquise"].includes(r.nom))} />. Avec une manche ou deux : <Liste l={l.filter((r) => ["Opéra", "Rosalie", "Étincelle"].includes(r.nom))} />. En tulle court, <Cite l={l} n="Tutu" />, plus clair que les autres.</p>
    <h2>Une couleur qui ressert</h2>
    <p>C’est l’une des teintes les plus faciles à remettre après le bal, à Noël ou à un mariage. Un collant opaque, une veste courte et des bottines : la même robe courte change complètement de registre. En long, garde-la pour les grandes occasions. <Cite l={l} n="Cerise noire" />, la plus sombre, passe presque pour du noir. Pour hésiter en connaissance de cause, compare avec le <A h="/couleur/rouge">rouge</A> et le <A h="/couleur/chocolat">chocolat</A>, ou regarde toutes les <A h="/robes-en-satin">robes en satin</A>.</p></>,
  rose: (l) => <>
    <h2>Quatre roses très différents</h2>
    <p><b>Pâle :</b> <Cite l={l} n="Mirabelle" /> et <Cite l={l} n="Paquet-surprise" /> en rose poudré, <Cite l={l} n="Nœud-nœud" /> en rose dragée. <b>Vieux rose :</b> <Liste l={teinte(l, /^Vieux rose/)} />. <b>Framboise :</b> <Liste l={teinte(l, /^Framboise/)} />. <b>Fuchsia et rose vif :</b> <Liste l={teinte(l, /^(Fuchsia|Rose vif|Rose bonbon)/)} />.</p>
    <h2>Un rose pâle peut sembler blanc</h2>
    <p>Au flash, les teintes poudrées s’éclaircissent encore. Si tu veux qu’on voie le rose, prends une photo de la robe le soir, lumière allumée, dès que tu la reçois. Tu as 14 jours pour changer d’avis.</p>
    <p>Dans les mêmes tons : le <A h="/couleur/lilas">lilas</A> et le <A h="/couleur/rouge">rouge</A>. Pour une robe rose de princesse, va voir les <A h="/jupes-amples">jupes amples</A>.</p></>,
  lilas: (l) => <>
    <h2>Du pastel au violet franc</h2>
    <p>En lilas clair : <Liste l={teinte(l, /^Lilas/)} />. En violet : <Liste l={teinte(l, /^Violet/)} />, le second tirant vers le magenta. En prune : <Liste l={teinte(l, /^Prune/)} />, si sombres qu’il faut de la lumière pour voir la couleur.</p>
    <h2>Les tailles d’abord</h2>
    <p>C’est un petit rayon, et chaque teinte n’existe pas partout : filtre par taille avant de t’attacher à un modèle. Si rien ne va, les bleus lavande et ciel du rayon <A h="/couleur/bleu">bleu</A> donnent la même douceur, et le <A h="/couleur/rose">rose dragée</A> n’est pas loin.</p></>,
  bleu: (l) => <>
    <h2>Trouve ta nuance</h2>
    <p><b>Bleu ciel :</b> {teinte(l, /^Bleu ciel/).length} modèles, dont <Liste l={teinte(l, /^Bleu ciel/).slice(0, 4)} />. <b>Bleu roi :</b> <Liste l={teinte(l, /^Bleu roi/)} />. <b>Bleu marine :</b> <Liste l={teinte(l, /^Bleu marine/)} />. <b>Bleu nuit :</b> <Liste l={teinte(l, /^Bleu nuit/)} />. <b>Lavande :</b> <Liste l={teinte(l, /^Bleu lavande/)} />.</p>
    <h2>Marine ou nuit ?</h2>
    <p>Les deux sont très sombres. Le tissu fait la différence : le bleu nuit d’<Cite l={l} n="Étoile" /> a des reflets, le marine de <Cite l={l} n="Ruban bleu" /> est mat, en tulle. Si tu cherches une couleur qui se voit de loin, prends le bleu roi, électrique sous un spot.</p>
    <p>Entre bleu et vert, il existe du canard et de la menthe au rayon <A h="/couleur/vert">vert</A>. Plus doux, le <A h="/couleur/lilas">lilas</A>.</p></>,
  vert: (l) => <>
    <h2>Émeraude, sapin, sauge : qui fait quoi ?</h2>
    <p><b>Vert émeraude :</b> <Liste l={teinte(l, /^Vert émeraude/)} />. <b>Vert sapin et bouteille :</b> <Liste l={teinte(l, /^Vert (sapin|bouteille)/)} />. <b>Vert sauge :</b> <Liste l={teinte(l, /^Vert sauge/)} />. <b>Menthe, canard et eau :</b> <Liste l={teinte(l, /^Vert (menthe|canard|d.eau)/)} />.</p>
    <h2>Le même nom, pas la même couleur</h2>
    <p>L’émeraude de <Cite l={l} n="Paillette" /> tire vers le bleu, celui de <Cite l={l} n="Satine" /> est plus vert. Et le sauge de <Cite l={l} n="Paquet-surprise" /> est bien plus pâle que celui de <Cite l={l} n="Slow" />. Compare les photos entre elles avant de te fier au nom.</p>
    <p>Un vert profond va bien avec du doré. Tu hésites encore ? Regarde le <A h="/couleur/bleu">bleu</A>, ou les <A h="/robes-en-satin">robes en satin</A> où le vert ressort le mieux.</p></>,
  jaune: (l) => <>
    <h2>{Maj(nb(l.length, "robe"))}, deux jaunes</h2>
    <p>Le jaune pastel, très clair : <Liste l={teinte(l, /^Jaune pastel/)} />. Le jaune citron, plus franc : <Liste l={teinte(l, /^Jaune citron/)} />. {Maj(nb(seule(l, "robes-longues").length, "robe"))} longues et {nb(seule(l, "robes-midi").length)} midi.</p>
    <h2>Un essai à la lumière du jour</h2>
    <p>Un pastel se choisit de jour : c’est là qu’on voit si le tissu est assez dense et si la teinte te plaît. Pour les chaussures, le doré et le beige rosé passent mieux qu’un noir, trop dur à côté. Dans la même douceur, regarde le <A h="/couleur/blanc-et-champagne">champagne</A>, le <A h="/couleur/rose">rose dragée</A> ou le <A h="/couleur/bleu">bleu ciel</A>.</p></>,
  chocolat: (l) => <>
    <h2>Chocolat, moka ou taupe rosé</h2>
    <p>Le chocolat est presque noir sur <Cite l={l} n="Frou-frou" /> et <Cite l={l} n="Gala" />, plus chaud sur <Cite l={l} n="Balançoire" />. Le moka n’existe que sur <Cite l={l} n="Marquise" />. Le taupe rosé est bien plus clair : <Liste l={teinte(l, /^Taupe/)} />.</p>
    <h2>Comment le réveiller ?</h2>
    <p>Avec du doré, ou avec une matière qui brille : le satin de <Cite l={l} n="Minuit" /> fait plus soirée qu’un chocolat mat. Compare aussi avec le <A h="/couleur/bordeaux">bordeaux</A> et le <A h="/couleur/noir">noir</A>, deux autres teintes sombres, ou reste dans le doux avec le <A h="/couleur/blanc-et-champagne">champagne</A>.</p></>,
  "blanc-et-champagne": (l) => <>
    <h2>Blanc, champagne, doré : la liste</h2>
    <p><b>Blanc :</b> <Liste l={teinte(l, /^Blanc/)} />. <b>Champagne et doré :</b> <Liste l={teinte(l, /^(Champagne|Doré)/)} />. <b>Beige :</b> <Liste l={teinte(l, /^Beige/)} />. <b>Argent :</b> <Liste l={teinte(l, /^Gris argent/)} />.</p>
    <h2>Une robe blanche pour un bal, ça se fait ?</h2>
    <p>Oui, rien ne l’interdit. Demande seulement si le bal a un thème ou une couleur imposée. Prévois une pochette de mouchoirs et de l’eau : une tache de soda se tamponne tout de suite. Et regarde la robe devant une fenêtre avant le grand soir, pour vérifier que le tissu est assez épais.</p>
    <p>Un peu plus de couleur ? Le <A h="/couleur/jaune">jaune pastel</A>, le <A h="/couleur/rose">rose poudré</A> ou le taupe rosé du rayon <A h="/couleur/chocolat">chocolat</A>.</p></>,
};

const etendue = (b: { min: number; max: number } | null) => (b ? (b.min === b.max ? cm(b.min) : `${b.min} à ${cm(b.max)}`) : null);

/** Texte et chiffres du rayon, sous la grille. */
export function Complement({ slug, liste, tout }: { slug: string; liste: Robe[]; tout: Robe[] }) {
  const T = TEXTES[slug];
  if (!T || !liste.length) return null;
  const prix = bornes(liste, (r) => r.prix)!, W = bornes(liste, (r) => mesure(r, "M", "taille")), B = bornes(liste, (r) => mesure(r, "M", "poitrine")), n = (s: string) => seule(liste, s).length;
  const tailles = [...new Set(liste.flatMap((r) => r.tailles))];
  const ordre = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"].filter((t) => tailles.includes(t));
  const genres = [[n("robes-longues"), "longues"], [n("robes-midi"), "midi"], [n("robes-courtes"), "courtes"]].filter(([x]) => x);
  const L = genres.length === 1 ? bornes(liste, longueurEpaule) : null;
  return (
    <section className="gris recit">
      <div className="recit__texte">{T(liste, tout)}</div>
      <div className="recit__chiffres"><h2>Ce rayon en chiffres</h2>
        <dl>
          <div><dt>Robes</dt><dd>{liste.length}{genres.length > 1 ? ` : ${genres.map(([x, g]) => `${x} ${g}`).join(", ")}` : ""}</dd></div>
          <div><dt>Prix</dt><dd>{euros(prix.min)}{prix.max > prix.min ? ` à ${euros(prix.max)}` : ""}, livraison comprise</dd></div>
          <div><dt>Tailles</dt><dd>{ordre[0]} à {ordre[ordre.length - 1]}, selon les modèles</dd></div>
          {L && <div><dt>Longueur</dt><dd>{etendue(L)} en M, depuis l’épaule</dd></div>}
          {B && <div><dt>Poitrine</dt><dd>{etendue(B)} en M</dd></div>}
          {W && <div><dt>Taille</dt><dd>{etendue(W)} en M</dd></div>}
        </dl>
        <p className="gris-txt">Mesures du vêtement, données par le fabricant et calculées sur les robes en vente. <A h="/guide-des-tailles">Prendre tes mesures</A></p>
      </div>
    </section>
  );
}
