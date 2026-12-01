import { site } from "@/content/site";
import { ScrollText } from "@/components/ui/ScrollText";

export function Statement() {
  return (
    <section aria-label="Introduction" className="section-y">
      <div className="container-x">
        <p className="eyebrow mb-8 flex items-center gap-3 text-muted">
          <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
          {site.statementEyebrow}
        </p>
        <ScrollText
          text={site.statement}
          className="max-w-5xl font-display text-[28px] font-semibold leading-[1.22] tracking-[-0.025em] md:text-[44px] lg:text-[52px]"
        />
      </div>
    </section>
  );
}
