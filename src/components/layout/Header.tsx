"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, ROAD_CAFE_NAME } from "@/lib/site-config";
import Button from "@/components/ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
        scrolled
          ? "bg-[var(--color-espresso-950)]/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-road flex items-center justify-between h-20">
        <Link href="#hero" className="flex items-center gap-2.5 group">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full border border-[var(--color-caramel-400)] flex items-center justify-center text-[var(--color-caramel-400)] text-xs font-display italic group-hover:bg-[var(--color-caramel-400)] group-hover:text-[var(--color-ink)] transition-colors"
          >
            R
          </span>
          <span className="font-display text-lg tracking-wide text-[var(--color-cream-50)]">
            {ROAD_CAFE_NAME}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-[var(--color-cream-100)]/80 hover:text-[var(--color-caramel-400)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#location" variant="primary" className="!px-6 !py-2.5 text-sm">
            Visit Us
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block h-px w-6 bg-[var(--color-cream-50)] transition-transform ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-[var(--color-cream-50)] transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-px w-6 bg-[var(--color-cream-50)] transition-transform ${
              open ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[var(--color-espresso-950)]/97 backdrop-blur-md border-b border-white/5 overflow-hidden"
          >
            <nav aria-label="Mobile" className="container-road flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-[var(--color-cream-100)] border-b border-white/5 last:border-none"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <Button href="#location" variant="primary" className="w-full">
                  Visit Us
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
