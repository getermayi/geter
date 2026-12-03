"use client";

import { useEffect, useRef } from "react";

/**
 * A soft ring that trails the mouse and grows over links and buttons.
 * The normal cursor stays visible. Hidden on touch devices and under reduced motion (CSS).
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0, running = false;

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      el.classList.add("is-visible");
      const t = e.target as Element | null;
      el.classList.toggle("is-hover", !!t?.closest("a, button, [role=button], label, select, input, textarea"));
      el.classList.toggle("is-dark", !!t?.closest(".bg-dark, footer"));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => el.classList.remove("is-visible");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor-ring" aria-hidden="true" />;
}
