import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-ink-soft sm:flex-row sm:px-6">
        <Logo className="text-base" />
        <p>© {new Date().getFullYear()} {SITE.name} · {SITE.founder} · Colombia</p>
      </div>
    </footer>
  );
}
