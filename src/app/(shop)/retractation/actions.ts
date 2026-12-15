"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { sendWithdrawalReceipt } from "@/lib/email";
import { getClientIp, rateLimit } from "@/lib/rateLimit";
import { formatParisDateTime, withdrawalCopy } from "@/lib/withdrawal";
import { brand } from "@/lib/brand";
import { interpolate } from "@/lib/translations";

export type WithdrawalState = {
  ok?: boolean;
  error?: string;
  message?: string;
  id?: string;
};

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  reference: z.string().trim().min(3).max(40),
  email: z.string().trim().toLowerCase().email().max(200),
  items: z.string().trim().max(2000).optional(),
  locale: z.enum(["fr", "en", "he"]).default("fr"),
});

/**
 * Enregistre une rétractation en ligne. Toute demande lisible est acceptée,
 * même si la référence ne correspond à aucune commande (on ne doit pas
 * entraver l'exercice du droit) : la copie à la boutique le signale.
 */
export async function submitWithdrawal(
  _prev: WithdrawalState,
  formData: FormData,
): Promise<WithdrawalState> {
  const raw = Object.fromEntries(
    ["name", "reference", "email", "items", "locale"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const locale = raw.locale === "en" || raw.locale === "he" ? raw.locale : "fr";
  const c = withdrawalCopy[locale];
  const ip = getClientIp(await headers());
  if (!rateLimit(`withdrawal:${ip}`, { limit: 5, windowMs: 10 * 60_000 }).ok) {
    return { error: c.tooMany };
  }
  const parsed = schema.safeParse({ ...raw, items: raw.items || undefined, locale });
  if (!parsed.success) return { error: c.error };
  const d = parsed.data;
  const reference = d.reference.toUpperCase().replace(/\s+/g, "");

  const order = await prisma.order.findFirst({
    where: { reference, email: { equals: d.email, mode: "insensitive" } },
    select: { id: true },
  });

  const row = await prisma.withdrawalRequest.create({
    data: {
      orderReference: reference,
      orderId: order?.id ?? null,
      name: d.name,
      email: d.email,
      items: d.items ?? null,
      locale,
    },
  });

  const mailId = await sendWithdrawalReceipt({
    name: d.name,
    email: d.email,
    orderReference: reference,
    items: d.items ?? null,
    createdAt: row.createdAt,
    locale,
    matched: Boolean(order),
  });
  if (mailId) {
    await prisma.withdrawalRequest.update({
      where: { id: row.id },
      data: { emailSentAt: new Date() },
    });
  }
  console.info(`[retractation] ${row.id} ${reference} commande=${order ? "ok" : "non retrouvée"} mail=${mailId ?? "NON parti"}`);

  const date = formatParisDateTime(row.createdAt, locale);
  return {
    ok: true,
    id: row.id,
    message: mailId
      ? interpolate(c.done, { date, email: d.email })
      : interpolate(c.doneNoMail, { date, contact: brand.contact.email }),
  };
}
