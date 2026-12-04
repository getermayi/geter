import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AboutPortrait } from "./AboutPortrait";
import { Highlights } from "./Highlights";

export function AboutPreview() {
  const a = site.about;
  return (
    <section aria-labelledby="about-title" className="section-y overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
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
              <p className="mt-10 max-w-xl border-l-2 border-accent pl-5 font-serif text-[26px] italic leading-snug text-ink md:text-[32px]">
                {a.belief}
              </p>
              <ButtonLink href="/about" variant="secondary" className="mt-10">
                The full story
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <Highlights />
        </Reveal>
      </div>
    </section>
  );
}
