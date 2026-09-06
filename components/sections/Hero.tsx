import { SITE, whatsappLink } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const TRUST = ["Precio cerrado", "Garantía de ajuste", "Instalado en 5 días"];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50 via-cream to-cream" />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <Reveal>
          <p className="mb-4 inline-flex items-center rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-700">
            Diagnóstico gratuito de 30 minutos · Sin compromiso
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Tecnología que <span className="text-brand-600">vende</span> para negocios que no
            tienen un departamento de sistemas
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">{SITE.subheadline}</p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappLink(SITE.whatsappDefaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-700 px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Agendar diagnóstico gratuito
            </a>
            <a
              href="#ofertas"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-ink transition-colors hover:border-brand-500 hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              Ver las 3 ofertas
            </a>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4 text-brand-600">
                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z" clipRule="evenodd" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
