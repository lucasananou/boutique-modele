import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Bandeau } from "./blocs";
import { robes, type Robe } from "./catalog";
import { AMPLES, COULEURS, LONGUEURS, TOUTES, type Rayon as R } from "./contenus";
import Accueil from "./pages/Accueil";
import Rayon, { Couleurs, Recherche } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Bal de promo. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/bal-de-promo/maquette). */

// INDEXER=1 seulement après la mise en ligne validée sur le vrai domaine.
const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true } : { index: false, follow: false, nocache: true };
const NOM = "Bal de Promo";
const meta = (title: string, description: string, chemin: string): Metadata => ({ title: `${title} | ${NOM}`, description, robots, alternates: { canonical: chemin } });
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });
const rayon = (r: R, chemin: string, filtre: (x: Robe) => boolean, longueurs: boolean, couleur?: string): FrontRoute =>
  page(meta(r.seo, r.description, chemin), ({ searchParams }) => <Rayon r={r} filtre={filtre} sp={searchParams} longueurs={longueurs} couleur={couleur} />);

const accueil = async (): Promise<Metadata> => {
  const p = (await robes()).map((r) => r.prix / 100);
  return { title: "Robes de bal de promo longues, midi et courtes | Bal de Promo", description: `${p.length} robes de bal de promo, de ${Math.min(...p)} à ${Math.max(...p)} €. Choisis ta couleur, ta longueur et vérifie tes mesures avant de commander.`, robots, alternates: { canonical: "/" } };
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  robes: () => rayon(TOUTES, "/robes", () => true, true),
  boutique: () => rayon(TOUTES, "/robes", () => true, true),
  "jupes-amples": () => rayon(AMPLES, "/jupes-amples", (x) => x.ample, true),
  couleurs: () => page(meta("Robes de bal de promo par couleur", "Noir, rouge, bordeaux, rose, lilas, bleu, vert, jaune, chocolat, blanc et champagne : toutes nos robes de bal par couleur.", "/couleurs"), () => <Couleurs />),
  recherche: () => page(prive("Rechercher une robe", "Cherche une robe de bal par couleur, matière ou coupe."), ({ searchParams }) => <Recherche sp={searchParams} />),
  "guide-des-tailles": () => page(meta("Guide des tailles", "Comment prendre tes mesures et choisir la taille de ta robe de bal, avec les écarts relevés sur nos modèles.", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison et retours", "Livraison offerte en France en 7 à 15 jours, 14 jours pour changer d’avis.", "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contact", "Une question sur une robe de bal, une taille ou une commande : comment nous écrire.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales", "Éditeur, hébergeur et contact du site Bal de Promo.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions de vente", "Commande, paiement, livraison, rétractation et garanties légales sur Bal de Promo.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité", "Données collectées par Bal de Promo, durées de conservation et droits.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Bal de Promo, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Ton panier"), () => <Panier />),
  commande: () => page(prive("Ta commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Tes commandes et leur suivi sur Bal de Promo."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connecte-toi à ton compte Bal de Promo."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Crée ton compte Bal de Promo pour suivre tes commandes."), () => <Register />),
};
for (const l of LONGUEURS) PAGES[l.slug] = () => rayon(l, `/${l.slug}`, (x) => x.rayon === l.slug, false);
for (const c of COULEURS) PAGES[`couleur/${c.slug}`] = () => rayon(c, `/couleur/${c.slug}`, (x) => x.familles.includes(c.slug), true, c.slug);

const NotFound = () => <Page><Bandeau titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou la robe n’est plus en vente." /><section className="large"><div className="boutons"><a className="btn" href="/robes">Voir toutes les robes</a><a className="btn contour" href="/couleurs">Choisir par couleur</a></div></section></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: "/stores/bal-de-promo/favicon.svg" },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: robes().then((x) => { const r = x.find((y) => y.slug === slug); return r ? meta(r.produit.seoTitle ?? r.produit.name, r.produit.seoDescription ?? r.court, `/produit/${slug}`) : prive("Robe introuvable"); }),
        render: ({ searchParams }) => <Produit slug={slug} sp={searchParams} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
