import type { ReactNode } from "react";
import { auth } from "@/auth";
import type { SearchParams } from "@/stores/front";
import { store } from "@/stores";
import { CgvText, ConfidentialiteText, MentionsLegalesText, RetractationText } from "@/components/legal/legalText";
import Page from "../Page";
import { Entete, Ld } from "../blocs";
import { modelesEnVente } from "../catalog";
import { Renoncer } from "../formulaires";
import { Calcul } from "../Selection";
import { TARIF } from "../port";
import { BONNETS, DOS, dessous, ecart, europe, poitrine } from "../tailles";
import { parTaille } from "./Accueil";

const AIDE: [string, string][] = [["/guide-des-tailles", "Guide des tailles"], ["/livraison-retours", "Livraison et retours"], ["/contact", "Contact"], ["/retractation", "Renoncer au contrat"]];
const LEGAL: [string, string][] = [["/mentions-legales", "Mentions légales"], ["/cgv", "Conditions de vente"], ["/confidentialite", "Confidentialité"]];
/** Page de texte : sommaire à gauche, texte à droite. */
const Texte = ({ titre, texte, ici, children }: { titre: string; texte?: string; ici: string; children: ReactNode }) => (
  <Page><Entete titre={titre} texte={texte} />
    <div className="texte large"><nav aria-label={LEGAL.some(([h]) => h === ici) ? "Informations" : "Aide"}><ul>{(LEGAL.some(([h]) => h === ici) ? LEGAL : AIDE).map(([h, n]) => <li key={h}><a href={h} aria-current={h === ici ? "page" : undefined}>{n}</a></li>)}</ul></nav><div className="prose">{children}</div></div>
  </Page>
);

