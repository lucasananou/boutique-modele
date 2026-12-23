import type { StoreConfig } from "../types";

/* Redirections 301 propres à la boutique (anciennes URLs d'un site précédent). */
export const redirects: StoreConfig["redirects"] = [
  { source: "/boutique", destination: "/robes", permanent: true },
];
