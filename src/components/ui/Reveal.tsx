"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = { children: ReactNode; className?: string; delay?: number; as?: "div" | "li"; trigger?: boolean; id?: string };

// One shared observer for every Reveal on the page (cheap, no animation library).
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          observer?.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -80px 0px" },
  );
  return observer;
}

/**
 * Fades content up (y 24 → 0, 0.6s, ease [0.22,1,0.36,1]) once when it scrolls into view.
 * Opacity-only under prefers-reduced-motion (see .reveal in globals.css).
 */
/** `trigger` only marks the element as in-view (.is-in) without fading it, for children that animate themselves. */
export function Reveal({ children, className, delay = 0, as = "div", trigger = false, id }: Props) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const Tag = as;
  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag ref={ref} id={id} className={cn(trigger ? "reveal-trigger" : "reveal", className)} style={style}>
      {children}
    </Tag>
  );
}
