import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-36" aria-label="About Road Cafe">
      <div className="container-road grid md:grid-cols-12 gap-10 md:gap-6 items-center">
        <div className="md:col-span-7">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
            About Road Cafe
          </p>
          <TextReveal
            as="h2"
            text="Built for the pause between destinations."
            className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] leading-tight max-w-2xl text-balance"
          />
          <SectionReveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-[var(--color-cream-100)]/75 text-base md:text-lg leading-relaxed">
            <p>
              Road Cafe was built around a simple idea: everyone is going
              somewhere, and everyone needs a place to stop. Warm light, slow
              pours, and a room that doesn&apos;t rush you back out the door.
            </p>
            <p>
              Every cup is pulled to order, every pastry baked that morning,
              and every seat chosen for the kind of conversation — or quiet —
              you came in for. This is a place to arrive, not just pass through.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.2} className="mt-10 flex flex-wrap gap-10">
            <div>
              <p className="font-display text-3xl text-[var(--color-caramel-400)]">7AM–1AM</p>
              <p className="text-sm text-[var(--color-cream-100)]/60 mt-1">Open most days</p>
            </div>
            <div>
              <p className="font-display text-3xl text-[var(--color-caramel-400)]">100%</p>
              <p className="text-sm text-[var(--color-cream-100)]/60 mt-1">In-house roasted &amp; baked</p>
            </div>
          </SectionReveal>
        </div>

        <div className="md:col-span-5">
          <SectionReveal delay={0.15} className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-[var(--shadow-warm)]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url(/images/about-portrait.jpg)" }}
              role="img"
              aria-label="Warm interior of Road Cafe with soft golden lighting"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso-950)]/70 via-transparent to-transparent" />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
