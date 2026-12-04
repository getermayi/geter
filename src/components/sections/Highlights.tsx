"use client";

import { ArrowLeft, ArrowRight, Bot, Layers, Rocket, Sparkles, TrendingUp, UtensilsCrossed } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = [Rocket, Bot, Layers, TrendingUp, Sparkles, UtensilsCrossed];

/** "What I bring": horizontal slides you can drag, swipe, or move with the arrows / arrow keys. */
export function Highlights({ dark }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const items = site.about.highlights;

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Mouse drag to scroll (touch already swipes natively).
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) { moved = true; el.classList.add("is-dragging"); }
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove("is-dragging");
      if (moved) {
        // Snap to the nearest card after a drag.
        const card = el.firstElementChild as HTMLElement | null;
        const w = card ? card.offsetWidth + 20 : 1;
        el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: "smooth" });
      }
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  const btn = cn(
    "grid h-12 w-12 place-items-center rounded-full border transition-[background-color,color,border-color,opacity] duration-300 disabled:opacity-30",
    dark ? "border-white/20 text-white hover:bg-white hover:text-ink" : "border-ink/15 text-ink hover:bg-ink hover:text-white",
  );

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <h3 className={cn("eyebrow flex items-center gap-3", dark ? "text-white/60" : "text-muted")}>
          <span className={cn("h-px w-8", dark ? "bg-white/30" : "bg-ink/25")} aria-hidden="true" />
          {site.about.highlightsTitle}
        </h3>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edges.start} aria-label="Previous">
            <ArrowLeft size={18} />
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edges.end} aria-label="Next">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="slides mt-8 cursor-grab"
        data-lenis-prevent
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={site.about.highlightsTitle}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
      >
        {items.map((h, i) => {
          const Icon = icons[i % icons.length];
          return (
            <article
              key={h.title}
              className={cn(
                "group relative flex min-h-[260px] w-[82%] flex-col justify-between overflow-hidden rounded-[28px] border p-7 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 sm:w-[46%] lg:w-[31.5%]",
                dark ? "border-white/10 bg-white/[0.04] text-white hover:border-white/25" : "border-line bg-surface hover:border-ink/20",
              )}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${items.length}`}
            >
              <div className="flex items-start justify-between">
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110", dark ? "bg-white text-ink" : "bg-ink text-white")}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className={cn("font-display text-[44px] font-semibold leading-none tracking-[-0.04em]", dark ? "text-white/10" : "text-ink/[0.07]")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-10">
                <p className="font-display text-[24px] font-semibold tracking-[-0.03em]">{h.title}</p>
                <p className={cn("mt-2 leading-relaxed", dark ? "text-white/65" : "text-muted")}>{h.body}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className={cn("mt-8 h-[2px] overflow-hidden rounded-full", dark ? "bg-white/10" : "bg-ink/10")} aria-hidden="true">
        <div className="h-full origin-left bg-accent transition-transform duration-300" style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
      </div>
    </div>
  );
}
