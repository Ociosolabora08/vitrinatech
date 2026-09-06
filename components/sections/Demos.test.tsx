import { render, screen } from "@testing-library/react";
import { Demos } from "./Demos";
import { SITE } from "@/lib/data";

describe("Demos", () => {
  it("sin demos muestra el estado vacío con CTA al diagnóstico", () => {
    render(<Demos />);
    expect(screen.getByText(/videos reales en camino/i)).toBeInTheDocument();
    const cta = screen.getByRole("link", { name: /mejor te lo muestro en vivo/i });
    expect(cta.getAttribute("href")).toContain(`https://wa.me/${SITE.whatsappNumber}`);
  });
});
