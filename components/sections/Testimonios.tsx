import { TESTIMONIALS } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Testimonios() {
  if (TESTIMONIALS.length === 0) return null; // Se activa tras las primeras ventas (spec §6)
  return (
    <section id="testimonios" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Lo que dicen los negocios</h2>
      </Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <blockquote className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-ink-soft">“{t.quote}”</p>
              <footer className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink-soft">{t.business}</p>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
