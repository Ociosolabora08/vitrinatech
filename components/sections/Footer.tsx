import { Logo } from "@/components/Logo";
import { SITE, whatsappLink } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-ink-soft sm:flex-row sm:px-6">
        <Logo className="text-base" />
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Ociosolabora08"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            GitHub
          </a>
          <a
            href={whatsappLink(SITE.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            WhatsApp
          </a>
        </div>
        <p>© {new Date().getFullYear()} {SITE.name} · {SITE.founder} · Colombia</p>
      </div>
    </footer>
  );
}
