import { Resend } from "resend";
import { brand } from "@/lib/brand";
import { adminEmails } from "@/lib/roles";
// Les liens suivent la langue de la commande : un e-mail anglais doit renvoyer
// sur le domaine international, pas sur le `.fr`.
import { originForLocale } from "@/lib/site";
import { formatMoney } from "@/lib/currency";
import { localizedPath, localeConfig, type Locale } from "@/lib/i18n";
import { interpolate, t } from "@/lib/translations";
import { store } from "@/stores";
import {
  formatParisDateTime,
  withdrawalCopy,
  withdrawalHref,
  withdrawalLinkLabel,
} from "@/lib/withdrawal";

const apiKey = process.env.RESEND_API_KEY;

/** Resend est actif uniquement si une vraie clé est configurée. */
export const isEmailLive = Boolean(apiKey && !apiKey.includes("xxx"));

const resend = isEmailLive ? new Resend(apiKey) : null;

const FROM =
  process.env.EMAIL_FROM ?? store.emailFromFallback;

interface SendArgs {
  to: string | string[];
  subject: string;
  html: string;
}

/**
 * Envoi bas niveau. Sans clé Resend → no-op journalisé (clé-ready : le code
 * marche, il suffit de fournir RESEND_API_KEY + EMAIL_FROM pour activer
 * l'envoi réel). Avec EMAIL_LOG_DIR, l'e-mail complet est aussi écrit en
 * fichier HTML (relecture des gabarits en préproduction, rien n'est envoyé).
 */
async function send(args: SendArgs): Promise<boolean> {
  return Boolean(await sendWithId(args));
}

/** Comme `send`, mais renvoie l'identifiant Resend (preuve d'envoi) ou null. */
async function sendWithId({ to, subject, html }: SendArgs): Promise<string | null> {
  if (!resend) {
    const dest = Array.isArray(to) ? to.join(", ") : to;
    console.info(`[email:démo] « ${subject} » → ${dest}`);
    await logToFile(dest, subject, html);
    return null;
  }
  try {
    // Resend ne lève pas d'exception quand il refuse l'envoi (expéditeur ou
    // domaine invalide…) : il renvoie `error`. Sans ce contrôle, les échecs
    // passaient inaperçus.
    const { data, error } = await resend.emails.send({
      from: FROM,
      to,
      subject,
      html,
      replyTo: brand.contact.email,
    });
    if (error) {
      console.error(`[email] refusé par Resend (« ${subject} ») :`, error.message);
      return null;
    }
    return data?.id ?? "envoye";
  } catch (e) {
    console.error("[email] échec d'envoi:", e);
    return null;
  }
}

/** Journal des e-mails non envoyés (mode démo) : un fichier HTML par e-mail. */
async function logToFile(to: string, subject: string, html: string): Promise<void> {
  const dir = process.env.EMAIL_LOG_DIR;
  if (!dir) return;
  try {
    const { mkdir, writeFile } = await import("node:fs/promises");
    const path = await import("node:path");
    await mkdir(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const slug = subject
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 60)
      .toLowerCase();
    const header = `<!-- From: ${FROM}\n     To: ${to}\n     Subject: ${subject}\n     Date: ${new Date().toISOString()} (non envoyé : mode démo) -->\n`;
    await writeFile(path.join(dir, `${stamp}-${slug}.html`), header + html, "utf8");
  } catch (e) {
    console.error("[email:démo] journal impossible:", e);
  }
}

/* ---------- Gabarit ---------- */

/** Couleurs des e-mails : config `emailTheme` de la boutique, sinon gabarit du modèle. */
const C = store.emailTheme ?? {
  outer: "#efe8dc",
  card: "#f7f3eb",
  header: "#211c17",
  headerText: "#f7f3eb",
  ink: "#211c17",
  text: "#534b40",
  muted: "#8a8175",
  accent: "#a98a55",
  headingFont: "Georgia,'Times New Roman',serif",
};

