import type { SearchParams } from "@/stores/front";
import Page from "../Page";
import { Bandeau, Carte, IMG } from "../blocs";
import { Grille } from "../Grille";
import { robes, versCarte, type Robe } from "../catalog";
import { COULEURS, type Rayon as R } from "../contenus";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const liste = (v: string | string[] | undefined) => un(v).split(",").filter(Boolean);

export default async function Rayon({ r, filtre, sp, couleur, longueurs }: { r: R; filtre: (x: Robe) => boolean; sp: SearchParams; couleur?: string; longueurs: boolean }) {
  const base = (await robes()).filter(filtre);
  return (
    <Page>
      <Bandeau titre={r.titre} texte={r.texte} />
      <section className="rayon"><Grille robes={base.map(versCarte)} initial={{ couleur: couleur ? [] : liste(sp.couleur), taille: liste(sp.taille), longueur: longueurs ? liste(sp.longueur) : [], tri: un(sp.tri) }} couleur={couleur} longueurs={longueurs} /></section>
    </Page>
  );
}

export async function Couleurs() {
  const tout = await robes();
  return (
    <Page>
      <Bandeau titre="Les robes par couleur" texte="Dix familles de couleurs. Chaque robe garde le nom exact de sa teinte sur sa fiche." />
      <section><ul className="couleurs">{COULEURS.map((c) => { const x = tout.filter((r) => r.familles.includes(c.slug)); return <li key={c.slug}><a href={`/couleur/${c.slug}`}><img src={`${IMG}couleur-${c.slug}.webp`} alt="" width={560} height={560} /><span><b>{c.nom}</b> {x.length} robes</span></a></li>; })}</ul></section>
    </Page>
  );
}

const plat = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
export async function Recherche({ sp }: { sp: SearchParams }) {
  const q = un(sp.q).slice(0, 80).trim();
  const mots = plat(q).split(/[^a-z0-9]+/).filter((m) => m.length > 1 && !["robe", "robes", "bal", "de", "la", "le", "en", "a", "promo"].includes(m)).map((m) => (m.length > 3 ? m.replace(/e?s?$/, "") : m));
  const texte = (r: Robe) => plat([r.nom, r.type, r.court, r.texte.join(" "), r.matiere, r.couleurs.map((c) => c.nom).join(" "), r.familles.join(" ")].join(" "));
  const trouve = q ? (await robes()).filter((r) => mots.every((m) => texte(r).includes(m))) : [];
  return (
    <Page>
      <Bandeau titre="Rechercher une robe"><form className="recherche" role="search"><input type="search" name="q" defaultValue={q} aria-label="Ta recherche" placeholder="satin rouge, tulle, sequins…" /><button className="btn">Chercher</button></form></Bandeau>
      <section className="rayon">{q ? <><div className="compte-robes"><p role="status">{trouve.length} robe{trouve.length > 1 ? "s" : ""} pour « {q} »</p></div>
        {trouve.length ? <ul className="grille">{trouve.map((r) => <Carte key={r.id} r={versCarte(r)} coloris={r.couleurs.find((c) => mots.some((m) => plat(c.nom + " " + c.famille).includes(m)))?.nom} />)}</ul> : <div className="vide"><p>Rien pour cette recherche. Essaie une couleur ou une matière, ou parcours toutes les robes.</p><a className="btn" href="/robes">Voir toutes les robes</a></div>}</>
        : <div className="onglets onglets--libres">{["satin", "tulle", "sequins", "bustier", "dos lacé", "manches", "nœud"].map((m) => <a key={m} href={`/recherche?q=${encodeURIComponent(m)}`}>{m}</a>)}</div>}</section>
    </Page>
  );
}
