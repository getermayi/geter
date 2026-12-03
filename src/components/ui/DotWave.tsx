"use client";

import { useEffect, useRef } from "react";

/**
 * A 3D field of dots rolling like a gentle sea, drawn on <canvas>.
 * Only animates while visible; a single still frame under reduced motion.
 */
export function DotWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLS = window.innerWidth < 768 ? 34 : 60;
    const ROWS = 22;
    let w = 0, h = 0, raf = 0, running = false;
    const start = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      const fov = 320;
      for (let r = 0; r < ROWS; r++) {
        const z = 40 + r * 22; // depth
        const scale = fov / (fov + z);
        for (let c = 0; c < COLS; c++) {
          const xw = (c - COLS / 2) * 26;
          const yw = Math.sin(c * 0.28 + t * 1.1) * 14 + Math.cos(r * 0.42 + t * 0.9) * 14;
          const sx = w / 2 + xw * scale * (w / 900);
          const sy = h * 0.25 + (yw + 120) * scale * (h / 260) + r * 2;
          if (sx < -4 || sx > w + 4) continue;
          const a = 0.08 + (1 - r / ROWS) * 0.45;
          const size = 1.6 * scale * 1.8;
          ctx.fillStyle = r % 7 === 3 && c % 9 === 4 ? `rgba(157,177,255,${a + 0.2})` : `rgba(255,255,255,${a})`;
          ctx.fillRect(sx, sy, size, size);
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? pause() : null);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
