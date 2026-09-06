import { SITE, whatsappLink } from "@/lib/data";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(SITE.whatsappDefaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 motion-reduce:transition-none"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-7 w-7">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.57 14.87L2 22l5.28-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.06l-.3-.17-3.13.82.84-3.05-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 4.02c-.2 0-.5.07-.77.36-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.2 3.03c.14.19 2.07 3.2 5.05 4.36 2.48.97 2.99.78 3.53.73.54-.05 1.75-.71 2-1.4.24-.68.24-1.27.17-1.4-.07-.12-.27-.19-.56-.34-.29-.14-1.75-.86-2.02-.96-.27-.1-.47-.14-.66.15-.2.29-.77.96-.94 1.16-.17.19-.34.22-.63.07-.29-.14-1.23-.45-2.34-1.44a8.8 8.8 0 0 1-1.62-2c-.17-.3-.02-.46.13-.6.13-.14.29-.36.44-.53.14-.17.19-.3.29-.5.1-.19.05-.36-.03-.5-.07-.15-.66-1.6-.9-2.18-.24-.58-.48-.5-.66-.5l-.56-.01Z" />
      </svg>
    </a>
  );
}
