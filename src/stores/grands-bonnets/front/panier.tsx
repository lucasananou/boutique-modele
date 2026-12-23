"use client";

import { BIENTOT, venteOuverte } from "@/lib/vente";
import { useEffect, useState } from "react";
import { readCart, setQuantity, subscribe, total, unites, writeCart, type CartLine } from "./cart";
import { eur } from "./prix";
import { portDe, TARIF } from "./port";

export function usePanier(): CartLine[] | null {
  const [c, setC] = useState<CartLine[] | null>(null);
  useEffect(() => { const f = () => setC(readCart()); f(); return subscribe(f); }, []);
  return c;
}
export function PanierLien() {
  const n = unites(usePanier() ?? []);
  return <a className="panier" href="/panier" aria-label={`Panier, ${n} article${n > 1 ? "s" : ""}`}><span>Panier ({n})</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg>{n > 0 && <b className="panier__nb" aria-hidden="true">{n}</b>}</a>;
}

const lien = (l: CartLine) => `/produit/${l.slug}${l.cle ? `?couleur=${l.cle}` : ""}`;
function Lignes({ c, fixe }: { c: CartLine[]; fixe?: boolean }) {
  return (
    <ul className="articles">
      {c.map((l) => (
        <li key={l.variantId}>
          <a className="articles__img" href={lien(l)}><img src={l.img} alt="" width={480} height={600} /></a>
          <div>
            <p className="articles__nom"><a href={lien(l)}>{l.nom}</a><b>{eur(l.prix * l.quantity)}</b></p>
            <p className="gris-txt">{l.couleur}, taille {l.taille}{fixe && l.quantity > 1 ? `, × ${l.quantity}` : ""}</p>
            {!fixe && <div className="qte"><button type="button" aria-label="Retirer une unité" onClick={() => setQuantity(l.variantId, l.quantity - 1)}>−</button><span>{l.quantity}</span><button type="button" aria-label="Ajouter une unité" disabled={l.quantity >= Math.min(10, l.max)} onClick={() => setQuantity(l.variantId, l.quantity + 1)}>+</button><button type="button" className="lien" onClick={() => setQuantity(l.variantId, 0)}>Supprimer</button></div>}
          </div>
        </li>
      ))}
    </ul>
  );
}
const Vide = () => <div className="vide"><p>Votre panier est vide.</p><a className="btn" href="/soutiens-gorge">Voir les soutiens-gorge</a></div>;
/** Même règle que le checkout (src/lib/shipping.ts), qui recalcule et fait foi. */
function Somme({ c }: { c: CartLine[] }) {
  const st = total(c), port = portDe(unites(c), st);
  return <dl className="somme"><div><dt>Sous-total</dt><dd>{eur(st)}</dd></div><div className="somme__port"><dt>Livraison en France</dt><dd>{port ? eur(port) : "offerte"}</dd></div><div className="somme__t"><dt>Total TTC</dt><dd>{eur(st + port)}</dd></div></dl>;
}
const Relance = ({ c }: { c: CartLine[] }) => (portDe(unites(c), total(c)) ? <p className="relance">Avec un deuxième soutien-gorge, vous économisez les {TARIF} de livraison. <a href="/soutiens-gorge">Voir les modèles</a></p> : null);

export function PanierPage() {
  const c = usePanier();
  if (!c) return <div className="attente" aria-busy="true" />;
  if (!c.length) return <Vide />;
  return <div className="achat"><Lignes c={c} /><aside><Somme c={c} /><Relance c={c} />{venteOuverte ? <a className="btn" href="/commande">Passer la commande</a> : <button type="button" className="btn" disabled>{BIENTOT}</button>}<p>Livraison en 7 à 15 jours. Vous avez 14 jours après réception pour changer d’avis.</p></aside></div>;
}

export function CommandeForm({ email, nom, connectee, demo }: { email?: string; nom?: string; connectee: boolean; demo: boolean }) {
  const c = usePanier();
  const [err, setErr] = useState<{ t: string; champ?: string } | null>(null);
  const [envoi, setEnvoi] = useState(false);
  if (!c) return <div className="attente" aria-busy="true" />;
  if (!c.length) return <Vide />;
  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    setErr(null); setEnvoi(true);
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        locale: "fr", email: v("email"),
        shipping: { fullName: v("fullName"), line1: v("line1"), line2: v("line2") || undefined, zip: v("zip"), city: v("city"), country: "FR", phone: v("phone") || undefined },
        lines: c!.map((l) => ({ productId: l.productId, slug: l.slug, variantId: l.variantId, quantity: l.quantity })),
      }) });
      const d = (await r.json().catch(() => ({}))) as { url?: string; error?: string; field?: string };
      if (r.ok && d.url) { window.location.href = d.url; return; }
      setErr({ t: d.error ?? "La commande n’est pas passée. Réessayez.", champ: d.field });
    } catch { setErr({ t: "Connexion interrompue. Réessayez." }); }
    setEnvoi(false);
  }
  const ch = (n: string, l: string, x: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label>{l}<input name={n} required {...x} aria-invalid={err?.champ === n || undefined} /></label>;
  return (
    <div className="achat">
      <form className="formulaire" onSubmit={envoyer}>
        {ch("email", "E-mail", { type: "email", autoComplete: "email", defaultValue: email })}
        {!connectee && <p className="gris-txt">Vous avez un compte ? <a href="/compte/connexion?next=/commande">Connectez-vous</a></p>}
        {ch("fullName", "Prénom et nom", { autoComplete: "name", minLength: 2, defaultValue: nom })}
        {ch("line1", "Adresse", { autoComplete: "address-line1", minLength: 3 })}
        {ch("line2", "Complément (facultatif)", { autoComplete: "address-line2", required: false })}
        <div className="deux">{ch("zip", "Code postal", { autoComplete: "postal-code", inputMode: "numeric", pattern: "(?!9[78])[0-9]{5}", title: "5 chiffres, France métropolitaine" })}{ch("city", "Ville", { autoComplete: "address-level2" })}</div>
        {ch("phone", "Téléphone (facultatif, pour le livreur)", { type: "tel", autoComplete: "tel", required: false })}
        <p className="gris-txt">Livraison en France métropolitaine. En commandant, vous acceptez les <a href="/cgv">conditions de vente</a>. Vous pouvez vous rétracter pendant 14 jours après réception sur la page <a href="/retractation">Renoncer au contrat</a>.</p>
        {err && <p className="erreur" role="alert">{err.t}</p>}
        <button className="btn" disabled={envoi}>{envoi ? "Un instant…" : demo ? "Valider la commande de démonstration" : "Commander et payer"}</button>
        {demo && <p className="gris-txt">Démonstration : aucun paiement, aucun envoi, aucune carte demandée.</p>}
      </form>
      <aside><Lignes c={c} fixe /><Somme c={c} /></aside>
    </div>
  );
}

export function ViderPanier({ reference }: { reference: string }) {
  useEffect(() => { const k = `gb:${reference}`; if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, "1"); writeCart([]); } }, [reference]);
  return null;
}
