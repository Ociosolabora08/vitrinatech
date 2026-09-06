import { SITE, whatsappLink } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function CtaFinal() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="rounded-3xl bg-gradient-to-br from-brand-700 to-brand-800 p-10 text-center text-white sm:p-14">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            ¿Cuántas ventas pierdes hoy por no responder el WhatsApp?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-50">
            Agenda el diagnóstico gratuito de 30 minutos. Vamos a tu negocio, identificamos
            3 oportunidades y te lo muestro funcionando en vivo. Sin compromiso.
          </p>
          <a
            href={whatsappLink(SITE.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-display font-bold text-brand-700 shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            Quiero mi diagnóstico gratuito
          </a>
          <p className="mt-4 text-sm text-brand-100">{SITE.zones}</p>
        </div>
      </Reveal>
    </section>
  );
}
