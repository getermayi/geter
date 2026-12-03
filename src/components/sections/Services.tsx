import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Object3D, type ObjectKind } from "@/components/ui/Objects3D";

export function Services() {
  const s = site.services;
  return (
    <section id="services" aria-labelledby="services-title" className="section-y pt-0">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <MaskHeading id="services-title" eyebrow={s.eyebrow} lines={s.titleLines} />
          </div>
        </div>

        {/* Cards stack on top of each other as you scroll (position: sticky). */}
        <ol className="mt-14 md:mt-20">
          {s.items.map((item, i) => (
            <li
              key={item.title}
              className="sticky mb-6 md:mb-10"
              style={{ top: `calc(var(--nav-h) + 16px + ${i * 14}px)`, zIndex: i + 1 } as CSSProperties}
            >
              <article className="group grid min-h-[340px] overflow-hidden rounded-[28px] border border-line bg-surface shadow-[0_-12px_40px_-24px_rgba(11,13,18,0.25)] md:min-h-[420px] md:grid-cols-12">
                <div className="flex flex-col justify-between p-7 md:col-span-7 md:p-12">
                  <div>
                    <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
                      <span className="font-display tracking-normal text-ink">{String(i + 1).padStart(2, "0")}</span>
                      <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
                      {item.label}
                    </p>
                    <h3 className="mt-8 max-w-[16ch] font-display text-[34px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[56px]">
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
                    <p className="text-lead mt-5 max-w-sm text-muted">{item.body}</p>
                  </div>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className="relative order-first flex h-[240px] items-center justify-center overflow-hidden md:order-none md:col-span-5 md:h-auto"
                  style={{ background: `radial-gradient(90% 80% at 55% 45%, ${item.tint}22, transparent 70%)` }}
                >
                  <Object3D kind={item.object as ObjectKind} tint={item.tint} className="h-full w-full scale-[0.72] md:scale-100" />
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
