import type { SearchParams } from "@/stores/front";
import { itemListLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, IMG, Ld, LigneRayons, Tetiere, type Etape } from "../blocs";
import { Complement } from "../complements";
import { Conseils, FilLd } from "../conseils";
import { Grille } from "../Grille";
import { tenues, versCarte, type Tenue } from "../catalog";
import { duStyle, MANCHES, modeles, PAGE_MANCHES, RAYONS, STYLES, VISUELS, type Rayon as R } from "../contenus";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const liste = (v: string | string[] | undefined) => un(v).split(",").filter(Boolean);
/** Nombre de tenues par rayon. */
export const compter = (t: Tenue[]) => t.reduce<Record<string, number>>((n, x) => ({ ...n, [x.rayon]: (n[x.rayon] ?? 0) + 1 }), {});

/* Trois conseils par rayon. */
const DUREE = "duree-mariage-civil", PANTALON = "se-marier-en-pantalon", TEINTES = "blanc-casse-ivoire-ecru", AGE = "robe-mariage-civil-50-ans", DESSOUS = "que-porter-sous-une-robe-blanche";
const LIRE: Record<string, string[]> = {
  tenues: [DUREE, PANTALON, TEINTES], robes: [AGE, DESSOUS, TEINTES], "robes-au-genou": [DUREE, DESSOUS, AGE], "robes-midi": [AGE, DUREE, TEINTES], "robes-longues": [TEINTES, DESSOUS, DUREE],
  combinaisons: [PANTALON, DESSOUS, DUREE], "tailleurs-et-vestes": [PANTALON, TEINTES, AGE], "jupes-et-pantalons": [PANTALON, TEINTES, DESSOUS], "manches-longues": [DUREE, AGE, TEINTES], "manches-trois-quarts": [AGE, DUREE, DESSOUS],
  dentelle: [DESSOUS, AGE, TEINTES], lin: [TEINTES, PANTALON, DESSOUS], "grandes-tailles": [AGE, PANTALON, DUREE], "moins-de-110-euros": [AGE, DUREE, DESSOUS],
};

