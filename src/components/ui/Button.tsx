import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-light";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 h-[52px] text-[15px] font-medium whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-[#1c2030]",
  secondary: "border border-ink/15 bg-white/60 text-ink backdrop-blur hover:border-ink/40 hover:bg-white",
  light: "bg-white text-ink hover:bg-white/90",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

/** Arrow that slides out and back in on hover. */
export function ButtonArrow() {
  return (
    <span className="relative grid h-4 w-4 place-items-center overflow-hidden" aria-hidden="true">
      <ArrowUpRight size={16} className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-5 group-hover/btn:translate-x-5" />
      <ArrowUpRight size={16} className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
    </span>
  );
}

type Common = { variant?: Variant; className?: string; children: ReactNode; arrow?: boolean };

export function Button({ variant = "primary", className, children, arrow, ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow && <ButtonArrow />}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  children,
  href,
  external,
  arrow = true,
  ...rest
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href">) {
  const inner = (
    <>
      {children}
      {arrow && <ButtonArrow />}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {inner}
    </Link>
  );
}
