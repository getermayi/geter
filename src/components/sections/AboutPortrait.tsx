import { site } from "@/content/site";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tilt } from "@/components/ui/Tilt";

/**
 * Portrait card that tilts in 3D, with a raised name tag and a slow rotating ring behind.
 */
export function AboutPortrait({ priority }: { priority?: boolean }) {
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
