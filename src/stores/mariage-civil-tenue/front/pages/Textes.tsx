import type { ReactNode } from "react";
import { auth } from "@/auth";
import type { SearchParams } from "@/stores/front";
import { store } from "@/stores";
import { CgvText, ConfidentialiteText, MentionsLegalesText, RetractationText } from "@/components/legal/legalText";
import Page from "../Page";
import { Tetiere, type Etape } from "../blocs";
import { FilLd } from "../conseils";
import { tenues } from "../catalog";
import { TAILLES } from "../contenus";
import { Renoncer } from "../formulaires";

const AIDE: [string, string][] = [["/guide-des-tailles", "Guide des tailles"], ["/livraison-retours", "Livraison et retours"], ["/contact", "Contact"], ["/qui-sommes-nous", "Qui sommes-nous"], ["/retractation", "Renoncer au contrat"]];
const LEGAL: [string, string][] = [["/mentions-legales", "Mentions légales"], ["/cgv", "Conditions de vente"], ["/confidentialite", "Confidentialité"]];
/** Page de texte : sommaire à gauche, texte à droite. */
const Texte = ({ titre, texte, ici, children }: { titre: string; texte?: string; ici: string; children: ReactNode }) => { const fil: Etape[] = [[titre, ici]]; return (
  <Page><FilLd etapes={fil} /><Tetiere fil={fil} titre={titre} texte={texte} />
    <div className="texte"><nav aria-label={LEGAL.some(([h]) => h === ici) ? "Informations" : "Aide"}><ul>{(LEGAL.some(([h]) => h === ici) ? LEGAL : AIDE).map(([h, n]) => <li key={h}><a href={h} aria-current={h === ici ? "page" : undefined}>{n}</a></li>)}</ul></nav><div className="prose">{children}</div></div>
  </Page>
); };

