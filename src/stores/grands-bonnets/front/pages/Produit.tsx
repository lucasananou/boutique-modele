import { notFound } from "next/navigation";
import type { SearchParams } from "@/stores/front";
import { breadcrumbLd, productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page, { maTaille } from "../Page";
import { Ld } from "../blocs";
import { Fiche } from "../Fiche";
import { Proches } from "../Selection";
import { cartes, gamme, modelesEnVente, type Modele } from "../catalog";
import { rayonDuType } from "../contenus";
import { PORT, TARIF } from "../port";

const info = (m: Modele, l: string) => m.infos.find((x) => x[0] === l)?.[1] ?? "";
const mots = (s: string) => s.toLowerCase().split(/[ ,’']+/).filter((w) => w.length > 4 && !["soutien-gorge", "bonnet"].includes(w));

/** Tous les autres modèles, du plus proche au plus éloigné ; la taille est filtrée ensuite, côté navigateur. */
function classer(m: Modele, tout: Modele[]): Modele[] {
  const w = new Set(mots(m.type)), fam = new Set(m.couleurs.map((c) => c.fam));
  const note = (x: Modele) => (x.coque === m.coque ? 3 : 0) + (x.sans === m.sans ? (m.sans ? 6 : 1) : 0) + (x.couleurs.some((c) => fam.has(c.fam)) ? 2 : 0) + mots(x.type).filter((y) => w.has(y)).length * 2 - Math.abs(x.prix - m.prix) / 800;
  return tout.filter((x) => x.id !== m.id).map((x) => ({ x, s: note(x) })).sort((a, b) => b.s - a.s).map((y) => y.x);
}

export default async function Produit({ slug, sp }: { slug: string; sp: SearchParams }) {
  const [tout, taille] = await Promise.all([modelesEnVente(), maTaille()]);
  const m = tout.find((x) => x.slug === slug);
  if (!m) notFound();
  const origin = await requestOrigin();
  const r = rayonDuType(m.coque), voulue = Array.isArray(sp.couleur) ? sp.couleur[0] : sp.couleur;
  // Couleur du lien ; sinon la première qui existe dans la taille gardée ; sinon la première.
  let depart = m.couleurs.findIndex((c) => c.cle === voulue);
  if (depart < 0) depart = Math.max(0, m.couleurs.findIndex((c) => c.tailles.some((t) => t[0] === taille)));
  return (
    <Page selecteur initiale={taille}>
      <Ld data={productLd(m.produit, origin)} />
      <Ld data={breadcrumbLd([{ name: "Accueil", path: "/" }, { name: r.nom, path: `/${r.slug}` }, { name: m.complet, path: `/produit/${m.slug}` }], origin)} />
      <Fiche id={m.id} slug={m.slug} nom={m.nom} complet={m.complet} type={m.type} court={m.court} prix={m.prix} couleurs={m.couleurs} depart={depart} initiale={taille} port={PORT} bonnet={info(m, "Bonnet")} armature={info(m, "Armature")}
        fil={<nav className="fil" aria-label="Fil d’Ariane"><a href="/soutiens-gorge">Soutiens-gorge</a><a href={`/${r.slug}`}>{r.nom}</a>{m.sans && <a href="/sans-armature">Sans armature</a>}</nav>}>
        <section className="details"><div className="large">
          <div className="details__texte"><h2>{m.nom} en détail</h2>{m.texte.map((p) => <p key={p}>{p}</p>)}</div>
          <dl className="infos">
            {m.infos.map(([l, v]) => <div key={l}><dt>{l.replace(/^Composition/, "Matière")}</dt><dd>{v}</dd></div>)}
            <div><dt>Tailles</dt><dd>{m.couleurs.map((c) => `${m.couleurs.length > 1 ? `${c.nom} : ` : ""}${gamme(c.tailles.map((t) => t[0]))}`).join(" ; ")}. Tailles françaises, toutes les combinaisons ne sont pas en stock.</dd></div>
            {!info(m, "Entretien") && <div><dt>Entretien</dt><dd>Suivez l’étiquette cousue dans le soutien-gorge.</dd></div>}
            <div><dt>Livraison</dt><dd>{TARIF} en France métropolitaine, offerte dès 2 soutiens-gorge, identiques ou différents. Colis suivi, 7 à 15 jours. <a href="/livraison-retours">En savoir plus</a></dd></div>
            <div><dt>Retours</dt><dd>14 jours après réception, non porté, avec ses étiquettes. Les frais de retour sont à votre charge.</dd></div>
          </dl>
        </div></section>
        <div id="proches"><Proches cartes={cartes(classer(m, tout))} initiale={taille} /></div>
      </Fiche>
    </Page>
  );
}
