"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { site, type Testimonial } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MaskHeading } from "@/components/ui/MaskHeading";

/** Testimonial carousel: swipe on mobile, arrows/keys, auto-advance 6s, pauses on hover/focus. */
export function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      setIndex((i) => (i + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const t = window.setInterval(() => go(1), 6000);
    return () => window.clearInterval(t);
  }, [paused, reduce, go, count]);

  if (!count) return null;
  const t = items[index];

  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <div className="container-x">
        <MaskHeading id="testimonials-title" eyebrow={site.testimonialsHeading.eyebrow} lines={site.testimonialsHeading.lines} />
        <div
          className="relative mt-12 overflow-hidden rounded-3xl border border-line bg-surface md:mt-16"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
        >
          <div className="relative min-h-[320px] p-7 md:min-h-[300px] md:p-14" aria-live={paused ? "polite" : "off"}>
            <Quote size={40} className="text-accent/25" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: reduce ? 0 : dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : dir * -40 }}
                transition={{ duration: 0.45, ease: EASE }}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                className="mt-4 cursor-grab touch-pan-y active:cursor-grabbing"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
              >
                <blockquote className="max-w-3xl font-display text-[22px] font-semibold leading-[1.35] tracking-[-0.01em] md:text-[30px]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-accent-soft">
                    {t.image ? (
                      <Image src={t.image} alt="" fill sizes="48px" className="object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center font-display font-semibold text-accent">
                        {t.business.charAt(0)}
                      </span>
                    )}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-[14px] text-muted">{t.business}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          {count > 1 && (
            <div className="flex items-center justify-between border-t border-line px-5 py-4 md:px-14">
              <div className="flex gap-1" role="tablist" aria-label="Choose testimonial">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => {
                      setDir(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className="grid h-11 w-8 place-items-center"
                  >
                    <span className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-6 bg-accent" : "w-1.5 bg-line")} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
