import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";

// El stub de IntersectionObserver vive globalmente en vitest.setup.ts
// (jsdom no lo implementa y Reveal lo usa).

describe("Hero", () => {
  it("muestra la promesa y el CTA de diagnóstico por WhatsApp", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tecnología que vende");
    expect(screen.getByText(/WhatsApp automatizado con IA/i)).toBeInTheDocument();
    const cta = screen.getByRole("link", { name: /diagnóstico gratuito/i });
    expect(cta).toHaveAttribute("href", expect.stringContaining("https://wa.me/"));
    expect(cta).toHaveAttribute("target", "_blank");
  });
});