export default async function Rayon({ r, filtre, sp }: { r: R; filtre: (x: Tenue) => boolean; sp: SearchParams }) {
  const tout = await tenues(), base = r.slug === "robes" ? RAYONS.flatMap((l) => tout.filter((t) => t.rayon === l.slug && filtre(t))) : tout.filter(filtre), origin = await requestOrigin(), chemin = `/${r.slug}`;
  const mere: Etape = r.slug.startsWith("robes-") ? ["Robes", "/robes"] : r.slug.startsWith("manches-") ? ["Manches", "/manches"] : ["Toutes les tenues", "/tenues"];
  const etapes: Etape[] = r.slug === "tenues" ? [["Toutes les tenues", chemin]] : [mere, [r.nom, chemin]];
  const { "@context": _, ...items } = itemListLd(base.map((x) => ({ slug: x.slug, name: x.produit.name })), origin, base.length);
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${origin}${chemin}`, url: `${origin}${chemin}`, name: r.titre, description: r.description, inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: items }} />
      <FilLd etapes={etapes} />
      <Tetiere fil={etapes} titre={r.titre} texte={r.texte}><LigneRayons nb={compter(tout)} total={tout.length} actif={r.slug} /></Tetiere>
      <Grille tenues={base.map(versCarte)} initial={{ type: liste(sp.type), longueur: liste(sp.longueur), taille: liste(sp.taille), teinte: liste(sp.teinte), manches: liste(sp.manches), tri: un(sp.tri) }} />
      <Complement slug={r.slug} liste={base} tout={tout} />
      <Conseils slugs={LIRE[r.slug]} />
    </Page>
  );
}

export async function Manches() {
  const tout = await tenues(), origin = await requestOrigin(), etapes: Etape[] = [["Manches", "/manches"]];
  const n = (k: string) => tout.filter((t) => t.manches === k).length;
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${origin}/manches`, name: "Choisir ses manches", inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` } }} />
      <FilLd etapes={etapes} />
      <Tetiere fil={etapes} titre="Choisir ses manches" texte="Nues, à mi-bras ou jusqu’au poignet : partez de là si c’est ce qui compte le plus pour vous." />
      <section className="manches manches--page"><ul className="rang">{MANCHES.map(([k, n]) => <li key={k}><a href={PAGE_MANCHES[k] ?? `/tenues?manches=${k}`}><img src={`${IMG}${VISUELS[k][0]}.webp`} alt={VISUELS[k][1]} width={640} height={640} /><b>{n}</b><span>{modeles(tout.filter((t) => t.manches === k).length)}</span></a></li>)}</ul></section>
      <section className="recit">
        <div className="recit__texte"><h2>Quelle manche pour quelle saison ?</h2>
          <p>De novembre à mars, les <a href="/manches-longues">manches longues</a> évitent la veste par-dessus la robe : {n("longues")} modèles, vestes comprises. Au printemps et en automne, les <a href="/manches-trois-quarts">manches trois-quarts</a> couvrent le coude et laissent voir le poignet : {n("trois-quarts")} modèles. En plein été, sans manches ou à manches courtes, avec un <a href="/tailleurs-et-vestes">boléro</a> pour le soir.</p>
          <h2>Une manche se règle, une épaule rarement</h2>
          <p>Raccourcir une manche est une petite retouche. Déplacer une épaule en est une grande. À l’essayage, regardez donc d’abord où tombe la couture de l’épaule, puis la longueur. Levez les bras, pliez le coude, faites le geste de signer. La plupart de nos fabricants ne donnent pas la longueur de manche ; quand ils la donnent, elle est dans le tableau de la fiche.</p>
          <p>Pour voir toutes les coupes à la fois, ouvrez <a href="/robes">toutes les robes</a> ou <a href="/tenues">toutes les tenues</a>. Vous cherchez surtout à couvrir les bras ? Lisez <a href="/conseils/robe-mariage-civil-50-ans">ce que chaque robe couvre vraiment</a>.</p></div>
        <div><h2>Ou choisissez autrement</h2><ul className="liens">{[...RAYONS, ...STYLES.filter((s) => !s.slug.startsWith("manches"))].map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.titre}</a></li>)}</ul></div>
      </section>
    </Page>
  );
}
/** Rayons transversaux, avec leur nombre de modèles. */
export const Styles = ({ tout }: { tout: Tenue[] }) => <ul className="lignes styles">{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}><b>{s.nom}</b><span>{modeles(tout.filter((t) => duStyle(s.slug, t)).length)}</span></a></li>)}</ul>;

const plat = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const VIDES = ["mariage", "civil", "mairie", "tenue", "tenues", "de", "la", "le", "les", "en", "a", "au", "avec", "pour", "et"];
export async function Recherche({ sp }: { sp: SearchParams }) {
  const q = un(sp.q).slice(0, 80).trim();
  const mots = plat(q).split(/[^a-z0-9]+/).filter((m) => m.length > 1 && !VIDES.includes(m)).map((m) => (m.length > 3 ? m.replace(/e?s?$/, "") : m));
  // « manches longues », « sans manches » : comparées au type de manches, pas aux mots de la fiche.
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
        {q && <p role="status">{modeles(trouve.length)} pour « {q} »</p>}
      </Tetiere>
      {q && (trouve.length ? <ul className="grille">{trouve.map((t, i) => <Carte key={t.id} t={versCarte(t)} tot={i < 4} />)}</ul> : <div className="vide bord"><p>Aucune tenue ne correspond. Essayez une matière, une forme ou un prénom de modèle.</p><a className="btn" href="/tenues">Voir toutes les tenues</a></div>)}
    </Page>
  );
}
