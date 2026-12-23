"use server";

import { z } from "zod";
import { hash } from "bcryptjs";
import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { prisma } from "@/lib/db";
import { signIn, signOut } from "@/auth";
import { sendWelcome } from "@/lib/email";
import { rateLimit, getClientIp } from "@/lib/rateLimit";
import { isReservedAdminEmail } from "@/lib/roles";

export interface FormState {
  error?: string;
}

/* ---------- Compte ---------- */

/** Retour après connexion : chemin interne uniquement (pas de redirection ouverte). */
function safeNext(value: FormDataEntryValue | null): string {
  const v = String(value ?? "");
  return /^\/(?!\/)[\w\-/?=&.]*$/.test(v) ? v : "/compte";
}

export async function signInAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = getClientIp(await headers());
  if (!rateLimit(`login:${ip}`, { limit: 8, windowMs: 60_000 }).ok) {
    return { error: "Trop de tentatives. Patientez une minute." };
  }
  try {
    await signIn("credentials", {
      email: String(formData.get("email") ?? "").toLowerCase().trim(),
      password: String(formData.get("password") ?? ""),
      redirectTo: safeNext(formData.get("next")),
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) return { error: "E-mail ou mot de passe incorrect." };
    throw error; // redirection Auth.js
  }
}

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(200),
  password: z.string().min(8).max(200),
});

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = getClientIp(await headers());
  if (!rateLimit(`register:${ip}`, { limit: 5, windowMs: 60_000 }).ok) {
    return { error: "Trop de tentatives. Patientez une minute." };
  }
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    if (field === "name") return { error: "Indiquez votre nom." };
    if (field === "email") return { error: "Indiquez une adresse e-mail valide." };
    return { error: "Le mot de passe doit contenir au moins 8 caractères." };
  }
  const email = parsed.data.email.toLowerCase();
  // Adresses admin réservées : même message qu'un compte existant.
  const existing = isReservedAdminEmail(email) || (await prisma.user.findUnique({ where: { email } }));
  if (existing) return { error: "Un compte existe déjà avec cet e-mail. Connectez-vous." };

  await prisma.user.create({
    data: { name: parsed.data.name, email, passwordHash: await hash(parsed.data.password, 12) },
  });
  await sendWelcome(email, parsed.data.name, "fr");
  await signIn("credentials", { email, password: parsed.data.password, redirectTo: "/compte" });
  return {};
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
