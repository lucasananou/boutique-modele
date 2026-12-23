"use client";

import { useState, type ReactNode } from "react";
import { Carte, rang } from "./blocs";
import type { CarteM } from "./catalog";
import { COULEURS, TYPES, type Filtre } from "./contenus";
import { BONNETS, DOS, dessous, ecrire, modeles, poitrine, va, type Taille } from "./tailles";
import { choisir, useTaille } from "./taille-client";

const duType = (m: CarteM, type: string | null) => !type || (type === "sans" ? m.sa : m.co === type);

/** Touches « tour de dos » et « bonnet ». `existe` dit si une valeur reste possible avec l'autre choix. */
export function Touches({ genre, titre, valeur, existe, onChoix, valeurs }: { genre: "dos" | "bon"; titre: string; valeur: string | null; existe: (v: string) => boolean; onChoix: (v: string | null) => void; valeurs?: string[] }) {
  return (
    <fieldset><legend>{titre}</legend>
      <div className={`touches ${genre}`}>{(valeurs ?? (genre === "dos" ? DOS : BONNETS)).map((v) => { const oui = valeur === v; return <button key={v} type="button" data-v={v} aria-pressed={oui} disabled={!oui && !existe(v)} onClick={() => onChoix(oui ? null : v)}>{v}</button>; })}</div>
    </fieldset>
  );
}

/** Phrase sous le sélecteur : centimètres de la taille choisie. */
export const Bilan = ({ t, vide }: { t: Taille; vide: string }) => {
  if (t.d && t.b) { const [a, b] = dessous(t.d), [c, e] = poitrine(t.d, t.b); return <><b>{ecrire(t)}</b> : {a} à {b} cm sous la poitrine, {c} à {e} cm de tour de poitrine.</>; }
  if (t.d) { const [a, b] = dessous(t.d); return <>Dos {t.d} : {a} à {b} cm sous la poitrine. Choisissez maintenant votre bonnet.</>; }
  return <>{t.b ? `Bonnet ${t.b}. Choisissez maintenant votre tour de dos.` : vide}</>;
};
const intitule = (n: number, t: Taille, sinon: string) => (t.d || t.b ? `${modeles(n)} en ${t.d && t.b ? ecrire(t) : t.d ? `dos ${t.d}` : `bonnet ${t.b}`}` : `${modeles(n)}${sinon}`);
const vers = (id: string) => document.getElementById(id)?.scrollIntoView();

/* ---------- Accueil : sélecteur et grille de la maquette validée ---------- */
const PILULES: [string, string | null][] = [["Tous", null], ...[...TYPES, ...COULEURS].map(([k, n]) => [n, k] as [string, string])];
const LOT = 12;

export function AccueilOutil({ cartes, initiale, figure, port }: { cartes: CarteM[]; initiale: string; figure: ReactNode; port: string }) {
  const t = useTaille(initiale);
  const [f, setF] = useState<string | null>(null);
  const [tout, setTout] = useState(false);
  const couleur = COULEURS.some(([k]) => k === f) ? f : null, type = couleur ? null : f;
  const liste = cartes.flatMap((m) => { const i = duType(m, type) ? rang(m, t, couleur) : -1; return i < 0 ? [] : [{ m, i }]; });
  const n = liste.length, vus = tout ? liste : liste.slice(0, LOT), oui = Boolean(t.d || t.b);
  const existe = (d: string | null, b: string | null) => cartes.some((m) => m.c.some((c) => va(c.t, d, b)));
  const pose = (x: Taille) => { choisir(x); setTout(false); };
  return (
    <>
      <section className="outil" id="taille"><div className="large">
        <div className="choix">
          <h1>Soutien-gorge grand bonnet, du F au M</h1>
          <Touches genre="dos" titre="Votre tour de dos" valeur={t.d} existe={(v) => existe(v, t.b)} onChoix={(d) => pose({ ...t, d })} />
          <Touches genre="bon" titre="Votre bonnet" valeur={t.b} existe={(v) => existe(t.d, v)} onChoix={(b) => pose({ ...t, b })} />
          <p className="bilan" id="bilan" aria-live="polite"><Bilan t={t} vide="Choisissez votre taille : seuls les modèles disponibles restent affichés." /></p>
          <div className="actions"><a className="btn" href="#modeles" id="voir">{n ? `Voir ${n > 1 ? `les ${n} modèles` : "le modèle"}` : "Aucun modèle"}</a>
            {oui ? <button type="button" className="lien" id="efface" onClick={() => pose({ d: null, b: null })}>Effacer ma taille</button> : <a className="lien" href="#mesure" id="aide">Je ne connais pas ma taille</a>}</div>
        </div>
        {figure}
      </div></section>
      <section className="modeles large" id="modeles">
        <div className="barre"><h2 id="titre">{intitule(n, t, ", du 80 au 120")}</h2><p className="port">{port}</p>
          <div className="filtres" role="group" aria-label="Filtrer les modèles">{PILULES.map(([nom, k]) => <button key={nom} type="button" data-f={k ?? ""} aria-pressed={f === k} onClick={() => { setF(k); setTout(false); }}>{nom}</button>)}</div></div>
        <ul className="grille" id="grille">{vus.map(({ m, i }, r) => <Carte key={m.s} m={m} i={i} t={t} tot={r < 4} />)}</ul>
        {!n && <p className="vide" id="vide">Aucun modèle{oui && ` en ${ecrire(t)}`} avec ce filtre. Choisissez « Tous » pour élargir.</p>}
        {!tout && n > LOT && <p className="suite"><button type="button" className="btn contour" id="plus" onClick={() => setTout(true)}>Afficher les {n} modèles</button></p>}
      </section>
    </>
  );
}

