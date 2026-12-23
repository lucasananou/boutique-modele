import { breadcrumbLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import { ARTICLES, type Article } from "./articles";
import { IMG, Ld, type Etape } from "./blocs";

export const imageArticle = (a: Article) => `${IMG}articles/${a.image.src}.webp`;
/** Cartes de conseils, dans l'ordre demandé. */
export const Conseils = ({ slugs, titre = "À lire avant de choisir" }: { slugs: string[]; titre?: string }) => (
  <section className="conseils-bloc"><div className="haut"><h2>{titre}</h2><div className="onglets"><a href="/conseils">Tous les conseils</a></div></div>
    <ul className="conseils">{slugs.flatMap((s) => ARTICLES.filter((a) => a.slug === s)).map((a) => <li key={a.slug}><a href={`/conseils/${a.slug}`}><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} loading="lazy" /><h3>{a.carte}</h3><p>{a.resume}</p></a></li>)}</ul>
  </section>
);
/** Fil d'Ariane en données structurées. */
export async function FilLd({ etapes }: { etapes: Etape[] }) {
  return <Ld data={breadcrumbLd([{ name: "Accueil", path: "/" }, ...etapes.map(([name, path]) => ({ name, path }))], await requestOrigin())} />;
}
