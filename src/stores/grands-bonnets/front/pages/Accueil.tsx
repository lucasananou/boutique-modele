import Page, { maTaille } from "../Page";
import { IMG } from "../blocs";
import { cartes, gamme, modelesEnVente, type Modele } from "../catalog";
import { AccueilOutil, Calcul } from "../Selection";
import { PORT } from "../port";
import { eur } from "../prix";

/* Maquette validée par Lucas le 23/12/2026 (projets/ecommerce-niches/lancement-5/grands-bonnets/maquette). */
const LIGNES: [string, string][] = [["Amande", "l-150350-1"], ["Roseau", "l-232368-1"], ["Anémone", "l-232236-1"]];

/** Nombre de modèles par taille en vente. */
export const parTaille = (l: Modele[]) => l.reduce<Record<string, number>>((n, m) => { for (const t of new Set(m.couleurs.flatMap((c) => c.tailles.map((x) => x[0])))) n[t] = (n[t] ?? 0) + 1; return n; }, {});

export default async function Accueil() {
  const [tout, taille] = await Promise.all([modelesEnVente(), maTaille()]);
  const emeraude = tout.find((m) => m.nom === "Émeraude");
  return (
    <Page selecteur initiale={taille}>
      <AccueilOutil cartes={cartes(tout)} initiale={taille} port={PORT}
        figure={<figure><img src={`${IMG}cintre.webp`} srcSet={`${IMG}cintre-m.webp 780w, ${IMG}cintre.webp 1500w`} sizes="(max-width:760px) 100vw, 46vw" alt="Soutien-gorge vert sapin brodé suspendu à un cintre blanc devant un mur corail" width={1500} height={1875} fetchPriority="high" />{emeraude && <a className="legende" href={`/produit/${emeraude.slug}`}><b>Émeraude</b>, {eur(emeraude.prix)}</a>}</figure>} />
      <section className="sans" id="sans-armature"><div className="large"><img src={`${IMG}plat.webp`} srcSet={`${IMG}plat-m.webp 780w, ${IMG}plat.webp 1500w`} sizes="(max-width:760px) 92vw, 46vw" alt="Soutien-gorge noir lisse sans armature, posé à plat sur un drap blanc" width={1500} height={1000} loading="lazy" />
        <div><h2>Sans armature, jusqu’au bonnet J</h2><p>Aucun fil métallique sous les bonnets. La tenue vient de la coupe et de bretelles larges.</p>
          <ul className="lignes">{LIGNES.flatMap(([n, img]) => { const m = tout.find((x) => x.nom === n); return m ? [<li key={n}><a href={`/produit/${m.slug}`}><img src={`${IMG}${img}.webp`} alt="" width={76} height={76} loading="lazy" /><span><b>{n}</b>{gamme(m.couleurs.flatMap((c) => c.tailles.map((t) => t[0])))}, {m.couleurs.map((c) => c.nom.toLowerCase()).join(" ou ")}</span><span className="prix">{eur(m.prix)}</span></a></li>] : []; })}</ul></div></div></section>
      <section className="mesure large" id="mesure"><img src={`${IMG}matiere.webp`} srcSet={`${IMG}matiere-m.webp 780w, ${IMG}matiere.webp 1500w`} sizes="(max-width:760px) 92vw, 46vw" alt="Gros plan sur les fleurs brodées en relief d’un bonnet gris bleuté" width={1500} height={1000} loading="lazy" />
        <div><h2>Deux mesures pour connaître votre taille</h2><p>Avec un mètre de couture : le tour sous la poitrine, bien ajusté, puis le tour à l’endroit le plus fort, sans serrer.</p>
          <Calcul tailles={parTaille(tout)} cible="#modeles" /></div></section>
    </Page>
  );
}
