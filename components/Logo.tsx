export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-bold ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 text-brand-600" fill="currentColor">
        <path d="M4 3h16a1 1 0 0 1 1 1v4a3 3 0 0 1-2 2.83V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8.17A3 3 0 0 1 3 8V4a1 1 0 0 1 1-1Zm3 9v7h10v-7H7ZM5 8a1 1 0 0 0 1 1h1.5a1.5 1.5 0 0 0 0-3H5V8Zm4.5 0a1.5 1.5 0 0 0 3 0h-3Zm5 0a1.5 1.5 0 0 0 3 0h-3ZM5 4v2h2.5a3.46 3.46 0 0 1 1.5.34A3.46 3.46 0 0 1 10.5 6h3a3.46 3.46 0 0 1 1.5.34A3.46 3.46 0 0 1 16.5 6H19V4H5Z" />
      </svg>
      Vitrina<span className="text-brand-600">Tech</span>
    </span>
  );
}
