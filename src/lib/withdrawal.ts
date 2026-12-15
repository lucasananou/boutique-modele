/*
 * Rétractation en ligne (obligatoire depuis le 19/06/2026, art. L221-21 du
 * Code de la consommation) : libellés communs au pied de page, au compte, au
 * mail de confirmation, aux CGV et à la page de paiement. Commun à toutes les
 * boutiques du modèle : aucune donnée propre à une boutique ici.
 */
import { store } from "@/stores";
import type { Locale } from "@/lib/i18n";

export const WITHDRAWAL_PATH = "/retractation";

/** Libellé du lien imposé par le texte : « Renoncer au contrat ici ». */
export const withdrawalLinkLabel: Record<Locale, string> = {
  fr: "Renoncer au contrat ici",
  en: "Withdraw from the contract here",
  he: "ביטול החוזה כאן",
};

/** Lien vers le formulaire, pré-rempli avec la référence de commande. */
export function withdrawalHref(reference?: string | null): string {
  return reference
    ? `${WITHDRAWAL_PATH}?commande=${encodeURIComponent(reference)}`
    : WITHDRAWAL_PATH;
}

/**
 * Une commande ouvre encore droit au lien dans le compte : payée/expédiée/livrée
 * et dans le délai de retour de la boutique (compté largement depuis
 * l'expédition, à défaut depuis la commande, la date de réception n'étant pas
 * connue). Le formulaire public reste accessible dans tous les cas.
 */
export function withdrawalOpen(order: {
  status: string;
  createdAt: Date;
  shippedAt?: Date | null;
}): boolean {
  if (!["PAID", "SHIPPED", "DELIVERED"].includes(order.status)) return false;
  const start = order.shippedAt ?? order.createdAt;
  // délai de retour + 30 j d'acheminement maximum (art. L216-1).
  const days = Math.max(14, store.commerce.returnDays) + 30;
  return Date.now() - start.getTime() < days * 86_400_000;
}

