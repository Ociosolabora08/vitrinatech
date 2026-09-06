import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom no implementa IntersectionObserver (API de navegador que usa Reveal).
// Stub no-op global: los componentes que usan Reveal montan sin animar y las
// aserciones no dependen de la visibilidad.
vi.stubGlobal(
  "IntersectionObserver",
  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
);
