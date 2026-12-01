"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const shell =
  "peer block w-full rounded-xl border bg-surface px-4 pb-2.5 pt-6 text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-transparent focus:border-accent focus:shadow-[0_0_0_4px_var(--accent-soft)]";

const labelCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-muted transition-all duration-200 peer-focus:top-4 peer-focus:text-[12px] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-[12px]";

type Base = { label: string; name: string; error?: string; optional?: boolean };

function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <p id={id} className={cn("mt-1.5 min-h-[1.25rem] text-[13px] text-[#B42318]", !error && "invisible")} aria-live="polite">
      {error ?? "·"}
    </p>
  );
}

export function TextField({ label, name, error, optional, className, ...rest }: Base & ComponentProps<"input">) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <div className="relative">
        <input
          id={id}
          name={name}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={`${id}-err`}
          className={cn(shell, "h-[60px]", error ? "border-[#B42318]" : "border-line")}
          {...rest}
        />
        <label htmlFor={id} className={labelCls}>
          {label}
          {optional && <span className="ml-1 text-muted">(optional)</span>}
        </label>
      </div>
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

export function TextAreaField({ label, name, error, className, ...rest }: Base & ComponentProps<"textarea">) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <div className="relative">
        <textarea
          id={id}
          name={name}
          placeholder={label}
          rows={5}
          aria-invalid={!!error}
          aria-describedby={`${id}-err`}
          className={cn(shell, "min-h-[140px] resize-y pt-7", error ? "border-[#B42318]" : "border-line")}
          {...rest}
        />
        <label
          htmlFor={id}
          className={cn(labelCls, "top-7 peer-focus:top-4 peer-[:not(:placeholder-shown)]:top-4")}
        >
          {label}
        </label>
      </div>
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

export function SelectField({
  label,
  name,
  options,
  error,
  className,
  ...rest
}: Base & { options: string[] } & ComponentProps<"select">) {
  const id = `f-${name}`;
  return (
    <div className={className}>
      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue=""
          aria-describedby={`${id}-err`}
          className={cn(shell, "h-[60px] appearance-none pr-10 border-line")}
          {...rest}
        >
          <option value="">Prefer not to say</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <label htmlFor={id} className="pointer-events-none absolute left-4 top-2 text-[12px] text-muted">
          {label} <span className="text-muted">(optional)</span>
        </label>
        <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
      </div>
      <ErrorText id={`${id}-err`} error={error} />
    </div>
  );
}

/** Hidden honeypot field. Real users never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="f-company_website">Leave this field empty</label>
      <input id="f-company_website" type="text" name="company_website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
