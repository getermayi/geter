"use client";

import { useEffect, useRef } from "react";

/**
 * A 3D globe of dots drawn on a <canvas> (no 3D library, ~2 KB).
 * - Rotates slowly; leans toward the pointer.
 * - A few "nodes" glow and connect with arcs: a quiet nod to people and businesses connecting.
 * - Starts after the page is idle (keeps first paint fast), pauses off-screen / in background tabs,
 *   and renders a single still frame under prefers-reduced-motion.
 */
export function Orb({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
    const N = window.innerWidth < 640 || lowPower ? 520 : 900;
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }
    const nodeIdx = Array.from({ length: 16 }, (_, i) => Math.floor(((i * 0.61803 + 0.05) % 1) * N));
    // Link each node to its two nearest neighbours (short arcs that hug the globe).
    const links: [number, number][] = [];
    const dot = (a: number, b: number) => pts[a][0] * pts[b][0] + pts[a][1] * pts[b][1] + pts[a][2] * pts[b][2];
    for (const a of nodeIdx) {
      const near = nodeIdx.filter((b) => b !== a).sort((x, y) => dot(a, y) - dot(a, x)).slice(0, 2);
      for (const b of near) if (a < b && dot(a, b) > 0.2) links.push([a, b]);
    }

    const BUCKETS = 8;
    const buckets: number[][] = Array.from({ length: BUCKETS }, () => []);
    const bucketStyles = Array.from({ length: BUCKETS }, (_, b) => `rgba(11,13,18,${(0.08 + ((b + 0.5) / BUCKETS) * 0.55).toFixed(3)})`);
    let w = 0, h = 0, dpr = 1, raf = 0, running = false, visible = true;
    let rotY = 0.6, rotX = -0.25, targetX = -0.25, targetY = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (p: [number, number, number], R: number) => {
      const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = p[0] * cy - p[2] * sy;
      const z1 = p[0] * sy + p[2] * cy;
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      const persp = 2.6 / (2.6 - z2);
      return { x: w / 2 + x1 * R * persp, y: h / 2 + y2 * R * persp, z: z2, s: persp };
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.38;

      // soft halo
      const g = ctx.createRadialGradient(w / 2, h / 2, R * 0.2, w / 2, h / 2, R * 1.35);
      g.addColorStop(0, "rgba(47,91,255,0.10)");
      g.addColorStop(1, "rgba(47,91,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // dots, batched into depth buckets (one fill per bucket instead of one per dot)
      for (let b = 0; b < BUCKETS; b++) buckets[b].length = 0;
      for (let i = 0; i < N; i++) {
        const q = project(pts[i], R);
        const depth = (q.z + 1) / 2; // 0 back → 1 front
        buckets[Math.min(BUCKETS - 1, Math.floor(depth * BUCKETS))].push(q.x, q.y, (0.7 + depth * 1.3) * q.s);
      }
      for (let b = 0; b < BUCKETS; b++) {
        const arr = buckets[b];
        if (!arr.length) continue;
        ctx.fillStyle = bucketStyles[b];
        ctx.beginPath();
        for (let k = 0; k < arr.length; k += 3) {
          const sz = arr[k + 2];
          ctx.rect(arr[k] - sz / 2, arr[k + 1] - sz / 2, sz, sz);
        }
        ctx.fill();
      }

      // arcs between nodes (lifted off the surface)
      ctx.lineWidth = 1;
      for (const [a, b] of links) {
        const pa = pts[a], pb = pts[b];
        const mid: [number, number, number] = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2, (pa[2] + pb[2]) / 2];
        const len = Math.hypot(...mid) || 1;
        const lift = 1.12;
        const m: [number, number, number] = [(mid[0] / len) * lift, (mid[1] / len) * lift, (mid[2] / len) * lift];
        const A = project(pa, R), B = project(pb, R), M = project(m, R);
        const front = (A.z + B.z) / 2 > -0.2;
        ctx.strokeStyle = front ? "rgba(47,91,255,0.45)" : "rgba(47,91,255,0.10)";
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.quadraticCurveTo(M.x, M.y, B.x, B.y);
        ctx.stroke();
      }

      // glowing nodes
      nodeIdx.forEach((idx, k) => {
        const q = project(pts[idx], R);
        if (q.z < -0.1) return;
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + k);
        ctx.fillStyle = `rgba(47,91,255,${0.12 + pulse * 0.18})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 6 + pulse * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#2F5BFF";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const loop = (now: number) => {
      rotY += 0.0022 + targetY * 0.01;
      rotX += (targetX - rotX) * 0.04;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      targetY = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetX = -0.25 + (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    const onVis = () => (document.hidden ? pause() : play());
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) play();
      else pause();
    });
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw(performance.now());
    });

    // Begin once the browser is idle so the canvas never competes with first paint.
    const begin = () => {
      resize();
      draw(performance.now());
      canvas.style.opacity = "1";
      ro.observe(canvas);
      io.observe(canvas);
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", onVis);
      play();
    };
    // Begin a moment after the page has fully loaded, when the browser is idle.
    const hasIdle = typeof window.requestIdleCallback === "function";
    let idle = 0;
    let delay = 0;
    const schedule = () => {
      delay = window.setTimeout(() => {
        idle = hasIdle ? window.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 0);
      }, 1200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      pause();
      window.removeEventListener("load", schedule);
      window.clearTimeout(delay);
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ opacity: 0, transition: "opacity 1.2s cubic-bezier(0.22,1,0.36,1)" }}
    />
  );
}
