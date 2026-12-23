import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { ARTICLES, type Article as Contenu } from "../articles";
import { Bandeau, Carte, Fil, Ld, type Etape } from "../blocs";
import { robes, versCarte } from "../catalog";
import { Conseils, FilLd, imageArticle } from "../conseils";

const NOM = "Bal de Promo";
const jour = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export async function Article({ a }: { a: Contenu }) {
  const origin = await requestOrigin(), tout = await robes();
  const etapes: Etape[] = [["Conseils", "/conseils"], [a.carte, `/conseils/${a.slug}`]];
  const editeur = { "@type": "Organization", "@id": `${origin}/#organisation`, name: NOM, url: `${origin}/qui-sommes-nous`, logo: { "@type": "ImageObject", url: `${origin}/stores/bal-de-promo/logo.png` } };
  const i = ARTICLES.findIndex((x) => x.slug === a.slug), suite = [1, 2, 3].map((k) => ARTICLES[(i + k) % ARTICLES.length].slug);
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: a.titre, description: a.meta, image: [`${origin}${imageArticle(a)}`], datePublished: a.date, inLanguage: "fr-FR", author: editeur, publisher: editeur, mainEntityOfPage: `${origin}/conseils/${a.slug}` }} />
      <FilLd etapes={etapes} />
      <article className="art">
        <div className="art__tete">
          <div><Fil etapes={etapes} /><h1>{a.titre}</h1><p className="chapo">{a.chapo}</p><p className="gris-txt">Par <a rel="author" href="/qui-sommes-nous">{NOM}</a>, le <time dateTime={a.date}>{jour(a.date)}</time></p></div>
          <figure><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} fetchPriority="high" /><figcaption>{a.image.legende}</figcaption></figure>
        </div>
        <div className="art__corps">
          <aside><p>Dans cet article</p><ol>{a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.court}</a></li>)}</ol></aside>
          <div className="art__texte">
            {a.sections.map((s) => <div className="art__section" key={s.id} id={s.id}><h2>{s.h}</h2>{s.corps(tout)}</div>)}
            <div className="art__methode"><h2>Comment nous avons écrit cet article</h2><p>{a.methode}</p>
              <p>Texte rédigé avec l’aide d’une intelligence artificielle, à partir de nos fiches{a.sources.length > 0 && " et des sources ci-dessous"}. Pour en savoir plus sur nous : <a href="/qui-sommes-nous">qui sommes-nous</a>.</p>
              {a.sources.length > 0 && <p>{a.sources.length > 1 ? "Sources" : "Source"} : {a.sources.map(([u, n], k) => <span key={u}>{k ? " ; " : ""}<a href={u} rel="noopener">{n}</a></span>)}.</p>}</div>
          </div>
        </div>
      </article>
      <section className="gris"><div className="haut"><h2>Les robes de l’article</h2><div className="onglets onglets--libres">{a.rayons.map(([h, n]) => <a key={h} href={h}>{n}</a>)}</div></div>
        <ul className="grille">{a.robes.flatMap((n) => tout.filter((r) => r.nom === n)).map((r) => <Carte key={r.id} r={versCarte(r)} />)}</ul></section>
      <Conseils slugs={suite} titre="À lire ensuite" />
    </Page>
  );
}

/** Sommaire : répond à « comment s'habiller pour un bal de promo ». */
export async function Sommaire() {
  const origin = await requestOrigin(), etapes: Etape[] = [["Conseils", "/conseils"]];
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${origin}/conseils`, name: "Comment s’habiller pour un bal de promo", inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: { "@type": "ItemList", itemListElement: ARTICLES.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${origin}/conseils/${a.slug}`, name: a.titre })) } }} />
      <FilLd etapes={etapes} />
      <Bandeau fil={etapes} titre="Comment s’habiller pour un bal de promo" texte="Une tenue de fête dans laquelle tu peux danser. Longue, midi ou courte : aucune n’est obligatoire, sauf si ton école le demande." />
      <section><ul className="conseils">{ARTICLES.map((a) => <li key={a.slug}><a href={`/conseils/${a.slug}`}><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} /><h2>{a.carte}</h2><p>{a.resume}</p></a></li>)}</ul></section>
      <section className="gris recit">
        <div className="recit__texte"><h2>Dans quel ordre décider ?</h2>
          <ol className="puces">
            <li><strong>Le bal lui-même.</strong> Le lieu, l’heure, le thème. Cherche d’abord <a href="/conseils/date-bal-de-promo">la date du bal</a> et ce que l’école accepte.</li>
            <li><strong>La longueur.</strong> <a href="/robes-courtes">Courte</a> pour bouger, <a href="/robes-midi">midi</a> pour ne rien surveiller, <a href="/robes-longues">longue</a> pour le grand soir. Au collège, lis <a href="/conseils/robe-bal-de-promo-3e">quelle robe pour un bal de 3e</a>.</li>
            <li><strong>La couleur.</strong> Celle que tu portes déjà avec plaisir. Nos robes sont rangées <a href="/couleurs">par couleur</a>, et <a href="/robes">toutes sur une page</a> si tu préfères filtrer.</li>
            <li><strong>Les chaussures, puis l’ourlet.</strong> Dans cet ordre, <a href="/conseils/chaussures-robe-longue">voici pourquoi</a>.</li>
            <li><strong>L’essai en mouvement.</strong> Assise, bras levés, en dansant. Encore plus si c’est <a href="/conseils/robe-bustier-qui-tient">une robe bustier</a>.</li>
          </ol></div>
        <div className="recit__chiffres"><h2>Et sans robe ?</h2><p>Un pantalon habillé et une belle chemise, une combinaison ou un costume conviennent aussi bien. Nous ne vendons que des robes, mais personne n’est obligé d’en porter une.</p><p>Emprunter, louer ou acheter d’occasion reste une bonne idée : une tenue de bal ne ressort pas souvent du placard.</p></div>
      </section>
    </Page>
  );
}
