import { visibleTestimonials } from "@/content/site";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Approach } from "@/components/sections/Approach";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { TestimonialsLazy } from "@/components/sections/TestimonialsLazy";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Approach />
      <AboutPreview />
      <TestimonialsLazy items={visibleTestimonials()} />
    </>
  );
}
