import { venteOuverte } from "@/lib/vente";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { isStripeLive, stripe } from "@/lib/stripe";
import { markOrderPaid } from "@/lib/orders";
import { withdrawalHref, withdrawalOpen } from "@/lib/withdrawal";
import type { SearchParams } from "@/stores/front";
import Page from "../Page";
import { Entete } from "../blocs";
import { eur as euros } from "../prix";
import { CommandeForm, PanierPage, ViderPanier } from "../panier";
import { Connexion, Inscription } from "../formulaires";
import { signOutAction } from "../actions";

const un = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const Large = ({ titre, texte, children }: { titre: string; texte?: React.ReactNode; children: React.ReactNode }) => <Page><Entete titre={titre} texte={texte} /><section className="large corps">{children}</section></Page>;

export const Panier = () => <Large titre="Votre panier"><PanierPage /></Large>;

export async function Commande() {
  if (!venteOuverte) return <Large titre="Ouverture bientôt"><p>Les commandes ne sont pas encore ouvertes. Vous pouvez déjà parcourir tous les modèles et comparer leurs mesures.</p><p style={{ marginTop: 20 }}><a className="btn" href="/soutiens-gorge">Voir les modèles</a></p></Large>;
  const s = await auth();
  const u = s?.user?.id ? await prisma.user.findUnique({ where: { id: s.user.id }, select: { email: true, name: true } }) : null;
  return <Large titre="Votre commande"><CommandeForm email={u?.email} nom={u?.name ?? undefined} connectee={Boolean(u)} demo={!isStripeLive} /></Large>;
}

export async function Confirmation({ sp }: { sp: SearchParams }) {
  const ref = un(sp.ref), token = un(sp.token), sid = un(sp.session_id);
  const lire = () => prisma.order.findFirst({ where: { reference: ref, confirmToken: token }, include: { items: true } });
  let o = ref && token ? await lire() : null;
  if (o?.status === "PENDING" && isStripeLive && stripe && sid && o.stripeSessionId === sid) {
    const c = await stripe.checkout.sessions.retrieve(sid);
    if (c.payment_status === "paid") { await markOrderPaid(o.id, { eventId: `return-${c.id}`, paymentIntent: typeof c.payment_intent === "string" ? c.payment_intent : undefined }); o = await lire(); }
  }
  if (!o) return <Large titre="Commande introuvable"><p>Le lien semble incomplet.</p><a className="btn" href="/">Retour à l’accueil</a></Large>;
  const paye = o.status !== "PENDING" && o.status !== "CANCELLED";
  return (
    <Large titre={paye ? "Merci, c’est noté" : "Paiement en attente"} texte={isStripeLive ? `Une confirmation part à l’adresse ${o.email}.` : "Commande de démonstration : rien n’a été payé et rien ne sera expédié."}>{paye && <ViderPanier reference={o.reference} />}
      <div className="recu">
        <p className="recu__ref">Commande {o.reference}</p>
        <ul>{o.items.map((i) => <li key={i.id}><span>{i.name}, {i.variantLabel}{i.quantity > 1 ? ` × ${i.quantity}` : ""}</span><b>{euros(i.unitPrice * i.quantity)}</b></li>)}<li className="recu__port"><span>Livraison</span><b>{o.shippingAmount ? euros(o.shippingAmount) : "offerte"}</b></li><li><b>Total TTC</b><b>{euros(o.amountTotal)}</b></li></ul>
        <p>Livrée à {o.shippingName}, {o.shippingLine1}, {o.shippingZip} {o.shippingCity}, en 7 à 15 jours.</p>
        <p><a href={withdrawalHref(o.reference)}>Renoncer au contrat ici</a></p>
      </div>
    </Large>
  );
}

const interne = (v: string) => (/^\/(?!\/)[\w\-/?=&.]*$/.test(v) ? v : "/compte");
export async function Login({ sp }: { sp: SearchParams }) {
  const next = interne(un(sp.next) || un(sp.from) || "/compte");
  if ((await auth())?.user) redirect(next === "/admin" ? "/compte" : next);
  return <Large titre="Se connecter" texte="Pour retrouver vos commandes et leur suivi."><Connexion next={next} /></Large>;
}
export async function Register() {
  if ((await auth())?.user) redirect("/compte");
  return <Large titre="Créer votre compte" texte="Facultatif : vous pouvez aussi commander sans compte."><Inscription /></Large>;
}
const ETATS: Record<string, string> = { PENDING: "En attente de paiement", PAID: "En préparation", SHIPPED: "Expédiée", DELIVERED: "Livrée", CANCELLED: "Annulée", REFUNDED: "Remboursée" };
export async function Compte() {
  const s = await auth();
  if (!s?.user?.id) redirect("/compte/connexion");
  const [u, cs] = await Promise.all([
    prisma.user.findUnique({ where: { id: s.user.id }, select: { email: true, role: true } }),
    prisma.order.findMany({ where: { userId: s.user.id, status: { not: "CANCELLED" } }, include: { items: true }, orderBy: { createdAt: "desc" }, take: 50 }),
  ]);
  return (
    <Large titre="Vos commandes" texte={u?.email}>
      {cs.length === 0 && <div className="vide"><p>Aucune commande pour l’instant.</p><a className="btn" href="/soutiens-gorge">Voir les soutiens-gorge</a></div>}
      <ul className="commandes">{cs.map((o) => <li key={o.id}><b>{o.reference}</b><span>{ETATS[o.status] ?? o.status}{o.trackingNumber ? `, suivi ${o.trackingNumber}` : ""}</span><b>{euros(o.amountTotal)}</b>{withdrawalOpen(o) && <a href={withdrawalHref(o.reference)}>Renoncer au contrat ici</a>}</li>)}</ul>
      {(u?.role === "OWNER" || u?.role === "STAFF") && <p><a href="/admin">Administration</a></p>}
      <form action={signOutAction}><button className="lien">Me déconnecter</button></form>
    </Large>
  );
}
