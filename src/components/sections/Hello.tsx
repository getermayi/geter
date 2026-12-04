import { Bot, LineChart, Magnet, MousePointerClick } from "lucide-react";
import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollText } from "@/components/ui/ScrollText";

const icons = [Magnet, MousePointerClick, Bot, LineChart];

/**
 * "Hello": a hook (the pain), the turn (let the system do it, with a rotating word),
 * one scroll-lit line (the solution) and the growth engine (how it works).
 */
export function Hello() {
  const h = site.hello;
  return (
    <section aria-labelledby="hello-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-8 flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <p className="max-w-4xl font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.025em] text-muted md:text-[40px]">{h.lead}</p>
          <h2 id="hello-title" className="text-h2 mt-4 md:mt-6 md:text-[76px] md:leading-[1.02]">
            {h.prefix}{" "}
            <span className="sr-only">{h.words[0]}</span>
            <span className="rotator serif-em text-accent" aria-hidden="true">
              <span>
                {[...h.words, h.words[0]].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </span>
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid md:mt-14 lg:grid-cols-12">
          <ScrollText
            text={h.line}
            className="max-w-2xl font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] md:text-[30px] lg:col-span-8 lg:col-start-5"
          />
        </div>

        {/* The growth engine */}
        <Reveal className="mt-16 md:mt-24">
          <div className="engine relative overflow-hidden rounded-[32px] bg-dark p-6 text-white md:p-10">
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/30 [mask-image:radial-gradient(closest-side,#000,transparent)]" />

            <div className="relative flex items-center justify-between gap-4">
              <h3 className="eyebrow flex items-center gap-3 text-white/70">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-success" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {h.engineTitle}
              </h3>
              <span className="text-[13px] text-white/50">Running</span>
            </div>

            <Reveal trigger className="relative mt-8 md:mt-10">
              {/* Beam with a travelling pulse (desktop) */}
              <div aria-hidden="true" className="absolute -top-5 left-0 right-0 hidden h-px overflow-hidden xl:block">
                <div className="journey-line absolute inset-0 bg-gradient-to-r from-white/5 via-white/25 to-white/5" />
                <div className="journey-runner absolute inset-0">
                  <span className="absolute right-0 top-1/2 h-[3px] w-40 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#9DB1FF] to-white" />
                </div>
              </div>
              <ol className="relative grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 xl:gap-5">
                {h.journey.map((step, i) => {
                  const Icon = icons[i];
                  return (
                    <Reveal as="li" key={step.title} delay={0.15 + i * 0.12}>
                      <div
                        className="journey-node group relative h-full rounded-[22px] border border-white/10 bg-white/[0.03] p-5 transition-colors duration-500 hover:bg-white/[0.06] md:p-6"
                        style={{ "--i": i } as CSSProperties}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-6deg]">
                            <Icon size={20} aria-hidden="true" />
                          </span>
                          <span className="whitespace-nowrap rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70">{step.stat}</span>
                        </div>
                        <p className="mt-8 flex items-baseline gap-2 font-display text-[26px] font-semibold tracking-[-0.03em] xl:text-[28px]">
                          <span className="font-mono text-[12px] font-medium text-white/40">0{i + 1}</span>
                          {step.title}
                        </p>
                        <p className="mt-2 text-[15px] leading-relaxed text-white/65">{step.body}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </ol>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
