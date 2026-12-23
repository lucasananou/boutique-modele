import { notFound } from "next/navigation";
import { productLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, Fil, Ld, type Etape } from "../blocs";
import { FilLd } from "../conseils";
import { CONSEILS_FICHES } from "../conseils-fiches";
import { Fiche } from "../Fiche";
import { epauleSol, longueurEpaule, tenues, versCarte, type Tenue } from "../catalog";
import { duStyle, RAYONS, STYLES } from "../contenus";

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

/** Quelle mesure regarder d'abord, selon ce que donne le fabricant. */
function conseilMesures(r: Tenue, cles: string[]): string {
  const a = (k: string) => cles.includes(k);
  if (r.genre === "bas") return `${r.nom} se choisit au tour de taille, puis aux hanches.`;
  if (!a("poitrine")) return `Le fabricant ne donne pas le tour de poitrine de ${r.nom}. Comparez la taille avec un vêtement à vous.`;
  if (!a("taille")) return `Pas de tour de taille annoncé pour ${r.nom} : partez de la poitrine et laissez 2 à 4 cm de plus que la vôtre.`;
  if (r.seul) return `Mesurez une veste que vous aimez, à plat, et comparez. Pour ${r.nom}, ajoutez l’épaisseur de ce que vous porterez dessous.`;
  return a("hanches") ? `Poitrine, taille, puis hanches : les trois comptent pour ${r.nom}. Ce sont les mesures du vêtement ; il doit faire 2 à 4 cm de plus que vous.` : `Deux tours à comparer aux vôtres, avec 2 à 4 cm de marge. Les hanches de ${r.nom} ne sont pas communiquées.`;
}

export default async function Produit({ slug }: { slug: string }) {
  const tout = await tenues();
  const r = tout.find((x) => x.slug === slug);
  if (!r) notFound();
  const origin = await requestOrigin();
  const l = RAYONS.find((x) => x.slug === r.rayon)!;
  const cols = COLONNES.filter(([k]) => r.mesures.some((m) => m.valeurs[k]));
  const etapes: Etape[] = [[l.nom, `/${l.slug}`], [r.nom, `/produit/${r.slug}`]], styles = STYLES.filter((s) => duStyle(s.slug, r));
  const L = r.rayon === "robes-longues" || (r.rayon === "combinaisons" && r.nom !== "Charlie") ? longueurEpaule(r) : null, couper = (t: number) => Math.round(L! - epauleSol(t) + 1);
  const guide: [string, string] = r.genre === "combinaison" || r.genre === "bas" || r.nom === "Justine" ? ["/conseils/se-marier-en-pantalon", "Longueur, talon et ourlet d’un pantalon"] : r.genre === "tailleur" ? ["/conseils/blanc-casse-ivoire-ecru", "Accorder une veste et une robe"] : ["/conseils/que-porter-sous-une-robe-blanche", "Que porter dessous ?"];
  const composition = r.matiere.some(([n]) => n === "Matière" || n === "Fond");
  return (
    <Page>
      <Ld data={productLd(r.produit, origin)} />
      <FilLd etapes={etapes} />
      <Fiche id={r.id} slug={r.slug} nom={r.nom} nomComplet={r.produit.name} type={r.type} court={r.court} prix={r.prix} couleur={r.couleur} images={r.images} tailles={r.tailles} mesures={r.mesures} seul={r.seul} nonCompris={r.nonCompris}
        fil={<Fil etapes={etapes} />}>
        <section className="details">
          <div className="details__texte"><h2>{r.seul ? "La pièce" : r.genre === "robe" ? "La robe" : r.genre === "combinaison" ? "La combinaison" : "L’ensemble"} en détail</h2>{r.texte.map((p, i) => <p key={i}>{p}</p>)}{CONSEILS_FICHES[r.nom] && <><h2>Avant de choisir {r.nom}</h2><p>{CONSEILS_FICHES[r.nom]}</p></>}</div>
          <dl className="infos">
            {(r.seul || r.contenu) && <div><dt>Vous recevez</dt><dd>{r.seul ? `${r.seul.split(" ")[0]} uniquement ; ${r.nonCompris}.` : `${r.contenu}, vendus ensemble.`}</dd></div>}
            {!composition && <div><dt>Matière</dt><dd>Composition non communiquée par le fabricant.</dd></div>}
            {r.matiere.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v.charAt(0).toUpperCase() + v.slice(1)}</dd></div>)}
            <div><dt>Teinte</dt><dd>{r.couleur}. <a href="/conseils/blanc-casse-ivoire-ecru">Comparer les blancs</a></dd></div>
            {L !== null && L - epauleSol(160) > 3 && <div><dt>Ourlet</dt><dd>En M, environ {couper(160)} cm à couper pour 1 m 60, {couper(170) > 1 ? `${couper(170)} cm pour 1 m 70` : "aucun pour 1 m 70"}, chaussures plates.</dd></div>}
            {styles.length > 0 && <div><dt>Aussi dans</dt><dd>{styles.map((s, i) => <span key={s.slug}>{i ? ", " : ""}<a href={`/${s.slug}`}>{s.nom.charAt(0).toLowerCase() + s.nom.slice(1)}</a></span>)}</dd></div>}
            {(r.genre === "tailleur" || r.genre === "bas") && <div><dt>Même rayon</dt><dd>{tout.filter((x) => x.rayon === r.rayon && x.id !== r.id).slice(0, 3).map((x, i) => <span key={x.id}>{i ? ", " : ""}<a href={`/produit/${x.slug}`}>{x.nom}, {x.type.toLowerCase()}</a></span>)}</dd></div>}
            <div><dt>À lire</dt><dd><a href={guide[0]}>{guide[1]}</a></dd></div>
            <div><dt>Entretien</dt><dd>Suivez l’étiquette cousue.</dd></div>
                        <div><dt>Livraison</dt><dd><a href="/livraison-retours">Délais et retours</a></dd></div>
          </dl>
        </section>
        <section className="mesures" id="mesures">
          <div><h2>Les mesures, en centimètres</h2><p>{conseilMesures(r, cols.map(([k]) => k))}</p>{r.note && <p className="mesures__note">{r.note}</p>}<p><a href="/guide-des-tailles">Comment vous mesurer</a></p></div>
          <div className="tableau"><table><thead><tr><th scope="col">Taille</th>{cols.map(([k, n]) => <th scope="col" key={k}>{n}</th>)}</tr></thead><tbody>{r.tailles.map(({ taille }) => { const m = r.mesures.find((x) => x.taille === taille)?.valeurs; return <tr key={taille}><th scope="row">{taille}</th>{m ? cols.map(([k]) => <td key={k}>{m[k] ?? "–"}</td>) : <td colSpan={cols.length}>non communiquées</td>}</tr>; })}</tbody></table></div>
        </section>
        <section><div className="tetiere tetiere--lien"><h2>{AVEC[r.nom] ? "À porter avec" : "Tenues proches"}</h2><a href={`/${l.slug}`}>{l.nom} : tout voir</a></div><ul className="grille">{proches(r, tout).map((x) => <Carte key={x.id} t={versCarte(x)} />)}</ul></section>
      </Fiche>
    </Page>
  );
}
