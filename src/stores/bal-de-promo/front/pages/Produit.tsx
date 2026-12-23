import { notFound } from "next/navigation";
import type { SearchParams } from "@/stores/front";
import { productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, Fil, Ld, type Etape } from "../blocs";
import { CONSEILS_FICHES } from "../conseils-fiches";
import { FilLd } from "../conseils";
import { Fiche } from "../Fiche";
import { epauleSol, longueurEpaule, robes, versCarte } from "../catalog";
import { COULEURS, duStyle, LONGUEURS, STYLES } from "../contenus";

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
  const etapes: Etape[] = [[l.titre, `/${l.slug}`], [r.nom, `/produit/${r.slug}`]], styles = STYLES.filter((s) => duStyle(s.slug, r));
  const L = r.rayon === "robes-longues" ? longueurEpaule(r) : null, couper = (t: number) => Math.round(L! - epauleSol(t) + 1);
  return (
    <Page>
      <Ld data={productLd(r.produit, origin)} />
      <FilLd etapes={etapes} />
      <Fil etapes={etapes} />
      <Fiche id={r.id} slug={r.slug} nom={r.nom} nomComplet={r.produit.name} type={r.type} court={r.court} prix={r.prix} couleurs={r.couleurs} declinaisons={r.declinaisons} mesures={r.mesures} tailles={r.tailles} noteLongueur={r.noteLongueur} initiale={Array.isArray(sp.couleur) ? sp.couleur[0] : sp.couleur}>
        <section className="details">
          <div className="details__texte"><h2>La robe</h2>{r.texte.map((p, i) => <p key={i}>{p}</p>)}{CONSEILS_FICHES[r.nom] && <><h2>Avant de la choisir</h2><p>{CONSEILS_FICHES[r.nom]}</p></>}</div>
          <dl>
            <div><dt>Matière</dt><dd>{r.matiere ? r.matiere.charAt(0).toUpperCase() + r.matiere.slice(1) : "Composition non communiquée par le fabricant"}{r.doublure === "Oui" ? ". Doublée" : ""}.</dd></div>
            {L !== null && <div><dt>Ourlet</dt><dd>Environ {couper(160)} cm à couper pour 1 m 60, {couper(170)} cm pour 1 m 70, à plat. <a href="/conseils/chaussures-robe-longue">Et avec des talons ?</a></dd></div>}
            {styles.length > 0 && <div><dt>Style</dt><dd>{styles.map((s, i) => <span key={s.slug}>{i ? ", " : ""}<a href={`/${s.slug}`}>{s.nom.toLowerCase().replace("xl", "XL").replace("xl", "XL")}</a></span>)}</dd></div>}
            <div><dt>Couleurs</dt><dd>{COULEURS.filter((c) => r.familles.includes(c.slug)).map((c, i) => <span key={c.slug}>{i ? ", " : ""}<a href={`/couleur/${c.slug}`}>{c.nom.toLowerCase()}</a></span>)}</dd></div>
            <div><dt>Livraison</dt><dd><a href="/livraison-retours">Délais et retours</a></dd></div>
            <div><dt>Entretien</dt><dd><a href="/conseils/defroisser-robe-satin-tulle">Défroisser sans abîmer</a></dd></div>
          </dl>
        </section>
        <section className="gris"><div className="haut"><h2>Dans le même style</h2><div className="onglets"><a href={`/${l.slug}`}>Toutes les robes {l.nom.toLowerCase()}</a></div></div><ul className="grille">{proches.map((x) => <Carte key={x.id} r={versCarte(x)} />)}</ul></section>
      </Fiche>
    </Page>
  );
}
