import { ArrowLeft, ArrowUpRight, Check, Quote } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, visibleMetrics } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return site.caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = site.caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: cs.client,
    description: `${cs.summary} ${cs.industry}, ${cs.location}.`,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: { title: `${cs.client} · Geter Mayi`, description: cs.summary },
  };
}

function Chapter({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-14 md:grid-cols-12 md:py-20">
      <div className="md:col-span-4">
        <p className="font-serif text-[40px] italic leading-none text-ink/25">{n}</p>
        <h2 className="text-h3 mt-4 md:text-[32px]">{title}</h2>
      </div>
      <div className="text-lead space-y-5 text-muted md:col-span-8">{children}</div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = site.caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const cs = site.caseStudies[index];
  const next = site.caseStudies[(index + 1) % site.caseStudies.length];
  const metrics = visibleMetrics(cs);
  const showTestimonial = cs.testimonial && (!cs.testimonial.placeholder || process.env.NODE_ENV !== "production");

  return (
    <article>
      <header className="pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+64px)]">
        <div className="container-x">
          <Link href="/work" className="link-underline inline-flex min-h-11 items-center gap-2 text-[15px] text-muted hover:text-ink">
            <ArrowLeft size={16} aria-hidden="true" /> All work
          </Link>
          <h1 className="text-display title-in mt-8 max-w-5xl" style={{ animationDelay: "var(--intro-delay)" }}>{cs.client}</h1>
          <p className="text-lead fade-up-in mt-6 max-w-2xl text-muted" style={{ animationDelay: "calc(var(--intro-delay) + 0.15s)" }}>
            {cs.summary}
          </p>
          <dl className="fade-up-in mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4" style={{ animationDelay: "calc(var(--intro-delay) + 0.25s)" }}>
            {[
              ["Industry", cs.industry],
              ["Location", cs.location],
              ["Year", cs.year],
              ["What I did", cs.services.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow text-muted">{k}</dt>
                <dd className="mt-2 text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-x mt-12 md:mt-16">
          <Parallax className="aspect-[16/11] rounded-[28px] md:aspect-[21/9]" strength={50}>
            <MediaFrame src={cs.image} alt={`${cs.client} cover`} tint={cs.accent} priority className="h-full w-full" sizes="(min-width: 1280px) 1280px, 100vw" />
          </Parallax>
        </div>
      </header>

      <div className="container-x mt-10 md:mt-16">
        <Chapter n="01" title="Where things were">
          {cs.context.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Chapter>
        <Chapter n="02" title="How I thought about it">
          {cs.approach.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Chapter>
        <Chapter n="03" title="What we built">
          <ul className="space-y-4">
            {cs.work.map((t) => (
              <li key={t} className="flex gap-4">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </Chapter>
        <Chapter n="04" title="What's different now">
          <ul className="space-y-4">
            {cs.outcomes.map((t) => (
              <li key={t} className="flex gap-4 text-ink">
                <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E8F7EE] text-[#15803D]">
                  <Check size={14} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          {metrics.length > 0 && (
            <dl className="mt-10 grid gap-4 sm:grid-cols-2">
              {metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse rounded-2xl border border-line bg-surface p-6">
                  <dt className="mt-2 text-[15px] text-muted">{m.label}</dt>
                  <dd className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Chapter>

        <Reveal className="border-t border-line py-14 md:py-20">
          <ul className="grid gap-4 md:grid-cols-3">
            {cs.gallery.map((g, i) => (
              <li key={i} className={i === 1 ? "md:translate-y-10" : ""}>
                <figure>
                  <Tilt className="overflow-hidden rounded-[22px]" max={5}>
                    <MediaFrame src={g.image} alt={g.caption} tint={cs.accent} className="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
                  </Tilt>
                  <figcaption className="mt-3 text-[14px] text-muted">{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Reveal>

        {showTestimonial && cs.testimonial && (
          <Reveal className="border-t border-line py-14 md:py-20">
            <figure className="mx-auto max-w-3xl text-center">
              <Quote size={32} className="mx-auto text-ink/20" aria-hidden="true" />
              <blockquote className="mt-6 font-serif text-[28px] italic leading-snug md:text-[40px]">“{cs.testimonial.quote}”</blockquote>
              <figcaption className="mt-6 text-muted">
                <span className="font-medium text-ink">{cs.testimonial.name}</span> · {cs.testimonial.role}
              </figcaption>
            </figure>
          </Reveal>
        )}
      </div>

      {next.slug !== cs.slug && (
        <Link href={`/work/${next.slug}`} className="group block border-t border-line">
          <div className="container-x flex flex-col gap-6 py-16 md:flex-row md:items-end md:justify-between md:py-24">
            <div>
              <p className="eyebrow text-muted">Next project</p>
              <p className="mt-4 font-display text-[40px] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 group-hover:text-accent md:text-[80px]">
                {next.client}
              </p>
            </div>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 md:h-20 md:w-20">
              <ArrowUpRight size={26} aria-hidden="true" />
            </span>
          </div>
        </Link>
      )}
    </article>
  );
}