const REPERES: Record<string, [string, string]> = { XS: ["34", "36"], S: ["36", "38"], M: ["38", "40"], L: ["40", "42"], XL: ["42", "44"], XXL: ["44", "46"], "3XL": ["46", "48"], "4XL": ["48", "50"] };
export async function Tailles() {
  const tout = (await tenues()).filter((t) => t.genre === "robe" || t.genre === "combinaison");
  const ligne = (t: string) => {
    const n = tout.flatMap((r) => r.mesures.filter((m) => m.taille === t && m.valeurs.poitrine).map((m) => Number(m.valeurs.poitrine.replace(",", ".")))).filter((x) => x > 0);
    const f = (x: number) => String(x).replace(".", ",");
    return n.length ? (Math.min(...n) === Math.max(...n) ? f(n[0]) : `${f(Math.min(...n))} à ${f(Math.max(...n))}`) : "–";
  };
  return (
    <Texte titre="Guide des tailles" texte="Un mètre ruban et cinq minutes suffisent pour choisir la bonne taille." ici="/guide-des-tailles">
      <h2>Prendre vos mesures</h2>
      <dl className="infos">
        <div><dt>Poitrine</dt><dd>À l’endroit le plus fort, le mètre bien à plat dans le dos, sans serrer.</dd></div>
        <div><dt>Taille</dt><dd>Au plus creux, au-dessus du nombril, sans rentrer le ventre.</dd></div>
        <div><dt>Hanches</dt><dd>À l’endroit le plus large, pieds joints.</dd></div>
        <div><dt>Longueur</dt><dd>Pour une robe, du haut de l’épaule jusqu’où vous voulez qu’elle s’arrête, avec vos chaussures.</dd></div>
      </dl>
      <p>Mesurez-vous avec les sous-vêtements que vous porterez le jour du mariage. Vous hésitez sur lesquels ? Voici <a href="/conseils/que-porter-sous-une-robe-blanche">que porter sous une robe blanche</a>.</p>
      <p>Quelques robes portées sous l’épaule ont une longueur prise plus bas, sans doute depuis le haut du buste. La fiche vous prévient. Pour un pantalon ou une combinaison, <a href="/conseils/se-marier-en-pantalon">choisissez le talon avant l’ourlet</a>.</p>
      <h2>Comparer avec le vêtement</h2>
      <p>Nos fiches donnent les mesures du vêtement, pas celles de votre corps. Gardez 2 à 4 cm d’aisance. Entre deux tailles, prenez la plus grande : une couturière peut reprendre une robe, rarement l’agrandir.</p>
      <h2>D’un modèle à l’autre, la lettre ne suffit pas</h2>
      <p>Voici les écarts de tour de poitrine relevés sur nos robes et nos combinaisons :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Taille</th><th scope="col">Étiquette</th><th scope="col">Repère français</th><th scope="col">Poitrine du vêtement</th></tr></thead><tbody>{TAILLES.map((t) => <tr key={t}><th scope="row"><a href={`/tenues?taille=${t}`}>{t}</a></th><td>{REPERES[t][0]}</td><td>{REPERES[t][1]}</td><td>{ligne(t)} cm</td></tr>)}</tbody></table></div>
      <p>Les étiquettes suivent la taille polonaise : un 38 correspond à peu près à un 40 français. En cas de doute, fiez-vous aux centimètres de la fiche.</p>
      <p>Au-dessus du XXL, allez directement au rayon <a href="/grandes-tailles">du 3XL au 4XL</a>. Toujours un doute ? <a href="/contact">Écrivez-nous</a> vos mesures et le nom du modèle. Et si le vêtement ne va pas, voici <a href="/livraison-retours">comment le renvoyer</a>.</p>
    </Texte>
  );
}
export const Livraison = () => (
  <Texte titre="Livraison et retours" texte="Livraison offerte en France métropolitaine, 14 jours pour changer d’avis." ici="/livraison-retours">
    <h2>Livraison</h2>
    <p>La livraison est offerte en France métropolitaine. Les tenues partent directement de l’entrepôt de notre fournisseur, en Pologne : comptez 7 à 15 jours entre votre commande et la réception. Vous recevez un numéro de suivi par e-mail au moment de l’expédition.</p>
    <p>Commandez au moins un mois avant la cérémonie. Vous gardez ainsi le temps d’essayer, de changer de taille ou de faire reprendre un ourlet. Pour caler l’horaire du jour, lisez <a href="/conseils/duree-mariage-civil">combien de temps dure un mariage civil</a>.</p>
    <h2>Changer d’avis</h2>
    <p>Vous avez 14 jours après la réception, sans avoir à vous justifier. Faites votre demande sur la page <a href="/retractation">Renoncer au contrat</a> : vous recevez un accusé de réception daté, puis l’adresse de retour.</p>
    <p>Le vêtement doit être non porté, non lavé, avec ses étiquettes. Les frais de retour sont à votre charge. Vous êtes remboursée dans les 14 jours qui suivent votre demande ; nous pouvons attendre d’avoir reçu le vêtement ou la preuve de son envoi.</p>
    <h2>Changer de taille</h2>
    <p>Renvoyez le premier vêtement et commandez la bonne taille sans attendre : c’est plus rapide qu’un échange. Reprenez d’abord vos mesures avec le <a href="/guide-des-tailles">guide des tailles</a>.</p>
    <p>Toutes les règles sont dans nos <a href="/cgv">conditions de vente</a>. Pour une question, passez par la page <a href="/contact">contact</a>.</p>
  </Texte>
);
export const Contact = () => (
  <Texte titre="Nous contacter" texte="Une question sur une tenue, une taille ou une commande ? Écrivez-nous." ici="/contact">
    <h2>Par e-mail</h2>
    <p className="prose__mail"><a href={`mailto:${store.brand.contact.email}`}>{store.brand.contact.email}</a></p>
    <p>Cette adresse sera active à l’ouverture de la boutique.</p>
    <dl className="infos">
      <div><dt>Une commande</dt><dd>Indiquez sa référence, qui commence par MCT.</dd></div>
      <div><dt>Une taille</dt><dd>Donnez le nom du modèle, votre tour de poitrine, de taille et de hanches.</dd></div>
      <div><dt>Un retour</dt><dd>Passez par la page <a href="/retractation">Renoncer au contrat</a> : votre demande est datée aussitôt.</dd></div>
    </dl>
    <h2>La réponse est peut-être déjà là</h2>
    <ul><li><a href="/guide-des-tailles">Choisir sa taille</a></li><li><a href="/livraison-retours">Délais, retours et remboursement</a></li><li><a href="/qui-sommes-nous">Qui vend ces tenues</a></li><li><a href="/conseils">Nos conseils pour la mairie</a></li><li><a href="/mentions-legales">Mentions légales</a> et <a href="/confidentialite">données personnelles</a></li></ul>
  </Texte>
);
export const QuiSommesNous = () => (
  <Texte titre="Qui sommes-nous ?" texte="Une boutique en ligne qui ne vend que des tenues pour se marier à la mairie." ici="/qui-sommes-nous">
    <h2>Qui vend ?</h2>
    <p>Mariage Civil est une boutique de {store.seller?.name}, société enregistrée aux Émirats arabes unis et dirigée par Lucas Ananou. L’adresse et le numéro de licence sont dans les <a href="/mentions-legales">mentions légales</a>. Il n’y a pas de magasin où essayer.</p>
    <p>La boutique est neuve et ses commandes ne sont pas encore ouvertes. Vous n’y trouverez donc aucun avis de cliente : nous n’en inventons pas.</p>
    <h2>D’où viennent les vêtements ?</h2>
    <p>Nous ne les fabriquons pas. Ils viennent de plusieurs marques et sont stockés chez un grossiste, en Pologne, qui les expédie directement. Les prénoms des modèles, Marguerite, Justine ou Hortense, sont les nôtres.</p>
    <h2>Comment nous choisissons</h2>
    <p>Nous partons d’un catalogue de vêtements de ville et de cérémonie. Nous gardons les pièces blanches ou très claires, sans traîne, avec plusieurs tailles et des photos nettes. Puis nous les rangeons à la main, par <a href="/tenues">type</a>, par <a href="/manches">manches</a> et par matière. Leurs fabricants les présentent surtout comme des tenues de ville ou de fête : c’est notre choix de vous les proposer pour la mairie.</p>
    <h2>D’où viennent les mesures ?</h2>
    <p>Du fabricant, taille par taille. Nous ne remesurons pas les vêtements et nous ne les avons pas portés. Quand un chiffre nous paraît étrange, la fiche le dit. L’ourlet à prévoir est une estimation, expliquée dans <a href="/conseils/se-marier-en-pantalon">notre guide du pantalon</a>. Pour vous mesurer, suivez le <a href="/guide-des-tailles">guide des tailles</a>.</p>
    <h2>Photos et intelligence artificielle</h2>
    <p>Les scènes de mariage de l’accueil sont créées par intelligence artificielle d’après nos modèles : ces personnes n’existent pas. Les photos des fiches sont celles des fabricants. Nos <a href="/conseils">conseils</a> sont rédigés avec l’aide d’une intelligence artificielle, à partir de nos fiches, de nos calculs et de sources citées.</p>
    <h2>Une question ?</h2>
    <p><a href="/contact">Écrivez-nous</a>. Les délais et les frais de retour sont dans <a href="/livraison-retours">livraison et retours</a>, le reste dans les <a href="/cgv">conditions de vente</a>.</p>
  </Texte>
);
export const Mentions = () => <Texte titre="Mentions légales" ici="/mentions-legales"><MentionsLegalesText locale="fr" /></Texte>;
export const Cgv = () => <Texte titre="Conditions de vente" ici="/cgv"><CgvText locale="fr" /></Texte>;
export const Confidentialite = () => <Texte titre="Confidentialité" ici="/confidentialite"><ConfidentialiteText locale="fr" /></Texte>;
export async function Retractation({ sp }: { sp: SearchParams }) {
  const s = await auth().catch(() => null);
  const ref = Array.isArray(sp.commande) ? sp.commande[0] : sp.commande;
  return (
    <Texte titre="Renoncer au contrat" texte="Sans motif, pendant 14 jours après la réception. Vous recevez aussitôt un accusé de réception daté." ici="/retractation">
      <h2>En ligne</h2>
      <Renoncer defaults={{ reference: ref?.slice(0, 40), name: s?.user?.name ?? undefined, email: s?.user?.email ?? undefined }} />
      <h2>Ou sur papier</h2>
      <RetractationText />
    </Texte>
  );
}
