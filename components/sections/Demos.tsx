import { DEMOS, SITE, whatsappLink } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Demos() {
  return (
    <section id="demos" className="bg-ink py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Míralo funcionando</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Nada de teoría: automatizaciones reales, instaladas en negocios reales.
          </p>
        </Reveal>

        {DEMOS.length === 0 ? (
          <Reveal delay={100}>
            <div className="mt-10 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
              <p className="font-display text-xl font-semibold">Videos reales en camino</p>
              <p className="mx-auto mt-2 max-w-xl text-slate-300">
                Estamos documentando las primeras instalaciones. Mientras tanto, la mejor demo
                es en vivo: en tu diagnóstico de 30 minutos te muestro una automatización
                funcionando para TU negocio, desde mi celular.
              </p>
              <a
                href={whatsappLink(SITE.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-brand-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
              >
                Mejor te lo muestro en vivo
              </a>
            </div>
          </Reveal>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DEMOS.map((demo, i) => (
              <Reveal key={demo.title} delay={i * 100}>
                <figure className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption -- videos decorativos con texto alternativo */}
                  <video controls poster={demo.poster} className="aspect-video w-full">
                    <source src={demo.src} type="video/mp4" />
                  </video>
                  <figcaption className="p-4">
                    <p className="font-display font-semibold">{demo.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{demo.description}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
