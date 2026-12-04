import { site } from "@/content/site";
import { MaskHeading } from "@/components/ui/MaskHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Approach() {
  const a = site.approach;
  return (
    <section aria-labelledby="approach-title" className="section-y relative overflow-hidden bg-dark text-white">
      <div aria-hidden="true" className="weave-bg pointer-events-none absolute inset-0 opacity-[0.03]" />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -right-40 -top-20 h-[520px] w-[520px] rounded-full bg-accent/25 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
      <div className="container-x relative">
        <MaskHeading id="approach-title" eyebrow={a.eyebrow} lines={a.titleLines} dark className="text-white" />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {a.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="group relative bg-dark p-8 transition-colors duration-500 hover:bg-[#12151d] md:p-10">
              <span className="font-display text-sm font-semibold text-white/40 transition-colors duration-500 group-hover:text-[#9DB1FF]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-16 font-display text-[30px] font-semibold tracking-[-0.03em] text-white md:text-[34px]">
                {step.title}
                <span className="text-[#9DB1FF]">.</span>
              </h3>
              <p className="mt-3 text-white/65">{step.body}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-[#9DB1FF] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 md:inset-x-10"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
