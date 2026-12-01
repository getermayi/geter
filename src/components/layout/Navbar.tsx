"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { buttonClass } from "@/components/ui/Button";

// The Framer-Motion-powered menu is only downloaded when first needed.
const MobileMenu = dynamic(() => import("./MobileMenu").then((m) => m.MobileMenu), { ssr: false });

export function Wordmark() {
  return (
    <span className="font-display text-[18px] font-semibold tracking-[-0.03em]">
      Geter Mayi<span className="text-accent">.</span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        const delta = y - lastY.current;
        if (Math.abs(delta) > 6) setHidden(delta > 0 && y > 240);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "border-b border-ink/[0.06] bg-[#f6f5f1]/75 backdrop-blur-xl" : "border-b border-transparent",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <nav aria-label="Main" className="container-x flex h-full items-center justify-between gap-6">
          <Link href="/" className="flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <div className="flex items-center gap-1 md:gap-2">
            <ul className="hidden items-center md:flex">
              {site.nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-flex min-h-11 items-center px-4 text-[15px] transition-colors",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute inset-x-4 bottom-2 h-px origin-left bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="hidden md:ml-3 md:block">
              <Link href="/contact" className={buttonClass("primary", "!h-11 !px-5 !text-[14px]")}>
                Say hello
              </Link>
            </div>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-black/5 md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onPointerEnter={() => setMenuLoaded(true)}
              onClick={() => {
                setMenuLoaded(true);
                setMenuOpen(true);
              }}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>
      {menuLoaded && <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />}
    </>
  );
}
