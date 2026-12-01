import Link from "next/link";
import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

export function AboutPreview() {
  return (
    <section aria-labelledby="about-title" className="section-y">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <Tilt className="mx-auto max-w-[440px] overflow-hidden rounded-[28px]" max={6}>
            <MediaFrame
              src={site.portrait}
              alt={`Portrait of ${site.name}`}
              label=""
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            {!site.portrait && (
              <span className="tilt-layer pointer-events-none absolute inset-0 grid place-items-center font-serif text-[120px] italic text-white/85">
                G
              </span>
            )}
          </Tilt>
        </Reveal>
        <div className="lg:col-span-7">
          <MaskHeading id="about-title" eyebrow={site.about.eyebrow} lines={site.about.headingLines} />
          <Reveal delay={0.1}>
            <div className="text-lead mt-8 max-w-xl space-y-5 text-muted">
              {site.about.short.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-10 max-w-xl font-serif text-[26px] italic leading-snug text-ink md:text-[32px]">“{site.about.belief}”</p>
            <Link href="/about" className="link-underline mt-10 inline-flex min-h-11 items-center text-[15px] font-medium">
              More about me
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
