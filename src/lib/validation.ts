import "server-only";
import { z } from "zod";
import { site } from "@/content/site";
import { EMAIL_RE, PHONE_RE, rules, type FieldErrors } from "./form-rules";

// Server-side source of truth. Built from the same rules as the browser checks.
const text = (r: { min: number; max: number; msg: string }) => z.string().trim().min(r.min, r.msg).max(r.max, r.msg);

const phone = z
  .string()
  .trim()
  .min(rules.whatsapp.min, rules.whatsapp.msg)
  .max(rules.whatsapp.max, rules.whatsapp.msg)
  .regex(PHONE_RE, rules.whatsapp.msg);

export const contactSchema = z.object({
  name: text(rules.name),
  business: text(rules.business),
  email: z.string().trim().max(rules.email.max, rules.email.msg).regex(EMAIL_RE, rules.email.msg),
  whatsapp: phone,
  interests: z.array(z.enum(site.contact.interests as [string, ...string[]])).max(10).default([]),
  budget: z.union([z.enum(site.contact.budgets as [string, ...string[]]), z.literal("")]).optional(),
  message: text(rules.message),
});


export type { FieldErrors };

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
