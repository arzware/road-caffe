import { BEST_SELLERS } from "@/data/best-sellers";
import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";

export default function BestSellers() {
  return (
    <section className="relative py-24 md:py-36" aria-label="Best sellers at Road Cafe">
      <div className="container-road">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
            Best Sellers
          </p>
          <TextReveal
            as="h2"
            text="What regulars order without looking at the menu."
            className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] text-balance"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BEST_SELLERS.map((item, i) => (
            <SectionReveal key={item.id} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 p-6 bg-white/[0.02]">
                <span className="text-[0.65rem] tracking-[0.15em] uppercase text-[var(--color-gold-400)]">
                  {item.label}
                </span>
                <h3 className="mt-3 font-display text-lg text-[var(--color-cream-50)]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-cream-100)]/65 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