/* ---------- Rayon : la même mécanique, avec des filtres qui se cumulent ---------- */
export interface Choix { type: string | null; couleur: string | null; tri: string }

export function RayonOutil({ cartes, initiale, choix, f: fixe, entete }: { cartes: CarteM[]; initiale: string; choix: Choix; f: Filtre; entete: ReactNode }) {
  const mienne = useTaille(initiale);
  const [f, setF] = useState(choix);
  const [ouvert, setOuvert] = useState(false);
  // Rayon « bonnet H » ou « dos 80 et 85 » : la page fixe une partie de la taille.
  const t: Taille = { d: fixe.dos && !fixe.dos.includes(mienne.d ?? "") ? null : mienne.d, b: fixe.bonnet ?? mienne.b };
  const autre = fixe.bonnet && mienne.d && mienne.b && mienne.b !== fixe.bonnet ? ecrire(mienne) : null;
  const passe = (m: CarteM, x: Choix) => (duType(m, x.type) ? rang(m, t, x.couleur) : -1);
  const liste = cartes.flatMap((m) => { const i = passe(m, f); return i < 0 ? [] : [{ m, i }]; });
  if (f.tri) liste.sort((a, b) => (f.tri === "prix" ? a.m.p - b.m.p : b.m.p - a.m.p));
  const n = liste.length, oui = Boolean(t.d || (t.b && !fixe.bonnet));
  const existe = (d: string | null, b: string | null) => cartes.some((m) => m.c.some((c) => va(c.t, d, b)));

  function appliquer(x: Choix) {
    setF(x);
    const q = new URLSearchParams(window.location.search);
    for (const k of ["type", "couleur", "tri"] as const) if (x[k]) q.set(k, x[k]!); else q.delete(k);
    window.history.replaceState(null, "", window.location.pathname + (q.size ? `?${q}` : ""));
  }
  const effacer = () => { choisir({ d: null, b: null }); appliquer({ type: null, couleur: null, tri: f.tri }); };
  const groupe = (cle: "type" | "couleur", nom: string, options: [string, string][]) => {
    const utiles = options.filter(([k]) => cartes.some((m) => (cle === "type" ? duType(m, k) : m.c.some((c) => c.g === k))));
    if (fixe[cle] || utiles.length < 2) return null;
    return <div className="filtres" role="group" aria-label={nom}><span aria-hidden="true">{nom}</span>{utiles.map(([k, l]) => { const actif = f[cle] === k, vide = !actif && !cartes.some((m) => passe(m, { ...f, [cle]: k }) >= 0); return <button key={k} type="button" data-f={k} aria-pressed={actif} disabled={vide} onClick={() => appliquer({ ...f, [cle]: actif ? null : k })}>{l}</button>; })}</div>;
  };
  return (
    <>
      <section className="reglage" id="taille"><div className="large">
        {entete}
        <button type="button" className="btn contour reglage__ouvrir" aria-expanded={ouvert} aria-controls="reglage" onClick={() => setOuvert(!ouvert)}>{ouvert ? "Fermer" : oui ? `Ma taille : ${ecrire(t)}, modifier` : "Choisir ma taille"}</button>
        <div className={`reglage__corps${ouvert ? " reglage__corps--ouvert" : ""}`} id="reglage">
          <Touches genre="dos" titre="Votre tour de dos" valeur={t.d} valeurs={fixe.dos} existe={(v) => existe(v, t.b)} onChoix={(d) => choisir({ d, b: fixe.bonnet && d ? fixe.bonnet : mienne.b })} />
          {!fixe.bonnet && <Touches genre="bon" titre="Votre bonnet" valeur={t.b} existe={(v) => existe(t.d, v)} onChoix={(b) => choisir({ d: mienne.d, b })} />}
        </div>
        <p className="bilan" aria-live="polite"><Bilan t={t} vide="Votre taille reste en mémoire d’une page à l’autre." />{autre && <> <a className="lien" href="/soutiens-gorge">Voir les modèles en {autre}, votre taille</a></>}</p>
      </div></section>
      <section className="modeles modeles--rayon large" id="modeles"><h2 className="vh">Les modèles</h2>
        <div className="tri"><p role="status"><b id="titre">{intitule(n, t, "")}</b>{(oui || f.type || f.couleur) && <button type="button" className="lien" id="efface" onClick={effacer}>Tout effacer</button>}</p>
          <label>Trier <select value={f.tri} onChange={(e) => appliquer({ ...f, tri: e.target.value })}><option value="">Notre sélection</option><option value="prix">Prix croissant</option><option value="prix-desc">Prix décroissant</option></select></label></div>
        <div className="groupes">{groupe("type", "Type", TYPES)}{groupe("couleur", "Couleur", COULEURS)}</div>
        {n ? <ul className="grille" id="grille">{liste.map(({ m, i }, r) => <Carte key={m.s} m={m} i={i} t={t} tot={r < 4} />)}</ul>
          : <div className="vide" id="vide"><p>Aucun modèle ne réunit ces choix{oui && ` en ${ecrire(t)}`}.</p><button type="button" className="btn" onClick={() => (f.type || f.couleur ? appliquer({ type: null, couleur: null, tri: f.tri }) : effacer())}>{f.type || f.couleur ? "Retirer le type et la couleur" : "Effacer ma taille"}</button></div>}
      </section>
    </>
  );
}

