import { COULEURS, LONGUEURS } from "./front/contenus";
import type { StoreConfig } from "../types";
import { images } from "./images";
import { nav } from "./nav";
import { redirects } from "./redirects";
import { translations } from "./translations";
import { pages } from "./pages";

/*
 * Bal de promo (bal-de-promo.fr, domaine à acheter après accord de Lucas).
 * Référence complète et commentée : src/stores/types.ts.
 */
export const config: StoreConfig = {
  id: "bal-de-promo",
  // NE PLUS CHANGER une fois en ligne (consentement cookies, panier, chat).
  storagePrefix: "bal-de-promo",

  // Langues servies : français seul par défaut. Ajouter "en" / "he" après
  // avoir traduit translations.ts et pages/ (voir docs/NOUVELLE-BOUTIQUE.md).
  locales: ["fr"],

  // Blocs optionnels (textes « À REMPLIR » dans translations.ts).
  sections: {
    productHighlights: false,
    valuesBand: false,
    homeFaq: false,
  },

  brand: {
    name: "Bal de Promo",
    citySuffix: "",
    legalName: "Bal de Promo",
    tagline: "Robes de bal de promo",
    manifesto: "Robes de bal de promo longues, midi et courtes. Choisis ta couleur, ta longueur et vérifie tes mesures avant de commander.",
    localizedMeta: {
      en: { tagline: "Bal de Promo", description: "Bal de Promo" },
      he: { tagline: "Bal de Promo", description: "Bal de Promo" },
    },
    contact: {
      phone: "",
      email: "contact@bal-de-promo.fr",
      address: { street: "", zip: "", city: "", country: "France" },
    },
    social: { instagram: "", pinterest: "" },
    announcements: ["Livraison suivie offerte en France métropolitaine"],
    announcement: "Livraison suivie offerte en France métropolitaine",
    locale: "fr-FR",
    currency: "EUR",
    commitments: ["Mesures de chaque robe", "Livraison offerte en France", "14 jours pour changer d'avis"],
  },

  // Même vendeur que Tsniout (juridique/societe/FICHE-SOCIETE.md). La boîte contact@ n'existera qu'après l'achat du domaine.
  seller: {
    name: "MAISON ANANOU - F.Z.E",
    form: "Free Zone Establishment à responsabilité limitée (associé unique)",
    authority: "Free Zones Authority of Ajman (AFZ), Émirats arabes unis",
    registration: "Licence n° 40574",
    capital: "100 000 AED",
    address: "Office C1-1F-SF10271, Ajman Free Zone C1 Building, Ajman Free Zone, Ajman, Émirats arabes unis",
    director: "Lucas Rémi Kevin Ananou, gérant",
    email: "contact@bal-de-promo.fr",
  },

  hosting: {
    name: "OVH SAS",
    address: "2 rue Kellermann, 59100 Roubaix, France",
    url: "https://www.ovhcloud.com",
  },

  // Médiateur de la consommation (obligatoire pour vendre en France) : à désigner avant la vente.
  mediator: null,

  domains: { primary: "bal-de-promo.fr", intl: "" },

  emailFromFallback: "Bal de Promo <commandes@bal-de-promo.fr>",

  orders: { prefix: "BDP" },

  commerce: {
    country: "FR",
    // Délai annoncé : 7 à 15 jours, comme Tsniout (même fournisseur).
    handlingDays: [1, 5],
    transitDays: [6, 10],
    returnDays: 14,
    freeReturns: false,
    shipsTo: ["FR"],
  },

  emailTheme: {
    outer: "#F3F3F5", card: "#FFFFFF", header: "#121114", headerText: "#FFFFFF", ink: "#121114", text: "#3A383E",
    muted: "#66636B", accent: "#E0126F", headingFont: "'Red Hat Display',Arial,sans-serif",
  },

  front: {
    locale: "fr",
    paths: {
      signIn: "/compte/connexion",
      account: "/compte",
      checkout: "/commande",
      confirmation: "/commande/confirmation",
      manageSubscription: "/compte",
    },
    passthrough: [],
    sitemapPaths: ["/", "/robes", ...LONGUEURS.map((r) => `/${r.slug}`), "/jupes-amples", "/couleurs", ...COULEURS.map((c) => `/couleur/${c.slug}`), "/guide-des-tailles", "/livraison-retours", "/contact", "/mentions-legales", "/cgv", "/confidentialite"],
  },

  promos: { cartRecoveryCode: "PANIER10", cartRecoveryPercent: 10 },

  cloudinaryFolder: "bal-de-promo",

  // Couleurs : clés de src/app/globals.css (--color-*). Palette de la vitrine (admin).
  theme: {
    colors: {
      ivory: "#ffffff",
      "ivory-light": "#f3f3f5",
      mineral: "#f3f3f5",
      sand: "#f3f3f5",
      "sand-soft": "#e3e2e6",
      champagne: "#121114",
      "champagne-light": "#f3b6d3",
      "champagne-pale": "#e0126f",
      "warm-700": "#3a383e",
      "warm-500": "#66636b",
      "warm-400": "#85828a",
      "warm-300": "#e0126f",
      ink: "#121114",
      "ink-deep": "#121114",
      "ink-soft": "#f3f3f5",
    },
  },

  catalog: {
    categoryTitleSuffix: { fr: "Bal de Promo", en: "Bal de Promo", he: "Bal de Promo" },
    crossSellCategories: [],
  },

  nav,
  translations,
  pages,
  redirects,
  images,

  defaultCategory: { slug: "robes-midi", name: "Robes midi" },
  defaultCollection: { slug: "pres-du-corps", name: "Près du corps" },
};