function layout(title: string, body: string, preheader?: string, locale: Locale = "fr"): string {
  const config = localeConfig[locale];
  // Texte d'aperçu (preheader) : ce que la boîte mail affiche à côté de l'objet.
  const pre = preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${preheader}</div>`
    : "";
  const seller = store.seller;
  // Pied : adresse de contact de la boutique ; à défaut, le vendeur légal.
  const footer = !brand.contact.address.street && seller
    ? `${seller.name} — ${seller.address}<br>${brand.contact.email}`
    : `${brand.legalName} — ${brand.contact.address.street}, ${brand.contact.address.zip} ${brand.contact.address.city}<br>
      ${brand.contact.phone} · ${brand.contact.email}`;
  return `<!doctype html><html lang="${config.htmlLang}" dir="${config.dir}"><body style="margin:0;background:${C.outer};padding:32px 0;font-family:${C.headingFont};color:${C.ink};">${pre}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:${C.card};border-radius:6px;overflow:hidden;">
    <tr><td style="background:${C.header};padding:26px 36px;">
      <span style="font-size:20px;letter-spacing:0.34em;color:${C.headerText};">${brand.name}</span>
    </td></tr>
    <tr><td style="padding:36px;">
      <h1 style="font-size:24px;font-weight:normal;margin:0 0 18px;color:${C.ink};">${title}</h1>
      ${body}
    </td></tr>
    <tr><td style="padding:24px 36px;border-top:1px solid rgba(0,0,0,0.08);font-family:Arial,sans-serif;font-size:12px;color:${C.muted};">
      ${footer}
    </td></tr>
  </table>
  </td></tr></table></body></html>`;
}

const p = (t: string) =>
  `<p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:${C.text};margin:0 0 14px;">${t}</p>`;

/** Gros bouton d'action (table-based pour la compat clients mail). */
const cta = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 8px;"><tr>
    <td style="border-radius:4px;background:${C.header};">
      <a href="${href}" style="display:inline-block;padding:14px 30px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:${C.headerText};text-decoration:none;">${label}</a>
    </td>
  </tr></table>`;

/** Bandeau de réassurance discret (livraison / retours / paiement). */
const reassurance = (locale: Locale = "fr") =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 2px;border-top:1px solid rgba(0,0,0,0.08);">
    <tr><td align="center" style="padding:15px 4px 0;font-family:Arial,sans-serif;font-size:11.5px;color:${C.muted};line-height:1.6;">
      ${t(locale).email.reassurance}
    </td></tr>
  </table>`;

/** Encart mettant en valeur le code promo. */
const promoBox = (code: string, locale: Locale = "fr") =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:4px 0;"><tr>
    <td style="border:1.5px dashed ${C.accent};border-radius:8px;padding:13px 30px;text-align:center;">
      <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:${C.muted};margin-bottom:5px;">${t(locale).email.promoLabel}</div>
      <div style="font-family:Arial,sans-serif;font-size:23px;letter-spacing:0.16em;color:${C.ink};font-weight:bold;">${code}</div>
    </td>
  </tr></table>`;

interface OrderForEmail {
  reference: string;
  email: string;
  amountTotal: number;
  /** Devise reellement facturee : les montants sont dans ses unites mineures. */
  currency?: string;
  discountAmount?: number;
  /** Frais de port facturés (inclus dans amountTotal). */
  shippingAmount?: number;
  giftWrap?: boolean;
  shippingName?: string | null;
  locale?: Locale;
  /** one_time | subscription_start | subscription_renewal */
  kind?: string;
  /** Jeton du lien « gérer mon abonnement ». */
  manageToken?: string | null;
  /** Suivi colis (e-mail d'expédition). */
  tracking?: { carrier: string; number: string; url?: string | null };
  items: {
    name: string;
    variantLabel?: string | null;
    engraving?: string | null;
    unitPrice: number;
    quantity: number;
    intervalDays?: number | null;
  }[];
}

/** Libellés propres aux abonnements et aux frais de port (hors schéma de traductions). */
function extraCopy(locale: Locale) {
  if (locale === "fr") {
    return {
      every: (d: number) => `Abonnement, livré tous les ${d} jours`,
      shipping: "Livraison",
      free: "Offerte",
      subNote: "Votre abonnement est actif. Vous recevez un e-mail avant chaque renouvellement et vous pouvez sauter, décaler ou résilier en un clic.",
      renewalTitle: "Votre livraison d'abonnement est confirmée",
      renewalIntro: (first: string, ref: string) => `Bonjour${first}, votre renouvellement <strong>${ref}</strong> est payé et part en préparation.`,
      manage: "Gérer mon abonnement",
    };
  }
  return {
    every: (d: number) => `Subscription, delivered every ${d} days`,
    shipping: "Shipping",
    free: "Free",
    subNote: "Your subscription is active. We email you before every renewal, and you can skip, reschedule or cancel in one click.",
    renewalTitle: "Your subscription delivery is confirmed",
    renewalIntro: (first: string, ref: string) => `Hi${first}, your renewal <strong>${ref}</strong> is paid and being prepared.`,
    manage: "Manage my subscription",
  };
}

/** Lien sans compte vers la gestion d'un abonnement. */
function manageUrl(token: string, locale: Locale): string {
  const path = store.front?.paths.manageSubscription ?? localizedPath("/compte", locale);
  return `${originForLocale(locale)}${path}?token=${encodeURIComponent(token)}`;
}

function itemsTable(o: OrderForEmail, locale: Locale = o.locale ?? "fr"): string {
  const copy = t(locale).email;
  const extra = extraCopy(locale);
  const bb = "border-bottom:1px solid rgba(0,0,0,0.07);";
  const rows = o.items
    .map(
      (it) =>
        `<tr>
        <td style="padding:12px 0;${bb}vertical-align:top;">
          <div style="font-family:${C.headingFont};font-size:15px;color:${C.ink};margin-bottom:3px;">${it.name}</div>
          <div style="font-family:Arial,sans-serif;font-size:12px;color:${C.muted};">${it.variantLabel ? `${it.variantLabel} · ` : ""}${copy.quantity} ${it.quantity}${it.intervalDays ? `<br>${extra.every(it.intervalDays)}` : ""}</div>
        </td>
        <td align="right" style="padding:12px 0;${bb}font-family:Arial,sans-serif;font-size:13.5px;color:${C.ink};white-space:nowrap;vertical-align:top;">
          ${formatMoney(it.unitPrice * it.quantity, o.currency ?? "eur", locale)}
        </td></tr>`,
    )
    .join("");
  const discount =
    o.discountAmount && o.discountAmount > 0
      ? `<tr><td style="padding:8px 0 0;font-family:Arial,sans-serif;font-size:13px;color:${C.accent};">${copy.discount}</td><td align="right" style="padding:8px 0 0;font-family:Arial,sans-serif;font-size:13px;color:${C.accent};">−${formatMoney(o.discountAmount, o.currency ?? "eur", locale)}</td></tr>`
      : "";
  const shipping =
    o.shippingAmount !== undefined && store.commerce.shipping
      ? `<tr><td style="padding:8px 0 0;font-family:Arial,sans-serif;font-size:13px;color:${C.text};">${extra.shipping}</td><td align="right" style="padding:8px 0 0;font-family:Arial,sans-serif;font-size:13px;color:${C.text};">${o.shippingAmount > 0 ? formatMoney(o.shippingAmount, o.currency ?? "eur", locale) : extra.free}</td></tr>`
      : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 18px;">
    ${rows}
    ${discount}
    ${shipping}
    <tr><td style="padding:14px 0 0;font-family:${C.headingFont};font-size:15px;color:${C.ink};">${copy.total}</td>
    <td align="right" style="padding:14px 0 0;font-size:16px;color:${C.ink};">${formatMoney(o.amountTotal, o.currency ?? "eur", locale)}</td></tr>
  </table>`;
}

