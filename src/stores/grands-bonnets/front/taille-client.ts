"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { ecrire, lireTaille, type Taille } from "./tailles";

/* « Ma taille » : un cookie lu par le serveur, pour que chaque page arrive déjà filtrée. */
export const COOKIE = "gb-taille";
const EVT = "gb:taille";

const dansAdresse = () => new URLSearchParams(window.location.search).get("taille");
function lire(): string {
  const u = dansAdresse();
  if (u) { const t = ecrire(lireTaille(u)); if (t) return t; }
  return ecrire(lireTaille(document.cookie.match(/(?:^|; )gb-taille=([^;]*)/)?.[1]));
}
const poser = (s: string) => { document.cookie = `${COOKIE}=${s}; path=/; max-age=${s ? 180 * 86400 : 0}; samesite=lax${window.location.protocol === "https:" ? "; secure" : ""}`; };

export function choisir(t: Taille) {
  poser(ecrire(t));
  if (dansAdresse()) {
    const q = new URLSearchParams(window.location.search); q.delete("taille");
    window.history.replaceState(null, "", window.location.pathname + (q.size ? `?${q}` : ""));
  }
  window.dispatchEvent(new Event(EVT));
}
function ecouter(f: () => void) {
  // Retour arrière : la page sort du cache du navigateur, la taille a pu changer entre-temps.
  window.addEventListener(EVT, f); window.addEventListener("pageshow", f); document.addEventListener("visibilitychange", f);
  return () => { window.removeEventListener(EVT, f); window.removeEventListener("pageshow", f); document.removeEventListener("visibilitychange", f); };
}
export function useTaille(initiale: string): Taille {
  const s = useSyncExternalStore(ecouter, lire, () => initiale);
  // Lien partagé « ?taille=90G » : la taille suit sur les pages suivantes.
  useEffect(() => { if (dansAdresse() && s) poser(s); }, [s]);
  return useMemo(() => lireTaille(s), [s]);
}
