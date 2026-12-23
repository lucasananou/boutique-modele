import { notFound } from "next/navigation";
import type { SearchParams } from "@/stores/front";
import { breadcrumbLd, productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, Ld } from "../blocs";
import { Fiche } from "../Fiche";
import { robes, versCarte } from "../catalog";
import { LONGUEURS } from "../contenus";

export default async function Produit({ slug, sp }: { slug: string; sp: SearchParams }) {
  const tout = await robes();
  const r = tout.find((x) => x.slug === slug);
  if (!r) notFound();
  const origin = await requestOrigin();
  const l = LONGUEURS.find((x) => x.slug === r.rayon)!;
  const mots = new Set(r.type.toLowerCase().split(/[ ,’']+/).filter((m) => m.length > 4 && !["robe", "longue", "courte"].includes(m)));
  const proches = tout.filter((x) => x.id !== r.id)
    .map((x) => ({ x, s: (x.rayon === r.rayon ? 4 : 0) + (x.ample === r.ample ? 2 : 0) + x.type.toLowerCase().split(/[ ,’']+/).filter((m) => mots.has(m)).length * 2 + (x.familles.includes(r.couleurs[0].famille) ? 1 : 0) - Math.abs(x.prix - r.prix) / 5000 }))
    .sort((a, b) => b.s - a.s).slice(0, 4).map((y) => y.x);
  return (
    <Page>
      <Ld data={productLd(r.produit, origin)} />
      <Ld data={breadcrumbLd([{ name: "Accueil", path: "/" }, { name: l.titre, path: `/${l.slug}` }, { name: r.produit.name, path: `/produit/${r.slug}` }], origin)} />
      <nav className="fil" aria-label="Fil d’Ariane"><a href="/robes">Robes</a><a href={`/${l.slug}`}>{l.nom}</a></nav>
      <Fiche id={r.id} slug={r.slug} nom={r.nom} nomComplet={r.produit.name} type={r.type} court={r.court} prix={r.prix} couleurs={r.couleurs} declinaisons={r.declinaisons} mesures={r.mesures} tailles={r.tailles} noteLongueur={r.noteLongueur} initiale={Array.isArray(sp.couleur) ? sp.couleur[0] : sp.couleur}>
        <section className="details">
          <div className="details__texte"><h2>La robe</h2>{r.texte.map((p, i) => <p key={i}>{p}</p>)}</div>
          <dl>
            <div><dt>Matière</dt><dd>{r.matiere ? r.matiere.charAt(0).toUpperCase() + r.matiere.slice(1) : "Composition non communiquée par le fabricant"}{r.doublure === "Oui" ? ". Doublée" : ""}.</dd></div>
            <div><dt>Livraison</dt><dd>Offerte en France métropolitaine, colis suivi, 7 à 15 jours. <a href="/livraison-retours">En savoir plus</a></dd></div>
            <div><dt>Retours</dt><dd>14 jours après réception pour changer d’avis. La robe revient non portée, avec ses étiquettes, et les frais de retour sont à ta charge.</dd></div>
            <div><dt>Entretien</dt><dd>Suis l’étiquette cousue dans la robe.</dd></div>
          </dl>
        </section>
        <section className="gris"><div className="haut"><h2>Dans le même style</h2><div className="onglets"><a href={`/${l.slug}`}>Toutes les robes {l.nom.toLowerCase()}</a></div></div><ul className="grille">{proches.map((x) => <Carte key={x.id} r={versCarte(x)} />)}</ul></section>
      </Fiche>
    </Page>
  );
}
