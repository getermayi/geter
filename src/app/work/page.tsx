import type { Metadata } from "next";
import { site } from "@/content/site";
import { WorkCard } from "@/components/sections/WorkCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Geter Mayi with local businesses in Itanagar and Arunachal Pradesh: brand, content, websites, booking and automation.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow={site.pages.work.eyebrow} title={site.pages.work.title} sub={site.pages.work.sub} />
      <section aria-label="Projects" className="pb-[88px] md:pb-[140px]">
        <div className="container-x">
          <ul className="grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-10">
            {site.caseStudies.map((cs, i) => (
              <Reveal as="li" key={cs.slug} delay={i * 0.12} className={i % 2 === 1 ? "md:mt-24" : ""}>
                <WorkCard cs={cs} index={i} headingLevel="h2" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
