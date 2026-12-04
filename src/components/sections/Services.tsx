"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Object3D, type ObjectKind } from "@/components/ui/Objects3D";
import { Reveal } from "@/components/ui/Reveal";

/**
 * "What I do": a short list. On desktop, hovering or focusing a row swaps the 3D object beside it.
 */
export function Services() {
  const s = site.services;
  const [active, setActive] = useState(0);
  const current = s.items[active];

  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <MaskHeading id="services-title" eyebrow={s.eyebrow} lines={s.titleLines} />

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <ol className="border-b border-line lg:col-span-7">
            {s.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.label}
                delay={i * 0.06}
                className="group border-t border-line"
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="grid grid-cols-[auto_1fr] gap-x-6 py-8 outline-none md:gap-x-10 md:py-10"
                >
                  <span
                    className={cn(
                      "pt-1.5 font-mono text-[13px] transition-colors duration-500",
                      active === i ? "text-ink" : "text-muted",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[34px]">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-500 lg:block",
                          active === i ? "scale-100 opacity-100" : "scale-0 opacity-0",
                        )}
                        style={{ background: item.tint }}
                      />
                      {item.label}
                    </h3>
                    <p className="mt-3 max-w-xl text-muted md:text-[17px]">{item.body}</p>
                    <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink/55">
                      {item.tags.join("  ·  ")}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Desktop: one 3D object that follows the active row */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+40px)]">
              <div
                className="relative aspect-square overflow-hidden rounded-[32px] border border-line"
                style={{ background: `radial-gradient(75% 65% at 50% 45%, ${current.tint}22, #ffffff 72%)`, transition: "background 0.7s ease" }}
              >
                <div aria-hidden="true" className="dot-grid-light pointer-events-none absolute inset-0" />
                {s.items.map((item, i) => (
                  <div
                    key={item.label}
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "scale-100 opacity-100" : "pointer-events-none scale-[0.9] opacity-0",
                    )}
                  >
                    <Object3D kind={item.object as ObjectKind} tint={item.tint} active={active === i} className="h-full w-full" />
                  </div>
                ))}
                <p key={current.label} className="fade-up-in absolute bottom-6 left-6 font-mono text-[12px] uppercase tracking-[0.08em] text-ink/60">
                  {current.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
