import { venteOuverte } from "@/lib/vente";
import type { ReactNode } from "react";
import { Rond } from "./blocs";
import { COULEURS, LONGUEURS, STYLES } from "./contenus";
import { PanierLien } from "./panier";

const NAV: [string, string][] = [...LONGUEURS.map((l): [string, string] => [`/${l.slug}`, `Robes ${l.nom.toLowerCase()}`]), ["/couleurs", "Couleurs"], ["/guide-des-tailles", "Tailles"], ["/conseils", "Conseils"]];

export default function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="saut" href="#contenu">Aller au contenu</a>
      {!venteOuverte && <p className="ouverture">Ouverture bientôt : les commandes ne sont pas encore ouvertes.</p>}
      <header className="tete">
        <a className="logo" href="/">Bal de Promo</a>
        <nav aria-label="Rayons">{NAV.map(([h, n]) => <a key={h} href={h}>{n}</a>)}</nav>
        <div className="outils">
          <a className="txt" href="/recherche">Rechercher</a><a className="txt" href="/compte">Compte</a><PanierLien />
          <details className="menu"><summary className="icone" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="barres" d="M3 7h18M3 12h18M3 17h18" /><path className="croix" d="M5 5l14 14M19 5L5 19" /></svg></summary>
            <nav aria-label="Menu">
              <ul className="menu__rayons"><li><a href="/robes">Toutes les robes</a></li>{LONGUEURS.map((l) => <li key={l.slug}><a href={`/${l.slug}`}>Robes {l.nom.toLowerCase()}</a></li>)}</ul>
              <ul className="menu__couleurs">{COULEURS.map((c) => <li key={c.slug}><a href={`/couleur/${c.slug}`}><Rond hex={c.hex} />{c.nom}</a></li>)}</ul>
              <ul className="menu__aide"><li><a href="/recherche">Rechercher</a></li>{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.nom}</a></li>)}<li><a href="/conseils">Conseils</a></li><li><a href="/guide-des-tailles">Guide des tailles</a></li><li><a href="/livraison-retours">Livraison et retours</a></li><li><a href="/compte">Mon compte</a></li></ul>
            </nav>
          </details>
        </div>
      </header>
      <main id="contenu">{children}</main>
      <footer>
        <div className="cols">
          <div><a className="logo" href="/">Bal de Promo</a><p>Robes de bal de promo et de soirée. Livraison offerte en France, 14 jours pour changer d’avis.</p></div>
          <div><p className="titre4">Robes</p><ul>{LONGUEURS.map((l) => <li key={l.slug}><a href={`/${l.slug}`}>{l.nom}</a></li>)}<li><a href="/couleurs">Toutes les couleurs</a></li>{STYLES.map((s) => <li key={s.slug}><a href={`/${s.slug}`}>{s.nom}</a></li>)}</ul></div>
          <div><p className="titre4">Aide</p><ul><li><a href="/conseils">Conseils</a></li><li><a href="/guide-des-tailles">Guide des tailles</a></li><li><a href="/livraison-retours">Livraison et retours</a></li><li><a href="/contact">Contact</a></li><li><a href="/retractation">Renoncer au contrat ici</a></li></ul></div>
          <div><p className="titre4">Informations</p><ul><li><a href="/qui-sommes-nous">Qui sommes-nous</a></li><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/cgv">Conditions de vente</a></li><li><a href="/confidentialite">Confidentialité</a></li></ul></div>
        </div>
        <p className="fin">Les photos de bal sont des images d’illustration créées par intelligence artificielle d’après nos modèles. Les photos des robes sont celles des fabricants.</p>
      </footer>
    </>
  );
}
