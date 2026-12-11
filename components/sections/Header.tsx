import { Logo } from "@/components/Logo";
import { SITE, whatsappLink } from "@/lib/data";

const NAV = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#ofertas", label: "Servicios" },
  { href: "#historia", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#inicio"
          aria-label={`${SITE.name} — inicio`}
          className="rounded-sm text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
        >
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden gap-7 text-sm font-medium text-ink-soft md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={whatsappLink(SITE.whatsappDefaultMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          Hablemos
        </a>
      </div>
    </header>
  );
}
