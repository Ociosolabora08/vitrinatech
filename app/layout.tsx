import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  title: "VitrinaTech — Tecnología que vende",
  description:
    "Automatización de WhatsApp, presencia en Google y capacitación en IA para negocios que no tienen un departamento de sistemas. Diagnóstico gratuito de 30 minutos.",
  metadataBase: new URL("https://vitrinatech.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "VitrinaTech — Tecnología que vende",
    description:
      "Tu negocio vendiendo mientras duermes: WhatsApp automatizado con IA, web y Google Business en 5 días, precio cerrado.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
