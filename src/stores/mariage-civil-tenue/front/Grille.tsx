"use client";

import { useEffect, useRef, useState } from "react";
import { Carte } from "./blocs";
import type { CarteTenue } from "./catalog";
import { convient, GENRES, LONGUEURS, MANCHES, modeles, TAILLES, TEINTES } from "./contenus";

type Cle = "type" | "longueur" | "taille" | "teinte" | "manches";
export type Choix = Record<Cle, string[]> & { tri: string };
const CLES: Cle[] = ["type", "longueur", "taille", "teinte", "manches"];
const TESTS: Record<Cle, (t: CarteTenue, v: string) => boolean> = {
  type: (t, v) => t.genre === v, longueur: (t, v) => t.rayon === v, taille: (t, v) => convient(v, t.tailles), teinte: (t, v) => t.teinte === v, manches: (t, v) => t.manches === v,
};

/** Colonne de filtres et grille. Le filtrage est immédiat ; l'adresse suit, pour pouvoir partager la page. */
export function Grille({ tenues, initial }: { tenues: CarteTenue[]; initial: Choix }) {
  const [f, setF] = useState(initial);
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null), panneau = useRef<HTMLElement>(null);
  const passe = (t: CarteTenue, sauf?: Cle) => CLES.every((k) => k === sauf || !f[k].length || f[k].some((v) => TESTS[k](t, v)));
  const liste = tenues.filter((t) => passe(t));
  if (f.tri) liste.sort((a, b) => (f.tri === "prix" ? a.prix - b.prix : b.prix - a.prix));
  const actifs = CLES.reduce((n, k) => n + f[k].length, 0);

  function appliquer(n: Choix) {
    setF(n);
    const q = new URLSearchParams();
    for (const k of CLES) if (n[k].length) q.set(k, n[k].join(","));
    if (n.tri) q.set("tri", n.tri);
    window.history.replaceState(null, "", q.size ? `?${q}`.replaceAll("%2C", ",") : window.location.pathname);
  }
  const bascule = (k: Cle, v: string) => appliquer({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const effacer = () => appliquer({ type: [], longueur: [], taille: [], teinte: [], manches: [], tri: f.tri });
  const fermer = () => { setOuvert(false); bouton.current?.focus(); };

  // Mobile : la ligne des rayons défile, le rayon ouvert doit rester visible.
  useEffect(() => {
    const a = document.querySelector<HTMLElement>(".rayons [aria-current]"), ul = a?.closest("ul");
    if (a && ul) ul.scrollLeft = a.offsetLeft - ul.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2;
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("fige", ouvert);
    if (ouvert) panneau.current?.querySelector<HTMLElement>("button")?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && ouvert) fermer(); };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.documentElement.classList.remove("fige"); };
  }, [ouvert]);

  const groupe = (k: Cle, titre: string, options: [string, string, string?][]) => {
    const utiles = options.filter(([v]) => tenues.some((t) => TESTS[k](t, v)));
    if (utiles.length < 2) return null;
    return (
      <fieldset className={`filtre filtre--${k}`}><legend>{titre}</legend>
        {utiles.map(([v, n, hex]) => {
          const nb = tenues.filter((t) => passe(t, k) && TESTS[k](t, v)).length, oui = f[k].includes(v);
          return <label key={v} data-vide={nb || oui ? undefined : ""}><input type="checkbox" checked={oui} disabled={!nb && !oui} onChange={() => bascule(k, v)} /><span>{hex && <svg viewBox="0 0 10 10" aria-hidden="true"><path fill={hex} d="M0 0h10v10H0z" /></svg>}{n}</span>{k !== "taille" && <small>{nb}</small>}</label>;
        })}
      </fieldset>
    );
  };
  return (
    <div className="rayon">
      <aside className={`filtres${ouvert ? " filtres--ouvert" : ""}`} ref={panneau} aria-label="Filtres">
        <div className="filtres__haut"><b>Filtrer</b><button type="button" className="lien" onClick={fermer}>Fermer</button></div>
        {groupe("taille", "Taille", TAILLES.map((t) => [t, t]))}
        {groupe("type", "Type", GENRES)}
        {groupe("longueur", "Longueur", LONGUEURS)}
        {groupe("teinte", "Teinte", TEINTES)}
        {groupe("manches", "Manches", MANCHES)}
        {actifs > 0 && <button type="button" className="lien filtres__effacer" onClick={effacer}>Tout effacer</button>}
        <button type="button" className="btn filtres__voir" onClick={fermer}>Voir {liste.length > 1 ? `les ${modeles(liste.length)}` : modeles(liste.length)}</button>
      </aside>
      <div className="resultats">
        <div className="barre-tri">
          <button type="button" className="ouvrir" ref={bouton} aria-expanded={ouvert} onClick={() => setOuvert(true)}>Filtrer{actifs > 0 && ` (${actifs})`}</button>
          <p role="status">{modeles(liste.length)}</p>
          <label>Trier <select value={f.tri} onChange={(e) => appliquer({ ...f, tri: e.target.value })}><option value="">Notre sélection</option><option value="prix">Prix croissant</option><option value="prix-desc">Prix décroissant</option></select></label>
        </div>
        <h2 className="vh">Les modèles</h2>
        {liste.length ? <ul className="grille grille--3">{liste.map((t, i) => <Carte key={t.slug} t={t} tot={i < 3} large />)}</ul>
          : <div className="vide"><p>Aucune tenue ne réunit tous ces choix.</p><button type="button" className="btn" onClick={effacer}>Effacer les filtres</button></div>}
      </div>
    </div>
  );
}
