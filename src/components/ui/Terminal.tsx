"use client";

import { useEffect, useState } from "react";

/**
 * A terminal-style status line that types, pauses and deletes a list of commands.
 * Under reduced motion it simply shows the first line.
 */
export function Terminal({ lines, className }: { lines: string[]; className?: string }) {
  const [text, setText] = useState(lines[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let line = 0;
    let i = lines[0].length;
    let deleting = true;
    let t = 0;
    const tick = () => {
      const full = lines[line];
      if (deleting) {
        i -= 1;
        setText(full.slice(0, i));
        if (i <= 0) {
          deleting = false;
          line = (line + 1) % lines.length;
        }
        t = window.setTimeout(tick, 28);
      } else {
        const next = lines[line];
        i += 1;
        setText(next.slice(0, i));
        if (i >= next.length) {
          deleting = true;
          t = window.setTimeout(tick, 2200);
        } else t = window.setTimeout(tick, 45 + Math.random() * 40);
      }
    };
    t = window.setTimeout(tick, 4200); // let the intro and headline finish first
    return () => window.clearTimeout(t);
  }, [lines]);

  return (
    <p className={className} aria-label={`Status: ${lines[0]}`}>
      <span className="text-accent" aria-hidden="true">
        ❯
      </span>
      <span className="ml-2" aria-hidden="true">
        {text}
      </span>
      <span className="caret" aria-hidden="true" />
    </p>
  );
}
