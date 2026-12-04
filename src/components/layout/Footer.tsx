import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { site, telHref, whatsappHref } from "@/content/site";
import { isTodo } from "@/lib/utils";
import { DotWave } from "@/components/ui/DotWave";
import { EmailCopy } from "@/components/ui/EmailCopy";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

/** Dark footer: the one place with all the ways to reach me. */
export function Footer() {
  const channels = [
    { label: "WhatsApp", value: "Chat with me", href: whatsappHref(), Icon: WhatsAppIcon, external: true },
    { label: "Call", value: site.phone, href: telHref, Icon: Phone, external: false },
    { label: "Instagram", value: site.instagramHandle, href: site.instagram, Icon: InstagramIcon, external: true },
    ...(isTodo(site.linkedin) ? [] : [{ label: "LinkedIn", value: "Connect", href: site.linkedin, Icon: LinkedInIcon, external: true }]),
  ];

  return (
    <footer id="site-footer" className="relative overflow-hidden bg-dark text-white">
      <div aria-hidden="true" className="weave-bg pointer-events-none absolute inset-0 opacity-[0.03]" />
      <div aria-hidden="true" className="animate-blob pointer-events-none absolute -bottom-60 left-1/4 h-[560px] w-[760px] rounded-full bg-accent/25 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
      <DotWave className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] w-full opacity-60 [mask-image:linear-gradient(to_bottom,transparent,#000_35%)]" />

      <div className="container-x relative pb-10 pt-24 md:pt-32">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-white/60">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {site.availability}
          </p>
          <h2 className="mt-8 font-display text-[44px] font-semibold leading-[1] tracking-[-0.04em] sm:text-[64px] md:text-[96px] lg:text-[120px]">
            {site.footer.title}
            <br />
            <span className="serif-em text-[#9DB1FF]">{site.footer.titleEm}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 md:mt-20">
          <EmailCopy />
        </Reveal>

        <Reveal delay={0.15}>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full min-h-[120px] flex-col justify-between bg-dark p-6 transition-colors duration-500 hover:bg-[#141826]"
                >
                  <span className="flex items-center justify-between text-white/60">
                    <span className="flex items-center gap-2.5 text-[14px]">
                      <Icon size={18} aria-hidden="true" /> {label}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </span>
                  <span className="mt-6 font-display text-lg font-semibold">{value}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-[14px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {site.name} · {site.locationShort}
          </p>
          <a href="#main" className="link-underline inline-flex min-h-11 items-center gap-2 hover:text-white md:order-last">
            Back to top <span aria-hidden="true">↑</span>
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline inline-flex min-h-11 items-center hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
