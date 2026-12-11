import { render, screen, within } from "@testing-library/react";
import { Proyectos } from "./Proyectos";
import { PROJECTS } from "@/lib/data";

describe("Proyectos", () => {
  it("renderiza una tarjeta por proyecto", () => {
    render(<Proyectos />);
    for (const project of PROJECTS) {
      expect(screen.getByTestId(`project-${project.id}`)).toBeInTheDocument();
    }
  });

  it("enlaza el proyecto de Pura Esencia a su sitio en producción", () => {
    render(<Proyectos />);
    const card = screen.getByTestId("project-pura-esencia");
    const link = within(card).getByRole("link", { name: /ver sitio/i });
    expect(link).toHaveAttribute("href", "https://puraesencia.netlify.app/");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("marca los proyectos en desarrollo sin enlace externo", () => {
    render(<Proyectos />);
    const card = screen.getByTestId("project-automatizacion-n8n");
    expect(within(card).getByText(/en desarrollo/i)).toBeInTheDocument();
    expect(within(card).queryByRole("link")).not.toBeInTheDocument();
  });
});
