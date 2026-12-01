import { site } from "@/content/site";
import { Accordion } from "@/components/ui/Accordion";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ() {
  return (
    <section aria-labelledby="faq-title" className="section-y border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <MaskHeading id="faq-title" eyebrow={site.faqHeading.eyebrow} lines={site.faqHeading.lines} />
        </div>
        <Reveal className="lg:col-span-7">
          <Accordion items={site.faqs} />
        </Reveal>
      </div>
    </section>
  );
}
