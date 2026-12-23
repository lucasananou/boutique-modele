import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Tetiere } from "./blocs";
import { tenues, type Tenue } from "./catalog";
import { ARTICLES } from "./articles";
import { duStyle, RAYONS, ROBES, STYLES, TOUTES, type Rayon as R } from "./contenus";
import Accueil from "./pages/Accueil";
import Rayon, { Manches, Recherche } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Article, Sommaire } from "./pages/Conseils";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, QuiSommesNous, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Mariage civil. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/mariage-civil-tenue/maquette). */

const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false, nocache: true };
const NOM = "Mariage Civil";
const OG = "/stores/mariage-civil-tenue/og/";
/** Page publique : title entier, description, adresse canonique, partage. */
const meta = (title: string, description: string, chemin: string, image = `${OG}accueil.jpg`, publie?: string): Metadata => ({
  title, description, robots, alternates: { canonical: chemin },
  openGraph: { title, description, url: chemin, siteName: NOM, locale: "fr_FR", images: [image], ...(publie ? { type: "article", publishedTime: publie } : { type: "website" }) },
  twitter: { card: "summary_large_image", title, description, images: [image] },
});
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });
/** Une page filtrée ou triée n'est pas une page à classer : noindex, sans adresse canonique contradictoire. */
const rayon = (r: R, filtre: (x: Tenue) => boolean): FrontRoute => {
  const m = meta(r.seo, r.description, `/${r.slug}`);
  return page(({ searchParams }) => (["type", "longueur", "taille", "teinte", "manches", "tri"].some((k) => searchParams[k]) ? { ...m, robots: { index: false, follow: true }, alternates: {} } : m), ({ searchParams }) => <Rayon r={r} filtre={filtre} sp={searchParams} />);
};

const accueil = async (): Promise<Metadata> => {
  const p = (await tenues()).map((r) => r.prix / 100);
  return meta("Robe et tailleur de mariage civil, blancs, écrus ou crème", `${p.length} robes, combinaisons et tailleurs pour se marier à la mairie, de ${Math.min(...p)} à ${Math.max(...p)} €, livraison comprise. Les mesures de chaque taille sont en centimètres.`, "/");
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  tenues: () => rayon(TOUTES, () => true),
  robes: () => rayon(ROBES, (x) => x.genre === "robe"),
  conseils: () => page(meta("Comment s’habiller pour son mariage civil : nos conseils", "Durée de la cérémonie, pantalon ou robe, choix du blanc, robe à 50 ou 60 ans, sous-vêtements : cinq guides pour préparer votre mariage à la mairie.", "/conseils"), () => <Sommaire />),
  "qui-sommes-nous": () => page(meta("Qui sommes-nous ? La boutique en ligne Mariage Civil", "Qui vend les tenues de Mariage Civil, d’où elles viennent, comment nous les choisissons, qui prend les mesures et quelles images sont créées par IA.", "/qui-sommes-nous"), () => <QuiSommesNous />),
  manches: () => page(meta("Tenue de mairie avec ou sans manches : comment choisir", "Sans manches, courtes, trois-quarts ou longues : choisissez la manche de votre tenue de mariage civil selon la saison et ce que vous voulez couvrir.", "/manches"), () => <Manches />),
  recherche: () => page(prive("Rechercher une tenue", "Cherchez une tenue de mariage civil par matière, forme ou nom de modèle."), ({ searchParams }) => <Recherche sp={searchParams} />),
  "guide-des-tailles": () => page(meta("Guide des tailles : se mesurer pour sa robe de mairie", "Prendre ses mesures en cinq minutes et choisir la taille de sa tenue de mariage civil, du XS au 4XL, avec les écarts relevés sur tous nos modèles.", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison offerte et retours sous 14 jours | Mariage Civil", "Livraison offerte en France métropolitaine en 7 à 15 jours, colis suivi. 14 jours pour changer d’avis, retour à vos frais, remboursement expliqué.", "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contacter Mariage Civil : taille, tenue ou commande", "Une question sur une tenue de mariage civil, une taille ou une commande ? L’adresse e-mail, ce qu’il faut indiquer et les réponses déjà en ligne.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales de la boutique en ligne Mariage Civil", "Éditeur, directeur de la publication, hébergeur et moyens de contact de la boutique en ligne Mariage Civil, avec son numéro d’enregistrement.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions générales de vente de Mariage Civil, en ligne", "Commande, prix, paiement, livraison, droit de rétractation de 14 jours et garanties légales : les conditions de vente de la boutique Mariage Civil.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité et données personnelles | Mariage Civil", "Quelles données la boutique Mariage Civil collecte, pourquoi, combien de temps elle les garde, et comment demander à les voir ou à les effacer.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Mariage Civil, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Votre panier"), () => <Panier />),
  commande: () => page(prive("Votre commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Vos commandes et leur suivi sur Mariage Civil."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connectez-vous à votre compte Mariage Civil."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Créez votre compte Mariage Civil pour suivre vos commandes."), () => <Register />),
};
for (const r of RAYONS) PAGES[r.slug] = () => rayon(r, (x) => x.rayon === r.slug);
for (const s of STYLES) PAGES[s.slug] = () => rayon(s, (x) => duStyle(s.slug, x));
for (const a of ARTICLES) PAGES[`conseils/${a.slug}`] = () => page(meta(a.seo, a.meta, `/conseils/${a.slug}`, `${OG}${a.image.src}.jpg`, a.date), () => <Article a={a} />);

/** Pages du sitemap, dans l'ordre d'importance. Les fiches viennent de la base. */
const PUBLIQUES = ["", "tenues", "robes", ...RAYONS.map((r) => r.slug), "manches", ...STYLES.map((s) => s.slug), "conseils", ...ARTICLES.map((a) => `conseils/${a.slug}`), "guide-des-tailles", "livraison-retours", "qui-sommes-nous", "contact", "mentions-legales", "cgv", "confidentialite"];

const NotFound = () => <Page><Tetiere titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou la tenue n’est plus en vente."><p className="boutons"><a className="btn" href="/tenues">Voir toutes les tenues</a><a className="btn contour" href="/recherche">Rechercher</a></p></Tetiere></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: { icon: [{ url: "/stores/mariage-civil-tenue/favicon.svg", type: "image/svg+xml" }, { url: "/stores/mariage-civil-tenue/icone-192.png", sizes: "192x192", type: "image/png" }], apple: "/stores/mariage-civil-tenue/icone-180.png" } },
  sitemap: async () => {
    const dates = new Map(ARTICLES.map((a) => [`conseils/${a.slug}`, a.date]));
    return [...PUBLIQUES.map((p) => ({ path: `/${p}`, lastModified: dates.get(p) })), ...(await tenues()).map((t) => ({ path: `/produit/${t.slug}` }))];
  },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: tenues().then((x) => { const t = x.find((y) => y.slug === slug); return t ? meta(`${t.produit.seoTitle ?? t.produit.name} | ${NOM}`, t.produit.seoDescription ?? t.court, `/produit/${slug}`, t.images[0].src) : prive("Tenue introuvable"); }),
        render: () => <Produit slug={slug} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
