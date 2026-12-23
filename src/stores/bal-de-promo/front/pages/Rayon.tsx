import type { SearchParams } from "@/stores/front";
import { itemListLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Bandeau, Carte, IMG, Ld, type Etape } from "../blocs";
import { Grille } from "../Grille";
import { robes, versCarte, type Robe } from "../catalog";
import { Complement } from "../complements";
import { Conseils, FilLd } from "../conseils";
import { COULEURS, LONGUEURS, STYLES, type Rayon as R } from "../contenus";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const liste = (v: string | string[] | undefined) => un(v).split(",").filter(Boolean);

/* Trois conseils par rayon. */
const LIRE: Record<string, string[]> = {
  "robes-longues": ["chaussures-robe-longue", "defroisser-robe-satin-tulle", "date-bal-de-promo"], "robes-midi": ["robe-bal-de-promo-3e", "robe-bustier-qui-tient", "date-bal-de-promo"], "robes-courtes": ["robe-bal-de-promo-3e", "robe-bustier-qui-tient", "date-bal-de-promo"],
  "jupes-amples": ["defroisser-robe-satin-tulle", "chaussures-robe-longue", "robe-bustier-qui-tient"], "robes-a-paillettes": ["defroisser-robe-satin-tulle", "chaussures-robe-longue", "date-bal-de-promo"], "robes-en-satin": ["defroisser-robe-satin-tulle", "robe-bustier-qui-tient", "chaussures-robe-longue"],
  "robes-moins-de-100-euros": ["robe-bal-de-promo-3e", "date-bal-de-promo", "defroisser-robe-satin-tulle"], "robes-manches-longues": ["robe-bal-de-promo-3e", "chaussures-robe-longue", "date-bal-de-promo"], "robes-grandes-tailles": ["robe-bustier-qui-tient", "chaussures-robe-longue", "date-bal-de-promo"],
  bordeaux: ["defroisser-robe-satin-tulle", "robe-bustier-qui-tient", "chaussures-robe-longue"], noir: ["chaussures-robe-longue", "defroisser-robe-satin-tulle", "robe-bustier-qui-tient"],
  robes: ["date-bal-de-promo", "robe-bal-de-promo-3e", "chaussures-robe-longue"],
};

export default async function Rayon({ r, chemin, filtre, sp, couleur, longueurs }: { r: R; chemin: string; filtre: (x: Robe) => boolean; sp: SearchParams; couleur?: string; longueurs: boolean }) {
  const tout = await robes(), base = tout.filter(filtre), origin = await requestOrigin();
  const etapes: Etape[] = r.slug === "robes" ? [[r.nom, chemin]] : couleur ? [["Couleurs", "/couleurs"], [r.nom, chemin]] : [["Toutes les robes", "/robes"], [r.titre, chemin]];
  const { "@context": _, ...items } = itemListLd(base.map((x) => ({ slug: x.slug, name: x.produit.name })), origin, base.length);
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${origin}${chemin}`, url: `${origin}${chemin}`, name: r.titre, description: r.description, inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: items }} />
      <FilLd etapes={etapes} />
      <Bandeau fil={etapes} titre={r.titre} texte={r.texte} />
      <section className="rayon"><Grille robes={base.map(versCarte)} initial={{ couleur: couleur ? [] : liste(sp.couleur), taille: liste(sp.taille), longueur: longueurs ? liste(sp.longueur) : [], tri: un(sp.tri) }} couleur={couleur} longueurs={longueurs} /></section>
      <Complement slug={r.slug} liste={base} tout={tout} />
      <Conseils slugs={LIRE[r.slug] ?? ["date-bal-de-promo", "chaussures-robe-longue", "robe-bal-de-promo-3e"]} />
    </Page>
  );
}

export async function Couleurs() {
  const tout = await robes(), origin = await requestOrigin(), etapes: Etape[] = [["Couleurs", "/couleurs"]];
  const n = (c: string) => tout.filter((r) => r.familles.includes(c)).length;
  const tri = [...COULEURS].sort((a, b) => n(b.slug) - n(a.slug)), dernier = tri[tri.length - 1];
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${origin}/couleurs`, name: "Les robes de bal par couleur", inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: { "@type": "ItemList", itemListElement: COULEURS.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${origin}/couleur/${c.slug}`, name: c.titre })) } }} />
      <FilLd etapes={etapes} />
      <Bandeau fil={etapes} titre="Les robes de bal par couleur" texte="Dix familles de couleurs. Chaque robe garde le nom exact de sa teinte sur sa fiche." />
      <section><ul className="couleurs">{COULEURS.map((c) => <li key={c.slug}><a href={`/couleur/${c.slug}`}><img src={`${IMG}couleur-${c.slug}.webp`} alt={`Robe de bal, ${c.nom.toLowerCase()}`} width={560} height={560} /><span><b>{c.nom}</b> {n(c.slug)} robes</span></a></li>)}</ul></section>
      <section className="gris recit">
        <div className="recit__texte"><h2>Où as-tu le plus de choix ?</h2>
          <p>Dans le <a href={`/couleur/${tri[0].slug}`}>{tri[0].nom.toLowerCase()}</a>, avec {n(tri[0].slug)} modèles, puis le <a href={`/couleur/${tri[1].slug}`}>{tri[1].nom.toLowerCase()}</a>, {n(tri[1].slug)}. Le plus rare est le <a href={`/couleur/${dernier.slug}`}>{dernier.nom.toLowerCase()}</a> : {n(dernier.slug)} robes seulement. Une même robe compte dans chaque couleur où elle existe.</p>
          <h2>Une couleur, puis ta taille</h2>
          <p>Toutes les tailles n’existent pas dans toutes les teintes. Ouvre ta couleur, filtre par taille, et la photo montre une teinte disponible pour toi. L’écran change un peu les nuances : regarde la robe en plein jour quand elle arrive. Pour comparer toutes les teintes à la fois, ouvre <a href="/robes">toutes les robes</a> ; pour accorder le reste, lis <a href="/conseils">nos conseils</a>.</p></div>
        <div className="recit__chiffres"><h2>Ou choisis autrement</h2><ul className="liens">{[...LONGUEURS, ...STYLES].map((x) => <li key={x.slug}><a href={`/${x.slug}`}>{x.titre}</a></li>)}</ul></div>
      </section>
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
