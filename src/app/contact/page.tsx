import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { Accordion } from "@/components/ui/Accordion";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Geter Mayi about your business. Based in Itanagar, Arunachal Pradesh, working with businesses across India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <section className="relative overflow-hidden pb-24 pt-[calc(var(--nav-h)+64px)] md:pb-32 md:pt-[calc(var(--nav-h)+112px)]">
        <div
          aria-hidden="true"
          className="animate-blob pointer-events-none absolute -left-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-accent/[0.08] [mask-image:radial-gradient(closest-side,#000,transparent)]"
        />
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="eyebrow fade-up-in flex items-center gap-3 text-muted" style={{ animationDelay: "var(--intro-delay)" }}>
              <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
              {c.eyebrow}
            </p>
            <h1 className="text-display title-in mt-8" style={{ animationDelay: "var(--intro-delay)" }}>
              Let&apos;s <span className="serif-em text-accent">talk</span>.
            </h1>
            <p className="text-lead fade-up-in mt-8 max-w-md text-muted" style={{ animationDelay: "calc(var(--intro-delay) + 0.15s)" }}>
              {c.sub}
            </p>
            <div className="fade-up-in mt-12 border-t border-line pt-8" style={{ animationDelay: "calc(var(--intro-delay) + 0.25s)" }}>
              <h2 className="text-h3">{c.formTitle}</h2>
              <p className="mt-3 max-w-sm text-muted">{c.formSub}</p>
              <p className="mt-8 text-[14px] text-muted">Prefer email or WhatsApp? Everything&apos;s just below.</p>
            </div>
          </div>
          <Reveal id="contact-form" className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <MaskHeading id="faq-title" eyebrow={site.faqHeading.eyebrow} lines={site.faqHeading.lines} />
          </div>
          <Reveal className="lg:col-span-7">
            <Accordion items={site.faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
