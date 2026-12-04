"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Buttery smooth wheel scrolling (Lenis).
 * - Starts as soon as the page is idle after loading (or on the first interaction, whichever is first),
 *   so even the very first scroll is smooth without slowing the initial load.
 * - Mouse/trackpad only: touch devices keep their native (already smooth) scrolling.
 * - Off entirely for people who prefer reduced motion.
 * - Add `data-lenis-prevent` to any element that should scroll natively (e.g. sliders).
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    let started = false;
    let idleId = 0;
    const events = ["wheel", "pointermove", "keydown"] as const;

    const start = async () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, start));
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;
      lenisRef.current = new LenisCtor({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 1,
        anchors: { offset: -80 },
        autoRaf: true,
      });
    };

    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    const whenIdle = () => {
      idleId = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 800);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener("load", whenIdle);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      window.clearTimeout(idleId);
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
