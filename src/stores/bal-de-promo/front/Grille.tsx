"use client";

import { useState } from "react";
import { Carte, Rond } from "./blocs";
import type { CarteRobe } from "./catalog";
import { COULEURS, LONGUEURS, TAILLES } from "./contenus";

export interface Choix { couleur: string[]; taille: string[]; longueur: string[]; tri: string }
/** Première teinte qui répond à la fois à la couleur et à la taille demandées. */
const teinte = (r: CarteRobe, couleur: string[], taille: string[]) => r.couleurs.find((c) => (!couleur.length || couleur.includes(c.famille)) && (!taille.length || taille.some((t) => c.tailles.includes(t))));

/** Filtres et grille. Le filtrage est immédiat ; l'adresse suit, pour pouvoir partager la page. */
export function Grille({ robes, initial, couleur, longueurs }: { robes: CarteRobe[]; initial: Choix; couleur?: string; longueurs: boolean }) {
  const [f, setF] = useState(initial);
  const fam = couleur ? [couleur] : f.couleur;
  const appliquer = (n: Choix) => {
    setF(n);
    const q = new URLSearchParams();
    for (const k of ["couleur", "taille", "longueur"] as const) if (n[k].length) q.set(k, n[k].join(","));
    if (n.tri) q.set("tri", n.tri);
    window.history.replaceState(null, "", q.size ? `?${q}`.replaceAll("%2C", ",") : window.location.pathname);
  };
  const bascule = (k: "couleur" | "taille" | "longueur", v: string) => appliquer({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const liste = robes.flatMap((r) => { const c = teinte(r, fam, f.taille); return c && (!f.longueur.length || f.longueur.includes(r.rayon)) ? [{ r, c }] : []; });
  if (f.tri) liste.sort((a, b) => (f.tri === "prix" ? a.r.prix - b.r.prix : b.r.prix - a.r.prix));
  const tailles = TAILLES.filter((t) => robes.some((r) => r.couleurs.some((c) => c.tailles.includes(t))));
  const teintes = couleur ? COULEURS : COULEURS.filter((c) => robes.some((r) => r.couleurs.some((x) => x.famille === c.slug)));
  const actif = f.couleur.length + f.taille.length + f.longueur.length > 0;
  return (
    <>
      <div className="filtres">
        <div className="filtre" role="group" aria-label="Couleur"><span>Couleur</span>
          <div className="pastilles">{teintes.map((c) => {
            const oui = fam.includes(c.slug), dedans = <><Rond hex={c.hex} />{c.nom}</>;
            return couleur ? <a key={c.slug} href={oui ? "/robes" : `/couleur/${c.slug}`} aria-current={oui ? "page" : undefined}>{dedans}</a> : <button key={c.slug} type="button" aria-pressed={oui} onClick={() => bascule("couleur", c.slug)}>{dedans}</button>;
          })}</div>
        </div>
        <div className="filtre" role="group" aria-label="Taille"><span>Taille</span><div className="pilules">{tailles.map((t) => <button key={t} type="button" aria-pressed={f.taille.includes(t)} onClick={() => bascule("taille", t)}>{t}</button>)}</div></div>
        {longueurs && <div className="filtre" role="group" aria-label="Longueur"><span>Longueur</span><div className="pilules">{LONGUEURS.filter((l) => robes.some((r) => r.rayon === l.slug)).map((l) => <button key={l.slug} type="button" aria-pressed={f.longueur.includes(l.slug)} onClick={() => bascule("longueur", l.slug)}>{l.nom}</button>)}</div></div>}
      </div>
      <div className="compte-robes">
        <p role="status">{liste.length} robe{liste.length > 1 ? "s" : ""}{actif && <button type="button" className="lien" onClick={() => appliquer({ couleur: [], taille: [], longueur: [], tri: f.tri })}>Tout effacer</button>}</p>
        <label>Trier <select value={f.tri} onChange={(e) => appliquer({ ...f, tri: e.target.value })}><option value="">Notre sélection</option><option value="prix">Prix croissant</option><option value="prix-desc">Prix décroissant</option></select></label>
      </div>
      <h2 className="vh">Les modèles</h2>
      {liste.length ? <ul className="grille">{liste.map(({ r, c }, i) => <Carte key={r.slug} r={r} coloris={c.nom} tot={i < 4} />)}</ul>
        : <div className="vide"><p>Aucune robe ne réunit ces choix. Retire une taille ou une couleur.</p><button type="button" className="btn" onClick={() => appliquer({ couleur: [], taille: [], longueur: [], tri: f.tri })}>Tout effacer</button></div>}
    </>
  );
}