export async function Tailles() {
  const nb = parTaille(await modelesEnVente());
  return (
    <Texte titre="Guide des tailles" texte="Deux mesures, puis une lecture en centimètres. C’est plus sûr que la taille écrite sur l’étiquette." ici="/guide-des-tailles">
      <h2>Trouver votre taille</h2>
      <dl className="infos">
        <div><dt>Sous la poitrine</dt><dd>Le mètre bien ajusté, à l’horizontale, là où passe la bande du soutien-gorge.</dd></div>
        <div><dt>Tour de poitrine</dt><dd>À l’endroit le plus fort, bras le long du corps, sans serrer.</dd></div>
      </dl>
      <div className="calcul"><Calcul tailles={nb} cible="/soutiens-gorge" /></div>
      <h2>Du tour de dos français à l’étiquette</h2>
      <p>Toutes les tailles du site sont françaises. Les fabricants, eux, écrivent la taille européenne sur l’étiquette. <strong>Pour passer de l’une à l’autre, retirez 15 au tour de dos et gardez la même lettre</strong> : un 90G français porte l’étiquette 75G.</p>
      <div className="tableau"><table><thead><tr><th scope="col">Dos français</th><th scope="col">Dos européen</th><th scope="col">Sous la poitrine</th></tr></thead><tbody>{DOS.map((d) => <tr key={d}><th scope="row">{d}</th><td>{europe(d)}</td><td>{dessous(d)[0]} à {dessous(d)[1]} cm</td></tr>)}</tbody></table></div>
      <h2>Votre bonnet en centimètres</h2>
      <p>La lettre dépend de l’écart entre le tour de poitrine et le tour de dos européen. Ici, chaque lettre ajoute 2 cm : {ecart("F").join(" à ")} cm pour un F, {ecart("G").join(" à ")} cm pour un G, jusqu’à {ecart("M").join(" à ")} cm pour un M.</p>
      <div className="tableau tableau--large" tabIndex={0} role="group" aria-label="Tour de poitrine par taille"><table><thead><tr><th scope="col">Dos</th>{BONNETS.map((b) => <th scope="col" key={b}>{b}</th>)}</tr></thead><tbody>{DOS.map((d) => <tr key={d}><th scope="row">{d}</th>{BONNETS.map((b) => <td key={b} className={nb[d + b] ? undefined : "sans-stock"}>{poitrine(d, b).join("–")}</td>)}</tr>)}</tbody></table></div>
      <p className="tableau__note">Tour de poitrine en centimètres. En gris : aucun modèle dans cette taille pour le moment.</p>
      <h2>Si vous portez une autre marque</h2>
      <p>Certaines marques françaises comptent 3 cm par bonnet au lieu de 2. Chez Chantelle, un 85F correspond à 96 à 98 cm de tour de poitrine ; ici, un 85F va de {poitrine("85", "F")[0]} à {poitrine("85", "F")[1]} cm. Votre lettre peut donc changer : partez de vos centimètres, pas de votre taille habituelle.</p>
      <h2>Quand la taille est presque bonne</h2>
      <dl className="infos">
        <div><dt>Bande lâche</dt><dd>Descendez d’un tour de dos et montez de deux ou trois lettres : le tour de poitrine reste proche.</dd></div>
        <div><dt>Bande serrée</dt><dd>Montez d’un tour de dos et descendez de deux ou trois lettres.</dd></div>
        <div><dt>Bonnet qui plisse</dt><dd>Gardez le tour de dos, descendez d’une lettre.</dd></div>
        <div><dt>Bonnet qui déborde</dt><dd>Gardez le tour de dos, montez d’une ou deux lettres.</dd></div>
      </dl>
      <h2>D’où viennent ces chiffres</h2>
      <ul>
        <li>Les tableaux de mesures des fabricants. Nous avons comparé chaque taille en vente à son tableau.</li>
        <li>Le <a href="https://www.chantelle.com/fr/guide-des-tailles" rel="nofollow noopener" target="_blank">guide des tailles Chantelle</a>, pour l’écart de 15 entre tailles française et européenne.</li>
        <li>La norme européenne <a href="https://en.wikipedia.org/wiki/EN_13402" rel="nofollow noopener" target="_blank">EN 13402</a>, pour les écarts de 2 cm entre deux bonnets.</li>
        <li>Pour les bonnets L et M, les fabricants ne donnent pas d’équivalent français. Nous prolongeons la même règle, et leurs centimètres la confirment.</li>
      </ul>
    </Texte>
  );
}
const { flatRate, freeFromQuantity } = store.commerce.shipping!;
/** Port au niveau de la boutique : payant pour un article, offert à partir de deux. */
const portLd = {
  "@context": "https://schema.org", "@type": "Organization", name: store.brand.name, url: `https://${store.domains.primary}`,
  hasShippingService: { "@type": "ShippingService", name: store.commerce.shipping!.label, shippingConditions: [
    { "@type": "ShippingConditions", shippingDestination: { "@type": "DefinedRegion", addressCountry: "FR" }, numItems: { "@type": "QuantitativeValue", maxValue: freeFromQuantity! - 1 }, shippingRate: { "@type": "MonetaryAmount", value: (flatRate / 100).toFixed(2), currency: "EUR" } },
    { "@type": "ShippingConditions", shippingDestination: { "@type": "DefinedRegion", addressCountry: "FR" }, numItems: { "@type": "QuantitativeValue", minValue: freeFromQuantity }, shippingRate: { "@type": "MonetaryAmount", value: "0.00", currency: "EUR" } },
  ] },
};
export const Livraison = () => (
  <Texte titre="Livraison et retours" texte={`${TARIF} en France métropolitaine, offerte dès 2 soutiens-gorge. 14 jours pour changer d’avis.`} ici="/livraison-retours">
    <Ld data={portLd} />
    <h2>Livraison</h2>
    <div className="tableau"><table><thead><tr><th scope="col">Votre commande</th><th scope="col">Livraison</th></tr></thead><tbody><tr><th scope="row">1 soutien-gorge</th><td>{TARIF}</td></tr><tr><th scope="row">2 ou plus, identiques ou différents</th><td>offerte</td></tr></tbody></table></div>
    <p>Nous livrons en France métropolitaine. Les soutiens-gorge partent directement de l’entrepôt de notre fournisseur, en Pologne : comptez 7 à 15 jours entre votre commande et la réception. Vous recevez un numéro de suivi par e-mail au moment de l’expédition.</p>
    <h2>Changer d’avis</h2>
    <p>Vous avez 14 jours après la réception, sans avoir à vous justifier. Faites votre demande sur la page <a href="/retractation">Renoncer au contrat</a> : vous recevez un accusé de réception daté, puis l’adresse de retour.</p>
    <p>Essayez le soutien-gorge en laissant ses étiquettes en place. Il doit nous revenir non porté et non lavé. Les frais de retour sont à votre charge. Si vous renvoyez toute la commande, nous remboursons aussi les frais de livraison que vous avez payés.</p>
    <p>Le remboursement intervient dans les 14 jours qui suivent votre demande ; nous pouvons attendre d’avoir reçu le colis ou la preuve de son envoi.</p>
    <h2>Changer de taille</h2>
    <p>Renvoyez le premier soutien-gorge et commandez la bonne taille sans attendre : le stock est limité dans chaque taille.</p>
  </Texte>
);
export const Contact = () => (
  <Texte titre="Nous contacter" texte="Une question sur une taille, un modèle ou une commande ? Écrivez-nous." ici="/contact">
    <h2>Par e-mail</h2>
    <p className="prose__mail"><a href={`mailto:${store.brand.contact.email}`}>{store.brand.contact.email}</a></p>
    <p>Cette adresse sera active à l’ouverture de la boutique.</p>
    <dl className="infos">
      <div><dt>Une taille</dt><dd>Donnez le nom du modèle, votre tour sous la poitrine et votre tour de poitrine, en centimètres.</dd></div>
      <div><dt>Une commande</dt><dd>Indiquez sa référence, qui commence par GBO.</dd></div>
      <div><dt>Un retour</dt><dd>Passez par la page <a href="/retractation">Renoncer au contrat</a> : votre demande est datée aussitôt.</dd></div>
    </dl>
  </Texte>
);
export const Mentions = () => <Texte titre="Mentions légales" ici="/mentions-legales"><MentionsLegalesText locale="fr" /></Texte>;
export const Cgv = () => <Texte titre="Conditions de vente" ici="/cgv"><CgvText locale="fr" /></Texte>;
export const Confidentialite = () => (
  <Texte titre="Confidentialité" ici="/confidentialite"><ConfidentialiteText locale="fr" />
    <h2>Votre taille</h2><p>Quand vous choisissez une taille, elle est gardée dans votre navigateur (cookie « gb-taille », 6 mois) pour filtrer les modèles d’une page à l’autre. Le bouton « Effacer ma taille » la supprime. Nous ne la relions pas à votre compte et ne l’utilisons pas pour autre chose.</p>
  </Texte>
);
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