/* ---------- E-mails transactionnels ---------- */

export async function sendOrderConfirmation(o: OrderForEmail) {
  const locale = o.locale ?? "fr";
  const copy = t(locale).email;
  const extra = extraCopy(locale);
  const first = o.shippingName ? ` ${o.shippingName.split(" ")[0]}` : "";
  const renewal = o.kind === "subscription_renewal";
  const subscription = o.kind === "subscription_start" || renewal;
  await send({
    to: o.email,
    subject: interpolate(copy.orderSubject, { reference: o.reference }),
    html: layout(
      renewal ? extra.renewalTitle : copy.orderTitle,
      p(renewal ? extra.renewalIntro(first, o.reference) : interpolate(copy.orderIntro, { first, reference: o.reference })) +
        itemsTable(o, locale) +
        (o.giftWrap ? p(copy.gift) : "") +
        p(copy.orderOutro) +
        (subscription ? p(extra.subNote) + (o.manageToken ? cta(manageUrl(o.manageToken, locale), extra.manage) : "") : "") +
        withdrawalLine(o.reference, locale),
      undefined,
      locale,
    ),
  });
}

/** Lien « Renoncer au contrat ici » (obligatoire dans la confirmation de commande). */
function withdrawalLine(reference: string, locale: Locale): string {
  const href = `${originForLocale(locale)}${localizedPath(withdrawalHref(reference), locale)}`;
  const lead =
    locale === "en"
      ? "Changed your mind? You have a right of withdrawal: "
      : locale === "he"
        ? "שינית את דעתך? יש לך זכות ביטול: "
        : "Vous changez d'avis ? Vous disposez d'un droit de rétractation : ";
  return `<p style="font-family:Arial,sans-serif;font-size:12.5px;line-height:1.7;color:#8a8175;margin:18px 0 0;">${lead}<a href="${href}" style="color:#211c17;text-decoration:underline;">${withdrawalLinkLabel[locale]}</a>.</p>`;
}

