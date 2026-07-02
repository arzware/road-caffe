import SectionReveal from "@/components/ui/SectionReveal";
import TextReveal from "@/components/ui/TextReveal";

const PANELS = [
  {
    image: "/images/atmosphere-1.jpg",
    title: "Evenings that slow down",
    text: "Low light, quiet conversation, and a room designed for staying past your first cup.",
  },
  {
    image: "/images/atmosphere-2.jpg",
    title: "Mornings, done right",
    text: "Sunlight through the window, the first pour of the day, a moment before the road starts.",
  },
  {
    image: "/images/atmosphere-3.jpg",
    title: "A minute to breathe",
    text: "Steam rising, no notifications, nowhere to be for the next fifteen minutes.",
  },
];

export default function Atmosphere() {
  return (
    <section className="relative py-24 md:py-36 bg-[var(--color-espresso-900)]/40" aria-label="The Road Cafe atmosphere">
      <div className="container-road">
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--color-caramel-400)] mb-4">
            The Experience
          </p>
          <TextReveal
            as="h2"
            text="This isn't just a menu. It's a feeling."
            className="font-display italic text-4xl md:text-5xl text-[var(--color-cream-50)] text-balance"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {PANELS.map((panel, i) => (
            <SectionReveal key={panel.title} delay={i * 0.12}>
              <div className="group relative rounded-2xl overflow-hidden border border-white/10 aspect-[3/4]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                  style={{ backgroundImage: `url(${panel.image})` }}
                  role="img"
                  aria-label={panel.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-espresso-950)]/90 via-[var(--color-espresso-950)]/10 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="font-display italic text-xl text-[var(--color-cream-50)]">
                    {panel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-cream-100)]/70">{panel.text}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