/** Modèles proches : même taille que celle choisie sur la fiche. `cartes` arrive déjà classé. */
export function Proches({ cartes, initiale }: { cartes: CarteM[]; initiale: string }) {
  const t = useTaille(initiale);
  const liste = cartes.flatMap((m) => { const i = rang(m, t); return i < 0 ? [] : [{ m, i }]; }).slice(0, 4);
  const suffixe = t.d && t.b ? ` en ${ecrire(t)}` : t.d ? ` en dos ${t.d}` : t.b ? ` en bonnet ${t.b}` : "";
  return (
    <section className="proches large"><div className="barre"><h2>Modèles proches{suffixe}</h2><a className="lien" href="/soutiens-gorge">Tous les modèles{suffixe}</a></div>
      {liste.length ? <ul className="grille">{liste.map(({ m, i }) => <Carte key={m.s} m={m} i={i} t={t} />)}</ul> : <p>Aucun autre modèle{suffixe} pour le moment.</p>}</section>
  );
}

/** Lien d'en-tête « Ma taille ». */
export function MaTaille({ initiale, href }: { initiale: string; href: string }) {
  const s = ecrire(useTaille(initiale));
  return <a className="ma" href={href} id="ma">{s ? <><span>Ma taille : </span>{s}</> : "Ma taille"}</a>;
}

/** Calcul de la taille à partir de deux mesures (accueil et guide). `tailles` : tailles en vente et nombre de modèles. */
export function Calcul({ tailles, cible }: { tailles: Record<string, number>; cible: string }) {
  const [m, setM] = useState<[string, string]>(["", ""]);
  const u = parseFloat(m[0].replace(",", ".")), p = parseFloat(m[1].replace(",", "."));
  let texte: ReactNode = "Ici, chaque bonnet compte 2 cm. D’autres marques en comptent 3 : fiez-vous aux centimètres.", r: Taille | null = null, n = 0;
  if (u >= 55 && p >= 75 && p <= 175) {
    const E = Math.round(u / 5) * 5, q = Math.floor((p - E - 22) / 2);
    if (q < 0) texte = p <= u ? "Le tour de poitrine doit être plus grand que le tour du dessous." : "Votre bonnet serait plus petit que le F, où commence notre sélection.";
    else if (E < 65 || E > 105 || q > 7) texte = "Votre taille serait hors de notre sélection, qui va du 80F au 120G.";
    else { const t = { d: String(E + 15), b: BONNETS[q] }; n = tailles[ecrire(t)] ?? 0; texte = <>Votre taille de départ : <b>{ecrire(t)}</b>. {!n && "Aucun modèle disponible pour le moment."}</>; if (n) r = t; }
  }
  const champ = (i: 0 | 1, nom: string, ex: string, min: number, max: number) => <label>{nom}<span><input id={`m${i + 1}`} type="number" inputMode="decimal" min={min} max={max} step="any" placeholder={ex} value={m[i]} onChange={(e) => setM(i ? [m[0], e.target.value] : [e.target.value, m[1]])} /> cm</span></label>;
  return (
    <>
      <div className="champs">{champ(0, "Sous la poitrine", "75", 55, 125)}{champ(1, "Tour de poitrine", "100", 75, 170)}</div>
      <p id="calc" aria-live="polite">{texte}</p>
      {r && <button type="button" className="btn" id="appliquer" onClick={() => { choisir(r!); if (cible.startsWith("#")) vers(cible.slice(1)); else window.location.assign(cible); }}>Voir {n > 1 ? `les ${n} modèles` : "le modèle"} en {ecrire(r)}</button>}
    </>
  );
}
