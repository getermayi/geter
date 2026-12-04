import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tilt } from "@/components/ui/Tilt";

// Where each floating chip sits on the card (kept inside the card on every screen size).
const spots = [
  "left-5 top-6",
  "right-5 top-[22%]",
  "left-5 top-[40%]",
  "right-5 top-[56%]",
  "left-8 top-[71%]",
];

/**
 * Portrait card that tilts in 3D. Skill chips float on raised layers above it,
 * so they shift in depth as the card tilts, plus a slow rotating ring behind.
 */
export function AboutPortrait({ priority }: { priority?: boolean }) {
  const chips = site.about.orbit.slice(0, spots.length);
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div aria-hidden="true" className="about-halo pointer-events-none absolute -inset-6 rounded-full" />
      <Tilt className="relative rounded-[32px] shadow-[0_50px_90px_-50px_rgba(11,13,18,.6)]" max={8}>
        <MediaFrame
          src={site.portrait}
          alt={`Portrait of ${site.name}`}
          className="aspect-[4/5] w-full overflow-hidden rounded-[32px]"
          sizes="(min-width: 1024px) 40vw, 90vw"
          priority={priority}
        />
        {!site.portrait && (
          <span className="pointer-events-none absolute inset-0 grid place-items-center font-serif text-[140px] italic text-white/85" style={{ transform: "translateZ(20px)" }}>
            G
          </span>
        )}
        {chips.map((chip, i) => (
          <div key={chip} aria-hidden="true" className={`pointer-events-none absolute ${spots[i]}`} style={{ transform: `translateZ(${50 + (i % 3) * 18}px)` }}>
            <span
              className="float-y inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-[0_14px_30px_-14px_rgba(11,13,18,.55)]"
              style={{ animationDelay: `${i * -1.4}s` } as CSSProperties}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {chip}
            </span>
          </div>
        ))}
        <div className="tilt-layer pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3 text-[13px] text-ink">
          <span className="font-semibold">{site.name}</span>
          <span className="flex items-center gap-1.5 text-muted">
            <span className="relative flex h-2 w-2">
              <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Building
          </span>
        </div>
      </Tilt>
    </div>
  );
}
