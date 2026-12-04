import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

function Star() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
    </svg>
  );
}

/** Skills, grouped into three disciplines, with a slow marquee of the big words above. */
export function Toolkit() {
  const t = site.toolkit;
  return (
    <section aria-labelledby="toolkit-title" className="section-y overflow-hidden border-t border-line">
      <Marquee
        label="What I work with"
        items={t.marquee.map((w, i) => (
          <span key={w} className="flex items-center gap-10 md:gap-16">
            <span className={i % 2 ? "serif-em text-[44px] text-muted md:text-[84px]" : "font-display text-[44px] font-semibold tracking-[-0.04em] md:text-[84px]"}>{w}</span>
            <Star />
          </span>
        ))}
      />

      <div className="container-x mt-20 md:mt-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <MaskHeading id="toolkit-title" eyebrow={t.eyebrow} lines={t.titleLines} />
          </div>
          <Reveal className="lg:col-span-5">
            <p className="text-lead max-w-md text-muted">{t.sub}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
          {t.groups.map((g, i) => (
            <Reveal as="li" key={g.name} delay={i * 0.1}>
              <Tilt className="h-full rounded-[28px]" max={5}>
                <div className="relative h-full overflow-hidden rounded-[28px] border border-line bg-surface p-7 md:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full [mask-image:radial-gradient(closest-side,#000,transparent)]"
                    style={{ background: `${g.tint}33` }}
                  />
                  <div className="tilt-layer flex items-center justify-between">
                    <span className="sphere block h-12 w-12" style={{ "--c": g.tint } as CSSProperties} aria-hidden="true" />
                    <span className="font-display text-[13px] font-semibold text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 font-display text-[34px] font-semibold tracking-[-0.04em]">{g.name}</h3>
                  <p className="mt-1 text-muted">{g.line}</p>
                  <ul className="mt-8 space-y-0 divide-y divide-line border-t border-line">
                    {g.skills.map((skill) => (
                      <li key={skill} className="group/skill flex items-center justify-between py-3 text-[15px]">
                        <span className="transition-transform duration-500 group-hover/skill:translate-x-1">{skill}</span>
                        <span
                          className="h-1.5 w-1.5 rounded-full opacity-40 transition-all duration-500 group-hover/skill:scale-150 group-hover/skill:opacity-100"
                          style={{ background: g.tint }}
                          aria-hidden="true"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
