/* Conversion des tailles étrangères. Tableaux publiés par Freya, Elomi et Curvy Kate, identiques entre eux, lus le 23/12/2026. */
/** [bonnet français, anglais, américain]. L'européen a la même lettre que le français. */
export const BONS: [string, string, string][] = [["F", "E", "DDD"], ["G", "F", "G"], ["H", "FF", "H"], ["I", "G", "I"], ["J", "GG", "J"], ["K", "H", "K"], ["L", "HH", "L"], ["M", "J", "M"]];
/** [dos français, anglais et américain, européen]. */
export const DOSC: [string, string, string][] = [["80", "30", "65"], ["85", "32", "70"], ["90", "34", "75"], ["95", "36", "80"], ["100", "38", "85"], ["105", "40", "90"], ["110", "42", "95"], ["115", "44", "100"], ["120", "46", "105"]];
export const SYSTEMES = { uk: "anglaise", us: "américaine", eu: "européenne" } as const;
export type Systeme = keyof typeof SYSTEMES;
export const lettre = (b: [string, string, string], s: Systeme) => (s === "uk" ? b[1] : s === "us" ? b[2] : b[0]);
export const bande = (d: [string, string, string], s: Systeme) => (s === "eu" ? d[2] : d[1]);
