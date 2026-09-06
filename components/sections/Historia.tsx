import { SITE, STORY } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Historia() {
  return (
    <section id="historia" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[auto_1fr]">
        <Reveal>
          <div
            aria-hidden="true"
            className="flex h-28 w-28 items-center justify-center rounded-2xl bg-brand-600 font-display text-4xl font-bold text-white"
          >
            JR
          </div>
        </Reveal>
        <div>
          <Reveal delay={80}>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">¿Quién está detrás?</h2>
            <p className="mt-2 font-semibold text-brand-700">{SITE.founderRole}</p>
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-6 space-y-3 text-ink-soft">
              {STORY.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 font-display text-lg font-semibold">
              {SITE.founder} <span className="font-normal text-ink-soft">— Fundador de {SITE.name}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
