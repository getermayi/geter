import type { Metadata } from "next";
import { site } from "@/content/site";
import { AboutPortrait } from "@/components/sections/AboutPortrait";
import { Approach } from "@/components/sections/Approach";
import { Highlights } from "@/components/sections/Highlights";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Geter Mayi is an entrepreneur and AI-native builder from Itanagar, Arunachal Pradesh: AI agents, custom software, mobile apps and growth systems, designed and shipped end to end.",
  alternates: { canonical: "/about" },
};

function Em({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, j) =>
        part.startsWith("*") ? (
          <span key={j} className="serif-em text-accent">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function AboutPage() {
  const a = site.about;
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+64px)] md:pb-32 md:pt-[calc(var(--nav-h)+112px)]">
        <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full bg-accent/[0.1] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <p className="eyebrow fade-up-in flex items-center gap-3 text-muted" style={{ animationDelay: "var(--intro-delay)" }}>
              <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
              {a.eyebrow}
            </p>
            <h1 className="text-display title-in mt-8" style={{ animationDelay: "calc(var(--intro-delay) + 0.05s)" }}>
              {a.headingLines.map((line, i) => (
                <span key={i} className="block">
                  <Em text={line} />
                </span>
              ))}
            </h1>
            <p className="text-lead fade-up-in mt-8 max-w-2xl text-muted" style={{ animationDelay: "calc(var(--intro-delay) + 0.15s)" }}>
              {a.short[1]}
            </p>
            <div className="fade-up-in mt-10 flex flex-wrap gap-3" style={{ animationDelay: "calc(var(--intro-delay) + 0.25s)" }}>
              <ButtonLink href="/contact">Work with me</ButtonLink>
              <ButtonLink href="/#services" variant="secondary">
                What I build
              </ButtonLink>
            </div>
          </div>
          <div className="fade-up-in lg:col-span-5" style={{ animationDelay: "calc(var(--intro-delay) + 0.3s)" }}>
            <AboutPortrait priority />
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="border-t border-line py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h2 id="story-title" className="eyebrow flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
              The story
            </h2>
          </Reveal>
          <div className="space-y-7 lg:col-span-8">
            {a.long.map((p, i) => (
              <Reveal key={p} delay={i * 0.05}>
                <p className={i === 0 ? "font-display text-[26px] font-semibold leading-[1.25] tracking-[-0.02em] md:text-[34px]" : "text-lead text-muted"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="belief" className="relative overflow-hidden bg-dark py-24 text-white md:py-32">
        <div aria-hidden="true" className="weave-bg pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div aria-hidden="true" className="animate-blob pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="container-x relative">
          <Reveal>
            <p id="belief" className="mx-auto max-w-4xl text-center font-serif text-[36px] italic leading-[1.12] md:text-[64px]">
              “{a.belief}”
            </p>
          </Reveal>
          <Reveal className="mt-20">
            <Highlights dark />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-title" className="section-y">
        <div className="container-x">
          <h2 id="values-title" className="eyebrow flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
            {a.valuesTitle}
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {a.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.1} className="group border-t border-ink pt-6">
                <span className="font-display text-sm font-semibold text-muted">0{i + 1}</span>
                <h3 className="text-h3 mt-4 transition-colors duration-500 group-hover:text-accent">{v.title}</h3>
                <p className="mt-3 text-muted">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Approach />
    </>
  );
}
