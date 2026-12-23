import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Entete } from "./blocs";
import { modelesEnVente } from "./catalog";
import { ARTICLES } from "./articles";
import { RAYONS, type Rayon as R } from "./contenus";
import { eur } from "./prix";
import Accueil from "./pages/Accueil";
import Rayon, { Parcourir } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Article, Sommaire } from "./pages/Conseils";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, QuiSommesNous, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Grands Bonnets. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/grands-bonnets/maquette). */

const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: false, nocache: true };
const NOM = "Grands Bonnets";
const OG = "/stores/grands-bonnets/og/";
/** Page publique : title entier, description, adresse canonique, partage. */
const meta = (title: string, description: string, chemin: string, image = `${OG}accueil.jpg`, publie?: string): Metadata => ({
  title, description, robots, alternates: { canonical: chemin },
  openGraph: { title, description, url: chemin, siteName: NOM, locale: "fr_FR", images: [image], ...(publie ? { type: "article", publishedTime: publie } : { type: "website" }) },
  twitter: { card: "summary_large_image", title, description, images: [image] },
});
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });

/** Une page filtrée, triée ou ouverte sur une taille n'est pas une page à classer : noindex, sans adresse canonique contradictoire. */
const rayon = (r: R): FrontRoute => {
  const m = meta(r.seo, r.description, `/${r.slug}`);
  return page(({ searchParams }) => (["taille", "type", "couleur", "tri"].some((k) => searchParams[k]) ? { ...m, robots: { index: false, follow: true }, alternates: {} } : m), ({ searchParams }) => <Rayon r={r} sp={searchParams} />);
};

const accueil = async (): Promise<Metadata> => {
  const p = (await modelesEnVente()).map((m) => m.prix);
  return meta(`Soutien-gorge grand bonnet, du F au M | ${NOM}`, `${p.length} soutiens-gorge en bonnets F à M, tours de dos 80 à 120. Choisissez votre taille et ne voyez que les modèles disponibles, de ${eur(Math.min(...p)).replace(" €", "")} à ${eur(Math.max(...p))}.`, "/");
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  conseils: () => page(meta("Comment choisir son soutien-gorge avec une forte poitrine", "Tour de dos, lettre, forme du bonnet, armature : cinq guides pour choisir son soutien-gorge avec une forte poitrine, avec des centimètres et des tableaux.", "/conseils"), () => <Sommaire />),
  "qui-sommes-nous": () => page(meta("Qui sommes-nous ? La boutique en ligne Grands Bonnets", "Qui vend les soutiens-gorge de Grands Bonnets, d’où ils viennent, comment nous vérifions les tailles, ce que nous ignorons et quelles images sont faites par IA.", "/qui-sommes-nous"), () => <QuiSommesNous />),
  "guide-des-tailles": () => page(meta("Comment mesurer sa taille de soutien-gorge, en 2 mesures", "Mesurer sa taille de soutien-gorge avec un mètre : calcul en ligne, tableau du F au M, passage de la taille française à l’européenne (dos moins 15).", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison et retours sous 14 jours | Grands Bonnets", "Livraison à 6,90 € en France métropolitaine, offerte dès 2 soutiens-gorge, en 7 à 15 jours. 14 jours pour changer d’avis, retour à vos frais.", "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contacter Grands Bonnets : taille, modèle ou commande", "Une question sur une taille de soutien-gorge, un modèle ou une commande ? L’adresse e-mail, les mesures à indiquer et les réponses déjà en ligne.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales de la boutique en ligne Grands Bonnets", "Éditeur, directeur de la publication, hébergeur et moyens de contact de la boutique en ligne Grands Bonnets, avec son numéro d’enregistrement.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions générales de vente de Grands Bonnets, en ligne", "Commande, prix, paiement, livraison, droit de rétractation de 14 jours et garanties légales : les conditions de vente de la boutique Grands Bonnets.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité et données personnelles | Grands Bonnets", "Quelles données la boutique Grands Bonnets collecte, dont la taille gardée dans votre navigateur, pendant combien de temps, et comment les faire effacer.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Grands Bonnets, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Votre panier"), () => <Panier />),
  commande: () => page(prive("Votre commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Vos commandes et leur suivi sur Grands Bonnets."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connectez-vous à votre compte Grands Bonnets."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Créez votre compte Grands Bonnets pour suivre vos commandes."), () => <Register />),
};
for (const r of RAYONS) PAGES[r.slug] = () => rayon(r);
for (const a of ARTICLES) PAGES[`conseils/${a.slug}`] = () => page(meta(a.seo, a.meta, `/conseils/${a.slug}`, `${OG}${a.image.src}.jpg`, a.date), () => <Article a={a} />);

/** Pages du sitemap, dans l'ordre d'importance. Les fiches viennent de la base. */
const PUBLIQUES = ["", ...RAYONS.map((r) => r.slug), "conseils", ...ARTICLES.map((a) => `conseils/${a.slug}`), "guide-des-tailles", "livraison-retours", "qui-sommes-nous", "contact", "mentions-legales", "cgv", "confidentialite"];

const NotFound = () => <Page><Entete titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou le modèle n’est plus en vente."><p><a className="btn" href="/soutiens-gorge">Voir tous les modèles</a></p></Entete><section className="large corps"><Parcourir /></section></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: { icon: [{ url: "/stores/grands-bonnets/favicon.svg", type: "image/svg+xml" }, { url: "/stores/grands-bonnets/icone-192.png", sizes: "192x192", type: "image/png" }], apple: "/stores/grands-bonnets/icone-180.png" } },
  sitemap: async () => {
    const dates = new Map(ARTICLES.map((a) => [`conseils/${a.slug}`, a.date]));
    return [...PUBLIQUES.map((p) => ({ path: `/${p}`, lastModified: dates.get(p) })), ...(await modelesEnVente()).map((m) => ({ path: `/produit/${m.slug}` }))];
  },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: modelesEnVente().then((x) => { const m = x.find((y) => y.slug === slug); return m ? meta(`${m.produit.seoTitle ?? m.complet} | ${NOM}`, m.produit.seoDescription ?? m.court, `/produit/${slug}`, m.couleurs[0].photos[0].src) : prive("Modèle introuvable"); }),
        render: ({ searchParams }) => <Produit slug={slug} sp={searchParams} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
