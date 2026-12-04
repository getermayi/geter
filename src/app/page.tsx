import { visibleTestimonials } from "@/content/site";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Approach } from "@/components/sections/Approach";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Hello } from "@/components/sections/Hello";
import { TestimonialsLazy } from "@/components/sections/TestimonialsLazy";
import { Toolkit } from "@/components/sections/Toolkit";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Hello />
      <Services />
      <Toolkit />
      <Approach />
      <AboutPreview />
      <TestimonialsLazy items={visibleTestimonials()} />
      <FAQ />
    </>
  );
}
