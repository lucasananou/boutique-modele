import type { SearchParams } from "@/stores/front";
import { breadcrumbLd, itemListLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page, { maTaille } from "../Page";
import { Insecable, Ld } from "../blocs";
import { cartes, modelesEnVente } from "../catalog";
import { COULEURS, PARCOURIR, TOUS, TYPES, type Rayon as R } from "../contenus";
import { BONNETS, DOS, dessous, ecrire, europe, lireTaille, poitrine } from "../tailles";
import { RayonOutil } from "../Selection";
import { parTaille } from "./Accueil";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const parmi = (v: string, l: [string, string][]) => (l.some(([k]) => k === v) ? v : null);

export const Parcourir = ({ actif }: { actif?: string }) => (
  <div className="parcourir">{PARCOURIR.map(([n, l]) => <div key={n}><h3>{n}</h3><ul>{l.map((r) => <li key={r.slug}><a href={`/${r.slug}`} aria-label={n === "Bonnet" ? r.nom : undefined} aria-current={r.slug === actif ? "page" : undefined}>{n === "Bonnet" ? r.f.bonnet : r.nom}</a></li>)}</ul></div>)}</div>
);

/** Centimètres du bonnet ou des tours de dos du rayon. Une taille sans modèle est affichée comme telle. */
function Tableau({ r, nb }: { r: R; nb: Record<string, number> }) {
  if (r.f.bonnet) {
    const b = r.f.bonnet;
    return <div className="tableau"><table><thead><tr><th scope="col">Taille</th><th scope="col">Étiquette</th><th scope="col">Sous la poitrine (cm)</th><th scope="col">Tour de poitrine (cm)</th><th scope="col">Modèles</th></tr></thead>
      <tbody>{DOS.map((d) => { const n = nb[d + b] ?? 0, [x, y] = dessous(d), [u, v] = poitrine(d, b); return <tr key={d} className={n ? undefined : "sans-stock"}><th scope="row">{d}{b}</th><td>{europe(d)}{b}</td><td>{x} à {y}</td><td>{u} à {v}</td><td>{n || "aucun"}</td></tr>; })}</tbody></table></div>;
  }
  if (!r.f.dos) return null;
  return <div className="tableau"><table><thead><tr><th scope="col">Bonnet</th>{r.f.dos.map((d) => <th scope="col" key={d}>Dos {d}</th>)}</tr></thead>
    <tbody><tr><th scope="row">Dessous</th>{r.f.dos.map((d) => <td key={d}>{dessous(d).join(" à ")}</td>)}</tr>{BONNETS.filter((b) => r.f.dos!.some((d) => nb[d + b])).map((b) => <tr key={b}><th scope="row">{b}</th>{r.f.dos!.map((d) => <td key={d}>{nb[d + b] ? poitrine(d, b).join(" à ") : "–"}</td>)}</tr>)}</tbody></table><p className="tableau__note">En centimètres. Un tiret : aucun modèle dans cette taille pour le moment.</p></div>;
}

export default async function Rayon({ r, sp }: { r: R; sp: SearchParams }) {
  const [tout, gardee, origin] = await Promise.all([modelesEnVente(), maTaille(), requestOrigin()]);
  const taille = ecrire(lireTaille(un(sp.taille))) || gardee;
  const liste = cartes(tout, r.f);
  const tableau = r.f.bonnet || r.f.dos;
  return (
    <Page selecteur initiale={taille}>
      <Ld data={breadcrumbLd([{ name: "Accueil", path: "/" }, ...(r === TOUS ? [] : [{ name: TOUS.nom, path: `/${TOUS.slug}` }]), { name: r.nom, path: `/${r.slug}` }], origin)} />
      <Ld data={itemListLd(liste.map((m) => ({ slug: m.s, name: `${m.n}, ${m.ty.toLowerCase()}` })), origin, 60)} />
      <RayonOutil cartes={liste} initiale={taille} f={r.f} choix={{ type: r.f.type ? null : parmi(un(sp.type), TYPES), couleur: r.f.couleur ? null : parmi(un(sp.couleur), COULEURS), tri: ["prix", "prix-desc"].includes(un(sp.tri)) ? un(sp.tri) : "" }}
        entete={<div className="reglage__titre"><h1><Insecable t={r.titre} /></h1><p>{r.texte}</p></div>} />
      <section className="apres"><div className="large">
        <div className="apres__texte"><h2>{r.suite}</h2>{r.detail.map((p) => <p key={p}>{p}</p>)}<p><a className="lien" href="/guide-des-tailles">Lire le guide des tailles</a></p></div>
        {tableau ? <Tableau r={r} nb={parTaille(tout)} /> : <Parcourir actif={r.slug} />}
        {tableau && <Parcourir actif={r.slug} />}
      </div></section>
    </Page>
  );
}
