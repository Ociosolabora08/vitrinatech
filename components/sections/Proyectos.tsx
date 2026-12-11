import { PROJECTS, type Project } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const STATUS_CLASS: Record<Project["status"], string> = {
  Terminado: "border-brand-200 bg-white/90 text-brand-700",
  "En desarrollo": "border-amber-200 bg-white/90 text-amber-700",
};

const CATEGORY_ICON: Record<Project["category"], React.ReactNode> = {
  "Aplicación web": (
    <path d="M8 9 5 12l3 3M16 9l3 3-3 3M13 5l-2 14" />
  ),
  Automatización: (
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  ),
  "Agente de IA": (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
};

export function Proyectos() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
          Portafolio
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Proyectos</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Aplicaciones y automatizaciones que he diseñado, construido y puesto en
          producción. Cada tarjeta cuenta el problema, la solución y el resultado.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 100}>
            <article
              data-testid={`project-${project.id}`}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-gradient-to-br from-brand-50 to-slate-100">
                {project.image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- export estático con imágenes locales ya optimizadas
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.category}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-brand-700">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-10 w-10"
                    >
                      {CATEGORY_ICON[project.category]}
                    </svg>
                    <span className="text-sm font-semibold">{project.category}</span>
                  </div>
                )}
                <span
                  className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-bold shadow-sm ${STATUS_CLASS[project.status]}`}
                >
                  {project.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold">{project.name}</h3>
                <p className="mt-2 text-sm text-ink-soft">{project.summary}</p>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold">Problema</dt>
                    <dd className="text-ink-soft">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Solución</dt>
                    <dd className="text-ink-soft">{project.solution}</dd>
                  </div>
                </dl>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-sm">
                  <span className="font-semibold">Mi rol:</span>{" "}
                  <span className="text-ink-soft">{project.role}</span>
                </p>
                <p className="mt-1 text-sm">
                  <span className="font-semibold">Resultado:</span>{" "}
                  <span className="text-ink-soft">{project.result}</span>
                </p>

                <div className="mt-auto pt-5">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-700 transition-colors hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                    >
                      Ver sitio <span aria-hidden="true">→</span>
                    </a>
                  ) : project.status === "En desarrollo" ? (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
                      En construcción
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink-soft">
                      Disponible próximamente
                    </span>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
