import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Bandeau } from "./blocs";
import { robes, type Robe } from "./catalog";
import { ARTICLES } from "./articles";
import { COULEURS, duStyle, LONGUEURS, STYLES, TOUTES, type Rayon as R } from "./contenus";
import Accueil from "./pages/Accueil";
import Rayon, { Couleurs, Recherche } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Article, Sommaire } from "./pages/Conseils";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, QuiSommesNous, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Bal de promo. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/bal-de-promo/maquette). */

const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false, nocache: true };
const NOM = "Bal de Promo";
const OG = "/stores/bal-de-promo/og/";
/** Page publique : title entier, description, adresse canonique, partage. */
const meta = (title: string, description: string, chemin: string, image = `${OG}accueil.jpg`, publie?: string): Metadata => ({
  title, description, robots, alternates: { canonical: chemin },
  openGraph: { title, description, url: chemin, siteName: NOM, locale: "fr_FR", images: [image], ...(publie ? { type: "article", publishedTime: publie } : { type: "website" }) },
  twitter: { card: "summary_large_image", title, description, images: [image] },
});
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });
/** Une page filtrée ou triée n'est pas une page à classer : noindex, sans adresse canonique contradictoire. */
const rayon = (r: R, chemin: string, filtre: (x: Robe) => boolean, longueurs: boolean, couleur?: string): FrontRoute => {
  const m = meta(r.seo, r.description, chemin);
  return page(({ searchParams }) => (["taille", "couleur", "longueur", "tri"].some((k) => searchParams[k]) ? { ...m, robots: { index: false, follow: true }, alternates: {} } : m),
    ({ searchParams }) => <Rayon r={r} chemin={chemin} filtre={filtre} sp={searchParams} longueurs={longueurs} couleur={couleur} />);
};

const accueil = async (): Promise<Metadata> => {
  const p = (await robes()).map((r) => r.prix / 100);
  return meta("Robes de bal de promo longues, midi et courtes, XS à 5XL", `${p.length} robes de bal de promo de ${Math.min(...p)} à ${Math.max(...p)} €, livraison comprise en France. Choisis ta couleur et ta longueur, puis compare les mesures en centimètres.`, "/");
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  robes: () => rayon(TOUTES, "/robes", () => true, true),
  conseils: () => page(meta("Comment s’habiller pour un bal de promo : nos conseils", "Date du bal, robe de 3e, chaussures et ourlet, bustier qui tient, robe à défroisser : cinq guides pour préparer ton bal de promo, avec nos propres mesures.", "/conseils"), () => <Sommaire />),
  "qui-sommes-nous": () => page(meta("Qui sommes-nous ? La boutique en ligne Bal de Promo", "Qui vend les robes de Bal de Promo, d’où elles viennent, comment nous les choisissons, qui prend les mesures et quelles images sont créées par IA.", "/qui-sommes-nous"), () => <QuiSommesNous />),
  couleurs: () => page(meta("Robes de bal de promo par couleur : dix teintes au choix", "Quelle couleur de robe pour ton bal de promo ? Noir, rouge, bordeaux, rose, lilas, bleu, vert, jaune, chocolat ou champagne, avec le nombre de modèles.", "/couleurs"), () => <Couleurs />),
  recherche: () => page(prive("Rechercher une robe", "Cherche une robe de bal par couleur, matière ou coupe."), ({ searchParams }) => <Recherche sp={searchParams} />),
  "guide-des-tailles": () => page(meta("Guide des tailles : prendre ses mesures pour sa robe de bal", "Comment prendre tes mesures en cinq minutes et choisir la taille de ta robe de bal, du XS au 5XL, avec les écarts réels relevés sur tous nos modèles.", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison offerte et retours sous 14 jours | Bal de Promo", "Livraison offerte en France métropolitaine en 7 à 15 jours, colis suivi. 14 jours pour changer d’avis, frais de retour à ta charge, remboursement expliqué.", "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contacter Bal de Promo : une taille, une robe, un colis", "Une question sur une robe de bal, une taille ou une commande ? L’adresse e-mail de Bal de Promo, ce qu’il faut nous indiquer et les réponses déjà en ligne.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales de la boutique en ligne Bal de Promo", "Éditeur, directeur de la publication, hébergeur et moyens de contact de la boutique en ligne Bal de Promo, avec son numéro d’enregistrement.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions générales de vente de Bal de Promo, en ligne", "Commande, prix, paiement, livraison, droit de rétractation de 14 jours et garanties légales : les conditions de vente de la boutique Bal de Promo.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité et données personnelles | Bal de Promo", "Quelles données la boutique Bal de Promo collecte, pourquoi, combien de temps elle les garde, et comment demander à les voir ou à les effacer.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Bal de Promo, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Ton panier"), () => <Panier />),
  commande: () => page(prive("Ta commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Tes commandes et leur suivi sur Bal de Promo."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connecte-toi à ton compte Bal de Promo."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Crée ton compte Bal de Promo pour suivre tes commandes."), () => <Register />),
};
for (const l of LONGUEURS) PAGES[l.slug] = () => rayon(l, `/${l.slug}`, (x) => x.rayon === l.slug, false);
for (const s of STYLES) PAGES[s.slug] = () => rayon(s, `/${s.slug}`, (x) => duStyle(s.slug, x), true);
for (const c of COULEURS) PAGES[`couleur/${c.slug}`] = () => rayon(c, `/couleur/${c.slug}`, (x) => x.familles.includes(c.slug), true, c.slug);
for (const a of ARTICLES) PAGES[`conseils/${a.slug}`] = () => page(meta(a.seo, a.meta, `/conseils/${a.slug}`, `${OG}${a.image.src}.jpg`, a.date), () => <Article a={a} />);

/** Pages du sitemap, dans l'ordre d'importance. Les fiches viennent de la base. */
const PUBLIQUES = ["", "robes", ...LONGUEURS.map((l) => l.slug), ...STYLES.map((s) => s.slug), "couleurs", ...COULEURS.map((c) => `couleur/${c.slug}`), "conseils", ...ARTICLES.map((a) => `conseils/${a.slug}`), "guide-des-tailles", "livraison-retours", "qui-sommes-nous", "contact", "mentions-legales", "cgv", "confidentialite"];

const NotFound = () => <Page><Bandeau titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou la robe n’est plus en vente." /><section className="large"><div className="boutons"><a className="btn" href="/robes">Voir toutes les robes</a><a className="btn contour" href="/couleurs">Choisir par couleur</a></div></section></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: { icon: [{ url: "/stores/bal-de-promo/favicon.svg", type: "image/svg+xml" }, { url: "/stores/bal-de-promo/icone-192.png", sizes: "192x192", type: "image/png" }], apple: "/stores/bal-de-promo/icone-180.png" } },
  sitemap: async () => {
    const dates = new Map(ARTICLES.map((a) => [`conseils/${a.slug}`, a.date]));
    return [...PUBLIQUES.map((p) => ({ path: `/${p}`, lastModified: dates.get(p) })), ...(await robes()).map((r) => ({ path: `/produit/${r.slug}` }))];
  },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: robes().then((x) => { const r = x.find((y) => y.slug === slug); return r ? meta(`${r.produit.seoTitle ?? r.produit.name} | ${NOM}`, r.produit.seoDescription ?? r.court, `/produit/${slug}`, r.couleurs[0].images[0].src) : prive("Robe introuvable"); }),
        render: ({ searchParams }) => <Produit slug={slug} sp={searchParams} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
