import type { ReactNode } from "react";

/** Top-of-page header for inner pages. CSS-animated so it paints instantly (good LCP). */
export function PageHeader({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub?: string; children?: ReactNode }) {
  const parts = title.split(/(\*[^*]+\*)/);
  return (
    <header className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+64px)] md:pb-24 md:pt-[calc(var(--nav-h)+112px)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-accent/[0.08] blur-[120px]" />
      </div>
      <div className="container-x">
        <p className="eyebrow fade-up-in flex items-center gap-3 text-muted">
          <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="text-display title-in mt-8 max-w-5xl" style={{ animationDelay: "0.08s" }}>
          {parts.map((p, i) => (p.startsWith("*") ? <span key={i} className="serif-em text-accent">{p.slice(1, -1)}</span> : p))}
        </h1>
        {sub && (
          <p className="text-lead fade-up-in mt-8 max-w-2xl text-muted" style={{ animationDelay: "0.2s" }}>
            {sub}
          </p>
        )}
        {children && (
          <div className="fade-up-in mt-10" style={{ animationDelay: "0.3s" }}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
