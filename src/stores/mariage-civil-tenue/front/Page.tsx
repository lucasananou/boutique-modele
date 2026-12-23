import { venteOuverte } from "@/lib/vente";
import type { ReactNode } from "react";
import { RAYONS, STYLES } from "./contenus";
import { PanierLien } from "./panier";

const NAV: [string, string][] = [["/robes", "Robes"], ["/tailleurs-et-vestes", "Tailleurs"], ["/combinaisons", "Combinaisons"], ["/manches", "Manches"], ["/guide-des-tailles", "Tailles"], ["/conseils", "Conseils"]];

export default function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="saut" href="#contenu">Aller au contenu</a>
      {!venteOuverte && <p className="ouverture">Ouverture bientôt : les commandes ne sont pas encore ouvertes.</p>}
      <header className="tete">
        <a className="logo" href="/">Mariage Civil</a>
        <nav aria-label="Rayons">{NAV.map(([h, n]) => <a key={h} href={h}>{n}</a>)}</nav>
        <div className="outils">
          <a className="txt" href="/recherche">Rechercher</a><a className="txt" href="/compte">Compte</a><PanierLien />
          <details className="menu"><summary className="icone" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="barres" d="M3 8h18M3 16h18" /><path className="croix" d="M5 5l14 14M19 5L5 19" /></svg></summary>
            <nav aria-label="Menu">
              <ul><li><a href="/tenues">Toutes les tenues</a></li>{RAYONS.map((r) => <li key={r.slug}><a href={`/${r.slug}`}>{r.nom}</a></li>)}<li><a href="/manches">Choisir par manches</a></li><li><a href="/conseils">Conseils</a></li></ul>
              <ul className="menu__aide">{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.nom}</a></li>)}<li><a href="/recherche">Rechercher</a></li><li><a href="/compte">Mon compte</a></li><li><a href="/guide-des-tailles">Guide des tailles</a></li><li><a href="/livraison-retours">Livraison et retours</a></li><li><a href="/contact">Contact</a></li></ul>
            </nav>
          </details>
        </div>
      </header>
      <main id="contenu">{children}</main>
      <footer>
        <div className="cols">
          <div><a className="logo" href="/">Mariage Civil</a><p>Robes, combinaisons et tailleurs blancs ou très clairs pour les mariages célébrés à la mairie.</p></div>
          <div><p className="titre4">Tenues</p><ul><li><a href="/robes">Robes</a></li><li><a href="/combinaisons">Combinaisons</a></li><li><a href="/tailleurs-et-vestes">Tailleurs et vestes</a></li><li><a href="/jupes-et-pantalons">Jupes et pantalons</a></li>{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.nom}</a></li>)}</ul></div>
          <div><p className="titre4">Aide</p><ul><li><a href="/conseils">Conseils</a></li><li><a href="/guide-des-tailles">Guide des tailles</a></li><li><a href="/livraison-retours">Livraison et retours</a></li><li><a href="/contact">Contact</a></li><li><a href="/retractation">Renoncer au contrat ici</a></li></ul></div>
          <div><p className="titre4">Informations</p><ul><li><a href="/qui-sommes-nous">Qui sommes-nous</a></li><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/cgv">Conditions de vente</a></li><li><a href="/confidentialite">Confidentialité</a></li></ul></div>
        </div>
        <p className="fin">Les scènes de mariage sont créées par intelligence artificielle d’après nos modèles. Les photos des tenues sont celles des fabricants.</p>
      </footer>
    </>
  );
}
