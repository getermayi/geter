import type { ReactNode } from "react";

/** Infinite, slow CSS marquee. Pauses on hover; static under reduced motion. */
export function Marquee({ items, label }: { items: ReactNode[]; label: string }) {
  return (
    <div
      className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      aria-label={label}
      role="region"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <li key={i} className="shrink-0">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