/**
 * Accusé de réception d'une rétractation en ligne : à la cliente (contenu,
 * date et heure) + copie à la boîte de la boutique. Renvoie l'id Resend du
 * mail cliente (null si non parti).
 */
export async function sendWithdrawalReceipt(w: {
  name: string;
  email: string;
  orderReference: string;
  items?: string | null;
  createdAt: Date;
  locale?: Locale;
  matched: boolean;
}): Promise<string | null> {
  const locale = w.locale ?? "fr";
  const c = withdrawalCopy[locale];
  const date = formatParisDateTime(w.createdAt, locale);
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 12px 6px 0;font-family:Arial,sans-serif;font-size:12.5px;color:#8a8175;vertical-align:top;white-space:nowrap;">${k}</td><td style="padding:6px 0;font-family:Arial,sans-serif;font-size:13.5px;color:#211c17;">${v}</td></tr>`;
  const table = (cc: typeof c, d: string) => `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;">
    ${row(cc.name, escapeHtml(w.name))}
    ${row(cc.reference, escapeHtml(w.orderReference))}
    ${row(cc.email.split(" (")[0], escapeHtml(w.email))}
    ${row(cc.items.split(" (")[0], w.items ? escapeHtml(w.items).replace(/\n/g, "<br>") : cc.labelAll)}
    ${row("Date", d)}
  </table>`;
  const firstName = escapeHtml(w.name.split(" ")[0] ?? "");
  const id = await sendWithId({
    to: w.email,
    subject: interpolate(c.mailSubject, { reference: w.orderReference }),
    html: layout(
      c.mailTitle,
      p(interpolate(c.mailIntro, { name: firstName, date })) + table(c, date) + p(c.mailOutro),
      undefined,
      locale,
    ),
  });
  const frDate = formatParisDateTime(w.createdAt, "fr");
  await send({
    to: brand.contact.email,
    subject: `Rétractation en ligne — ${w.orderReference}${w.matched ? "" : " (commande non retrouvée)"}`,
    html: layout(
      "Nouvelle rétractation",
      p(
        `Demande enregistrée le <strong>${frDate}</strong>. ` +
          (w.matched
            ? "Commande retrouvée (référence et e-mail concordants)."
            : "⚠️ Référence et e-mail ne correspondent à aucune commande : vérifier à la main.") +
          ` Accusé à la cliente : ${id ? "parti" : "NON parti"}.`,
      ) +
        table(withdrawalCopy.fr, frDate) +
        p("À traiter : adresse de retour à la cliente, puis remboursement sous 14 jours."),
    ),
  });
  return id;
}

