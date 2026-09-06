import { OFFERS, SITE, whatsappLink } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const ICONS: Record<string, React.ReactNode> = {
  wrench: (
    <path d="M21.7 5.3a1 1 0 0 1 0 1.4l-9.1 9.1a5 5 0 1 1-3.4-3.4l9.1-9.1a1 1 0 0 1 1.4 0l2 2Zm-13.4 9.1a3 3 0 1 0 1.3 1.3l-1.4 1.4-1.3-1.3 1.4-1.4Z" />
  ),
  store: (
    <path d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v4a3 3 0 0 1-1.5 2.6V19a2 2 0 0 1-2 2h-3v-6h-5v6h-3a2 2 0 0 1-2-2v-8.4A3 3 0 0 1 3 8V4Zm2 1v3a1 1 0 0 0 1 1h.5a1.5 1.5 0 0 0 3 0h1a1.5 1.5 0 0 0 3 0h1a1.5 1.5 0 0 0 3 0H19a1 1 0 0 0 1-1V5H5Zm1 8v6h1v-4h5v4h3v-6H6Z" />
  ),
  users: (
    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.3 0-6 2.2-6 5v1h12v-1c0-2.8-2.7-5-6-5Zm7.5-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm.5 2c-.7 0-1.4.1-2 .3 1.5 1.1 2.5 2.7 2.5 4.7h4v-1c0-2.2-2-4-4.5-4Z" />
  ),
};

export function Ofertas() {
  return (
    <section id="ofertas" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Tres formas de hacer crecer tu negocio</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Precios cerrados, plazos claros y garantía. Sin cotizaciones eternas ni sorpresas.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {OFFERS.map((offer, i) => (
          <Reveal key={offer.id} delay={i * 100}>
            <article
              data-testid={`offer-${offer.id}`}
              className={`flex h-full flex-col rounded-2xl border p-6 ${
                offer.highlight
                  ? "border-brand-600 bg-white shadow-xl ring-2 ring-brand-600/20"
                  : "border-slate-200 bg-white shadow-sm"
              }`}
            >
              {offer.highlight && (
                <span className="mb-4 inline-flex w-fit rounded-full bg-brand-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Más elegido
                </span>
              )}
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-9 w-9 text-brand-600">
                {ICONS[offer.icon]}
              </svg>
              <h3 className="mt-4 font-display text-xl font-bold">{offer.name}</h3>
              <p className="mt-2 text-sm text-ink-soft">{offer.description}</p>
              <p className="mt-4 font-display text-2xl font-bold text-ink">{offer.price}</p>
              <p className="text-xs text-ink-soft">{offer.priceNote} · {offer.delivery}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {offer.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(
                  `Hola Jhonier, me interesa "${offer.name}" (${offer.price}) para mi negocio. ¿Cuándo podemos hablar?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 rounded-full px-5 py-2.5 text-center text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  offer.highlight
                    ? "bg-brand-600 text-white hover:bg-brand-700"
                    : "border border-slate-300 bg-white text-ink hover:border-brand-500 hover:text-brand-700"
                }`}
              >
                Me interesa esta oferta
              </a>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <p className="mt-8 text-center text-sm text-ink-soft">
          {SITE.zones}
        </p>
      </Reveal>
    </section>
  );
}
