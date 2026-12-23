"use client";

import { useActionState } from "react";
import { submitWithdrawal, type WithdrawalState } from "@/app/(shop)/retractation/actions";
import { registerAction, signInAction, type FormState } from "./actions";

export function Connexion({ next }: { next: string }) {
  const [e, action, envoi] = useActionState<FormState, FormData>(signInAction, {});
  return (
    <form action={action} className="formulaire">
      <input type="hidden" name="next" value={next} />
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>Mot de passe<input name="password" type="password" required autoComplete="current-password" /></label>
      {e.error && <p className="erreur" role="alert">{e.error}</p>}
      <button className="btn" disabled={envoi}>Me connecter</button>
      <p className="gris-txt">Pas encore de compte ? <a href="/compte/inscription">Créez-le ici</a></p>
    </form>
  );
}
export function Inscription() {
  const [e, action, envoi] = useActionState<FormState, FormData>(registerAction, {});
  return (
    <form action={action} className="formulaire">
      <label>Prénom et nom<input name="name" required minLength={2} autoComplete="name" /></label>
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>Mot de passe (8 caractères au moins)<input name="password" type="password" required minLength={8} autoComplete="new-password" /></label>
      {e.error && <p className="erreur" role="alert">{e.error}</p>}
      <button className="btn" disabled={envoi}>Créer mon compte</button>
      <p className="gris-txt">Déjà un compte ? <a href="/compte/connexion">Connectez-vous</a></p>
    </form>
  );
}
export function Renoncer({ defaults }: { defaults: { name?: string; reference?: string; email?: string } }) {
  const [e, action, envoi] = useActionState<WithdrawalState, FormData>(submitWithdrawal, {});
  if (e.ok) return <div className="accuse" role="status"><p><strong>Votre rétractation est enregistrée.</strong></p><p>{e.message}</p></div>;
  return (
    <form action={action} className="formulaire">
      <input type="hidden" name="locale" value="fr" />
      <label>Prénom et nom<input name="name" required defaultValue={defaults.name} autoComplete="name" /></label>
      <label>Référence de commande (exemple : MCT-2026-0001)<input name="reference" required defaultValue={defaults.reference} /></label>
      <label>E-mail, pour l’accusé de réception<input name="email" type="email" required defaultValue={defaults.email} autoComplete="email" /></label>
      <label>Articles concernés (vide : toute la commande)<textarea name="items" rows={3} maxLength={2000} /></label>
      {e.error && <p className="erreur" role="alert">{e.error}</p>}
      <button className="btn" disabled={envoi}>Confirmer la rétractation</button>
    </form>
  );
}