/** Rappel avant renouvellement d'un abonnement (promis sur le site). */
export async function sendRenewalReminder(data: {
  email: string;
  name?: string | null;
  productName: string;
  variantLabel?: string | null;
  amount: number;
  currency: string;
  date?: Date | null;
  manageToken: string;
  locale?: Locale;
}) {
  const locale = data.locale ?? "en";
  const first = data.name ? ` ${data.name.split(" ")[0]}` : "";
  const when = data.date
    ? data.date.toLocaleDateString(localeConfig[locale].intlLocale, { month: "long", day: "numeric", year: "numeric" })
    : "";
  const amount = formatMoney(data.amount, data.currency, locale);
  const product = `${data.productName}${data.variantLabel ? `, ${data.variantLabel}` : ""}`;
  const fr = locale === "fr";
  await send({
    to: data.email,
    subject: fr ? `Votre prochaine livraison ${brand.name}` : `Your next ${brand.name} delivery`,
    html: layout(
      fr ? "Votre prochaine livraison approche" : "Your next delivery is coming up",
      p(
        fr
          ? `Bonjour${first}, votre abonnement (${product}) sera renouvelé${when ? ` le ${when}` : ""} pour ${amount}.`
          : `Hi${first}, your subscription (${product}) renews${when ? ` on ${when}` : ""} for ${amount}.`,
      ) +
        p(
          fr
            ? "Rien à faire si tout vous convient. Sinon, vous pouvez sauter cette livraison, la décaler ou résilier en un clic."
            : "Nothing to do if you're all set. Otherwise you can skip this delivery, move it, or cancel in one click.",
        ) +
        cta(manageUrl(data.manageToken, locale), extraCopy(locale).manage),
      undefined,
      locale,
    ),
  });
}

export async function sendAdminNewOrder(o: OrderForEmail) {
  const admins = adminEmails();
  if (admins.length === 0) return;
  await send({
    to: admins,
    subject: `Nouvelle commande ${o.reference} — ${formatMoney(o.amountTotal, o.currency ?? "eur")}`,
    html: layout(
      "Nouvelle commande",
      p(`Commande <strong>${o.reference}</strong> de ${o.email}.`) +
        itemsTable(o) +
        p("Payée : à préparer et à expédier (pensez à saisir le numéro de suivi).") +
        cta(`${originForLocale("fr")}/admin/commandes`, "Voir la commande"),
    ),
  });
}

export async function sendShippingNotice(o: OrderForEmail) {
  const locale = o.locale ?? "fr";
  const copy = t(locale).email;
  const first = o.shippingName ? ` ${o.shippingName.split(" ")[0]}` : "";
  await send({
    to: o.email,
    subject: interpolate(copy.shippingSubject, { reference: o.reference }),
    html: layout(
      copy.shippingTitle,
      p(interpolate(copy.shippingIntro, { first, reference: o.reference })) +
        (o.tracking
          ? p(
              interpolate(copy.trackingLine, {
                carrier: escapeHtml(o.tracking.carrier),
                number: `<strong>${escapeHtml(o.tracking.number)}</strong>`,
              }),
            ) + (o.tracking.url ? cta(escapeHtml(o.tracking.url), copy.trackingCta) : "")
          : ""),
      undefined,
      locale,
    ),
  });
}

export async function sendWelcome(to: string, name?: string | null, locale: Locale = "fr") {
  const copy = t(locale).email;
  const first = name ? ` ${name.split(" ")[0]}` : "";
  await send({
    to,
    subject: interpolate(copy.welcomeSubject, { brand: brand.name }),
    html: layout(
      interpolate(copy.welcomeTitle, { brand: brand.name }),
      p(interpolate(copy.welcomeIntro, { first })) +
        p(interpolate(copy.welcomeOutro, { legalName: brand.legalName })),
      undefined,
      locale,
    ),
  });
}

