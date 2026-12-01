"use client";

import dynamic from "next/dynamic";
import type { Testimonial } from "@/content/site";

// The carousel (Framer Motion drag) lives in its own chunk and is only
// downloaded when there are real testimonials to show.
const Testimonials = dynamic(() => import("./Testimonials").then((m) => m.Testimonials));

export function TestimonialsLazy({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return <Testimonials items={items} />;
}
