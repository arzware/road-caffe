"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_CATEGORIES } from "@/data/menu";
import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

const TAG_STYLES: Record<string, string> = {
  Signature: "bg-[var(--color-caramel-400)]/15 text-[var(--color-caramel-400)] border-[var(--color-caramel-400)]/40",
  New: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  "Best Seller": "bg-[var(--color-bronze-500)]/15 text-[var(--color-gold-400)] border-[var(--color-bronze-500)]/40",
};

export default function Menu() {
  const [active, setActive] = useState(MENU_CATEGORIES[0].id);
  const category = MENU_CATEGORIES.find((c) => c.id === active) ?? MENU_CATEGORIES[0];

  return (
    <section id="menu" className="relative py-24 md:py-36" aria-label="Road Cafe menu">
      <div className="container-road">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
            The Menu
          </p>
          <TextReveal
            as="h2"
            text="Crafted daily, made to be savored."
            className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] text-balance"
          />
        </div>

        <SectionReveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex gap-2 overflow-x-auto scrollbar-none pb-2 mb-10 -mx-1 px-1"
          >
            {MENU_CATEGORIES.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                onClick={() => setActive(c.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm tracking-wide transition-colors border ${
                  active === c.id
                    ? "bg-[var(--color-cream-100)] text-[var(--color-ink)] border-[var(--color-cream-100)]"
                    : "border-white/15 text-[var(--color-cream-100)]/70 hover:border-[var(--color-caramel-400)]/60 hover:text-[var(--color-cream-50)]"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </SectionReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[var(--color-cream-100)]/50 mb-8 italic font-display text-lg">
              {category.subtitle}
            </p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative rounded-xl border border-white/10 hover:border-[var(--color-caramel-400)]/40 bg-white/[0.02] p-5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg text-[var(--color-cream-50)]">
                      {item.name}
                    </h3>
                    {item.price && (
                      <span className="shrink-0 text-sm text-[var(--color-caramel-400)] font-medium">
                        {item.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-[var(--color-cream-100)]/65 leading-relaxed">
                    {item.description}
                  </p>
                  {item.tag && (
                    <span
                      className={`inline-block mt-3 text-[0.65rem] tracking-[0.15em] uppercase border rounded-full px-2.5 py-1 ${TAG_STYLES[item.tag]}`}
                    >
                      {item.tag}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <SectionReveal delay={0.2} className="mt-14 flex justify-center">
          <Button href="#offers" variant="secondary">
            See Today&apos;s Offers
          </Button>
        </SectionReveal>
      </div>
    </section>
  );
}
