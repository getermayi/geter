import Link from "next/link";
import { site } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden pt-[var(--nav-h)]">
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/[0.1] [mask-image:radial-gradient(closest-side,#000,transparent)]" />
      <div className="container-x py-24 text-center">
        <p className="font-serif text-[120px] italic leading-none text-accent md:text-[200px]">404</p>
        <h1 className="text-h2 mx-auto mt-6 max-w-2xl">{site.pages.notFound.title}</h1>
        <p className="text-lead mx-auto mt-4 max-w-xl text-muted">{site.pages.notFound.sub}</p>
        <Link href="/" className={buttonClass("primary", "mt-10")}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