/** Date et heure de Paris, pour l'accusé de réception. */
export function formatParisDateTime(d: Date, locale: Locale = "fr"): string {
  const tag = locale === "he" ? "he-IL" : locale === "en" ? "en-GB" : "fr-FR";
  return (
    new Intl.DateTimeFormat(tag, {
      timeZone: "Europe/Paris",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(d) + (locale === "fr" ? " (heure de Paris)" : " (Paris time)")
  );
}

/** Textes du formulaire et de l'accusé. */
export const withdrawalCopy = {
  fr: {
    eyebrow: "Droit de rétractation",
    title: "Renoncer au contrat",
    intro:
      "Vous pouvez vous rétracter de votre commande avec ce formulaire, sans avoir à donner de motif. Vous recevez immédiatement un accusé de réception par e-mail, avec le contenu de votre demande, la date et l'heure.",
    name: "Nom et prénom",
    reference: "Référence de commande",
    referenceHelp: "Elle figure dans l'e-mail de confirmation (ex. VAU-2026-0001).",
    email: "Adresse e-mail (pour l'accusé de réception)",
    items: "Articles concernés (facultatif)",
    itemsHelp: "Laissez vide si vous renoncez à toute la commande.",
    submit: "Confirmer la rétractation",
    sending: "Envoi…",
    error: "Merci de vérifier le formulaire (nom, référence et adresse e-mail).",
    tooMany: "Trop de demandes en peu de temps. Réessayez dans quelques minutes.",
    doneTitle: "Votre rétractation est enregistrée",
    done: "Demande enregistrée le {date}. Un accusé de réception vient de vous être envoyé à {email}. Nous revenons vers vous pour le retour des articles et le remboursement.",
    doneNoMail:
      "Demande enregistrée le {date}. L'e-mail d'accusé n'a pas pu partir : notez cette page ou écrivez-nous à {contact}.",
    printTitle: "Formulaire type (à imprimer, facultatif)",
    mailSubject: "Accusé de réception de votre rétractation — {reference}",
    mailTitle: "Rétractation bien reçue",
    mailIntro:
      "Bonjour {name}, nous avons bien reçu votre demande de rétractation le <strong>{date}</strong>. Voici son contenu :",
    mailOutro:
      "Renvoyez les articles dans les 14 jours suivant cette demande ; nous vous indiquons l'adresse de retour par retour de mail. Le remboursement intervient dans les 14 jours, avec le même moyen de paiement.",
    labelAll: "Toute la commande",
  },
  en: {
    eyebrow: "Right of withdrawal",
    title: "Withdraw from the contract",
    intro:
      "You can withdraw from your order with this form, without giving any reason. You will immediately receive an acknowledgement by e-mail with the content of your request, the date and the time.",
    name: "Full name",
    reference: "Order reference",
    referenceHelp: "It is in your confirmation e-mail (e.g. VAU-2026-0001).",
    email: "E-mail address (for the acknowledgement)",
    items: "Items concerned (optional)",
    itemsHelp: "Leave empty if you withdraw from the whole order.",
    submit: "Confirm withdrawal",
    sending: "Sending…",
    error: "Please check the form (name, reference and e-mail address).",
    tooMany: "Too many requests. Please try again in a few minutes.",
    doneTitle: "Your withdrawal has been recorded",
    done: "Request recorded on {date}. An acknowledgement has just been sent to {email}. We will get back to you about returning the items and your refund.",
    doneNoMail:
      "Request recorded on {date}. The acknowledgement e-mail could not be sent: keep this page or write to {contact}.",
    printTitle: "Model form (to print, optional)",
    mailSubject: "Acknowledgement of your withdrawal — {reference}",
    mailTitle: "Withdrawal received",
    mailIntro:
      "Hello {name}, we received your withdrawal request on <strong>{date}</strong>. Here is its content:",
    mailOutro:
      "Please send the items back within 14 days of this request; we will reply with the return address. You will be refunded within 14 days, using the same payment method.",
    labelAll: "Whole order",
  },
  he: {
    eyebrow: "זכות ביטול",
    title: "ביטול החוזה",
    intro:
      "ניתן לבטל את ההזמנה באמצעות טופס זה, ללא צורך בנימוק. אישור קבלה יישלח אלייך מיד בדוא״ל, עם תוכן הבקשה, התאריך והשעה.",
    name: "שם מלא",
    reference: "מספר הזמנה",
    referenceHelp: "מופיע בדוא״ל האישור (למשל VAU-2026-0001).",
    email: "כתובת דוא״ל (לאישור הקבלה)",
    items: "פריטים (לא חובה)",
    itemsHelp: "השאירי ריק אם את מבטלת את כל ההזמנה.",
    submit: "אישור הביטול",
    sending: "שולח…",
    error: "אנא בדקי את הטופס (שם, מספר הזמנה ודוא״ל).",
    tooMany: "יותר מדי בקשות. נסי שוב בעוד כמה דקות.",
    doneTitle: "הביטול נרשם",
    done: "הבקשה נרשמה ב-{date}. אישור קבלה נשלח זה עתה אל {email}.",
    doneNoMail: "הבקשה נרשמה ב-{date}. לא ניתן היה לשלוח את האישור: שמרי דף זה או כתבי אל {contact}.",
    printTitle: "טופס לדוגמה (להדפסה, לא חובה)",
    mailSubject: "אישור קבלת הביטול — {reference}",
    mailTitle: "הביטול התקבל",
    mailIntro: "שלום {name}, קיבלנו את בקשת הביטול שלך ב-<strong>{date}</strong>. זה תוכנה:",
    mailOutro: "יש להחזיר את הפריטים תוך 14 יום מבקשה זו. ההחזר הכספי יבוצע תוך 14 יום באותו אמצעי תשלום.",
    labelAll: "כל ההזמנה",
  },
} satisfies Record<Locale, Record<string, string>>;
