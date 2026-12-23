import type { StoreConfig } from "../types";
import { images } from "./images";
import { nav } from "./nav";
import { redirects } from "./redirects";
import { translations } from "./translations";
import { pages } from "./pages";
import { RAYONS } from "./front/contenus";

/*
 * Grands Bonnets (grands-bonnets.fr, domaine à acheter après accord de Lucas).
 * Référence complète et commentée : src/stores/types.ts.
 */
export const config: StoreConfig = {
  id: "grands-bonnets",
  // NE PLUS CHANGER une fois en ligne (consentement cookies, panier, chat).
  storagePrefix: "grands-bonnets",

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
    name: "Grands Bonnets",
    citySuffix: "",
    legalName: "Grands Bonnets",
    tagline: "Soutiens-gorge du F au M",
    manifesto: "Soutiens-gorge en bonnets F à M, tours de dos 80 à 120. Choisissez votre taille et ne voyez que les modèles disponibles.",
    localizedMeta: {
      en: { tagline: "Grands Bonnets", description: "Grands Bonnets" },
      he: { tagline: "Grands Bonnets", description: "Grands Bonnets" },
    },
    contact: {
      phone: "",
      email: "contact@grands-bonnets.fr",
      address: { street: "", zip: "", city: "", country: "France" },
    },
    social: { instagram: "", pinterest: "" },
    announcements: ["Livraison 6,90 €, offerte dès 2 soutiens-gorge"],
    announcement: "Livraison 6,90 €, offerte dès 2 soutiens-gorge",
    locale: "fr-FR",
    currency: "EUR",
    commitments: ["Bonnets F à M", "Livraison offerte dès 2 soutiens-gorge", "14 jours pour changer d'avis"],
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
    email: "contact@grands-bonnets.fr",
  },

  hosting: {
    name: "OVH SAS",
    address: "2 rue Kellermann, 59100 Roubaix, France",
    url: "https://www.ovhcloud.com",
  },

  // Médiateur de la consommation (obligatoire pour vendre en France) : à désigner avant la vente.
  mediator: null,

  domains: { primary: "grands-bonnets.fr", intl: "" },

  emailFromFallback: "Grands Bonnets <commandes@grands-bonnets.fr>",

  orders: { prefix: "GBO" },

  commerce: {
    country: "FR",
    // Délai annoncé : 7 à 15 jours, comme Tsniout (même fournisseur).
    handlingDays: [1, 5],
    transitDays: [6, 10],
    returnDays: 14,
    freeReturns: false,
    shipsTo: ["FR"],
    frMainlandOnly: true,
    // Validé par Lucas le 23/12/2026 : 6,90 € en France, offerte dès 2 pièces.
    shipping: { flatRate: 690, freeOver: null, freeFromQuantity: 2, label: "Livraison suivie en France métropolitaine" },
  },

  emailTheme: {
    outer: "#EEF4F1", card: "#FFFFFF", header: "#0F3D34", headerText: "#FFFFFF", ink: "#14231F", text: "#33443F",
    muted: "#566660", accent: "#0F3D34", headingFont: "Rubik,'Arial Rounded MT Bold',Arial,sans-serif",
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
    sitemapPaths: ["/", ...RAYONS.map((r) => `/${r.slug}`), "/guide-des-tailles", "/livraison-retours", "/contact", "/mentions-legales", "/cgv", "/confidentialite"],
  },

  promos: { cartRecoveryCode: "PANIER10", cartRecoveryPercent: 10 },

  cloudinaryFolder: "grands-bonnets",

  // Couleurs : clés de src/app/globals.css (--color-*). Palette de la vitrine (admin).
  theme: {
    colors: {
      ivory: "#ffffff",
      "ivory-light": "#eef4f1",
      mineral: "#eef4f1",
      sand: "#eef4f1",
      "sand-soft": "#cfdad5",
      champagne: "#0f3d34",
      "champagne-light": "#ff9485",
      "champagne-pale": "#0f3d34",
      "warm-700": "#33443f",
      "warm-500": "#566660",
      "warm-400": "#75857f",
      "warm-300": "#0f3d34",
      ink: "#14231f",
      "ink-deep": "#14231f",
      "ink-soft": "#eef4f1",
    },
  },

  catalog: {
    categoryTitleSuffix: { fr: "Grands Bonnets", en: "Grands Bonnets", he: "Grands Bonnets" },
    crossSellCategories: [],
  },

  nav,
  translations,
  pages,
  redirects,
  images,

  defaultCategory: { slug: "souples", name: "Soutiens-gorge souples" },
  defaultCollection: { slug: "soutiens-gorge", name: "Soutiens-gorge" },
};
