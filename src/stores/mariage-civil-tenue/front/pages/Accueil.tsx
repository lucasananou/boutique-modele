import Page from "../Page";
import { Carte, IMG, LigneRayons } from "../blocs";
import { tenues, versCarte } from "../catalog";
import { convient, MANCHES, modeles, TAILLES, VISUELS } from "../contenus";
import { compter } from "./Rayon";

/* Maquette validée par Lucas le 23/12/2026 (projets/ecommerce-niches/lancement-5/mariage-civil-tenue/maquette). */
const SELECTION = ["Marguerite", "Édith", "Violaine", "Mélanie", "Zélie", "Ursule", "Wanda", "Solange"];
const PANTALON = ["Hortense", "Nora", "Audrey", "Paloma"];

export default async function Accueil() {
  const tout = await tenues();
  const choix = (noms: string[], tot?: boolean) => <ul className="grille">{noms.flatMap((n) => { const t = tout.find((x) => x.nom === n); return t ? [<Carte key={t.id} t={versCarte(t)} tot={tot} />] : []; })}</ul>;
  const prix = tout.map((t) => t.prix / 100);
  const justine = tout.find((t) => t.nom === "Justine");
  return (
    <Page>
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
        <ul className="rang">{MANCHES.map(([k, n]) => <li key={k}><a href={`/tenues?manches=${k}`}><img src={`${IMG}${VISUELS[k][0]}.webp`} alt={`${n} : ${VISUELS[k][1]}`} width={640} height={640} loading="lazy" /><b>{n}</b><span>{modeles(tout.filter((t) => t.manches === k).length)}</span></a></li>)}</ul>
      </section>
      <section id="tailles" className="taille"><img src={`${IMG}dentelle.webp`} alt="Une mariée en robe crayon de dentelle blanche dans l’escalier d’une mairie" width={1200} height={1800} loading="lazy" />
        <div><h2>Commencez par votre taille</h2><p>Chaque fiche donne les mesures du vêtement en centimètres, taille par taille. Comparez-les à une robe qui vous va bien.</p>
          <ul className="lignes">{TAILLES.map((t) => <li key={t}><a href={`/tenues?taille=${t}`}><b>{t}</b><span>{modeles(tout.filter((x) => convient(t, x.tailles.map((y) => y.taille))).length)}</span></a></li>)}</ul></div>
      </section>
    </Page>
  );
}
