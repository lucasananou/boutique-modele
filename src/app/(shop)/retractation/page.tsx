import type { Metadata } from "next";
import { headers } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { PageHero } from "@/components/editorial/PageHero";
import { Prose } from "@/components/editorial/Prose";
import { FrenchOnlyNotice, RetractationText } from "@/components/legal/legalText";
import { WithdrawalForm } from "@/components/legal/WithdrawalForm";
import type { Locale } from "@/lib/i18n";
import { withdrawalCopy, withdrawalOpen } from "@/lib/withdrawal";
import { submitWithdrawal } from "./actions";

// Rétractation en ligne (art. L221-21 conso, en vigueur le 19/06/2026) :
// formulaire « Renoncer au contrat » + formulaire type à imprimer en dessous.

async function currentLocale(): Promise<Locale> {
  const h = (await headers()).get("x-store-locale");
  return h === "en" || h === "he" ? h : "fr";
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  return { title: withdrawalCopy[locale].title, robots: { index: false } };
}

export default async function RetractationPage({
  searchParams,
}: {
  searchParams: Promise<{ commande?: string | string[] }>;
}) {
  const locale = await currentLocale();
  const c = withdrawalCopy[locale];
  const sp = await searchParams;
  const fromLink = (Array.isArray(sp.commande) ? sp.commande[0] : sp.commande)
    ?.trim()
    .slice(0, 40);

  // Cliente connectée : nom, e-mail et commande la plus récente encore ouverte.
  const defaults: { name?: string; email?: string; reference?: string } = {
    reference: fromLink,
  };
  const session = await auth().catch(() => null);
  if (session?.user?.email) {
    defaults.name = session.user.name ?? undefined;
    defaults.email = session.user.email;
    if (!defaults.reference) {
      const orders = await prisma.order.findMany({
        where: {
          OR: [{ userId: session.user.id }, { email: session.user.email }],
          status: { in: ["PAID", "SHIPPED", "DELIVERED"] },
        },
        select: { reference: true, status: true, createdAt: true, shippedAt: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      });
      defaults.reference = orders.find(withdrawalOpen)?.reference;
    }
  }

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} />
      <div className="max-w-[560px] mx-auto px-6 md:px-0 pb-16">
        <p className="font-sans text-[15px] leading-[1.8] text-warm-700 mb-8">{c.intro}</p>
        <WithdrawalForm action={submitWithdrawal} copy={c} locale={locale} defaults={defaults} />
      </div>
      <Prose>
        <FrenchOnlyNotice locale={locale} />
        <h2>{c.printTitle}</h2>
        <RetractationText />
      </Prose>
    </>
  );
}
