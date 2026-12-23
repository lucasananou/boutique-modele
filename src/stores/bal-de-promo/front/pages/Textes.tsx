import type { ReactNode } from "react";
import { auth } from "@/auth";
import type { SearchParams } from "@/stores/front";
import { store } from "@/stores";
import { CgvText, ConfidentialiteText, MentionsLegalesText, RetractationText } from "@/components/legal/legalText";
import Page from "../Page";
import { Bandeau } from "../blocs";
import { robes } from "../catalog";
import { TAILLES } from "../contenus";
import { Renoncer } from "../formulaires";

const Texte = ({ titre, texte, children }: { titre: string; texte?: string; children: ReactNode }) => <Page><Bandeau titre={titre} texte={texte} /><section className="texte">{children}</section></Page>;
const Partie = ({ titre, children }: { titre: string; children: ReactNode }) => <div className="partie"><h2>{titre}</h2><div>{children}</div></div>;

const REPERES: Record<string, [string, string]> = { XS: ["34", "36"], S: ["36", "38"], M: ["38", "40"], L: ["40", "42"], XL: ["42", "44"], XXL: ["44", "46"], "3XL": ["46", "48"], "4XL": ["48", "50"], "5XL": ["50", "52"] };
export async function Tailles() {
  const tout = await robes();
  const ligne = (t: string) => {
    const v = (k: string) => { const n = tout.flatMap((r) => r.mesures.filter((m) => m.taille === t && m.valeurs[k]).flatMap((m) => m.valeurs[k].split("-").map(Number))).filter((x) => x > 0); return n.length ? (Math.min(...n) === Math.max(...n) ? `${n[0]}` : `${Math.min(...n)} à ${Math.max(...n)}`) : "–"; };
    return { t, p: v("poitrine"), w: v("taille"), n: tout.filter((r) => r.tailles.includes(t)).length };
  };
  return (
    <Texte titre="Guide des tailles" texte="Un mètre ruban, cinq minutes, et tu sais quelle taille prendre.">
      <Partie titre="Prends tes mesures">
        <ol className="etapes"><li><b>Poitrine</b>Le mètre passe à l’endroit le plus fort, bien à plat dans le dos, sans serrer.</li><li><b>Taille</b>Au plus creux, au-dessus du nombril, sans rentrer le ventre.</li><li><b>Longueur</b>Du haut de l’épaule jusqu’au sol, avec les chaussures du bal. Compare avec la longueur de la fiche.</li></ol>
        <p>Mesure-toi avec les sous-vêtements que tu porteras le soir du bal.</p>
      </Partie>
      <Partie titre="Compare avec la robe">
        <p>Les fiches donnent les mesures de la robe, pas celles de ton corps. Garde 2 à 4 cm d’aisance. Entre deux tailles, prends la plus grande : une couturière peut reprendre une robe, rarement l’agrandir.</p>
        <p>D’un modèle à l’autre, une même lettre change beaucoup. Voici les écarts relevés sur nos {tout.length} robes :</p>
        <div className="tableau"><table><thead><tr><th scope="col">Taille</th><th scope="col">Étiquette</th><th scope="col">Repère français</th><th scope="col">Poitrine de la robe</th><th scope="col">Taille de la robe</th></tr></thead><tbody>{TAILLES.filter((t) => REPERES[t]).map(ligne).map((l) => <tr key={l.t}><th scope="row"><a href={`/robes?taille=${l.t}`}>{l.t}</a></th><td>{REPERES[l.t][0]}</td><td>{REPERES[l.t][1]}</td><td>{l.p} cm</td><td>{l.w} cm</td></tr>)}</tbody></table></div>
        <p>Les robes viennent de Pologne : un 38 sur l’étiquette correspond à peu près à un 40 français. En cas de doute, ce sont les centimètres de la fiche qui comptent.</p>
      </Partie>
    </Texte>
  );
}
export const Livraison = () => (
  <Texte titre="Livraison et retours" texte="Livraison offerte en France métropolitaine, 7 à 15 jours, 14 jours pour changer d’avis.">
    <Partie titre="Livraison"><p>Les robes partent directement de l’entrepôt de notre fournisseur, en Pologne. Compte 7 à 15 jours entre ta commande et la réception. Tu reçois un numéro de suivi par e-mail au moment de l’expédition.</p><p>Commande au moins trois semaines avant le bal : tu gardes le temps d’essayer et, s’il le faut, de changer de taille.</p></Partie>
    <Partie titre="Changer d’avis"><p>Tu as 14 jours après la réception, sans avoir à te justifier. Fais ta demande sur la page <a href="/retractation">Renoncer au contrat</a> : tu reçois un accusé de réception daté, puis l’adresse de retour.</p><p>La robe doit être non portée, non lavée, avec ses étiquettes. Les frais de retour sont à ta charge. Tu es remboursée dans les 14 jours qui suivent ta demande ; nous pouvons attendre d’avoir reçu la robe ou la preuve de son envoi.</p></Partie>
    <Partie titre="Changer de taille"><p>Renvoie la première robe et commande la bonne taille sans attendre. C’est plus rapide qu’un échange.</p></Partie>
  </Texte>
);
export const Contact = () => (
  <Texte titre="Nous contacter" texte="Une question sur une robe, une taille ou une commande ? Écris-nous.">
    <Partie titre="Par e-mail"><p><a href={`mailto:${store.brand.contact.email}`}>{store.brand.contact.email}</a></p><p>Pour une commande, indique sa référence : elle commence par BDP. Pour une taille, donne le nom de la robe, ton tour de poitrine et ton tour de taille.</p><p className="gris-txt">Cette adresse sera active à l’ouverture de la boutique.</p></Partie>
    <Partie titre="La réponse est peut-être ici"><ul className="liens"><li><a href="/guide-des-tailles">Choisir sa taille</a></li><li><a href="/livraison-retours">Délais, retours et remboursement</a></li><li><a href="/retractation">Renoncer au contrat</a></li></ul></Partie>
  </Texte>
);
export const Mentions = () => <Texte titre="Mentions légales"><div className="legal"><MentionsLegalesText locale="fr" /></div></Texte>;
export const Cgv = () => <Texte titre="Conditions de vente"><div className="legal"><CgvText locale="fr" /></div></Texte>;
export const Confidentialite = () => <Texte titre="Confidentialité"><div className="legal"><ConfidentialiteText locale="fr" /></div></Texte>;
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
