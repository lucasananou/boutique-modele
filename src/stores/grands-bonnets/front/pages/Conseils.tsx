import { requestOrigin } from "@/lib/site";
import Page, { maTaille } from "../Page";
import { ARTICLES, type Article as Contenu } from "../articles";
import { Carte, Entete, Fil, Insecable, Ld, type Etape } from "../blocs";
import { modelesEnVente, versCarte } from "../catalog";
import { Conseils, FilLd, imageArticle } from "../conseils";
import { lireTaille } from "../tailles";

const NOM = "Grands Bonnets";
const jour = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export async function Article({ a }: { a: Contenu }) {
  const [origin, tout, taille] = await Promise.all([requestOrigin(), modelesEnVente(), maTaille()]);
  const etapes: Etape[] = [["Conseils", "/conseils"], [a.carte, `/conseils/${a.slug}`]], t = lireTaille(taille);
  const editeur = { "@type": "Organization", "@id": `${origin}/#organisation`, name: NOM, url: `${origin}/qui-sommes-nous`, logo: { "@type": "ImageObject", url: `${origin}/stores/grands-bonnets/logo.png` } };
  const i = ARTICLES.findIndex((x) => x.slug === a.slug), suite = [1, 2, 3].map((k) => ARTICLES[(i + k) % ARTICLES.length].slug);
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: a.titre, description: a.meta, image: [`${origin}${imageArticle(a)}`], datePublished: a.date, inLanguage: "fr-FR", author: editeur, publisher: editeur, mainEntityOfPage: `${origin}/conseils/${a.slug}` }} />
      <FilLd etapes={etapes} />
      <article className="art large">
        <div className="art__tete">
          <div><Fil etapes={etapes} /><h1><Insecable t={a.titre} /></h1><p className="chapo">{a.chapo}</p><p className="gris-txt">Par <a rel="author" href="/qui-sommes-nous">{NOM}</a>, le <time dateTime={a.date}>{jour(a.date)}</time></p></div>
          <figure><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} fetchPriority="high" /><figcaption>{a.image.legende}</figcaption></figure>
        </div>
        <div className="art__corps">
          <aside><p>Dans cet article</p><ul>{a.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.court}</a></li>)}</ul></aside>
          <div className="art__texte prose">
            {a.sections.map((s) => <div className="art__section" key={s.id} id={s.id}><h2><Insecable t={s.h} /></h2>{s.corps(tout)}</div>)}
            <div className="art__methode"><h2>Comment nous avons écrit cet article</h2><p>{a.methode}</p>
              <p>Texte rédigé avec l’aide d’une intelligence artificielle, à partir de nos fiches et des sources ci-dessous. Pour en savoir plus sur nous : <a href="/qui-sommes-nous">qui sommes-nous</a>.</p>
              <p>{a.sources.length > 1 ? "Sources" : "Source"} : {a.sources.map(([u, n], k) => <span key={u}>{k ? " ; " : ""}<a href={u} rel="noopener">{n}</a></span>)}.</p></div>
          </div>
        </div>
      </article>
      <section className="citees large"><div className="barre"><h2>Les modèles de l’article</h2><ul className="renvois">{a.rayons.map(([h, n]) => <li key={h}><a href={h}>{n}</a></li>)}</ul></div>
        <ul className="grille">{a.modeles.flatMap((n) => tout.filter((m) => m.nom === n)).flatMap((m) => versCarte(m) ?? []).map((m) => <Carte key={m.s} m={m} i={0} t={{ d: null, b: null }} />)}</ul>
        {t.d && t.b && <p className="gris-txt">Votre taille, {t.d}{t.b}, est gardée : <a href="/soutiens-gorge">voir ce qui existe pour vous</a>.</p>}</section>
      <Conseils slugs={suite} titre="À lire ensuite" />
    </Page>
  );
}

/** Sommaire : répond à « comment choisir son soutien-gorge forte poitrine ». */
export async function Sommaire() {
  const origin = await requestOrigin(), etapes: Etape[] = [["Conseils", "/conseils"]];
  return (
    <Page>
      <Ld data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${origin}/conseils`, name: "Choisir son soutien-gorge avec une forte poitrine", inLanguage: "fr-FR", isPartOf: { "@id": `${origin}/#site` }, mainEntity: { "@type": "ItemList", itemListElement: ARTICLES.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${origin}/conseils/${a.slug}`, name: a.titre })) } }} />
      <FilLd etapes={etapes} />
      <Entete fil={etapes} titre="Choisir son soutien-gorge avec une forte poitrine" texte="Dans l’ordre : le tour de dos, la lettre, puis la forme du bonnet. La couleur et la dentelle viennent après. Chaque guide part des mesures de nos modèles, en centimètres." />
      <section className="conseils large conseils--page"><ul className="lire">{ARTICLES.map((a) => <li key={a.slug}><a href={`/conseils/${a.slug}`}><img src={imageArticle(a)} alt={a.image.alt} width={1200} height={800} /><h2>{a.carte}</h2><p>{a.resume}</p></a></li>)}</ul></section>
      <section className="apres"><div className="large">
        <div className="apres__texte"><h2>Les quatre décisions, dans l’ordre</h2>
          <ol className="puces">
            <li><strong>Le tour de dos.</strong> Il se mesure sous la poitrine, mètre bien ajusté. <a href="/guide-des-tailles">Le guide des tailles</a> fait le calcul. Si votre bande remonte déjà, <a href="/conseils/soutien-gorge-qui-remonte-dans-le-dos">commencez par là</a>.</li>
            <li><strong>La lettre.</strong> Elle n’a pas la même valeur partout. Pour une marque étrangère, <a href="/conseils/taille-soutien-gorge-uk-us-france">convertissez-la</a>, puis vérifiez en centimètres.</li>
            <li><strong>La forme du bonnet.</strong> <a href="/conseils/bonnet-moule-mousse-ou-souple">Moulé, mousse fine ou souple</a> : au-delà du K, le choix se resserre.</li>
            <li><strong>L’armature.</strong> C’est une affaire de goût jusqu’au J. <a href="/conseils/soutien-gorge-avec-ou-sans-armature">Voici ce qui change</a> avec ou sans.</li>
          </ol></div>
        <div className="apres__texte"><h2>À l’essayage, quatre coups d’œil</h2>
          <p>La bande est à l’horizontale, vue de dos. Les bonnets contiennent toute la poitrine, sans pli ni bourrelet. Le milieu se pose à plat entre les seins. Les bretelles tiennent sans marquer. S’il y a un vide, lisez <a href="/conseils/soutien-gorge-qui-baille">que faire d’un bonnet qui bâille</a>.</p>
          <p>Laissez les étiquettes en place : le retour reste possible pendant <a href="/livraison-retours">14 jours</a>. Vous pouvez ensuite partir de <a href="/soutiens-gorge">tous les modèles</a> ou d’un <a href="/bonnet-g">bonnet précis</a>.</p></div>
      </div></section>
    </Page>
  );
}
