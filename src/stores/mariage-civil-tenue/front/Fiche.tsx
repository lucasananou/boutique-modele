"use client";

import { BIENTOT, venteOuverte } from "@/lib/vente";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Mesure, Photo, Taille } from "./catalog";
import { addLine, eur } from "./cart";
import { courtSeul, petite } from "./blocs";

interface Props { id: string; slug: string; nom: string; nomComplet: string; type: string; court: string; prix: number; couleur: string; images: Photo[]; tailles: Taille[]; mesures: Mesure[]; seul: string; nonCompris: string; fil: ReactNode; children: ReactNode }

/** Haut de la fiche : choix à gauche, photos à droite. */
export function Fiche(p: Props) {
  const [taille, setTaille] = useState(p.tailles.length === 1 ? p.tailles[0].taille : "");
  const [etat, setEtat] = useState<"" | "manque" | "ajoute">("");
  const [vue, setVue] = useState(0);
  const [fin, setFin] = useState(false);
  const [barre, setBarre] = useState(false);
  const rail = useRef<HTMLDivElement>(null), bouton = useRef<HTMLButtonElement>(null), choix = useRef<HTMLFieldSetElement>(null);
  const t = p.tailles.find((x) => x.taille === taille);
  const prix = t?.prix ?? p.prix;
  const m = p.mesures.find((x) => x.taille === taille)?.valeurs;

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setBarre(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (bouton.current) o.observe(bouton.current);
    return () => o.disconnect();
  }, []);

  const pas = () => (rail.current?.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
  function defile() { const r = rail.current!; setVue(Math.round(r.scrollLeft / pas())); setFin(r.scrollLeft + r.clientWidth >= r.scrollWidth - 4); }
  const aller = (d: number) => rail.current?.scrollBy({ left: d * pas(), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  function ajouter() {
    if (!t) { setEtat("manque"); choix.current?.scrollIntoView({ block: "center", behavior: "instant" }); return; }
    addLine({ productId: p.id, slug: p.slug, variantId: t.id, nom: p.nomComplet, couleur: p.couleur, taille, seul: p.seul && courtSeul(p.seul), prix: t.prix, img: petite(p.images[0].src) });
    setEtat("ajoute");
  }
  return (
    <>
      <div className="fiche">
        <div className="photos">
          <div className="rail" ref={rail} tabIndex={0} role="group" aria-label={`Photos de ${p.nom}`} onScroll={defile}>
            {p.images.map((im, i) => <img key={im.src} src={im.src} srcSet={`${petite(im.src)} 480w, ${im.src} 900w`} sizes="(max-width:760px) 90vw, 36vw" alt={im.alt} width={900} height={1350} loading={i > 1 ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} />)}
          </div>
          {p.images.length > 1 && <div className={`fleches${p.images.length === 2 ? " fleches--mobile" : ""}`}><button type="button" aria-label="Photo précédente" disabled={vue === 0} onClick={() => aller(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button><button type="button" aria-label="Photo suivante" disabled={fin} onClick={() => aller(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button></div>}
        </div>
        <div className="choix">
          {p.fil}
          <h1>{p.nom}<span>{p.type}</span></h1>
          <p className="choix__prix">{eur(prix)}<small>{p.couleur}</small></p>
          {p.seul ? <p className="choix__seul"><b>{p.seul}</b> : {p.nonCompris}.</p> : null}
          <p className="choix__court">{p.court}</p>
          <fieldset ref={choix}><legend>Votre taille <a href="#mesures">Toutes les mesures</a></legend>
            <div className="carres">{p.tailles.map((x) => <label key={x.id}><input type="radio" name="taille" value={x.taille} checked={taille === x.taille} onChange={() => { setTaille(x.taille); setEtat(""); }} /><span>{x.taille}</span></label>)}</div>
            <p className="choix__mesures" aria-live="polite">{m ? Object.entries(m).map(([k, v]) => `${k} ${v}`).join(", ") + " cm" : taille ? `Mesures de la taille ${taille} non communiquées par le fabricant.` : "Choisissez une taille pour voir ses mesures."}</p>
          </fieldset>
          <button type="button" className="btn choix__btn" ref={bouton} disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? "Ajouter au panier" : BIENTOT}</button>
          <p className="etat" role="status">
            {etat === "manque" && <span className="erreur">Choisissez d’abord votre taille.</span>}
            {etat === "ajoute" && <>Ajouté : {p.nom}, taille {taille}. <a href="/panier">Voir le panier</a></>}
          </p>
          <ul className="garanties"><li>Livraison offerte en France, 7 à 15 jours</li><li>14 jours pour changer d’avis, retour à vos frais</li></ul>
        </div>
      </div>
      <div className={`barre${barre ? " barre--oui" : ""}`} inert={!barre}><p><b>{p.nom}</b>{eur(prix)}</p>{etat === "ajoute" ? <a className="btn" href="/panier">Voir le panier</a> : <button type="button" className="btn" disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? taille ? `Ajouter en ${taille}` : "Choisir ma taille" : BIENTOT}</button>}</div>
      {p.children}
    </>
  );
}
