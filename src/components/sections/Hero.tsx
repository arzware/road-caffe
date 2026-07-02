"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ROAD_CAFE_NAME } from "@/lib/site-config";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-end pb-16 md:pb-24 pt-32"
      aria-label="Road Cafe — hero introduction"
    >
      {/* cinematic dark base + faint image atmosphere, sits below the 3D layer */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.35]"
          style={{ backgroundImage: "url(/images/hero-bg.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-espresso-950)]/40 via-[var(--color-espresso-950)]/70 to-[var(--color-espresso-950)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[var(--color-espresso-950)]/50" />
      </div>

      <div className="container-road relative z-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs md:text-sm tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-5"
        >
          {ROAD_CAFE_NAME} · Coffee &amp; Ambience
        </motion.p>

        <div className="line-mask">
          <motion.h1
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display italic text-[13vw] leading-[0.95] md:text-[6.2vw] max-w-4xl text-[var(--color-cream-50)] text-balance"
          >
            The Road Leads Here
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-md text-base md:text-lg text-[var(--color-cream-100)]/80 text-balance"
        >
          A warm stop between destinations — signature coffee, low light, and a
          room built for staying a while.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Button href="#location" variant="primary">
            Visit Road Cafe
          </Button>
          <Button href="#menu" variant="secondary">
            Explore Menu
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.9 }}
          className="mt-8 text-xs tracking-[0.2em] uppercase text-[var(--color-cream-100)]/50"
        >
          Fresh coffee · Warm ambience · Crafted daily
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.1 }}
        className="absolute bottom-6 right-6 md:right-10 z-20 hidden sm:flex flex-col items-center gap-3 text-[var(--color-cream-100)]/60"
      >
        <span className="text-[0.65rem] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-[var(--color-caramel-400)] to-transparent" />
      </motion.div>
    </section>
  );
}
