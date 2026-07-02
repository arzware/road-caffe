import { OFFERS } from "@/data/offers";
import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

export default function Offers() {
  return (
    <section id="offers" className="relative py-24 md:py-36 bg-[var(--color-espresso-900)]/40" aria-label="Offers and promotions">
      <div className="container-road">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
              Offers
            </p>
            <TextReveal
              as="h2"
              text="A reason to stop by this week."
              className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] text-balance"
            />
          </div>
          <Button href="https://wa.me/96100000000" variant="secondary" external>
            Ask About Offers
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {OFFERS.map((offer, i) => (
            <SectionReveal key={offer.id} delay={i * 0.08}>
              <div
                className={`h-full rounded-2xl border p-7 transition-colors ${
                  offer.highlight
                    ? "border-[var(--color-caramel-400)]/60 bg-[var(--color-caramel-400)]/[0.06]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display italic text-2xl text-[var(--color-cream-50)]">
                    {offer.title}
                  </h3>
                  {offer.highlight && (
                    <span className="shrink-0 text-[0.65rem] tracking-[0.15em] uppercase bg-[var(--color-caramel-400)] text-[var(--color-ink)] rounded-full px-2.5 py-1">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-[var(--color-cream-100)]/70 leading-relaxed">
                  {offer.description}
                </p>
                <p className="mt-4 text-xs tracking-[0.15em] uppercase text-[var(--color-cream-100)]/45">
                  {offer.meta}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