export async function sendAppointmentRequest(data: {
  name: string;
  email: string;
  phone?: string;
  date?: string;
  type: string;
  message?: string;
  locale?: Locale;
}) {
  const locale = data.locale ?? "fr";
  const admins = adminEmails();
  // Notification interne
  if (admins.length > 0) {
    await send({
      to: admins,
      subject: `Demande de rendez-vous — ${data.name} (${data.type})`,
      html: layout(
        "Demande de rendez-vous",
        p(`<strong>${data.name}</strong> — ${data.email}${data.phone ? ` · ${data.phone}` : ""}`) +
          p(`Type : ${data.type}${data.date ? `<br>Date souhaitée : ${data.date}` : ""}`) +
          (data.message ? p(`« ${data.message} »`) : ""),
      ),
    });
  }
  // Accusé de réception au client
  const clientCopy =
    locale === "en"
      ? {
          subject: "Your request has been received",
          title: "Request received",
          intro: `Hello ${data.name.split(" ")[0]}, thank you for your message (${data.type}). Our team will get back to you within 24 hours.`,
        }
      : locale === "he"
        ? {
            subject: "הבקשה שלך התקבלה",
            title: "הבקשה התקבלה",
            intro: `שלום ${data.name.split(" ")[0]}, תודה על ההודעה שלך (${data.type}). הצוות שלנו יחזור אלייך תוך 24 שעות.`,
          }
        : {
            subject: "Votre demande de rendez-vous est bien reçue",
            title: "Demande bien reçue",
            intro: `Bonjour ${data.name.split(" ")[0]}, merci pour votre message (${data.type}). Notre équipe vous recontacte sous 24 h.`,
          };
  await send({
    to: data.email,
    subject: clientCopy.subject,
    html: layout(
      clientCopy.title,
      p(clientCopy.intro),
      undefined,
      locale,
    ),
  });
}

/* ---------- Relance panier abandonné ---------- */

/** Étapes de relance : 1 & 2 sans remise, 3 avec code promo −10 %. */
export type ReminderStep = 1 | 2 | 3;

interface CartReminderOrder extends OrderForEmail {
  /** Jeton opaque servant à reconstruire le lien de reprise. */
  confirmToken?: string | null;
  /** Code promo transmis à l'étape 3 (ex. « PANIER10 »). */
  promoCode?: string;
}

/**
 * Relance un panier abandonné (commande PENDING). Réutilise le gabarit,
 * l' item table et le bouton d'action. Le lien de reprise ré-hydrate le panier
 * côté boutique puis redirige vers /commande. No-op si Resend non configuré.
 */
export async function sendCartReminder(o: CartReminderOrder, step: ReminderStep): Promise<boolean> {
  const locale = o.locale ?? "fr";
  const copy = t(locale).email;
  const first = o.shippingName ? ` ${o.shippingName.split(" ")[0]}` : "";
  const firstItem = o.items[0]?.name ?? copy.cartTitle.toLowerCase();
  const promoCode = o.promoCode ?? store.promos.cartRecoveryCode;

  const params = new URLSearchParams({ ref: o.reference });
  if (o.confirmToken) params.set("token", o.confirmToken);
  if (step === 3) params.set("promo", promoCode);
  const resumeUrl = `${originForLocale(locale)}${localizedPath("/panier/reprendre", locale)}?${params.toString()}`;

  const subject = cartReminderSubject(step, firstItem, locale);

  const preheader = cartReminderPreheader(step, promoCode, locale);

  const intro = p(cartReminderIntro(step, first, promoCode, locale));

  const promo = step === 3 ? promoBox(promoCode, locale) : "";
  const outro =
    step === 3
      ? p(cartReminderOutro(promoCode, locale))
      : "";

  return send({
    to: o.email,
    subject,
    html: layout(
      copy.cartTitle,
      intro +
        itemsTable(o, locale) +
        cta(resumeUrl, copy.resumeCart) +
        promo +
        outro +
        reassurance(locale),
      preheader,
      locale,
    ),
  });
}

/**
 * E-mail immédiat après capture de l'e-mail au panier (visiteur non connecté
 * qui n'a pas encore commandé) : confirme que le panier est gardé, délivre le
 * code de réduction, et propose de reprendre. La relance (24h/72h) prend le
 * relais ensuite via le cron. No-op si Resend non configuré.
 */
