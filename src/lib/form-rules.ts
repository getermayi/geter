/**
 * Field rules shared by the server (zod, in validation.ts) and the browser
 * (lightweight checks below, so zod never ships to the client).
 */
export type FieldErrors = Partial<Record<string, string>>;

export const PHONE_RE = /^[+\d][\d\s-]{6,19}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const rules = {
  name: { min: 2, max: 80, msg: "Please enter your name" },
  business: { min: 2, max: 120, msg: "Please enter your business name" },
  email: { max: 160, msg: "Enter a valid email" },
  whatsapp: { min: 7, max: 20, msg: "Enter a valid WhatsApp number" },
  message: { min: 10, max: 2000, msg: "Tell me a little more (10+ characters)" },
} as const;

type TextRule = { min?: number; max: number; msg: string };

function text(v: FormDataEntryValue | null, r: TextRule) {
  const s = String(v ?? "").trim();
  return s.length < (r.min ?? 1) || s.length > r.max ? r.msg : undefined;
}
function phone(v: FormDataEntryValue | null) {
  const s = String(v ?? "").trim();
  return text(s, rules.whatsapp) ?? (PHONE_RE.test(s) ? undefined : rules.whatsapp.msg);
}
function email(v: FormDataEntryValue | null) {
  const s = String(v ?? "").trim();
  return s.length > rules.email.max || !EMAIL_RE.test(s) ? rules.email.msg : undefined;
}
function compact(e: FieldErrors): FieldErrors {
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}

/** Browser-side check for the contact form. The server re-validates with zod. */
export function checkContact(fd: FormData): FieldErrors {
  return compact({
    name: text(fd.get("name"), rules.name),
    business: text(fd.get("business"), rules.business),
    email: email(fd.get("email")),
    whatsapp: phone(fd.get("whatsapp")),
    message: text(fd.get("message"), rules.message),
  });
}
