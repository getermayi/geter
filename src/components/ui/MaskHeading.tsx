import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/**
 * Section heading whose lines slide up from behind a mask when scrolled into view.
 * Pass lines as an array; wrap words to italicise in *asterisks*.
 */
export function MaskHeading({
  lines,
  as: Tag = "h2",
  id,
  className,
  eyebrow,
  dark,
}: {
  lines: string[];
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  eyebrow?: string;
  dark?: boolean;
}) {
  return (
    <Reveal trigger>
      {eyebrow && (
        <p className={cn("eyebrow mb-6 flex items-center gap-3", dark ? "text-white/60" : "text-muted")}>
          <span className={cn("h-px w-8", dark ? "bg-white/30" : "bg-ink/25")} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn(Tag === "h1" ? "text-display" : "text-h2", className)}>
        {lines.map((line, i) => (
          <span key={i} className="mask-line">
            <span style={{ "--i": i } as CSSProperties}>
              {line.split(/(\*[^*]+\*)/).map((part, j) =>
                part.startsWith("*") ? (
                  <span key={j} className="serif-em">
                    {part.slice(1, -1)}
                  </span>
                ) : (
                  part
                ),
              )}
            </span>
          </span>
        ))}
      </Tag>
    </Reveal>
  );
}
