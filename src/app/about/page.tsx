import type { Metadata } from "next";
import { site } from "@/content/site";
import { Approach } from "@/components/sections/Approach";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

export const metadata: Metadata = {
  title: "About",
  description:
    "Geter Mayi lives in Itanagar, Arunachal Pradesh and works with local businesses on their brand, content, websites and the systems behind them.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+64px)] md:pb-32 md:pt-[calc(var(--nav-h)+112px)]">
        <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <p className="eyebrow fade-up-in flex items-center gap-3 text-muted">
              <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
              {site.about.eyebrow}
            </p>
            <h1 className="text-display title-in mt-8">
              {site.about.headingLines.map((line, i) => (
                <span key={i} className="block">
                  {line.split(/(\*[^*]+\*)/).map((part, j) =>
                    part.startsWith("*") ? (
                      <span key={j} className="serif-em text-accent">
                        {part.slice(1, -1)}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </span>
              ))}
            </h1>
            <div className="text-lead fade-up-in mt-10 max-w-2xl space-y-6 text-muted" style={{ animationDelay: "0.15s" }}>
              {site.about.long.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="fade-up-in lg:col-span-5" style={{ animationDelay: "0.25s" }}>
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
              <Tilt className="overflow-hidden rounded-[28px]" max={6}>
                <MediaFrame src={site.portrait} alt={`Portrait of ${site.name}`} className="aspect-[4/5] w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
                {!site.portrait && (
                  <span className="tilt-layer pointer-events-none absolute inset-0 grid place-items-center font-serif text-[140px] italic text-white/85">
                    G
                  </span>
                )}
              </Tilt>
              <p className="mt-4 text-[14px] text-muted">{site.locationShort}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="belief" className="border-y border-line py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <p id="belief" className="mx-auto max-w-4xl text-center font-serif text-[34px] italic leading-[1.15] md:text-[56px]">
              “{site.about.belief}”
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="values-title" className="section-y">
        <div className="container-x">
          <h2 id="values-title" className="eyebrow flex items-center gap-3 text-muted">
            <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
            {site.about.valuesTitle}
          </h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {site.about.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.1} className="border-t border-ink pt-6">
                <h3 className="text-h3">{v.title}</h3>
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
