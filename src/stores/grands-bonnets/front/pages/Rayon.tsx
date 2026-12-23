import type { SearchParams } from "@/stores/front";
import { itemListLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page, { maTaille } from "../Page";
import { Fil, Insecable, Ld, type Etape } from "../blocs";
import { cartes, modelesEnVente } from "../catalog";
import { Chiffres, Texte } from "../complements";
import { Conseils, FilLd } from "../conseils";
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

/* Trois conseils par rayon. */
const CONV = "taille-soutien-gorge-uk-us-france", REM = "soutien-gorge-qui-remonte-dans-le-dos", BAI = "soutien-gorge-qui-baille", ARM = "soutien-gorge-avec-ou-sans-armature", MOU = "bonnet-moule-mousse-ou-souple";
const LIRE: Record<string, string[]> = {
  "soutiens-gorge": [CONV, REM, MOU], "sans-armature": [ARM, REM, MOU], "soutiens-gorge-souples": [MOU, BAI, ARM], "soutiens-gorge-mousse-fine": [MOU, BAI, CONV], "soutiens-gorge-rembourres": [MOU, BAI, ARM],
  "soutiens-gorge-noirs": [MOU, ARM, REM], "soutiens-gorge-blancs": [MOU, BAI, CONV], "soutiens-gorge-chair": [MOU, BAI, ARM], "soutiens-gorge-couleur": [BAI, CONV, REM],
  "bonnet-f": [CONV, BAI, ARM], "bonnet-g": [CONV, REM, ARM], "bonnet-h": [CONV, REM, MOU], "bonnet-i": [CONV, ARM, BAI], "bonnet-j": [ARM, CONV, BAI], "bonnet-k": [CONV, MOU, REM], "bonnet-l": [MOU, CONV, BAI], "bonnet-m": [CONV, MOU, BAI],
  "petit-dos-grand-bonnet": [REM, CONV, BAI], "dos-105-a-120": [REM, ARM, CONV], dentelle: [BAI, MOU, ARM], "bretelles-larges": [REM, ARM, BAI], coton: [ARM, MOU, BAI], "moins-de-60-euros": [ARM, CONV, REM],
};

export default async function Rayon({ r, sp }: { r: R; sp: SearchParams }) {
  const [tout, gardee, origin] = await Promise.all([modelesEnVente(), maTaille(), requestOrigin()]);
  const taille = ecrire(lireTaille(un(sp.taille))) || gardee;
  const liste = cartes(tout, r.f);
  const tableau = r.f.bonnet || r.f.dos, chemin = `/${r.slug}`;
  const etapes: Etape[] = r === TOUS ? [["Soutiens-gorge", chemin]] : [["Soutiens-gorge", `/${TOUS.slug}`], [r.nom, chemin]];
  const { "@context": _, ...items } = itemListLd(liste.map((m) => ({ slug: m.s, name: `${m.n}, ${m.ty.toLowerCase()}` })), origin, 60);
  return (
    <Page selecteur initiale={taille}>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${origin}${chemin}`, url: `${origin}${chemin}`, name: r.titre, description: r.description, inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: items }} />
      <FilLd etapes={etapes} />
      <RayonOutil cartes={liste} initiale={taille} f={r.f} choix={{ type: r.f.type ? null : parmi(un(sp.type), TYPES), couleur: r.f.couleur ? null : parmi(un(sp.couleur), COULEURS), tri: ["prix", "prix-desc"].includes(un(sp.tri)) ? un(sp.tri) : "" }}
        entete={<div className="reglage__titre"><Fil etapes={etapes} /><h1><Insecable t={r.titre} /></h1><p>{r.texte}</p></div>} />
      <section className="apres"><div className="large">
        <div className="apres__texte"><Texte slug={r.slug} liste={tout.filter((m) => liste.some((x) => x.s === m.slug))} tout={tout} /></div>
        {tableau ? <div><h2>{r.f.bonnet ? `Le bonnet ${r.f.bonnet} en centimètres` : "Les tailles en centimètres"}</h2><Tableau r={r} nb={parTaille(tout)} /><p className="tableau__note"><a href="/guide-des-tailles">Lire le guide des tailles</a></p></div> : <Chiffres liste={tout.filter((m) => liste.some((x) => x.s === m.slug))} />}
        <Parcourir actif={r.slug} />
      </div></section>
      <Conseils slugs={LIRE[r.slug]} />
    </Page>
  );
}
