import { render, screen, within } from "@testing-library/react";
import { Ofertas } from "./Ofertas";

describe("Ofertas", () => {
  it("renderiza las 3 ofertas con su precio", () => {
    render(<Ofertas />);
    expect(screen.getByRole("heading", { name: /soporte técnico/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /tu negocio digital en 5 días/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /taller: ia para tu negocio/i })).toBeInTheDocument();
    expect(screen.getAllByText(/COP/)).toHaveLength(3);
  });
  it("destaca solo el paquete con la insignia Más elegido", () => {
    render(<Ofertas />);
    expect(screen.getAllByText(/más elegido/i)).toHaveLength(1);
  });
  it("cada oferta tiene su CTA de WhatsApp con mensaje específico", () => {
    render(<Ofertas />);
    const paquete = screen.getByTestId("offer-paquete");
    const cta = within(paquete).getByRole("link");
    expect(cta.getAttribute("href")).toContain("text=");
    expect(cta.getAttribute("href")).toContain("Negocio%20Digital");
  });
});
