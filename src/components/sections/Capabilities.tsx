import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";

function Star() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
    </svg>
  );
}

/** Two slow rows of capabilities moving in opposite directions. */
export function Capabilities() {
  const half = Math.ceil(site.capabilities.length / 2);
  const rows = [site.capabilities.slice(0, half), site.capabilities.slice(half)];
  return (
    <section aria-label="Capabilities" className="overflow-hidden border-y border-line py-10 md:py-14">
      {rows.map((row, r) => (
        <div key={r} className={r === 1 ? "marquee-reverse mt-3 md:mt-5" : ""} style={{ "--marquee-speed": r ? "55s" : "45s" } as CSSProperties}>
          <Marquee
            label={r === 0 ? "Things I work on" : "More things I work on"}
            items={row.map((c) => (
              <span key={c} className="flex items-center gap-10 md:gap-16">
                <span
                  className={
                    r === 0
                      ? "font-display text-[40px] font-semibold tracking-[-0.03em] md:text-[72px]"
                      : "serif-em text-[40px] text-muted md:text-[72px]"
                  }
                >
                  {c}
                </span>
                <Star />
              </span>
            ))}
          />
        </div>
      ))}
    </section>
  );
}
