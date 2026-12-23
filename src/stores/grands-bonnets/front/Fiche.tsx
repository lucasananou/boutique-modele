"use client";

import { BIENTOT, venteOuverte } from "@/lib/vente";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Couleur } from "./catalog";
import { addLine, readCart, unites } from "./cart";
import { eur } from "./prix";
import { Bilan, Touches } from "./Selection";
import { ecrire, europe, va } from "./tailles";
import { choisir, useTaille } from "./taille-client";

interface Props { id: string; slug: string; nom: string; complet: string; type: string; court: string; prix: number; couleurs: Couleur[]; depart: number; initiale: string; port: string; bonnet: string; armature: string; fil: ReactNode; children: ReactNode }
const petite = (s: string) => s.replace(/\.webp$/, "-s.webp");

/** Haut de la fiche : photos à gauche, couleur puis dos puis bonnet à droite. */
export function Fiche(p: Props) {
  const mienne = useTaille(p.initiale);
  const [rang, setRang] = useState(p.depart);
  const [etat, setEtat] = useState<"" | "manque" | "ajoute" | "stock">("");
  const [nb, setNb] = useState(0);
  const [collant, setCollant] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null), rail = useRef<HTMLDivElement>(null);
  const c = p.couleurs[rang], T = c.tailles.map((x) => x[0]);
  // La taille gardée en mémoire ne s'applique que si elle existe dans cette couleur.
  const d = mienne.d && va(T, mienne.d) ? mienne.d : null;
  const b = mienne.b && va(T, d, mienne.b) ? mienne.b : null;
  const choisie = d && b ? c.tailles.find((x) => x[0] === d + b) : undefined;
  const voulue = mienne.d && mienne.b ? ecrire(mienne) : "", absente = voulue && !T.includes(voulue) ? voulue : "";
  const ailleurs = absente ? p.couleurs.findIndex((x) => x.tailles.some((y) => y[0] === absente)) : -1;

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setCollant(!e.isIntersecting), { rootMargin: "0px 0px 99999px 0px" }); // marge basse : seul « passé au-dessus » compte
    if (bouton.current) o.observe(bouton.current);
    return () => o.disconnect();
  }, []);

  function couleur(i: number) {
    setRang(i); setEtat(""); if (rail.current) rail.current.scrollLeft = 0;
    window.history.replaceState(null, "", i ? `?couleur=${p.couleurs[i].cle}` : window.location.pathname);
  }
  function ajouter() {
    if (!choisie) { setEtat("manque"); document.getElementById("taille")?.scrollIntoView({ block: "center", behavior: "instant" }); return; }
    const ok = addLine({ productId: p.id, slug: p.slug, variantId: choisie[1], nom: p.complet, couleur: c.nom, cle: rang ? c.cle : "", taille: choisie[0], prix: p.prix, max: choisie[2], img: petite(c.photos[0].src) });
    setNb(unites(readCart())); setEtat(ok ? "ajoute" : "stock");
  }
  const pose = (x: { d: string | null; b: string | null }) => { choisir(x); setEtat(""); };
  const portees = (x: Couleur) => x.photos.filter((y) => !y.ia).length, seule = p.couleurs.every((x) => portees(x) === 1);
  return (
    <>
      <div className={`fiche large${seule ? " fiche--une" : ""}`}>
        <div className={`galerie${portees(c) === 1 ? " galerie--une" : ""}`} ref={rail} tabIndex={0} role="group" aria-label={`Photos de ${p.nom}, ${c.nom.toLowerCase()}`}>
          {c.photos.map((x, i) => <figure key={x.src} className={x.ia ? (x.src.includes("emeraude") ? "ia carree" : "ia paysage") : undefined}><img src={x.src} srcSet={`${petite(x.src)} 480w, ${x.src} 900w`} sizes={x.ia ? "(max-width:760px) 88vw, 760px" : "(max-width:760px) 88vw, 560px"} alt={x.alt} width={900} height={1125} loading={i > 1 ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} />{x.ia && <figcaption>{x.alt}</figcaption>}</figure>)}
        </div>
        <div className="panneau">
          {p.fil}
          <h1>{p.nom}<span>{p.type}</span></h1>
          <p className="panneau__prix">{eur(p.prix)}<small>{p.port}</small></p>
          <p className="panneau__court">{p.court}</p>
          {p.couleurs.length > 1 ? <fieldset className="teintes"><legend>Couleur : <span>{c.nom}</span></legend><div>{p.couleurs.map((x, i) => <button key={x.cle} type="button" aria-pressed={i === rang} aria-label={x.nom} data-c={x.cle} onClick={() => couleur(i)}><img src={petite(x.photos[0].src)} alt={x.nom} width={64} height={80} /></button>)}</div></fieldset> : <p className="panneau__teinte"><b>Couleur</b> : {c.nom}</p>}
          <div id="taille">
            <Touches genre="dos" titre="Votre tour de dos" valeur={d} existe={(v) => va(T, v)} onChoix={(v) => pose({ d: v, b: mienne.b })} />
            <Touches genre="bon" titre="Votre bonnet" valeur={b} existe={(v) => va(T, d, v)} onChoix={(v) => pose({ d: d ?? null, b: v })} />
          </div>
          <div className="centimetres" aria-live="polite">
            {absente && <p><b>{absente}</b> n’est pas disponible{p.couleurs.length > 1 ? ` en ${c.nom.toLowerCase()}` : " pour ce modèle"}. {ailleurs >= 0 ? <button type="button" className="lien" onClick={() => couleur(ailleurs)}>Voir en {p.couleurs[ailleurs].nom.toLowerCase()}</button> : <a href="#proches">Voir les modèles en {absente}</a>}</p>}
            {(!absente || !d) && <p><Bilan t={{ d, b }} vide={absente ? "Les tailles barrées ne sont pas disponibles." : "Choisissez votre tour de dos, puis votre bonnet. Les tailles barrées ne sont pas disponibles."} /></p>}
            {d && b && <p>Sur l’étiquette, vous lirez la taille européenne : <b>{europe(d)}{b}</b>.</p>}
            <p><a href="/guide-des-tailles">Comment me mesurer</a></p>
          </div>
          <button type="button" className="btn panneau__btn" ref={bouton} disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? choisie ? `Ajouter en ${choisie[0]}` : "Ajouter au panier" : BIENTOT}</button>
          <p className="etat" role="status">
            {etat === "manque" && <span className="erreur">Choisissez d’abord {d ? "votre bonnet" : b ? "votre tour de dos" : "votre tour de dos et votre bonnet"}.</span>}
            {etat === "stock" && <span className="erreur">Tout le stock de cette taille est déjà dans votre panier.</span>}
            {etat === "ajoute" && <>{p.nom} en {choisie?.[0]} est dans le panier. <a href="/panier">Voir le panier</a>{nb === 1 ? " Avec un deuxième soutien-gorge, la livraison est offerte." : " Votre livraison est offerte."}</>}
          </p>
        </div>
        <dl className="faits"><div><dt>Bonnet</dt><dd>{p.bonnet}</dd></div><div><dt>Armature</dt><dd>{p.armature}</dd></div><div><dt>Livraison</dt><dd>7 à 15 jours en France</dd></div><div><dt>Retours</dt><dd>14 jours, à vos frais</dd></div></dl>
      </div>
      <div className={`collant${collant ? " collant--oui" : ""}`} inert={!collant}><p><b>{p.nom}</b>{eur(p.prix)}</p>{etat === "ajoute" ? <a className="btn" href="/panier">Voir le panier</a> : <button type="button" className="btn" disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? choisie ? `Ajouter en ${choisie[0]}` : "Choisir ma taille" : BIENTOT}</button>}</div>
      {p.children}
    </>
  );
}
