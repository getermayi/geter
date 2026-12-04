import { CalendarCheck2, MessageCircleReply, Sparkles } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Orb } from "@/components/ui/Orb";
import { Terminal } from "@/components/ui/Terminal";

const chipIcons = [Sparkles, MessageCircleReply, CalendarCheck2];
const chipPos = ["left-[2%] top-[14%]", "right-[0%] top-[46%]", "left-[10%] bottom-[10%]"];

export function Hero() {
  // Split the headline into words, keeping track of which ones are set in the serif.
  const words = site.hero.headline.flatMap((seg) => seg.text.split(" ").map((w) => ({ w, em: !!seg.em })));
  const after = words.length * 0.05 + 0.2;

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#2F5BFF]/[0.09] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="animate-blob absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-[#F97316]/[0.06] [mask-image:radial-gradient(closest-side,#000,transparent)] [animation-delay:-8s]" />
      </div>

      <div className="container-x grid min-h-[100svh] items-center gap-6 pb-16 pt-[calc(var(--nav-h)+40px)] lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="relative z-10 lg:col-span-7">
          <div className="fade-up-in flex flex-wrap items-center gap-3" style={{ animationDelay: "var(--intro-delay)" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-1.5 text-[13px] font-medium backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-success" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {site.availability}
            </span>
            <span className="eyebrow text-muted">{site.locationShort}</span>
          </div>

          <h1 id="hero-title" className="text-display mt-8 max-w-[13ch]">
            {words.map(({ w, em }, i) => (
              <span key={i}>
                <span className={`line-in ${em ? "serif-em text-accent" : ""}`} style={{ animationDelay: `calc(var(--intro-delay) + ${i * 0.05}s)` }}>
                  {w}
                </span>{" "}
              </span>
            ))}
          </h1>

          <p className="text-lead fade-up-in mt-8 max-w-[34rem] text-muted" style={{ animationDelay: `calc(var(--intro-delay) + ${after}s)` }}>
            {site.hero.sub}
          </p>

          <div className="fade-up-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ animationDelay: `calc(var(--intro-delay) + ${after + 0.1}s)` }}>
            <Magnetic>
              <ButtonLink href="/#services">{site.hero.primaryCta}</ButtonLink>
            </Magnetic>
            <Link href="/contact" className="link-underline inline-flex min-h-11 items-center text-[15px] font-medium">
              {site.hero.secondaryCta}
            </Link>
          </div>

          <div className="fade-up-in mt-10" style={{ animationDelay: `calc(var(--intro-delay) + ${after + 0.2}s)` }}>
            <Terminal
              lines={site.hero.terminal}
              className="inline-flex max-w-full items-center overflow-hidden whitespace-nowrap rounded-full border border-ink/10 bg-white/70 px-4 py-2.5 font-mono text-[12.5px] text-ink/80 shadow-[0_10px_30px_-20px_rgba(11,13,18,.4)]"
            />
          </div>
        </div>

        <div className="fade-up-in relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-5 lg:max-w-none" style={{ animationDelay: "calc(var(--intro-delay) + 0.35s)" }}>
          <Orb className="absolute inset-0 h-full w-full" />
          {site.hero.chips.map((chip, i) => {
            const Icon = chipIcons[i % chipIcons.length];
            return (
              <div key={chip} className={`absolute ${chipPos[i]} fade-up-in`} style={{ animationDelay: `calc(var(--intro-delay) + ${1.2 + i * 0.3}s)` }}>
                <div
                  className="float-y flex items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white/95 px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-[0_20px_40px_-20px_rgba(11,13,18,0.35)]"
                  style={{ animationDelay: `calc(var(--intro-delay) + ${i * -2.3}s)` }}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  {chip}
                </div>
              </div>
            );
          })}
        </div>

        <div className="fade-up-in relative z-10 lg:col-span-12" style={{ animationDelay: `calc(var(--intro-delay) + ${after + 0.3}s)` }}>
          <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 md:flex-row md:items-center md:gap-8">
            <p className="eyebrow shrink-0 text-muted">{site.clients.label}</p>
            <ul className="flex flex-col gap-1.5 text-[15px] text-ink/80 md:flex-row md:flex-wrap md:gap-x-6 md:gap-y-2">
              {site.clients.names.map((n, i) => (
                <li key={n} className="flex items-center gap-6">
                  {n}
                  {i < site.clients.names.length - 1 && <span className="hidden h-1 w-1 rounded-full bg-ink/25 md:inline-block" aria-hidden="true" />}
                </li>
              ))}
            </ul>
            <a href="#hello-title" className="ml-auto hidden items-center gap-3 md:flex" aria-label="Scroll to the next section">
              <span className="eyebrow text-muted">Scroll</span>
              <span className="scroll-cue" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
