"use client";

import { useActionState } from "react";
import type { WithdrawalState } from "@/app/(shop)/retractation/actions";

type Copy = {
  name: string;
  reference: string;
  referenceHelp: string;
  email: string;
  items: string;
  itemsHelp: string;
  submit: string;
  sending: string;
  doneTitle: string;
};

/** Formulaire « Renoncer au contrat » : un envoi = une ligne datée + accusé. */
export function WithdrawalForm({
  action,
  copy,
  locale,
  defaults,
}: {
  action: (prev: WithdrawalState, formData: FormData) => Promise<WithdrawalState>;
  copy: Copy;
  locale: string;
  defaults: { name?: string; reference?: string; email?: string; items?: string };
}) {
  const [state, formAction, pending] = useActionState<WithdrawalState, FormData>(action, {});

  if (state.ok) {
    return (
      <div
        role="status"
        className="bg-ivory-light border border-champagne/50 rounded-md p-7 md:p-9"
      >
        <p className="font-serif text-[24px] text-ink mb-3">{copy.doneTitle}</p>
        <p className="font-sans text-[15px] leading-[1.8] text-warm-700">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="locale" value={locale} />
      <Field name="name" label={copy.name} required autoComplete="name" defaultValue={defaults.name} />
      <Field
        name="reference"
        label={copy.reference}
        help={copy.referenceHelp}
        required
        defaultValue={defaults.reference}
      />
      <Field
        name="email"
        type="email"
        label={copy.email}
        required
        autoComplete="email"
        defaultValue={defaults.email}
      />
      <label className="flex flex-col gap-1.5">
        <span className="font-sans text-[12.5px] text-warm-500">{copy.items}</span>
        <textarea
          name="items"
          rows={3}
          maxLength={2000}
          defaultValue={defaults.items}
          className="font-sans text-[14px] text-ink bg-ivory-light border border-ink/15 rounded-xs px-3.5 py-3 outline-none focus:border-champagne"
        />
        <span className="font-sans text-[12px] text-warm-500">{copy.itemsHelp}</span>
      </label>

      {state.error && (
        <p role="alert" className="font-sans text-[13px] text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 font-sans text-[14px] tracking-[0.1em] uppercase text-ivory-light bg-ink py-[18px] rounded-xs hover:bg-champagne transition-colors cursor-pointer disabled:opacity-60"
      >
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  help,
  type = "text",
  required,
  autoComplete,
  defaultValue,
}: {
  name: string;
  label: string;
  help?: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-sans text-[12.5px] text-warm-500">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        className="font-sans text-[14px] text-ink bg-ivory-light border border-ink/15 rounded-xs px-3.5 py-3 outline-none focus:border-champagne"
      />
      {help && <span className="font-sans text-[12px] text-warm-500">{help}</span>}
    </label>
  );
}
