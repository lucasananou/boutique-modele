import { notFound } from "next/navigation";
import { breadcrumbLd, productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, Ld } from "../blocs";
import { Fiche } from "../Fiche";
import { tenues, versCarte, type Tenue } from "../catalog";
import { RAYONS } from "../contenus";

/** Pièces à associer, d'après les textes des fiches et les photos. */
const AVEC: Record<string, string[]> = {
  Alma: ["Alba", "Barbara", "Ambre", "Édith"], Alba: ["Alma", "Prune", "Marlène", "Régine"], Prune: ["Alba", "Lison", "Ambre", "Édith"], Nora: ["Ambre", "Lison", "Anouk", "Solange"],
  Marlène: ["Édith", "Suzanne", "Lison", "Anouk"], Régine: ["Alba", "Ambre", "Lison", "Suzanne"], Thelma: ["Anouk", "Lison", "Justine", "Alba"], Lison: ["Thelma", "Marlène", "Prune", "Nora"], Anouk: ["Thelma", "Marlène", "Alma", "Régine"],
};
const COLONNES: [string, string][] = [["poitrine", "Poitrine"], ["taille", "Taille"], ["hanches", "Hanches"], ["longueur", "Longueur"], ["manche", "Manche"]];

function proches(r: Tenue, tout: Tenue[]): Tenue[] {
  if (AVEC[r.nom]) return AVEC[r.nom].flatMap((n) => tout.find((x) => x.nom === n) ?? []);
  const mots = new Set(r.type.toLowerCase().split(/[ ,’']+/).filter((m) => m.length > 4 && !["robes", "manches", "combinaison"].includes(m)));
  return tout.filter((x) => x.id !== r.id && !x.seul)
    .map((x) => ({ x, s: (x.rayon === r.rayon ? 4 : 0) + (x.genre === r.genre ? 2 : 0) + (x.manches === r.manches ? 2 : 0) + (x.teinte === r.teinte ? 1 : 0) + x.type.toLowerCase().split(/[ ,’']+/).filter((m) => mots.has(m)).length * 2 - Math.abs(x.prix - r.prix) / 3000 }))
    .sort((a, b) => b.s - a.s).slice(0, 4).map((y) => y.x);
}

export default async function Produit({ slug }: { slug: string }) {
  const tout = await tenues();
  const r = tout.find((x) => x.slug === slug);
  if (!r) notFound();
  const origin = await requestOrigin();
  const l = RAYONS.find((x) => x.slug === r.rayon)!;
  const cols = COLONNES.filter(([k]) => r.mesures.some((m) => m.valeurs[k]));
  const composition = r.matiere.some(([n]) => n === "Matière" || n === "Fond");
  return (
    <Page>
      <Ld data={productLd(r.produit, origin)} />
      <Ld data={breadcrumbLd([{ name: "Accueil", path: "/" }, { name: l.nom, path: `/${l.slug}` }, { name: r.produit.name, path: `/produit/${r.slug}` }], origin)} />
      <Fiche id={r.id} slug={r.slug} nom={r.nom} nomComplet={r.produit.name} type={r.type} court={r.court} prix={r.prix} couleur={r.couleur} images={r.images} tailles={r.tailles} mesures={r.mesures} seul={r.seul} nonCompris={r.nonCompris}
        fil={<nav className="fil" aria-label="Fil d’Ariane"><a href="/tenues">Tenues</a><a href={`/${l.slug}`}>{l.nom}</a></nav>}>
        <section className="details">
          <div className="details__texte"><h2>{r.seul ? "La pièce" : r.genre === "robe" ? "La robe" : r.genre === "combinaison" ? "La combinaison" : "L’ensemble"} en détail</h2>{r.texte.map((p, i) => <p key={i}>{p}</p>)}</div>
          <dl className="infos">
            {(r.seul || r.contenu) && <div><dt>Vous recevez</dt><dd>{r.seul ? `${r.seul.split(" ")[0]} uniquement ; ${r.nonCompris}.` : `${r.contenu}, vendus ensemble.`}</dd></div>}
            {!composition && <div><dt>Matière</dt><dd>Composition non communiquée par le fabricant.</dd></div>}
            {r.matiere.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v.charAt(0).toUpperCase() + v.slice(1)}</dd></div>)}
            <div><dt>Teinte</dt><dd>{r.couleur}</dd></div>
            <div><dt>Entretien</dt><dd>Suivez l’étiquette cousue dans le vêtement.</dd></div>
            <div><dt>Livraison</dt><dd>Offerte en France métropolitaine, colis suivi, 7 à 15 jours. <a href="/livraison-retours">En savoir plus</a></dd></div>
            <div><dt>Retours</dt><dd>14 jours après réception, vêtement non porté avec ses étiquettes. Les frais de retour sont à votre charge.</dd></div>
          </dl>
        </section>
        <section className="mesures" id="mesures">
          <div><h2>Les mesures, en centimètres</h2><p>Ce sont celles du vêtement, pas de votre corps. Comparez-les à un vêtement qui vous va bien, et gardez 2 à 4 cm d’aisance.</p>{r.note && <p className="mesures__note">{r.note}</p>}<p><a href="/guide-des-tailles">Comment vous mesurer</a></p></div>
          <div className="tableau"><table><thead><tr><th scope="col">Taille</th>{cols.map(([k, n]) => <th scope="col" key={k}>{n}</th>)}</tr></thead><tbody>{r.tailles.map(({ taille }) => { const m = r.mesures.find((x) => x.taille === taille)?.valeurs; return <tr key={taille}><th scope="row">{taille}</th>{m ? cols.map(([k]) => <td key={k}>{m[k] ?? "–"}</td>) : <td colSpan={cols.length}>non communiquées</td>}</tr>; })}</tbody></table></div>
        </section>
        <section><div className="tetiere tetiere--lien"><h2>{AVEC[r.nom] ? "À porter avec" : "Tenues proches"}</h2><a href={`/${l.slug}`}>{l.nom} : tout voir</a></div><ul className="grille">{proches(r, tout).map((x) => <Carte key={x.id} t={versCarte(x)} />)}</ul></section>
      </Fiche>
    </Page>
  );
}
