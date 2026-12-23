import type { SearchParams } from "@/stores/front";
import Page from "../Page";
import { Carte, IMG, LigneRayons, Tetiere } from "../blocs";
import { Grille } from "../Grille";
import { tenues, versCarte, type Tenue } from "../catalog";
import { MANCHES, modeles, VISUELS, type Rayon as R } from "../contenus";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const liste = (v: string | string[] | undefined) => un(v).split(",").filter(Boolean);
/** Nombre de tenues par rayon. */
export const compter = (t: Tenue[]) => t.reduce<Record<string, number>>((n, x) => ({ ...n, [x.rayon]: (n[x.rayon] ?? 0) + 1 }), {});

export default async function Rayon({ r, filtre, sp }: { r: R; filtre: (x: Tenue) => boolean; sp: SearchParams }) {
  const tout = await tenues();
  return (
    <Page>
      <Tetiere titre={r.titre} texte={r.texte}><LigneRayons nb={compter(tout)} total={tout.length} actif={r.slug} /></Tetiere>
      <Grille tenues={tout.filter(filtre).map(versCarte)} initial={{ type: liste(sp.type), longueur: liste(sp.longueur), taille: liste(sp.taille), teinte: liste(sp.teinte), manches: liste(sp.manches), tri: un(sp.tri) }} />
    </Page>
  );
}

export async function Manches() {
  const tout = await tenues();
  return (
    <Page>
      <Tetiere titre="Choisir ses manches" texte="Nues, à mi-bras ou jusqu’au poignet : partez de là si c’est ce qui compte le plus pour vous." />
      <section className="manches manches--page"><ul className="rang">{MANCHES.map(([k, n]) => <li key={k}><a href={`/tenues?manches=${k}`}><img src={`${IMG}${VISUELS[k][0]}.webp`} alt={VISUELS[k][1]} width={640} height={640} /><b>{n}</b><span>{modeles(tout.filter((t) => t.manches === k).length)}</span></a></li>)}</ul></section>
    </Page>
  );
}

const plat = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const VIDES = ["mariage", "civil", "mairie", "tenue", "tenues", "de", "la", "le", "les", "en", "a", "au", "avec", "pour", "et"];
export async function Recherche({ sp }: { sp: SearchParams }) {
  const q = un(sp.q).slice(0, 80).trim();
  const mots = plat(q).split(/[^a-z0-9]+/).filter((m) => m.length > 1 && !VIDES.includes(m)).map((m) => (m.length > 3 ? m.replace(/e?s?$/, "") : m));
  // « manches longues », « sans manches » : comparées au type de manches, pas aux mots de la fiche.
  const cible = /\bsans manches?\b/.test(plat(q)) ? "sans" : plat(q).match(/\bmanches? (longue|courte|trois.quart)/)?.[1];
  const manches = cible && ({ sans: "sans", longue: "longues", courte: "courtes" }[cible] ?? "trois-quarts");
  const reste = manches ? mots.filter((m) => !["san", "sans", "manch", "longu", "court", "troi", "trois", "quart"].includes(m)) : mots;
  const texte = (t: Tenue) => plat([t.nom, t.type, t.court, t.texte.join(" "), t.matiere.map((m) => m[1]).join(" "), t.couleur, t.rayon.replaceAll("-", " "), t.manches && `manches ${t.manches}`].join(" "));
  const tout = await tenues();
  const trouve = q ? tout.filter((t) => (!manches || t.manches === manches) && reste.every((m) => texte(t).includes(m))) : [];
  return (
    <Page>
      <Tetiere titre="Rechercher une tenue">
        <form className="recherche" role="search"><input type="search" name="q" defaultValue={q} aria-label="Votre recherche" placeholder="dentelle, lin, manches longues…" /><button className="btn">Rechercher</button></form>
        {!q && <ul className="rayons">{["dentelle", "lin", "ceinture", "manches longues", "poches", "veste", "pantalon"].map((m) => <li key={m}><a href={`/recherche?q=${encodeURIComponent(m)}`}>{m}</a></li>)}</ul>}
        {q && <p role="status">{modeles(trouve.length)} pour « {q} »</p>}
      </Tetiere>
      {q && (trouve.length ? <ul className="grille">{trouve.map((t, i) => <Carte key={t.id} t={versCarte(t)} tot={i < 4} />)}</ul> : <div className="vide bord"><p>Aucune tenue ne correspond. Essayez une matière, une forme ou un prénom de modèle.</p><a className="btn" href="/tenues">Voir toutes les tenues</a></div>)}
    </Page>
  );
}
