"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactSchema, flattenErrors, type FieldErrors } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { escapeHtml } from "@/lib/utils";

export type ActionState = { ok: boolean; message: string; errors?: FieldErrors };

const MIN_SUBMIT_MS = 3000;
const GENERIC_ERROR = "Something went wrong. Please email or WhatsApp me instead, or try again in a moment.";

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** Shared spam guard: honeypot, time-to-submit, per-IP rate limit. */
async function guard(formData: FormData): Promise<ActionState | null> {
  // Honeypot: bots fill every field. Pretend success so they learn nothing.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { ok: true, message: "Thanks! I'll be in touch soon." };
  }
  const startedAt = Number(formData.get("started_at"));
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_SUBMIT_MS) {
    return { ok: false, message: "That was quick! Please take a moment and try again." };
  }
  const ip = await clientIp();
  if (!rateLimit(`form:${ip}`).ok) {
    return { ok: false, message: "Too many requests. Please wait a few minutes or message me on WhatsApp." };
  }
  return null;
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 12px 6px 0;color:#5B6475;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;color:#0A0F1C">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`;
}

async function deliver(subject: string, rows: [string, string][], replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>";
  if (!key || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] (dev) would send:", subject, rows);
      return true; // let the UI flow be tested locally without keys
    }
    return false;
  }
  const html = `<div style="font-family:Inter,Arial,sans-serif;font-size:15px"><h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2><table>${rows.map(([l, v]) => row(l, v)).join("")}</table></div>`;
  const text = rows.map(([l, v]) => `${l}: ${v}`).join("\n");
  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({ from, to, subject, html, text, replyTo });
    if (error) {
      console.error("[contact] Resend error:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] send failed:", err);
    return false;
  }
}

export async function submitContact(_prev: ActionState | null, formData: FormData): Promise<ActionState> {
  const blocked = await guard(formData);
  if (blocked) return blocked;

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    business: formData.get("business"),
    email: formData.get("email"),
    whatsapp: formData.get("whatsapp"),
    interests: formData.getAll("interests"),
    budget: formData.get("budget") ?? "",
    message: formData.get("message"),
  });
  if (!parsed.success) {
    return { ok: false, message: "Please check the highlighted fields.", errors: flattenErrors(parsed.error) };
  }
  const d = parsed.data;
  const sent = await deliver(
    `New enquiry: ${d.business}`,
    [
      ["Name", d.name],
      ["Business", d.business],
      ["Email", d.email],
      ["WhatsApp", d.whatsapp],
      ["Interested in", d.interests.join(", ") || "Not specified"],
      ["Budget", d.budget || "Not specified"],
      ["Message", d.message],
    ],
    d.email,
  );
  return sent
    ? { ok: true, message: "Thanks! I'll reply within 24 hours, usually much faster." }
    : { ok: false, message: GENERIC_ERROR };
}
