import { TRUST_POINTS } from "@/data/misc";
import SectionReveal from "@/components/ui/SectionReveal";

export default function TrustBar() {
  return (
    <section aria-label="Why visit Road Cafe" className="relative py-14 md:py-20 border-y border-white/5">
      <div className="container-road">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {TRUST_POINTS.map((point, i) => (
            <SectionReveal key={point.title} delay={i * 0.08}>
              <div className="border-l border-[var(--color-caramel-400)]/40 pl-4">
                <h3 className="font-display text-lg text-[var(--color-cream-50)]">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-cream-100)]/60">{point.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
