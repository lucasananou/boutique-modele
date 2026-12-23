import type { ReactNode } from "react";
import { auth } from "@/auth";
import type { SearchParams } from "@/stores/front";
import { store } from "@/stores";
import { CgvText, ConfidentialiteText, MentionsLegalesText, RetractationText } from "@/components/legal/legalText";
import Page from "../Page";
import { Bandeau, type Etape } from "../blocs";
import { FilLd } from "../conseils";
import { robes } from "../catalog";
import { TAILLES } from "../contenus";
import { Renoncer } from "../formulaires";

const Texte = ({ titre, texte, chemin, children }: { titre: string; texte?: string; chemin?: string; children: ReactNode }) => { const fil: Etape[] | undefined = chemin ? [[titre, chemin]] : undefined; return <Page>{fil && <FilLd etapes={fil} />}<Bandeau fil={fil} titre={titre} texte={texte} /><section className="texte">{children}</section></Page>; };
const Partie = ({ titre, children }: { titre: string; children: ReactNode }) => <div className="partie"><h2>{titre}</h2><div>{children}</div></div>;

const REPERES: Record<string, [string, string]> = { XS: ["34", "36"], S: ["36", "38"], M: ["38", "40"], L: ["40", "42"], XL: ["42", "44"], XXL: ["44", "46"], "3XL": ["46", "48"], "4XL": ["48", "50"], "5XL": ["50", "52"] };
export async function Tailles() {
  const tout = await robes();
  const ligne = (t: string) => {
    const v = (k: string) => { const n = tout.flatMap((r) => r.mesures.filter((m) => m.taille === t && m.valeurs[k]).flatMap((m) => m.valeurs[k].split("-").map(Number))).filter((x) => x > 0); return n.length ? (Math.min(...n) === Math.max(...n) ? `${n[0]}` : `${Math.min(...n)} à ${Math.max(...n)}`) : "–"; };
    return { t, p: v("poitrine"), w: v("taille"), n: tout.filter((r) => r.tailles.includes(t)).length };
  };
  return (
    <Texte chemin="/guide-des-tailles" titre="Guide des tailles" texte="Un mètre ruban, cinq minutes, et tu sais quelle taille prendre.">
      <Partie titre="Prends tes mesures">
        <ol className="etapes"><li><b>Poitrine</b>Le mètre passe à l’endroit le plus fort, bien à plat dans le dos, sans serrer.</li><li><b>Taille</b>Au plus creux, au-dessus du nombril, sans rentrer le ventre.</li><li><b>Longueur</b>Du haut de l’épaule jusqu’au sol, avec les chaussures du bal. Compare avec la longueur de la fiche.</li></ol>
        <p>Quelques robes, surtout les bustiers, sont mesurées sous le bras ou depuis le haut du bustier : la fiche te prévient quand c’est le cas. Mesure-toi alors depuis le même endroit. Pour une robe longue, <a href="/conseils/chaussures-robe-longue">choisis tes chaussures avant l’ourlet</a>.</p>
        <p>Mesure-toi avec les sous-vêtements que tu porteras le soir du bal.</p>
      </Partie>
      <Partie titre="Compare avec la robe">
        <p>Les fiches donnent les mesures de la robe, pas celles de ton corps. Garde 2 à 4 cm d’aisance. Entre deux tailles, prends la plus grande : une couturière peut reprendre une robe, rarement l’agrandir.</p>
        <p>D’un modèle à l’autre, une même lettre change beaucoup. Voici les écarts relevés sur nos {tout.length} robes :</p>
        <div className="tableau"><table><thead><tr><th scope="col">Taille</th><th scope="col">Étiquette</th><th scope="col">Repère français</th><th scope="col">Poitrine de la robe</th><th scope="col">Taille de la robe</th></tr></thead><tbody>{TAILLES.filter((t) => REPERES[t]).map(ligne).map((l) => <tr key={l.t}><th scope="row"><a href={`/robes?taille=${l.t}`}>{l.t}</a></th><td>{REPERES[l.t][0]}</td><td>{REPERES[l.t][1]}</td><td>{l.p} cm</td><td>{l.w} cm</td></tr>)}</tbody></table></div>
        <p>Les robes viennent de Pologne : un 38 sur l’étiquette correspond à peu près à un 40 français. En cas de doute, ce sont les centimètres de la fiche qui comptent.</p>
        <p>Un bustier se choisit un peu plus près du corps : voici <a href="/conseils/robe-bustier-qui-tient">comment vérifier qu’il tient</a>. Au-dessus du XXL, va directement au rayon <a href="/robes-grandes-tailles">du 3XL au 5XL</a>. Toujours un doute ? <a href="/contact">Écris-nous</a> tes mesures et le nom de la robe. Si elle ne va pas à la réception, voici <a href="/livraison-retours">comment la renvoyer</a>.</p>
      </Partie>
    </Texte>
  );
}
export const Livraison = () => (
  <Texte chemin="/livraison-retours" titre="Livraison et retours" texte="Livraison offerte en France métropolitaine, 7 à 15 jours, 14 jours pour changer d’avis.">
    <Partie titre="Livraison"><p>Les robes partent directement de l’entrepôt de notre fournisseur, en Pologne. Compte 7 à 15 jours entre ta commande et la réception. Tu reçois un numéro de suivi par e-mail au moment de l’expédition.</p><p>Commande au moins trois semaines avant le bal : tu gardes le temps d’essayer et, s’il le faut, de changer de taille. Tu ne connais pas encore le jour ? Voici <a href="/conseils/date-bal-de-promo">quand ont lieu les bals</a>.</p></Partie>
    <Partie titre="Changer d’avis"><p>Tu as 14 jours après la réception, sans avoir à te justifier. Fais ta demande sur la page <a href="/retractation">Renoncer au contrat</a> : tu reçois un accusé de réception daté, puis l’adresse de retour.</p><p>La robe doit être non portée, non lavée, avec ses étiquettes. Les frais de retour sont à ta charge. Tu es remboursée dans les 14 jours qui suivent ta demande ; nous pouvons attendre d’avoir reçu la robe ou la preuve de son envoi.</p></Partie>
    <Partie titre="Changer de taille"><p>Renvoie la première robe et commande la bonne taille sans attendre. C’est plus rapide qu’un échange. Avant de recommander, reprends tes mesures avec le <a href="/guide-des-tailles">guide des tailles</a>.</p><p>Toutes les règles sont dans nos <a href="/cgv">conditions de vente</a>. Pour une question, passe par la page <a href="/contact">contact</a>.</p></Partie>
  </Texte>
);
export const Contact = () => (
  <Texte chemin="/contact" titre="Nous contacter" texte="Une question sur une robe, une taille ou une commande ? Écris-nous.">
    <Partie titre="Par e-mail"><p><a href={`mailto:${store.brand.contact.email}`}>{store.brand.contact.email}</a></p><p>Pour une commande, indique sa référence : elle commence par BDP. Pour une taille, donne le nom de la robe, ton tour de poitrine et ton tour de taille.</p><p className="gris-txt">Cette adresse sera active à l’ouverture de la boutique.</p></Partie>
    <Partie titre="La réponse est peut-être ici"><ul className="liens"><li><a href="/guide-des-tailles">Choisir sa taille</a></li><li><a href="/livraison-retours">Délais, retours et remboursement</a></li><li><a href="/retractation">Renoncer au contrat</a></li><li><a href="/qui-sommes-nous">Qui vend les robes</a></li><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/confidentialite">Ce que nous faisons de tes données</a></li></ul></Partie>
  </Texte>
);
export const QuiSommesNous = () => (
  <Texte chemin="/qui-sommes-nous" titre="Qui sommes-nous ?" texte="Une boutique en ligne qui ne vend que des robes de bal et de soirée.">
    <Partie titre="Qui vend ?"><p>Bal de Promo est une boutique de {store.seller?.name}, société enregistrée aux Émirats arabes unis et dirigée par Lucas Ananou. L’adresse et le numéro d’enregistrement sont dans les <a href="/mentions-legales">mentions légales</a>. Il n’y a pas de magasin où essayer.</p><p>La boutique est neuve et n’a pas encore ouvert ses commandes. Tu n’y trouveras donc aucun avis de cliente : nous n’en inventons pas.</p></Partie>
    <Partie titre="D’où viennent les robes ?"><p>Nous ne les fabriquons pas. Elles viennent de plusieurs marques et sont stockées chez un grossiste, en Pologne, qui les expédie directement. Leurs noms sur ce site, Bouquet, Slow ou Minuit, sont les nôtres.</p><p>La plupart sont en polyester avec un peu d’élasthanne. La composition est sur la fiche quand le fabricant nous la donne, et nous l’écrivons quand il ne la donne pas.</p></Partie>
    <Partie titre="Comment nous choisissons"><p>Nous partons d’un catalogue de robes de soirée. Nous gardons celles qui ont des mesures en centimètres ou une description précise, plusieurs tailles en stock et des photos nettes. Puis nous les rangeons par <a href="/couleurs">couleur</a>, par <a href="/robes">longueur</a> et par style, à la main.</p></Partie>
    <Partie titre="D’où viennent les mesures ?"><p>Du fabricant, taille par taille. Nous ne remesurons pas les robes et nous ne les avons pas portées. Quand un chiffre nous paraît étrange, la fiche le dit. L’ourlet à prévoir est une estimation, expliquée dans <a href="/conseils/chaussures-robe-longue">notre guide des chaussures et de l’ourlet</a>. Pour te mesurer, suis <a href="/guide-des-tailles">le guide des tailles</a>.</p></Partie>
    <Partie titre="Photos et intelligence artificielle"><p>Les scènes de bal de l’accueil sont créées par intelligence artificielle d’après nos modèles : ces personnes n’existent pas. Les photos des robes sont celles des fabricants ; quand l’une d’elles a été créée ou retouchée par IA, la fiche le signale.</p><p>Nos <a href="/conseils">conseils</a> sont rédigés avec l’aide d’une intelligence artificielle, à partir de nos fiches et de sources citées.</p></Partie>
    <Partie titre="Si tu as moins de 18 ans"><p>Regarde, compare, garde tes préférées, puis demande à un parent de passer la commande. Vous avez 14 jours après la réception pour changer d’avis, retour à votre charge : tout est dans <a href="/livraison-retours">livraison et retours</a> et dans les <a href="/cgv">conditions de vente</a>. Tes données sont expliquées sur la page <a href="/confidentialite">confidentialité</a>. Une question ? <a href="/contact">Écris-nous</a>.</p></Partie>
  </Texte>
);
export const Mentions = () => <Texte chemin="/mentions-legales" titre="Mentions légales"><div className="legal"><MentionsLegalesText locale="fr" /></div></Texte>;
export const Cgv = () => <Texte chemin="/cgv" titre="Conditions de vente"><div className="legal"><CgvText locale="fr" /></div></Texte>;
export const Confidentialite = () => <Texte chemin="/confidentialite" titre="Confidentialité"><div className="legal"><ConfidentialiteText locale="fr" /></div></Texte>;
export async function Retractation({ sp }: { sp: SearchParams }) {
  const s = await auth().catch(() => null);
  const ref = Array.isArray(sp.commande) ? sp.commande[0] : sp.commande;
  return (
    <Texte titre="Renoncer au contrat" texte="Sans motif, pendant 14 jours après la réception. Tu reçois aussitôt un accusé daté.">
      <Partie titre="En ligne"><Renoncer defaults={{ reference: ref?.slice(0, 40), name: s?.user?.name ?? undefined, email: s?.user?.email ?? undefined }} /></Partie>
      <Partie titre="Ou sur papier"><div className="legal"><RetractationText /></div></Partie>
    </Texte>
  );
}
