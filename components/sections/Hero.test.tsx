import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";

// El stub de IntersectionObserver vive globalmente en vitest.setup.ts
// (jsdom no lo implementa y Reveal lo usa).

describe("Hero", () => {
  it("muestra la propuesta del portafolio y el CTA a proyectos", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tecnología que vende");
    expect(screen.getByText(/aplicaciones web, automatización de WhatsApp/i)).toBeInTheDocument();

    const proyectos = screen.getByRole("link", { name: /ver proyectos/i });
    expect(proyectos).toHaveAttribute("href", "#proyectos");

    const whatsapp = screen.getByRole("link", { name: /hablemos por whatsapp/i });
    expect(whatsapp).toHaveAttribute("href", expect.stringContaining("https://wa.me/"));
    expect(whatsapp).toHaveAttribute("target", "_blank");
  });
});