export async function sendCartLeadWelcome(o: CartReminderOrder, promoCode: string) {
  const locale = o.locale ?? "fr";
  const copy = t(locale).email;
  const firstItem = o.items[0]?.name ?? copy.cartTitle.toLowerCase();
  const params = new URLSearchParams({ ref: o.reference });
  if (o.confirmToken) params.set("token", o.confirmToken);
  params.set("promo", promoCode);
  const resumeUrl = `${originForLocale(locale)}${localizedPath("/panier/reprendre", locale)}?${params.toString()}`;

  await send({
    to: o.email,
    subject: cartLeadSubject(promoCode, locale),
    html: layout(
      copy.cartTitle,
      p(cartLeadIntro(firstItem, o.items.length, promoCode, locale)) +
        promoBox(promoCode, locale) +
        itemsTable(o, locale) +
        cta(resumeUrl, copy.resumeCart) +
        reassurance(locale),
      cartLeadPreheader(promoCode, locale),
      locale,
    ),
  });
}

function cartReminderSubject(step: ReminderStep, firstItem: string, locale: Locale) {
  if (locale === "en") {
    if (step === 3) return `Last chance — 10% off your cart`;
    if (step === 2) return `"${firstItem}" is still waiting for you`;
    return `You left "${firstItem}" behind`;
  }
  if (locale === "he") {
    if (step === 3) return `הזדמנות אחרונה — 10% הנחה לעגלה`;
    if (step === 2) return `״${firstItem}״ עדיין מחכה לך`;
    return `השארת את ״${firstItem}״ בעגלה`;
  }
  if (step === 3) return `Dernière chance — −10 % sur votre panier`;
  if (step === 2) return `« ${firstItem} » vous attend toujours`;
  return `Vous avez oublié « ${firstItem} »`;
}

function cartReminderPreheader(step: ReminderStep, promoCode: string, locale: Locale) {
  if (locale === "en") {
    if (step === 3) return `Enjoy 10% off with code ${promoCode} — limited offer.`;
    if (step === 2) return `We kept your selection aside — finish in one click.`;
    return `Your selection is still available. Pick up where you left off.`;
  }
  if (locale === "he") {
    if (step === 3) return `קבלי 10% הנחה עם הקוד ${promoCode} — לזמן מוגבל.`;
    if (step === 2) return `שמרנו את הבחירה שלך בצד — סיום הזמנה בלחיצה.`;
    return `הבחירה שלך עדיין זמינה. חזרי מאיפה שהפסקת.`;
  }
  if (step === 3) return `Profitez de −10 % avec le code ${promoCode} — offre limitée.`;
  if (step === 2) return `Nous avons gardé votre sélection de côté — un clic pour finaliser.`;
  return `Votre sélection est toujours disponible, reprenez où vous en étiez.`;
}

function cartReminderIntro(step: ReminderStep, first: string, promoCode: string, locale: Locale) {
  if (locale === "en") {
    if (step === 3) return `Hello${first}, your selection is still here. To help you decide, enjoy <strong>10% off</strong> with the code below.`;
    if (step === 2) return `Hello${first}, your pieces are still waiting. We kept them aside so you can resume your order in one click.`;
    return `Hello${first}, you were almost there. Your cart is ready and only needs one click to complete.`;
  }
  if (locale === "he") {
    if (step === 3) return `שלום${first}, הבחירה שלך עדיין כאן. כדי לעזור לך להחליט, קבלי <strong>10% הנחה</strong> עם הקוד למטה.`;
    if (step === 2) return `שלום${first}, הפריטים שלך עדיין מחכים. שמרנו אותם כדי שתוכלי להשלים את ההזמנה בלחיצה.`;
    return `שלום${first}, כמעט סיימת. העגלה שלך מוכנה ונשארה רק לחיצה אחת.`;
  }
  if (step === 3) return `Bonjour${first}, votre sélection est encore là — mais nous ne pouvons pas la garder indéfiniment. Pour vous décider, profitez de <strong>−10 %</strong> avec le code ci-dessous.`;
  if (step === 2) return `Bonjour${first}, vos pièces vous attendent toujours. Nous les avons mises de côté — reprenez votre commande là où vous l'aviez laissée, en un clic.`;
  return `Bonjour${first}, vous étiez tout près. Votre panier est prêt : il ne manque qu'un clic pour le finaliser, en toute sérénité.`;
}

function cartReminderOutro(promoCode: string, locale: Locale) {
  if (locale === "en") return `Code <strong>${promoCode}</strong> is valid for a few days only.`;
  if (locale === "he") return `הקוד <strong>${promoCode}</strong> תקף לכמה ימים בלבד.`;
  return `Le code <strong>${promoCode}</strong> est valable quelques jours seulement.`;
}

