import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Ofertas } from "@/components/sections/Ofertas";
import { Demos } from "@/components/sections/Demos";
import { Historia } from "@/components/sections/Historia";
import { Testimonios } from "@/components/sections/Testimonios";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ofertas />
        <Demos />
        <Historia />
        <Testimonios />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
