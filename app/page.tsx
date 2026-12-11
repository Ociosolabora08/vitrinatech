import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Proyectos } from "@/components/sections/Proyectos";
import { Ofertas } from "@/components/sections/Ofertas";
import { Historia } from "@/components/sections/Historia";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proyectos />
        <Ofertas />
        <Historia />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
