"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Wrapper for a CSS 3D object.
 * - The object is only mounted when it comes near the screen (keeps the first load light).
 * - Its animations only run while it is visible (.is-playing), which keeps scrolling smooth.
 */
export function Scene({
  children,
  className,
  style,
  active = true,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  active?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMounted(true);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    const visible = new IntersectionObserver(([e]) => el.classList.toggle("is-playing", e.isIntersecting), { rootMargin: "80px" });
    near.observe(el);
    visible.observe(el);
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={cn("scene3d", className)} style={style} data-active={active}>
      {mounted && <div className="scene3d-in grid h-full w-full place-items-center">{children}</div>}
    </div>
  );
}
