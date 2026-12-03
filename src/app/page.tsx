import { visibleTestimonials } from "@/content/site";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Approach } from "@/components/sections/Approach";
import { Capabilities } from "@/components/sections/Capabilities";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Services } from "@/components/sections/Services";
import { Hello } from "@/components/sections/Hello";
import { TestimonialsLazy } from "@/components/sections/TestimonialsLazy";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Hello />
      <Services />
      <SelectedWork />
      <Capabilities />
      <Approach />
      <AboutPreview />
      <TestimonialsLazy items={visibleTestimonials()} />
      <FAQ />
    </>
  );
}
