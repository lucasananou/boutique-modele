import { organizationLd, websiteLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, IMG, Ld, LigneRayons } from "../blocs";
import { Conseils } from "../conseils";
import { tenues, versCarte } from "../catalog";
import { convient, MANCHES, modeles, PAGE_MANCHES, TAILLES, VISUELS } from "../contenus";
import { compter, Styles } from "./Rayon";

/* Maquette validée par Lucas le 23/12/2026 (projets/ecommerce-niches/lancement-5/mariage-civil-tenue/maquette). */
const SELECTION = ["Marguerite", "Édith", "Violaine", "Mélanie", "Zélie", "Ursule", "Wanda", "Solange"];
const PANTALON = ["Hortense", "Nora", "Audrey", "Paloma"];

export default async function Accueil() {
  const tout = await tenues(), origin = await requestOrigin();
  const choix = (noms: string[], tot?: boolean) => <ul className="grille">{noms.flatMap((n) => { const t = tout.find((x) => x.nom === n); return t ? [<Carte key={t.id} t={versCarte(t)} tot={tot} />] : []; })}</ul>;
  const prix = tout.map((t) => t.prix / 100);
  const justine = tout.find((t) => t.nom === "Justine");
  return (
    <Page>
      <Ld data={organizationLd(origin)} /><Ld data={websiteLd(origin)} />
      <div className="hero">
        <picture><source media="(max-width:760px)" srcSet={`${IMG}parvis-m.webp`} /><img src={`${IMG}parvis.webp`} alt="Une mariée en robe midi blanche sort de la mairie, un bouquet à la main" width={2200} height={1467} fetchPriority="high" /></picture>
        <div><h1>Vous vous mariez à la mairie</h1><p>{tout.length} robes, combinaisons et tailleurs blancs ou très clairs, de {Math.min(...prix)} à {Math.max(...prix)}&nbsp;€. Livraison offerte en France.</p><a className="btn" href="/tenues">Voir les tenues</a></div>
      </div>
      <section id="tenues">
        <div className="tetiere"><h2>Nos tenues de mairie</h2><LigneRayons nb={compter(tout)} total={tout.length} actif="tenues" /></div>
        {choix(SELECTION, true)}
        <p className="suite"><a className="btn contour" href="/tenues">Voir les {tout.length} tenues</a></p>
      </section>
      <section id="tailleurs">
        {justine && <div className="scene"><img src={`${IMG}tailleur.webp`} alt="Une mariée aux cheveux gris en gilet et pantalon écrus, au bras de son mari dans une rue de centre-ville" width={2200} height={1467} loading="lazy" /><div><h2>Se marier en pantalon</h2><p>Gilet croisé et pantalon large, vendus ensemble, {justine.prix / 100}&nbsp;€.</p><a className="btn" href={`/produit/${justine.slug}`}>Voir l’ensemble Justine</a></div></div>}
        {choix(PANTALON)}
      </section>
      <section id="manches" className="manches"><div className="tetiere"><h2>Avec ou sans manches</h2></div>
        <ul className="rang">{MANCHES.map(([k, n]) => <li key={k}><a href={PAGE_MANCHES[k] ?? `/tenues?manches=${k}`}><img src={`${IMG}${VISUELS[k][0]}.webp`} alt={`${n} : ${VISUELS[k][1]}`} width={640} height={640} loading="lazy" /><b>{n}</b><span>{modeles(tout.filter((t) => t.manches === k).length)}</span></a></li>)}</ul>
      </section>
      <section id="tailles" className="taille"><img src={`${IMG}dentelle.webp`} alt="Une mariée en robe crayon de dentelle blanche dans l’escalier d’une mairie" width={1200} height={1800} loading="lazy" />
        <div><h2>Commencez par votre taille</h2><p>Chaque fiche donne les mesures du vêtement en centimètres, taille par taille. Comparez-les à une robe qui vous va bien.</p>
          <ul className="lignes">{TAILLES.map((t) => <li key={t}><a href={`/tenues?taille=${t}`}><b>{t}</b><span>{modeles(tout.filter((x) => convient(t, x.tailles.map((y) => y.taille))).length)}</span></a></li>)}</ul></div>
      </section>
      <section id="chercher" className="recit">
        <div className="recit__texte"><h2>Une boutique pour la mairie, rien d’autre</h2>
          <p>Un mariage civil se passe assise, debout, puis sur un parvis. Il lui faut une tenue dans laquelle on marche et on signe, pas une robe de bal. Nous ne vendons que cela : <a href="/robes">des robes</a>, <a href="/combinaisons">des combinaisons</a> et <a href="/tailleurs-et-vestes">des tailleurs</a> blancs ou très clairs, sans traîne ni jupon.</p>
          <p>Nous ne les fabriquons pas et nous n’inventons pas ce que le fabricant ne dit pas : une matière ou une mesure absente est écrite comme absente. Pour savoir qui vend et d’où viennent les vêtements, lisez <a href="/qui-sommes-nous">qui sommes-nous</a>. Les <a href="/livraison-retours">délais et les retours</a> sont expliqués, et vous pouvez <a href="/contact">nous écrire</a>.</p>
          <p>Quelle couleur, pour la mairie ? Tout sauf le blanc franc et l’ivoire, réservés à la mariée. En dehors de ça, le choix se fait selon la saison et le lieu, pas selon une règle stricte ; les tons unis ou les imprimés discrets passent bien en photo de groupe.</p></div>
        <div><h2>Chercher par envie</h2><Styles tout={tout} /></div>
      </section>
      <Conseils slugs={["duree-mariage-civil", "se-marier-en-pantalon", "robe-mariage-civil-50-ans"]} titre="Préparer la mairie" />
    </Page>
  );
}
