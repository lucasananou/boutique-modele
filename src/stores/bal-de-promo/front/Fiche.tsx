"use client";

import { BIENTOT, venteOuverte } from "@/lib/vente";
import { useEffect, useRef, useState } from "react";
import type { Coloris, Declinaison, Mesure } from "./catalog";
import { addLine, eur } from "./cart";

interface Props { id: string; slug: string; nom: string; nomComplet: string; type: string; court: string; prix: number; couleurs: Coloris[]; declinaisons: Declinaison[]; mesures: Mesure[]; tailles: string[]; noteLongueur: string; initiale?: string; children: React.ReactNode }
const COLONNES: [string, string][] = [["poitrine", "Tour de poitrine"], ["taille", "Tour de taille"], ["hanches", "Tour de hanches"], ["longueur", "Longueur"]];
const s = (src: string) => src.replace(/\.webp$/, "-s.webp");

export function Fiche(p: Props) {
  const [couleur, setCouleur] = useState(p.couleurs.some((c) => c.nom === p.initiale) ? p.initiale! : p.couleurs[0].nom);
  const [taille, setTaille] = useState("");
  const [etat, setEtat] = useState<"" | "manque" | "ajoute">("");
  const [vue, setVue] = useState(0);
  const [barre, setBarre] = useState(false);
  const rail = useRef<HTMLDivElement>(null), bouton = useRef<HTMLButtonElement>(null), choix = useRef<HTMLFieldSetElement>(null);
  const c = p.couleurs.find((x) => x.nom === couleur)!;
  const mesure = (t: string) => (p.mesures.find((m) => m.taille === t && m.couleur === couleur.toLowerCase()) ?? p.mesures.find((m) => m.taille === t && !m.couleur))?.valeurs;
  const petit = p.mesures.some((m) => m.taille === "M" && Number.parseInt(m.valeurs.poitrine ?? "99", 10) < 80);
  const cols = COLONNES.filter(([k]) => c.tailles.some((t) => mesure(t)?.[k]));
  const prix = p.declinaisons.find((d) => d.couleur === couleur)?.prix ?? p.prix;

  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setBarre(!e.isIntersecting && e.boundingClientRect.top < 0));
    if (bouton.current) o.observe(bouton.current);
    return () => o.disconnect();
  }, []);

  function teinte(nom: string) {
    setCouleur(nom); setEtat(""); setVue(0); rail.current?.scrollTo({ left: 0, behavior: "instant" });
    if (!p.couleurs.find((x) => x.nom === nom)!.tailles.includes(taille)) setTaille("");
    window.history.replaceState(null, "", nom === p.couleurs[0].nom ? window.location.pathname : `?couleur=${encodeURIComponent(nom)}`);
  }
  function ajouter() {
    const d = p.declinaisons.find((x) => x.couleur === couleur && x.taille === taille);
    if (!d) { setEtat("manque"); choix.current?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); return; }
    addLine({ productId: p.id, slug: p.slug, variantId: d.id, nom: p.nomComplet, couleur, taille, prix: d.prix, img: s(c.images[0].src) });
    setEtat("ajoute");
  }
  const libelle = taille ? `Ajouter au panier, taille ${taille}` : "Ajouter au panier";
  return (
    <>
      <div className={`fiche${c.images.length > 1 ? "" : " fiche--seule"}`}>
        {c.images.length > 1 && <div className="vignettes">{c.images.map((im, i) => <button key={im.src} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === vue || undefined} onClick={() => rail.current?.scrollTo({ left: i * rail.current.clientWidth, behavior: "instant" })}><img src={s(im.src)} alt={`${p.nom}, ${couleur.toLowerCase()}, vignette ${i + 1}`} width={480} height={720} /></button>)}</div>}
        <div className="photo">
          <div className="rail" ref={rail} tabIndex={0} aria-label={`Photos, ${couleur.toLowerCase()}`} onScroll={(e) => setVue(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {c.images.map((im, i) => <img key={im.src} src={im.src} srcSet={`${s(im.src)} 480w, ${im.src} 900w`} sizes="(max-width:760px) 100vw, 45vw" alt={im.alt} width={900} height={1350} loading={i ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} />)}
          </div>
          {c.images.length > 1 && <span className="photo__n" aria-hidden="true">{vue + 1}/{c.images.length}</span>}
        </div>
        <div className="choix">
          <h1>{p.nom}<span>{p.type}</span></h1>
          <p className="choix__prix">{eur(prix)} <small>livraison offerte en France</small></p>
          <p className="choix__court">{p.court}</p>
          {c.images.some((i) => i.ia) && <p className="gris-txt choix__ia">En {couleur.toLowerCase()}, les photos du fabricant ont été créées ou retouchées par IA.</p>}
          <fieldset className="robes-couleur"><legend>Couleur <b>{couleur}</b></legend>
            <div>{p.couleurs.map((x) => <label key={x.nom} title={x.nom}><input type="radio" name="couleur" value={x.nom} checked={x.nom === couleur} onChange={() => teinte(x.nom)} /><img src={s(x.images[0].src)} alt={x.nom} width={480} height={720} /></label>)}</div>
          </fieldset>
          <fieldset className="robes-taille" ref={choix}><legend>Taille <b>{taille || "à choisir"}</b> <a href="#mesures">Voir les mesures</a></legend>
            <div>{p.tailles.map((t) => { const ok = c.tailles.includes(t); const m = ok && mesure(t)?.poitrine; return <label key={t} title={ok ? undefined : `Pas de ${t} en ${couleur.toLowerCase()}`}><input type="radio" name="taille" value={t} disabled={!ok} checked={taille === t} onChange={() => { setTaille(t); setEtat(""); }} /><span><b>{t}</b><small>{m ? `${m} cm` : ok ? " " : "épuisée"}</small></span></label>; })}</div>
            <p className="gris-txt">Sous chaque taille : le tour de poitrine de la robe.</p>
          </fieldset>
          <button type="button" className="btn choix__btn" ref={bouton} disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? libelle : BIENTOT}</button>
          <p className="etat" role="status">
            {etat === "manque" && <span className="erreur">Choisis d’abord ta taille.</span>}
            {etat === "ajoute" && <>C’est dans ton panier : {p.nom}, {couleur.toLowerCase()}, taille {taille}. <a href="/panier">Voir le panier</a></>}
          </p>
          <ul className="garanties"><li>Livraison suivie en 7 à 15 jours</li><li>14 jours pour changer d’avis, retour à tes frais</li></ul>
        </div>
      </div>
      <div className={`barre${barre ? " barre--oui" : ""}`} inert={!barre}><p><b>{p.nom}</b> {eur(prix)}</p>{etat === "ajoute" ? <a className="btn" href="/panier">Voir le panier</a> : <button type="button" className="btn" disabled={!venteOuverte} onClick={ajouter}>{venteOuverte ? taille ? `Ajouter en ${taille}` : "Choisir ma taille" : BIENTOT}</button>}</div>
      <section className="gris" id="mesures">
        <div className="mesures">
          <div><h2>Les mesures de la robe</h2><p>En centimètres, pour la couleur {couleur.toLowerCase()}. Ce sont celles du vêtement : garde 2 à 4 cm d’aisance par rapport à ton corps.</p>{p.noteLongueur && <p>Longueur : {p.noteLongueur.charAt(0).toLowerCase() + p.noteLongueur.slice(1)}.</p>}{petit && <p><b className="encre">Attention : le tour de poitrine annoncé par le fabricant est nettement plus petit que sur nos autres robes de même taille. Fie-toi aux centimètres, pas à la lettre.</b></p>}<p><a href="/guide-des-tailles">Comment te mesurer</a></p></div>
          <div className="tableau"><table><thead><tr><th scope="col">Taille</th>{cols.map(([k, n]) => <th scope="col" key={k}>{n}</th>)}</tr></thead><tbody>{c.tailles.map((t) => <tr key={t} className={t === taille ? "oui" : undefined}><th scope="row">{t}</th>{cols.map(([k]) => <td key={k}>{mesure(t)?.[k] ?? "–"}</td>)}</tr>)}</tbody></table></div>
        </div>
      </section>
      {p.children}
    </>
  );
}
