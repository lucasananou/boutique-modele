import { organizationLd, websiteLd } from "@/lib/jsonld";
import { requestOrigin } from "@/lib/site";
import Page from "../Page";
import { Carte, IMG, Ld } from "../blocs";
import { Conseils } from "../conseils";
import { robes, versCarte } from "../catalog";
import { COULEURS, duStyle, STYLES } from "../contenus";

/* Maquette validée par Lucas le 23/12/2026. Sélection à la main : photos en pied, fond clair. */
const MOMENT = ["Bouquet", "Cascade", "Slow", "Mirabelle", "Pivoine", "Éventail", "Minuit", "Gala"];
const DANSE = ["Coquelicot", "Tango", "Comète", "Guimauve"];
const COURTES = ["Disco", "Meringue", "Pop", "Frou-frou"];

export default async function Accueil() {
  const tout = await robes(), origin = await requestOrigin();
  const choix = (noms: string[], tot?: boolean) => <ul className="grille">{noms.flatMap((n) => { const r = tout.find((x) => x.nom === n); return r ? [<Carte key={r.id} r={versCarte(r)} tot={tot} />] : []; })}</ul>;
  const nb = (slug: string) => tout.filter((r) => r.rayon === slug).length;
  const prix = tout.map((r) => r.prix / 100);
  return (
    <Page>
      <Ld data={organizationLd(origin)} /><Ld data={websiteLd(origin)} />
      <div className="hero">
        <picture><source media="(max-width:760px)" srcSet={`${IMG}duo.webp`} /><img src={`${IMG}arrivee.webp`} alt="Trois amies en robe de soirée arrivent au bal" width={2000} height={1333} fetchPriority="high" /></picture>
        <div><h1>Ta robe pour le bal de promo</h1><p>{tout.length} modèles longs, midi et courts, de {Math.min(...prix)} à {Math.max(...prix)} €. Livraison offerte en France.</p><a className="btn" href="/robes">Voir les robes</a></div>
      </div>
      <section id="robes">
        <div className="haut"><h2>Les robes du moment</h2><div className="onglets"><a href="/robes-longues">Longues ({nb("robes-longues")})</a><a href="/robes-midi">Midi ({nb("robes-midi")})</a><a href="/robes-courtes">Courtes ({nb("robes-courtes")})</a></div></div>
        {choix(MOMENT, true)}
        <p className="suite"><a className="btn contour" href="/robes">Voir les {tout.length} robes</a></p>
      </section>
      <section id="couleurs" className="gris"><div className="haut"><h2>Choisis ta couleur</h2></div>
        <ul className="couleurs">{COULEURS.map((c) => <li key={c.slug}><a href={`/couleur/${c.slug}`}><img src={`${IMG}couleur-${c.slug}.webp`} alt={`Robe de bal, ${c.nom.toLowerCase()}`} width={560} height={560} loading="lazy" /><span><b>{c.nom}</b> {tout.filter((r) => r.familles.includes(c.slug)).length} robes</span></a></li>)}</ul>
      </section>
      <section className="scene"><img src={`${IMG}danse.webp`} alt="Robe longue en tulle fuchsia sur la piste de danse" width={2000} height={1333} loading="lazy" /><div><h2>Celles qui tournent bien</h2><p>Tulle, satin et jupes amples, pour danser du début à la fin.</p><a className="btn blanc" href="/jupes-amples">Voir les jupes amples</a></div></section>
      <section>{choix(DANSE)}</section>
      <section id="courtes" className="gris"><div className="haut"><h2>Plutôt courte&nbsp;?</h2><div className="onglets"><a href="/robes-courtes">Voir les {nb("robes-courtes")} robes courtes</a></div></div>{choix(COURTES)}</section>
      <section id="styles"><div className="haut"><h2>Choisis ton style</h2></div>
        <ul className="tailles styles">{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}><b>{s.nom}</b><span>{tout.filter((r) => duStyle(s.slug, r)).length} robes</span></a></li>)}</ul>
      </section>
      <section id="tailles" className="gris"><div className="haut"><h2>Trouve ta taille</h2></div>
        <ul className="tailles">{["XS", "S", "M", "L", "XL", "XXL"].map((t) => <li key={t}><a href={`/robes?taille=${t}`}><b>{t}</b><span>{tout.filter((r) => r.tailles.includes(t)).length} robes</span></a></li>)}</ul>
        <p className="note">Chaque fiche donne le tour de poitrine et le tour de taille en centimètres. Prends un mètre ruban et <a href="/guide-des-tailles">suis notre guide</a> avant de commander.</p>
      </section>
      <Conseils slugs={["date-bal-de-promo", "robe-bal-de-promo-3e", "chaussures-robe-longue"]} titre="Prépare ton bal" />
      <section className="gris recit">
        <div className="recit__texte"><h2>Une boutique, un seul sujet</h2><p>Bal de Promo ne vend que des robes de bal et de soirée, pour la 3e, la terminale ou une fête de fin d’année. Elles viennent de plusieurs fabricants et partent d’un entrepôt en Pologne. Nous ne les fabriquons pas et nous le disons : <a href="/qui-sommes-nous">qui sommes-nous</a>.</p><p>Quelle robe choisir ? Cela dépend surtout de comment tu veux danser et de la longueur qui te met à l’aise : une <a href="/robes-longues">robe longue</a> marque le plus l’occasion mais demande d’ajuster l’ourlet à la chaussure choisie, une <a href="/robes-midi">robe midi</a> se porte sans retouche à prévoir, et une <a href="/robes-courtes">robe courte</a> laisse le plus de liberté de mouvement.</p></div>
        <div className="recit__chiffres"><h2>Ce qui est compris</h2><p>La livraison en France métropolitaine, en 7 à 15 jours, et 14 jours pour changer d’avis. Le retour est à ta charge : <a href="/livraison-retours">délais et retours</a>.</p><p>Tu as moins de 18 ans ? C’est un parent qui commande. Une question ? <a href="/contact">Écris-nous</a>.</p></div>
      </section>
    </Page>
  );
}
