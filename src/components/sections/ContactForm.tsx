"use client";

import { Check, Loader2, Send } from "lucide-react";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { submitContact, type ActionState } from "@/app/actions/contact";
import { site } from "@/content/site";
import { checkContact, type FieldErrors } from "@/lib/form-rules";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Honeypot, SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { SuccessCheck } from "@/components/ui/SuccessCheck";
import { useStartedAt } from "@/components/ui/useStartedAt";

export function ContactForm() {
  const [state, action, pending] = useActionState<ActionState | null, FormData>(submitContact, null);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [interests, setInterests] = useState<string[]>([]);
  const startedAt = useStartedAt();
  const errors = { ...(state?.errors ?? {}), ...clientErrors };

  useEffect(() => {
    if (!state) return;
    if (state.ok) toast.success("Message sent!", { description: state.message });
    else toast.error(state.message);
  }, [state]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const errs = checkContact(new FormData(e.currentTarget));
    if (Object.keys(errs).length) {
      e.preventDefault();
      setClientErrors(errs);
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
    } else setClientErrors({});
  };

  const clearError = (name: string) => {
    if (!clientErrors[name]) return;
    setClientErrors((cur) => {
      const next = { ...cur };
      delete next[name];
      return next;
    });
  };

  if (state?.ok) {
    return (
      <div className="rounded-3xl border border-line bg-surface p-6 md:p-10">
        <SuccessCheck title="Message received." message={state.message} />
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={onSubmit}
      noValidate
      className="relative rounded-3xl border border-line bg-surface p-5 md:p-10"
      aria-describedby="form-note"
    >
      <Honeypot />
      <input type="hidden" name="started_at" value={startedAt} />
      <div className="grid gap-x-4 sm:grid-cols-2">
        <TextField label="Your name" name="name" autoComplete="name" required maxLength={80} error={errors.name} onInput={() => clearError("name")} />
        <TextField label="Business name" name="business" autoComplete="organization" required maxLength={120} error={errors.business} onInput={() => clearError("business")} />
        <TextField label="Email" name="email" type="email" autoComplete="email" required maxLength={160} error={errors.email} onInput={() => clearError("email")} />
        <TextField label="WhatsApp number" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} error={errors.whatsapp} onInput={() => clearError("whatsapp")} />
      </div>

      <fieldset className="mb-6">
        <legend className="mb-3 text-[14px] font-medium text-ink">What do you want to improve?</legend>
        <div className="flex flex-wrap gap-2">
          {site.contact.interests.map((opt) => {
            const on = interests.includes(opt);
            return (
              <label
                key={opt}
                className={cn(
                  "relative inline-flex min-h-11 cursor-pointer select-none items-center gap-1.5 rounded-full border px-4 text-[14px] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                  on ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink hover:border-ink/40",
                )}
              >
                <input
                  type="checkbox"
                  name="interests"
                  value={opt}
                  checked={on}
                  onChange={() => setInterests((cur) => (on ? cur.filter((x) => x !== opt) : [...cur, opt]))}
                  className="sr-only"
                />
                {on && <Check size={15} aria-hidden="true" />}
                {opt}
              </label>
            );
          })}
        </div>
      </fieldset>

      <SelectField label="Monthly budget" name="budget" options={site.contact.budgets} error={errors.budget} />
      <TextAreaField label="Where do you want the business to be in 6 months?" name="message" required maxLength={2000} error={errors.message} onInput={() => clearError("message")} />

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-[14px] text-muted">
          {site.contact.responsePromise}
        </p>
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
          {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
