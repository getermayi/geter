import Link from "next/link";
import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCard } from "./WorkCard";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <MaskHeading id="work-title" eyebrow={site.pages.work.eyebrow} lines={[site.pages.work.heading]} />
          <Reveal>
            <p className="max-w-sm text-muted">{site.pages.work.sub}</p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-8 lg:gap-10">
          {site.caseStudies.map((cs, i) => (
            <Reveal as="li" key={cs.slug} delay={i * 0.12} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <WorkCard cs={cs} index={i} />
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-14 text-center md:mt-20">
          <Link href="/contact" className="link-underline text-[15px] font-medium">
            {site.pages.work.moreLink}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
