"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Buttery smooth wheel scrolling (Lenis).
 * - Loaded lazily on the first wheel/mouse/key interaction, so it never slows the first page load.
 * - Mouse/trackpad only: touch devices keep their native (already smooth) scrolling.
 * - Off entirely for people who prefer reduced motion.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    const events = ["wheel", "pointermove", "keydown"] as const;
    const start = async () => {
      events.forEach((e) => window.removeEventListener(e, start));
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;
      lenisRef.current = new LenisCtor({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: { offset: -80 },
        autoRaf: true,
      });
    };
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    return () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, start));
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page → start at the top (unless the URL points at a section).
  useEffect(() => {
    if (!window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
