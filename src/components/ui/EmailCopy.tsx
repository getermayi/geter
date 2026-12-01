"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/webviews that block the async Clipboard API.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

/** Big email address: click copies it (with a toast); a small link opens the mail app. */
export function EmailCopy({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    const ok = await copyText(site.email);
    if (ok) {
      setCopied(true);
      toast.success("Email copied!", { description: site.email });
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      toast(site.email, { description: "Copy this address, or use “Open in mail”." });
    }
  };
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <button
        type="button"
        onClick={onCopy}
        className="group inline-flex max-w-full items-center gap-3 text-left font-display text-[24px] font-semibold tracking-[-0.03em] min-[400px]:text-[28px] sm:gap-4 sm:text-[40px] md:text-[56px]"
      >
        <span className="link-underline break-words">{site.email}</span>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current/20 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true">
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </span>
        <span className="sr-only">Copy email address</span>
      </button>
      <a href={`mailto:${site.email}`} className="link-underline text-[14px] opacity-70 hover:opacity-100">
        Open in mail
      </a>
    </div>
  );
}
