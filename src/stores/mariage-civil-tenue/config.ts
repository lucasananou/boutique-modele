import { RAYONS } from "./front/contenus";
import type { StoreConfig } from "../types";
import { images } from "./images";
import { nav } from "./nav";
import { redirects } from "./redirects";
import { translations } from "./translations";
import { pages } from "./pages";

/*
 * Mariage civil (mariage-civil-tenue.fr, domaine à acheter après accord de Lucas).
 * Référence complète et commentée : src/stores/types.ts.
 */
export const config: StoreConfig = {
  id: "mariage-civil-tenue",
  // NE PLUS CHANGER une fois en ligne (consentement cookies, panier, chat).
  storagePrefix: "mariage-civil-tenue",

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
    name: "Mariage Civil",
    citySuffix: "",
    legalName: "Mariage Civil",
    tagline: "Tenues blanches pour la mairie",
    manifesto: "Robes, combinaisons et tailleurs blancs ou très clairs pour se marier à la mairie, avec les mesures de chaque taille.",
    localizedMeta: {
      en: { tagline: "Mariage Civil", description: "Mariage Civil" },
      he: { tagline: "Mariage Civil", description: "Mariage Civil" },
    },
    contact: {
      phone: "",
      email: "contact@mariage-civil-tenue.fr",
      address: { street: "", zip: "", city: "", country: "France" },
    },
    social: { instagram: "", pinterest: "" },
    announcements: ["Livraison suivie offerte en France métropolitaine"],
    announcement: "Livraison suivie offerte en France métropolitaine",
    locale: "fr-FR",
    currency: "EUR",
    commitments: ["Mesures de chaque tenue", "Livraison offerte en France", "14 jours pour changer d'avis"],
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
    email: "contact@mariage-civil-tenue.fr",
  },

  hosting: {
    name: "OVH SAS",
    address: "2 rue Kellermann, 59100 Roubaix, France",
    url: "https://www.ovhcloud.com",
  },

  // Médiateur de la consommation (obligatoire pour vendre en France) : à désigner avant la vente.
  mediator: null,

  domains: { primary: "mariage-civil-tenue.fr", intl: "" },

  emailFromFallback: "Mariage Civil <commandes@mariage-civil-tenue.fr>",

  orders: { prefix: "MCT" },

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
    outer: "#F2F4F7", card: "#FFFFFF", header: "#0B3FC4", headerText: "#FFFFFF", ink: "#14171F", text: "#3A3F4B",
    muted: "#5C616D", accent: "#0B3FC4", headingFont: "Jost,'Century Gothic',Arial,sans-serif",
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
    sitemapPaths: ["/", "/tenues", "/robes", ...RAYONS.map((r) => `/${r.slug}`), "/manches", "/guide-des-tailles", "/livraison-retours", "/contact", "/mentions-legales", "/cgv", "/confidentialite"],
  },

  promos: { cartRecoveryCode: "PANIER10", cartRecoveryPercent: 10 },

  cloudinaryFolder: "mariage-civil-tenue",

  // Couleurs : clés de src/app/globals.css (--color-*). Palette de la vitrine (admin).
  theme: {
    colors: {
      ivory: "#ffffff",
      "ivory-light": "#f2f4f7",
      mineral: "#f2f4f7",
      sand: "#f2f4f7",
      "sand-soft": "#dcdfe6",
      champagne: "#0b3fc4",
      "champagne-light": "#b9c8f1",
      "champagne-pale": "#0b3fc4",
      "warm-700": "#3a3f4b",
      "warm-500": "#5c616d",
      "warm-400": "#7d828e",
      "warm-300": "#0b3fc4",
      ink: "#14171f",
      "ink-deep": "#14171f",
      "ink-soft": "#f2f4f7",
    },
  },

  catalog: {
    categoryTitleSuffix: { fr: "Mariage Civil", en: "Mariage Civil", he: "Mariage Civil" },
    crossSellCategories: [],
  },

  nav,
  translations,
  pages,
  redirects,
  images,

  defaultCategory: { slug: "robes-midi", name: "Robes midi" },
  defaultCollection: { slug: "tenues-de-mairie", name: "Tenues de mairie" },
};
