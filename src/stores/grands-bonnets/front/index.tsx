import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { FrontRoute, SearchParams, StoreFront } from "@/stores/front";
import { store } from "@/stores";
import { fontVariables } from "../fonts";
import Page from "./Page";
import { Entete } from "./blocs";
import { modelesEnVente } from "./catalog";
import { RAYONS } from "./contenus";
import { TARIF } from "./port";
import { eur } from "./prix";
import Accueil from "./pages/Accueil";
import Rayon, { Parcourir } from "./pages/Rayon";
import Produit from "./pages/Produit";
import { Cgv, Confidentialite, Contact, Livraison, Mentions, Retractation, Tailles } from "./pages/Textes";
import { Commande, Compte, Confirmation, Login, Panier, Register } from "./pages/Achat";
import "./boutique.css";

/* Vitrine de Grands Bonnets. Accueil : maquette validée (projets/ecommerce-niches/lancement-5/grands-bonnets/maquette). */

// INDEXER=1 seulement après la mise en ligne validée sur le vrai domaine.
const robots: Metadata["robots"] = process.env.INDEXER === "1" ? { index: true, follow: true } : { index: false, follow: false, nocache: true };
const NOM = "Grands Bonnets";
const meta = (title: string, description: string, chemin: string): Metadata => ({ title: `${title} | ${NOM}`, description, robots, alternates: { canonical: chemin } });
const prive = (title: string, description = `${title}, sur ${NOM}.`): Metadata => ({ title: `${title} | ${NOM}`, description, robots: { index: false, follow: false } });
const page = (metadata: FrontRoute["metadata"], render: (p: { searchParams: SearchParams }) => ReactNode): FrontRoute => ({ metadata, render });

const accueil = async (): Promise<Metadata> => {
  const p = (await modelesEnVente()).map((m) => m.prix);
  return { title: `Soutien-gorge grand bonnet, du F au M | ${NOM}`, description: `${p.length} soutiens-gorge en bonnets F à M, tours de dos 80 à 120. Choisissez votre taille et ne voyez que les modèles disponibles, de ${eur(Math.min(...p)).replace(" €", "")} à ${eur(Math.max(...p))}.`, robots, alternates: { canonical: "/" } };
};

const PAGES: Record<string, () => FrontRoute> = {
  "": () => page(accueil(), () => <Accueil />),
  "guide-des-tailles": () => page(meta("Guide des tailles de soutien-gorge", "Mesurer sa taille de soutien-gorge, passer de la taille française à l’européenne (dos moins 15) et lire chaque bonnet en centimètres.", "/guide-des-tailles"), () => <Tailles />),
  "livraison-retours": () => page(meta("Livraison et retours", `Livraison ${TARIF} en France métropolitaine, offerte dès 2 soutiens-gorge, en 7 à 15 jours. 14 jours pour changer d’avis.`, "/livraison-retours"), () => <Livraison />),
  contact: () => page(meta("Contact", "Une question sur une taille, un modèle ou une commande : comment nous écrire.", "/contact"), () => <Contact />),
  "mentions-legales": () => page(meta("Mentions légales", "Éditeur, hébergeur et contact du site Grands Bonnets.", "/mentions-legales"), () => <Mentions />),
  cgv: () => page(meta("Conditions de vente", "Commande, paiement, livraison, rétractation et garanties légales sur Grands Bonnets.", "/cgv"), () => <Cgv />),
  confidentialite: () => page(meta("Confidentialité", "Données collectées par Grands Bonnets, durées de conservation et droits.", "/confidentialite"), () => <Confidentialite />),
  retractation: () => page({ ...prive("Renoncer au contrat"), description: "Formulaire de rétractation en ligne de Grands Bonnets, avec accusé de réception daté." }, ({ searchParams }) => <Retractation sp={searchParams} />),
  panier: () => page(prive("Votre panier"), () => <Panier />),
  commande: () => page(prive("Votre commande"), () => <Commande />),
  "commande/confirmation": () => page(prive("Confirmation"), ({ searchParams }) => <Confirmation sp={searchParams} />),
  compte: () => page(prive("Mon compte", "Vos commandes et leur suivi sur Grands Bonnets."), () => <Compte />),
  "compte/connexion": () => page(prive("Connexion", "Connectez-vous à votre compte Grands Bonnets."), ({ searchParams }) => <Login sp={searchParams} />),
  "compte/inscription": () => page(prive("Créer un compte", "Créez votre compte Grands Bonnets pour suivre vos commandes."), () => <Register />),
};
for (const r of RAYONS) PAGES[r.slug] = () => page(meta(r.seo, r.description, `/${r.slug}`), ({ searchParams }) => <Rayon r={r} sp={searchParams} />);

const NotFound = () => <Page><Entete titre="Cette page n’existe pas" texte="L’adresse a peut-être changé, ou le modèle n’est plus en vente."><p><a className="btn" href="/soutiens-gorge">Voir tous les modèles</a></p></Entete><section className="large corps"><Parcourir /></section></Page>;

export const front: StoreFront = {
  htmlClassName: fontVariables,
  lang: "fr",
  Layout: ({ children }) => <>{children}</>,
  NotFound,
  metadata: { title: NOM, description: store.brand.manifesto, robots, icons: "/stores/grands-bonnets/favicon.svg" },
  resolve: (segments) => {
    const p = segments.map((s) => decodeURIComponent(s));
    if (p.length === 2 && p[0] === "produit") {
      const slug = p[1];
      return {
        metadata: modelesEnVente().then((x) => { const m = x.find((y) => y.slug === slug); return m ? meta(m.produit.seoTitle ?? m.complet, m.produit.seoDescription ?? m.court, `/produit/${slug}`) : prive("Modèle introuvable"); }),
        render: ({ searchParams }) => <Produit slug={slug} sp={searchParams} />,
      };
    }
    return Object.hasOwn(PAGES, p.join("/")) ? PAGES[p.join("/")]() : null;
  },
};