function cartLeadSubject(promoCode: string, locale: Locale) {
  if (locale === "en") return `Your cart is saved — here is your 10% code`;
  if (locale === "he") return `העגלה שלך נשמרה — הנה קוד 10% שלך`;
  return `Votre panier est gardé — voici vos −10 %`;
}

function cartLeadIntro(firstItem: string, itemCount: number, promoCode: string, locale: Locale) {
  if (locale === "en") return `Thank you! We saved "${firstItem}"${itemCount > 1 ? " and the rest of your selection" : ""} for you. Enjoy <strong>10% off</strong> with code <strong>${promoCode}</strong> at checkout.`;
  if (locale === "he") return `תודה! שמרנו עבורך את ״${firstItem}״${itemCount > 1 ? " ואת שאר הבחירה שלך" : ""}. קבלי <strong>10% הנחה</strong> עם הקוד <strong>${promoCode}</strong> בתשלום.`;
  return `Merci ! Nous avons mis « ${firstItem} »${itemCount > 1 ? " et le reste de votre sélection" : ""} de côté pour vous. Pour vous décider en toute sérénité, profitez de <strong>−10 %</strong> avec ce code, à saisir au paiement :`;
}

function cartLeadPreheader(promoCode: string, locale: Locale) {
  if (locale === "en") return `Your 10% code (${promoCode}) and your cart are waiting.`;
  if (locale === "he") return `קוד 10% שלך (${promoCode}) והעגלה שלך מחכים.`;
  return `Votre code −10 % (${promoCode}) et votre panier vous attendent.`;
}

/** Échappe le HTML (contenu de message affiché dans un e-mail). */
function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Notifie la visiteuse (par e-mail) qu'elle a reçu une réponse au chat, quand
 * elle a quitté le site après avoir laissé son e-mail. No-op si Resend absent.
 */
export async function sendChatReply(
  to: string,
  body: string,
  name?: string | null,
  locale: Locale = "fr",
) {
  const copy = t(locale).email;
  const first = name ? ` ${name.split(" ")[0]}` : "";
  await send({
    to,
    subject: interpolate(copy.chatSubject, { brand: brand.name }),
    html: layout(
      copy.chatTitle,
      p(
        interpolate(copy.chatIntro, { first }),
      ) +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 16px;"><tr><td style="border-left:3px solid #a98a55;padding:6px 0 6px 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#211c17;white-space:pre-wrap;">${escapeHtml(
          body,
        )}</td></tr></table>` +
        p(
          copy.chatOutro,
        ),
      undefined,
      locale,
    ),
  });
}

export async function sendNewsletterWelcome(to: string, locale: Locale = "fr") {
  const copy = t(locale).email;
  await send({
    to,
    subject: interpolate(copy.newsletterSubject, { brand: brand.name }),
    html: layout(
      copy.newsletterTitle,
      p(copy.newsletterIntro),
      undefined,
      locale,
    ),
  });
}

/**
 * Prévient l'équipe (ADMIN_EMAILS) qu'une visiteuse a écrit sur le chat.
 * Appelé au premier message non lu d'une conversation, pas à chaque message.
 */
export async function sendAdminChatMessage(data: {
  body: string;
  email?: string | null;
  page?: string | null;
}) {
  const admins = adminEmails();
  if (admins.length === 0) return;
  await send({
    to: admins,
    subject: `Nouveau message sur le chat — ${brand.name}`,
    html: layout(
      "Nouveau message sur le chat",
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 16px;"><tr><td style="border-left:3px solid #a98a55;padding:6px 0 6px 16px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#211c17;white-space:pre-wrap;">${escapeHtml(
        data.body,
      )}</td></tr></table>` +
        p(
          `${data.email ? `E-mail laissé : ${escapeHtml(data.email)}` : "Pas encore d'e-mail laissé (réponse visible seulement si elle revient sur le site)."}${
            data.page ? `<br>Page : ${escapeHtml(data.page)}` : ""
          }`,
        ) +
        cta(`${originForLocale("fr")}/admin/messages`, "Répondre dans l'admin"),
    ),
  });
}
