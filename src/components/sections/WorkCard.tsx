import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CaseStudy } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Parallax } from "@/components/ui/Parallax";
import { Tilt } from "@/components/ui/Tilt";

/** Large project card: 3D tilt + spotlight on hover, parallax cover image. */
export function WorkCard({ cs, index, headingLevel = "h3" }: { cs: CaseStudy; index: number; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group">
      <Link href={`/work/${cs.slug}`} className="block rounded-[28px] focus-visible:outline-offset-4">
        <Tilt className="overflow-hidden rounded-[28px]" max={5}>
          <Parallax className="aspect-[4/3] rounded-[28px] md:aspect-[16/11]" strength={36}>
            <MediaFrame src={cs.image} alt={`${cs.client} project`} tint={cs.accent} className="h-full w-full" sizes="(min-width: 1024px) 640px, 100vw" />
          </Parallax>
          <div className="tilt-layer pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 md:inset-x-8 md:bottom-8">
            <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-medium text-ink backdrop-blur">
              {cs.industry} · {cs.location}
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45">
              <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </div>
          <span className="pointer-events-none absolute left-6 top-6 font-display text-sm font-semibold text-white/70 md:left-8 md:top-8">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Tilt>
        <div className="mt-6 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <H className="text-h3 md:text-[30px]">{cs.client}</H>
          <span className="shrink-0 text-[14px] text-muted">{cs.year}</span>
        </div>
        <p className="mt-2 max-w-xl text-muted">{cs.summary}</p>
      </Link>
    </article>
  );
}
