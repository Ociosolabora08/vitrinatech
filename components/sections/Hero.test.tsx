import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero";

// jsdom no implementa IntersectionObserver (API de navegador que usa Reveal).
// Stub no-op: el componente monta sin animar y las aserciones no dependen de la visibilidad.
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver =
  MockIntersectionObserver as unknown as typeof IntersectionObserver;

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
