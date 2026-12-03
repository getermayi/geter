import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollText } from "@/components/ui/ScrollText";

/**
 * "Hello": a short, punchy intro.
 * - Headline with a rotating word (pure CSS).
 * - One line that lights up as you scroll.
 * - A journey line (Seen → Trusted → Chosen → Booked) with a light travelling along it.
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
          <h2 id="hello-title" className="text-h2 max-w-5xl md:text-[72px] md:leading-[1.02]">
            <span className="text-muted">{h.lead}</span>
            <br />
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

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12">
          <ScrollText
            text={h.line}
            className="max-w-2xl font-display text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] md:text-[30px] lg:col-span-8 lg:col-start-5"
          />
        </div>

        {/* Journey */}
        <Reveal trigger className="relative mt-16 md:mt-24">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[38px] hidden h-px overflow-hidden md:block">
            <div className="journey-line absolute inset-0 bg-gradient-to-r from-ink/10 via-ink/25 to-ink/10" />
            <div className="journey-runner absolute inset-0">
              <span className="absolute right-0 top-1/2 h-[3px] w-32 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent to-accent" />
            </div>
          </div>
          <ol className="relative grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {h.journey.map((step, i) => (
              <Reveal as="li" key={step.title} delay={0.15 + i * 0.12}>
                <div
                  className="journey-node relative rounded-[22px] border border-line bg-surface p-6 transition-transform duration-500 hover:-translate-y-1"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="grid h-[28px] w-[28px] place-items-center rounded-full bg-ink text-[12px] font-semibold text-white">{i + 1}</span>
                  <p className="mt-6 font-display text-[28px] font-semibold tracking-[-0.03em]">{step.title}</p>
                  <p className="mt-1 text-[15px] text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
