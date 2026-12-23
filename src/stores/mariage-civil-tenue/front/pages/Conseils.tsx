import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { ARTICLES, type Article as Contenu } from "../articles";
import { Carte, Fil, Ld, Tetiere, type Etape } from "../blocs";
import { tenues, versCarte } from "../catalog";
import { Conseils, FilLd, imageArticle } from "../conseils";

const NOM = "Mariage Civil";
const jour = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export async function Article({ a }: { a: Contenu }) {
  const origin = await requestOrigin(), tout = await tenues();
  const etapes: Etape[] = [["Conseils", "/conseils"], [a.carte, `/conseils/${a.slug}`]];
  const editeur = { "@type": "Organization", "@id": `${origin}/#organisation`, name: NOM, url: `${origin}/qui-sommes-nous`, logo: { "@type": "ImageObject", url: `${origin}/stores/mariage-civil-tenue/logo.png` } };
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
          <aside><p>Dans cet article</p><ul>{a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.court}</a></li>)}</ul></aside>
          <div className="art__texte">
            {a.sections.map((s) => <div className="art__section" key={s.id} id={s.id}><h2>{s.h}</h2>{s.corps(tout)}</div>)}
            <div className="art__methode"><h2>Comment nous avons écrit cet article</h2><p>{a.methode}</p>
              <p>Texte rédigé avec l’aide d’une intelligence artificielle, à partir de nos fiches et des sources ci-dessous. Pour en savoir plus sur nous : <a href="/qui-sommes-nous">qui sommes-nous</a>.</p>
              <p>{a.sources.length > 1 ? "Sources" : "Source"} : {a.sources.map(([u, n], k) => <span key={u}>{k ? " ; " : ""}<a href={u} rel="noopener">{n}</a></span>)}.</p></div>
          </div>
        </div>
      </article>
      <section className="citees"><div className="tetiere"><h2>Les tenues de l’article</h2><ul className="rayons">{a.rayons.map(([h, n]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></div>
        <ul className="grille">{a.tenues.flatMap((n) => tout.filter((t) => t.nom === n)).map((t) => <Carte key={t.id} t={versCarte(t)} />)}</ul></section>
      <Conseils slugs={suite} titre="À lire ensuite" />
    </Page>
  );
}

/** Sommaire : répond à « comment s'habiller pour son mariage civil ». */
export async function Sommaire() {
  const origin = await requestOrigin(), etapes: Etape[] = [["Conseils", "/conseils"]];
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${origin}/conseils`, name: "Comment s’habiller pour son mariage civil", inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: { "@type": "ItemList", itemListElement: ARTICLES.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${origin}/conseils/${a.slug}`, name: a.titre })) } }} />
      <FilLd etapes={etapes} />
      <Tetiere fil={etapes} titre="Comment s’habiller pour son mariage civil" texte="Comme vous voulez : ni robe, ni blanc, ni longueur ne sont imposés à la mairie. Reste à choisir une tenue dans laquelle vous marchez, vous vous asseyez et vous signez sans y penser." />
      <section className="conseils conseils--page"><ul className="fiches-lire">{ARTICLES.map((a) => <li key={a.slug}><a href={`/conseils/${a.slug}`}><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} /><h2>{a.carte}</h2><p>{a.resume}</p></a></li>)}</ul></section>
      <section className="recit">
        <div className="recit__texte"><h2>Dans quel ordre décider ?</h2>
          <ol className="puces">
            <li><strong>Le lieu et la saison.</strong> Une salle chauffée et un parvis en janvier ne demandent pas la même tenue qu’un jardin en juin. Voyez les <a href="/manches-longues">manches longues</a> ou le <a href="/lin">lin</a>.</li>
            <li><strong>Robe ou pantalon.</strong> Prenez ce que vous portez déjà. Nos <a href="/robes">robes</a> d’un côté, rangées aussi <a href="/manches">par manches</a>, <a href="/conseils/se-marier-en-pantalon">le guide du pantalon</a> de l’autre.</li>
            <li><strong>Ce que vous voulez couvrir.</strong> Bras, genou, décolleté : <a href="/conseils/robe-mariage-civil-50-ans">le compte est fait, modèle par modèle</a>, et pas seulement pour les 50 ans.</li>
            <li><strong>La teinte.</strong> <a href="/conseils/blanc-casse-ivoire-ecru">Blanc cassé, ivoire ou écru</a> : à décider avant la veste et avant la chemise de votre conjoint.</li>
            <li><strong>Le dessous et l’essai.</strong> À la fenêtre, puis au flash, avec <a href="/conseils/que-porter-sous-une-robe-blanche">les bons sous-vêtements</a>.</li>
          </ol></div>
        <div><h2>Si vous êtes invitée</h2><p><a href="/tenues">Nos tenues</a> sont choisies pour la mariée. Si vous êtes invitée ou témoin, évitez le blanc et l’écru, sauf si le couple vous le demande.</p>
          <h2>Et le jour même ?</h2><p>La cérémonie est courte. <a href="/conseils/duree-mariage-civil">Voici combien de temps elle dure</a>, et à quelle heure commencer à vous habiller.</p></div>
      </section>
    </Page>
  );
}
