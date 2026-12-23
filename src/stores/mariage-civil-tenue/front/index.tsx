import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Tetiere } from "./blocs";
import { tenues, type Tenue } from "./catalog";
import { RAYONS, ROBES, TOUTES, type Rayon as R } from "./contenus";
import Accueil from "./pages/Accueil";
import Rayon, { Manches, Recherche } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Mariage civil. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/mariage-civil-tenue/maquette). */

// INDEXER=1 seulement après la mise en ligne validée sur le vrai domaine.
const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true } : { index: false, follow: false, nocache: true };
const NOM = "Mariage Civil";
const meta = (title: string, description: string, chemin: string): Metadata => ({ title: `${title} | ${NOM}`, description, robots, alternates: { canonical: chemin } });
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });
const rayon = (r: R, filtre: (x: Tenue) => boolean): FrontRoute => page(meta(r.seo, r.description, `/${r.slug}`), ({ searchParams }) => <Rayon r={r} filtre={filtre} sp={searchParams} />);

const accueil = async (): Promise<Metadata> => {
  const p = (await tenues()).map((r) => r.prix / 100);
  return { title: `Robes et tailleurs blancs pour un mariage civil | ${NOM}`, description: `${p.length} robes, combinaisons et tailleurs blancs ou très clairs pour se marier à la mairie, de ${Math.min(...p)} à ${Math.max(...p)} €, avec les mesures de chaque taille.`, robots, alternates: { canonical: "/" } };
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  tenues: () => rayon(TOUTES, () => true),
  boutique: () => rayon(TOUTES, () => true),
  robes: () => rayon(ROBES, (x) => x.genre === "robe"),
  manches: () => page(meta("Tenues de mariage civil avec ou sans manches", "Tenues de mairie sans manches, à manches courtes, trois-quarts ou longues : choisissez d’abord ce que vous voulez couvrir.", "/manches"), () => <Manches />),
  recherche: () => page(prive("Rechercher une tenue", "Cherchez une tenue de mariage civil par matière, forme ou nom de modèle."), ({ searchParams }) => <Recherche sp={searchParams} />),
  "guide-des-tailles": () => page(meta("Guide des tailles", "Prendre ses mesures et choisir la taille de sa tenue de mariage civil, avec les écarts relevés sur nos modèles.", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison et retours", "Livraison offerte en France métropolitaine en 7 à 15 jours, 14 jours pour changer d’avis.", "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contact", "Une question sur une tenue de mariage civil, une taille ou une commande : comment nous écrire.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales", "Éditeur, hébergeur et contact du site Mariage Civil.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions de vente", "Commande, paiement, livraison, rétractation et garanties légales sur Mariage Civil.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité", "Données collectées par Mariage Civil, durées de conservation et droits.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Mariage Civil, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Votre panier"), () => <Panier />),
  commande: () => page(prive("Votre commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Vos commandes et leur suivi sur Mariage Civil."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connectez-vous à votre compte Mariage Civil."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Créez votre compte Mariage Civil pour suivre vos commandes."), () => <Register />),
};
for (const r of RAYONS) PAGES[r.slug] = () => rayon(r, (x) => x.rayon === r.slug);

const NotFound = () => <Page><Tetiere titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou la tenue n’est plus en vente."><p className="boutons"><a className="btn" href="/tenues">Voir toutes les tenues</a><a className="btn contour" href="/recherche">Rechercher</a></p></Tetiere></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: "/stores/mariage-civil-tenue/favicon.svg" },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: tenues().then((x) => { const t = x.find((y) => y.slug === slug); return t ? meta(t.produit.seoTitle ?? t.produit.name, t.produit.seoDescription ?? t.court, `/produit/${slug}`) : prive("Tenue introuvable"); }),
        render: () => <Produit slug={slug} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
