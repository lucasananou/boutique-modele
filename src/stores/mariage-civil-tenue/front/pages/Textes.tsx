import type { ReactNode } from "react";
import { auth } from "@/auth";
import type { SearchParams } from "@/stores/front";
import { store } from "@/stores";
import { CgvText, ConfidentialiteText, MentionsLegalesText, RetractationText } from "@/components/legal/legalText";
import Page from "../Page";
import { Tetiere } from "../blocs";
import { tenues } from "../catalog";
import { TAILLES } from "../contenus";
import { Renoncer } from "../formulaires";

const AIDE: [string, string][] = [["/guide-des-tailles", "Guide des tailles"], ["/livraison-retours", "Livraison et retours"], ["/contact", "Contact"], ["/retractation", "Renoncer au contrat"]];
const LEGAL: [string, string][] = [["/mentions-legales", "Mentions légales"], ["/cgv", "Conditions de vente"], ["/confidentialite", "Confidentialité"]];
/** Page de texte : sommaire à gauche, texte à droite. */
const Texte = ({ titre, texte, ici, children }: { titre: string; texte?: string; ici: string; children: ReactNode }) => (
  <Page><Tetiere titre={titre} texte={texte} />
    <div className="texte"><nav aria-label={LEGAL.some(([h]) => h === ici) ? "Informations" : "Aide"}><ul>{(LEGAL.some(([h]) => h === ici) ? LEGAL : AIDE).map(([h, n]) => <li key={h}><a href={h} aria-current={h === ici ? "page" : undefined}>{n}</a></li>)}</ul></nav><div className="prose">{children}</div></div>
  </Page>
);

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
      <p>Mesurez-vous avec les sous-vêtements que vous porterez le jour du mariage.</p>
      <h2>Comparer avec le vêtement</h2>
      <p>Nos fiches donnent les mesures du vêtement, pas celles de votre corps. Gardez 2 à 4 cm d’aisance. Entre deux tailles, prenez la plus grande : une couturière peut reprendre une robe, rarement l’agrandir.</p>
      <h2>D’un modèle à l’autre, la lettre ne suffit pas</h2>
      <p>Voici les écarts de tour de poitrine relevés sur nos robes et nos combinaisons :</p>
      <div className="tableau"><table><thead><tr><th scope="col">Taille</th><th scope="col">Étiquette</th><th scope="col">Repère français</th><th scope="col">Poitrine du vêtement</th></tr></thead><tbody>{TAILLES.map((t) => <tr key={t}><th scope="row"><a href={`/tenues?taille=${t}`}>{t}</a></th><td>{REPERES[t][0]}</td><td>{REPERES[t][1]}</td><td>{ligne(t)} cm</td></tr>)}</tbody></table></div>
      <p>Les étiquettes suivent la taille polonaise : un 38 correspond à peu près à un 40 français. En cas de doute, fiez-vous aux centimètres de la fiche.</p>
    </Texte>
  );
}
export const Livraison = () => (
  <Texte titre="Livraison et retours" texte="Livraison offerte en France métropolitaine, 14 jours pour changer d’avis." ici="/livraison-retours">
    <h2>Livraison</h2>
    <p>La livraison est offerte en France métropolitaine. Les tenues partent directement de l’entrepôt de notre fournisseur, en Pologne : comptez 7 à 15 jours entre votre commande et la réception. Vous recevez un numéro de suivi par e-mail au moment de l’expédition.</p>
    <p>Commandez au moins un mois avant la cérémonie. Vous gardez ainsi le temps d’essayer, de changer de taille ou de faire reprendre un ourlet.</p>
    <h2>Changer d’avis</h2>
    <p>Vous avez 14 jours après la réception, sans avoir à vous justifier. Faites votre demande sur la page <a href="/retractation">Renoncer au contrat</a> : vous recevez un accusé de réception daté, puis l’adresse de retour.</p>
    <p>Le vêtement doit être non porté, non lavé, avec ses étiquettes. Les frais de retour sont à votre charge. Vous êtes remboursée dans les 14 jours qui suivent votre demande ; nous pouvons attendre d’avoir reçu le vêtement ou la preuve de son envoi.</p>
    <h2>Changer de taille</h2>
    <p>Renvoyez le premier vêtement et commandez la bonne taille sans attendre : c’est plus rapide qu’un échange.</p>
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
