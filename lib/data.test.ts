import { SITE, OFFERS, PROJECTS, DEMOS, TESTIMONIALS, STORY, whatsappLink } from "./data";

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

describe("PROJECTS", () => {
  it("muestra primero los proyectos terminados y después los que están en desarrollo", () => {
    expect(PROJECTS.map((p) => p.id)).toEqual([
      "pura-esencia",
      "vitrinatech",
      "automatizacion-n8n",
      "agente-ventas",
    ]);
    expect(PROJECTS.filter((p) => p.status === "Terminado")).toHaveLength(2);
    expect(PROJECTS.filter((p) => p.status === "En desarrollo")).toHaveLength(2);
  });

  it("el proyecto de Pura Esencia enlaza al sitio en producción con imagen optimizada", () => {
    const pura = PROJECTS.find((p) => p.id === "pura-esencia");
    expect(pura?.url).toBe("https://puraesencia.netlify.app/");
    expect(pura?.image).toMatch(/\.webp$/);
  });

  it("cada proyecto tiene stack, rol y resultado", () => {
    for (const p of PROJECTS) {
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.role.length).toBeGreaterThan(3);
      expect(p.result.length).toBeGreaterThan(3);
    }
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
