"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a,button")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = panelRef.current.querySelectorAll<HTMLElement>("a,button");
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-bg md:hidden"
          initial={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: reduce ? 0 : "100%", opacity: reduce ? 0 : 1 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="container-x flex h-[var(--nav-h)] shrink-0 items-center justify-between">
            <span className="font-display text-[18px] font-semibold tracking-[-0.03em]">
              Geter Mayi<span className="text-accent">.</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-xl hover:bg-black/5"
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-between overflow-y-auto pb-8 pt-6">
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              className="space-y-1"
            >
              {[{ label: "Home", href: "/" }, ...site.nav].map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: reduce ? 0 : 24 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-16 items-center font-display text-[44px] font-semibold tracking-[-0.04em]",
                        active ? "text-accent" : "text-ink",
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
            <div className="mt-10">
              <ButtonLink href="/contact" className="w-full" onClick={onClose}>
                Say hello
              </ButtonLink>
              <p className="mt-6 text-center text-[14px] text-muted">{site.locationShort}</p>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
