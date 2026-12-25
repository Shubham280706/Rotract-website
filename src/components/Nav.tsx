"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnetic } from "./Magnetic";
import { flagshipEvent } from "@/content/flagship";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#team", label: "Team" },
  { href: "/#join", label: "Join" },
];

export function Nav({ dark = false }: { dark?: boolean } = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const onDark = dark && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-md border-b border-neutral shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav
        className={`shell relative flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-16 md:h-20" : "h-20 md:h-24"
        }`}
      >
        <Link href="/" className="flex items-center group h-full relative z-10 py-2">
          <img 
            src="/logo.png?v=2" 
            alt="Rotaract District 3060 Logo" 
            className={`w-auto object-contain pointer-events-none transition-all duration-300 group-hover:scale-105 ${
              scrolled
                ? "h-12 md:h-14 lg:h-16"
                : "h-14 md:h-16 lg:h-20"
            } ${onDark ? "brightness-0 invert opacity-95" : ""}`}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement?.insertAdjacentHTML(
                'beforeend', 
                `<span class="display text-lg md:text-xl font-bold text-ink">Rotaract District 3060</span>`
              );
            }}
          />
        </Link>

        <ul className="absolute left-1/2 -translate-x-1/2 hidden items-center gap-5 lg:gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`mono-label whitespace-nowrap font-semibold text-xs tracking-wider transition-colors ${
                  onDark
                    ? "text-white/90 hover:text-gold-light"
                    : "text-ink hover:text-azure"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={`/${flagshipEvent.slug}`}
              className={`mono-label inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wider transition-colors ${
                onDark
                  ? "border-gold-light/45 bg-white/10 text-gold-light hover:bg-gold-light hover:text-midnight"
                  : "border-royal/25 bg-royal-050 text-royal hover:border-royal hover:bg-royal hover:text-paper"
              }`}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                    onDark ? "bg-gold-light" : "bg-royal"
                  }`}
                />
                <span
                  className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                    onDark ? "bg-gold-light" : "bg-royal"
                  }`}
                />
              </span>
              SOB {flagshipEvent.edition}
            </Link>
          </li>
        </ul>

        {/* Desktop Join Button (Hidden on Mobile) */}
        <div className="hidden md:inline-flex items-center">
          <Magnetic>
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLScdyBV2EqcsHkYlLOlOwfYR2KWfpKIBa55HtzIEPlZLkQj21g/viewform?fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacXMrhXijSbwLbI4RNaACF0QJnGVH2bw0ADAn22m3bXIkkV4YhAG_7UHxr0Rg_aem_SO--CmroTYft_2yJddrSwg" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-6 py-2.5 text-sm"
            >
              Join us
            </a>
          </Magnetic>
        </div>

        {/* Mobile Menu Button with Animated Icon Morphing */}
        <button
          className="md:hidden flex items-center justify-center p-2 text-ink rounded-full active:scale-95 transition-transform"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <motion.div
            key={open ? "close" : "menu"}
            initial={{ rotate: open ? -90 : 90, opacity: 0, scale: 0.8 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: open ? 90 : -90, opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {open ? (
              <X className={`h-6 w-6 ${onDark ? "text-gold-light" : "text-royal"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${onDark ? "text-white" : "text-ink"}`} />
            )}
          </motion.div>
        </button>
      </nav>

      {/* Animated Mobile Drawer Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-neutral/60 bg-paper/98 backdrop-blur-xl md:hidden shadow-lg"
          >
            <motion.ul
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: {
                  transition: { staggerChildren: 0.06, delayChildren: 0.05 }
                },
                closed: {
                  transition: { staggerChildren: 0.04, staggerDirection: -1 }
                }
              }}
              className="shell flex flex-col py-5 gap-1"
            >
              {links.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    open: { opacity: 1, y: 0 },
                    closed: { opacity: 0, y: -10 }
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-lg font-semibold text-ink hover:text-royal transition-colors"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: -10 }
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Link
                  href={`/${flagshipEvent.slug}`}
                  onClick={() => setOpen(false)}
                  className="my-1 flex items-center justify-between rounded-[4px] border border-royal/20 bg-royal-050 px-4 py-3 text-base font-semibold text-royal transition-colors hover:bg-royal hover:text-paper"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-royal animate-pulse" />
                    {flagshipEvent.fullName}
                  </span>
                  <span className="mono-label text-[10px] tracking-widest opacity-80">
                    {flagshipEvent.dateShort}
                  </span>
                </Link>
              </motion.li>
              <motion.li
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: -10 }
                }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="pt-3"
              >
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScdyBV2EqcsHkYlLOlOwfYR2KWfpKIBa55HtzIEPlZLkQj21g/viewform?fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacXMrhXijSbwLbI4RNaACF0QJnGVH2bw0ADAn22m3bXIkkV4YhAG_7UHxr0Rg_aem_SO--CmroTYft_2yJddrSwg"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full justify-center text-center rounded-full py-3 shadow-md"
                >
                  Join us
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
