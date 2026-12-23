import { venteOuverte } from "@/lib/vente";
import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { DETAIL, PARCOURIR } from "./contenus";
import { PanierLien } from "./panier";
import { MaTaille } from "./Selection";
import { ecrire, lireTaille } from "./tailles";
import { PORT } from "./port";

/** Taille choisie sur une page précédente (cookie posé par taille-client.ts). */
export const maTaille = async () => ecrire(lireTaille((await cookies()).get("gb-taille")?.value));

const AIDE: [string, string][] = [["/guide-des-tailles", "Prendre ses mesures"], ["/conseils", "Conseils"], ["/livraison-retours", "Livraison et retours"], ["/contact", "Contact"], ["/compte", "Mon compte"]];

/** `selecteur` : la page a son propre sélecteur (#taille), « Ma taille » y mène ; sinon il mène à celui de l'accueil. */
export default async function Page({ children, selecteur, initiale }: { children: ReactNode; selecteur?: boolean; initiale?: string }) {
  const taille = initiale ?? (await maTaille());
  return (
    <>
      <a className="saut" href="#contenu">Aller au contenu</a>
      {!venteOuverte && <p className="ouverture">Ouverture bientôt : les commandes ne sont pas encore ouvertes.</p>}
      <header className="tete"><div className="large">
        <a className="logo" href="/">Grands Bonnets</a>
        <nav aria-label="Rayons"><a href="/soutiens-gorge">Soutiens-gorge</a><a href="/sans-armature">Sans armature</a><a href="/guide-des-tailles">Prendre ses mesures</a><a href="/conseils">Conseils</a></nav>
        <div className="outils"><a className="txt" href="/compte">Compte</a><MaTaille initiale={taille} href={selecteur ? "#taille" : "/#taille"} /><PanierLien />
          <details className="menu"><summary className="icone" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="barres" d="M4 8h16M4 16h16" /><path className="croix" d="M6 6l12 12M18 6L6 18" /></svg></summary>
            <nav aria-label="Menu">
              <a className="menu__tout" href="/soutiens-gorge">Tous les soutiens-gorge</a>
              {PARCOURIR.map(([n, l]) => <div key={n}><p>{n}</p><ul>{l.map((r) => <li key={r.slug}><a href={`/${r.slug}`} aria-label={n === "Bonnet" ? r.nom : undefined}>{n === "Bonnet" ? r.f.bonnet : r.nom}</a></li>)}</ul></div>)}
              <ul className="menu__aide">{AIDE.map(([h, n]) => <li key={h}><a href={h}>{n}</a></li>)}</ul>
            </nav></details>
        </div>
      </div></header>
      <main id="contenu">{children}</main>
      <footer><div className="large">
        <div className="cols">
          <div><a className="logo" href="/">Grands Bonnets</a><p>Soutiens-gorge en bonnets F à M, tours de dos 80 à 120. {PORT}.</p></div>
          <div><p className="titre4">Boutique</p><ul><li><a href="/soutiens-gorge">Tous les modèles</a></li><li><a href="/sans-armature">Sans armature</a></li>{DETAIL.map((r) => <li key={r.slug}><a href={`/${r.slug}`}>{r.nom}</a></li>)}</ul></div>
          <div><p className="titre4">Aide</p><ul><li><a href="/guide-des-tailles">Prendre ses mesures</a></li><li><a href="/conseils">Conseils</a></li><li><a href="/livraison-retours">Livraison et retours</a></li><li><a href="/contact">Contact</a></li><li><a href="/retractation">Renoncer au contrat ici</a></li></ul></div>
          <div><p className="titre4">Informations</p><ul><li><a href="/qui-sommes-nous">Qui sommes-nous</a></li><li><a href="/mentions-legales">Mentions légales</a></li><li><a href="/cgv">Conditions de vente</a></li><li><a href="/confidentialite">Confidentialité</a></li></ul></div>
        </div>
        <p className="fin">Les images sans mannequin sont créées par intelligence artificielle d’après nos modèles. Les photos portées sont celles des fabricants. Tailles françaises : le fabricant écrit la taille européenne (90F = 75F).</p>
      </div></footer>
    </>
  );
}
