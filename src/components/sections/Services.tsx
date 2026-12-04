"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Object3D, type ObjectKind } from "@/components/ui/Objects3D";

type Item = (typeof site.services.items)[number];

function Title({ item, className }: { item: Item; className?: string }) {
  return (
    <h3 className={className}>
      {item.title.split(/(\*[^*]+\*)/).map((part, j) =>
        part.startsWith("*") ? (
          <span key={j} className="serif-em" style={{ color: item.textTint }}>
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </h3>
  );
}

function Details({ item, i, total }: { item: Item; i: number; total: number }) {
  return (
    <>
      <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
        <span className="font-display tracking-normal text-ink">
          {String(i + 1).padStart(2, "0")}
          <span className="text-muted">/{String(total).padStart(2, "0")}</span>
        </span>
        <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
        {item.label}
      </p>
      <Title item={item} className="mt-6 max-w-[15ch] font-display text-[34px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[52px]" />
      <p className="text-lead mt-5 max-w-md text-muted">{item.body}</p>
      <p className="mt-6 flex max-w-md items-start gap-3 font-medium text-ink">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white" style={{ background: item.textTint }}>
          <ArrowRight size={14} aria-hidden="true" />
        </span>
        {item.outcome}
      </p>
      <ul className="mt-7 flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <li key={t} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] text-ink/80">
            {t}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Services() {
  const s = site.services;
  const total = s.items.length;
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Scroll-spy: whichever step crosses the middle of the screen becomes active.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const jumpTo = (i: number) => stepRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
  const current = s.items[active];

  return (
    <section id="services" aria-labelledby="services-title" className="section-y pt-0">
      <div className="container-x">
        <MaskHeading id="services-title" eyebrow={s.eyebrow} lines={s.titleLines} />

        {/* ── Desktop: scrolling steps + sticky 3D stage ─────────────────── */}
        <div className="mt-16 hidden gap-16 lg:grid lg:grid-cols-12">
          <ol className="lg:col-span-6">
            {s.items.map((item, i) => (
              <li
                key={item.label}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className={cn(
                  "flex min-h-[78vh] flex-col justify-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  active === i ? "opacity-100" : "-translate-x-1.5 opacity-25",
                )}
                aria-current={active === i ? "step" : undefined}
              >
                <Details item={item} i={i} total={total} />
              </li>
            ))}
          </ol>

          <div className="lg:col-span-6">
            <div className="sticky top-[calc(var(--nav-h)+24px)] h-[calc(100vh-var(--nav-h)-48px)] max-h-[760px]">
              <div
                className="relative h-full overflow-hidden rounded-[32px] border border-line"
                style={{ background: `radial-gradient(80% 70% at 50% 45%, ${current.tint}26, #ffffff 72%)`, transition: "background 0.7s ease" }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:40px_40px] opacity-40 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,#000,transparent)]" />

                {/* Objects stacked; only the active one is shown and animating */}
                {s.items.map((item, i) => (
                  <div
                    key={item.label}
                    className={cn(
                      "absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active === i ? "scale-100 opacity-100" : "pointer-events-none scale-[0.9] opacity-0",
                    )}
                  >
                    <Object3D kind={item.object as ObjectKind} tint={item.tint} active={active === i} className="h-full w-full" />
                  </div>
                ))}

                {/* Progress rail */}
                <div className="absolute left-6 top-6 flex items-center gap-1" role="tablist" aria-label="What I build">
                  {s.items.map((item, i) => (
                    <button
                      key={item.label}
                      type="button"
                      role="tab"
                      aria-selected={active === i}
                      aria-label={item.label}
                      onClick={() => jumpTo(i)}
                      className="grid h-8 min-w-8 place-items-center"
                    >
                      <span
                        className="block h-1.5 rounded-full transition-all duration-500"
                        style={{ width: active === i ? 28 : 8, background: active === i ? current.tint : "rgba(11,13,18,.15)" } as CSSProperties}
                      />
                    </button>
                  ))}
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6">
                  <p key={current.label} className="fade-up-in font-display text-[15px] font-semibold">
                    {current.label}
                  </p>
                  <span aria-hidden="true" className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em] text-ink/10">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile & tablet: cards ────────────────────────────────────── */}
        <ol className="mt-12 space-y-5 lg:hidden">
          {s.items.map((item, i) => (
            <li key={item.label} className="overflow-hidden rounded-[28px] border border-line bg-surface">
              <div className="h-[240px]" style={{ background: `radial-gradient(80% 70% at 50% 50%, ${item.tint}22, transparent 72%)` }}>
                <Object3D kind={item.object as ObjectKind} tint={item.tint} className="h-full w-full scale-[0.72] md:scale-90" />
              </div>
              <div className="p-7 md:p-10">
                <Details item={item} i={i} total={total} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
