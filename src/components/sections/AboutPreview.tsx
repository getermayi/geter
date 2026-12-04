import Link from "next/link";
import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AboutPortrait } from "./AboutPortrait";

/** A "Now" line in the style of a status: what I'm building at the moment. */
export function NowLine({ className }: { className?: string }) {
  return (
    <p className={className}>
      <span className="mr-3 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.1em] text-accent">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-success" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
        </span>
        Now
      </span>
      {site.about.now}
    </p>
  );
}

export function AboutPreview() {
  const a = site.about;
  return (
    <section aria-labelledby="about-title" className="section-y overflow-hidden border-t border-line">
      <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <AboutPortrait />
        </Reveal>
        <div className="lg:col-span-7">
          <MaskHeading id="about-title" eyebrow={a.eyebrow} lines={a.headingLines} />
          <Reveal delay={0.1}>
            <div className="text-lead mt-8 max-w-xl space-y-5 text-muted">
              {a.short.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <NowLine className="mt-8 max-w-xl border-t border-line pt-6 text-ink" />
            <Link href="/about" className="link-underline mt-8 inline-flex min-h-11 items-center text-[15px] font-medium">
              More about me <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
