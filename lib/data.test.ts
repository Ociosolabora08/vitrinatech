import { SITE, OFFERS, DEMOS, TESTIMONIALS, STORY, whatsappLink } from "./data";

describe("SITE", () => {
  it("tiene los campos de marca completos", () => {
    expect(SITE.name).toBe("VitrinaTech");
    expect(SITE.tagline).toContain("Tecnología que vende");
    expect(SITE.founder).toBe("Jhonier Romero");
    expect(SITE.whatsappNumber).toMatch(/^\d{10,15}$/);
    expect(SITE.whatsappDefaultMessage.length).toBeGreaterThan(20);
    expect(SITE.url).toMatch(/^https:\/\//);
  });
});

describe("OFFERS", () => {
  it("son exactamente 3 ofertas del catálogo cerrado", () => {
    expect(OFFERS.map((o) => o.id)).toEqual(["soporte", "paquete", "taller"]);
  });
  it("cada oferta tiene precio, plazo y al menos 3 features", () => {
    for (const o of OFFERS) {
      expect(o.name.length).toBeGreaterThan(3);
      expect(o.price).toMatch(/COP/);
      expect(o.delivery.length).toBeGreaterThan(3);
      expect(o.features.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("solo el paquete está destacado", () => {
    expect(OFFERS.filter((o) => o.highlight)).toHaveLength(1);
    expect(OFFERS.find((o) => o.highlight)?.id).toBe("paquete");
  });
});

describe("whatsappLink", () => {
  it("construye el enlace wa.me con mensaje codificado", () => {
    const link = whatsappLink("Hola, quiero el diagnóstico");
    expect(link).toMatch(/^https:\/\/wa\.me\/\d{10,15}\?text=Hola%2C/);
  });
});

describe("contenido data-driven", () => {
  it("v1 nace sin testimonios ni demos (se agregan tras las primeras ventas)", () => {
    expect(DEMOS).toHaveLength(0);
    expect(TESTIMONIALS).toHaveLength(0);
  });
  it("la historia del fundador tiene exactamente 5 líneas", () => {
    expect(STORY).toHaveLength(5);
  });
});
