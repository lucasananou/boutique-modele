"use client";

import { useState } from "react";
import { bande, BONS, DOSC, lettre, SYSTEMES, type Systeme } from "./conversion";
import { choisir } from "./taille-client";
import { dessous, poitrine } from "./tailles";

/** Taille étrangère → taille française, avec les centimètres et le nombre de modèles. `tailles` : modèles en vente par taille. */
export function Convertisseur({ tailles }: { tailles: Record<string, number> }) {
  const [s, setS] = useState<Systeme>("uk");
  const [d, setD] = useState(2);
  const [b, setB] = useState(2);
  const dos = DOSC[d][0], bon = BONS[b][0], t = dos + bon, n = tailles[t] ?? 0;
  const choix = (nom: string, id: string, v: string | number, f: (x: string) => void, l: [string | number, string][]) => <label>{nom}<select id={id} value={v} onChange={(e) => f(e.target.value)}>{l.map(([k, x]) => <option key={k} value={k}>{x}</option>)}</select></label>;
  return (
    <div className="calcul convertisseur">
      <div className="champs">
        {choix("Taille de départ", "conv-s", s, (x) => setS(x as Systeme), Object.entries(SYSTEMES))}
        {choix("Tour de dos", "conv-d", d, (x) => setD(Number(x)), DOSC.map((x, i) => [i, bande(x, s)]))}
        {choix("Bonnet", "conv-b", b, (x) => setB(Number(x)), BONS.map((x, i) => [i, lettre(x, s)]))}
      </div>
      <p className="convertisseur__res" aria-live="polite">{bande(DOSC[d], s)}{lettre(BONS[b], s)} en taille {SYSTEMES[s]} : <b>{t}</b> en taille française. Chez nous, {dessous(dos).join(" à ")} cm sous la poitrine et {poitrine(dos, bon).join(" à ")} cm au plus fort.{!n && " Aucun modèle dans cette taille pour le moment."}</p>
      {n > 0 && <button type="button" className="btn" onClick={() => { choisir({ d: dos, b: bon }); window.location.assign("/soutiens-gorge"); }}>Voir {n > 1 ? `les ${n} modèles` : "le modèle"} en {t}</button>}
    </div>
  );
}
