import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Renders a real image (next/image) when `src` is set, otherwise a branded
 * placeholder (tinted gradient + subtle weave texture + label). Set images in site.ts.
 */
export function MediaFrame({
  src,
  alt,
  label,
  tint = "#2F5BFF",
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
}: {
  src?: string;
  alt: string;
  label?: string;
  tint?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-ink", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0"
          style={{ background: `radial-gradient(120% 90% at 20% 10%, ${tint} 0%, #0A0F1C 78%)` }}
        >
          <div className="weave-bg absolute inset-0 opacity-[0.07]" />
          {label && (
            <span className="absolute bottom-4 left-4 right-4 font-display text-lg font-semibold leading-tight text-white/90">
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
