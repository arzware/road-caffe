import { SIGNATURE_DRINKS } from "@/data/signature-drinks";
import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

export default function SignatureDrinks() {
  return (
    <section className="relative py-24 md:py-36 bg-[var(--color-espresso-900)]/40" aria-label="Signature drinks">
      <div className="container-road">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
            Signature Drinks
          </p>
          <TextReveal
            as="h2"
            text="Only found on this road."
            className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] text-balance"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SIGNATURE_DRINKS.map((drink, i) => (
            <SectionReveal key={drink.id} delay={i * 0.08}>
              <div className="group relative h-full rounded-2xl border border-white/10 hover:border-[var(--color-caramel-400)]/50 p-7 flex flex-col transition-colors bg-gradient-to-b from-white/[0.03] to-transparent">
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl opacity-70"
                  style={{ background: drink.accent }}
                  aria-hidden="true"
                />
                {drink.badge && (
                  <span className="self-start mb-4 text-[0.65rem] tracking-[0.15em] uppercase border border-[var(--color-caramel-400)]/40 text-[var(--color-caramel-400)] rounded-full px-2.5 py-1">
                    {drink.badge}
                  </span>
                )}
                <h3 className="font-display italic text-2xl text-[var(--color-cream-50)]">
                  {drink.name}
                </h3>
                <p className="mt-3 text-sm text-[var(--color-cream-100)]/70 leading-relaxed flex-1">
                  {drink.description}
                </p>
                <p className="mt-4 text-xs tracking-wide text-[var(--color-cream-100)]/45">
                  {drink.notes}
                </p>
                <div className="mt-6">
                  <Button href="#location" variant="ghost" className="!px-0 text-sm">
                    Try it at Road Cafe
                  </Button>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
