import { ImageResponse } from "next/og";

// Necesario para `output: "export"`: renderiza el PNG en build time.
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "VitrinaTech — Tecnología que vende";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex",
          flexDirection: "column", justifyContent: "center", padding: "80px",
          background: "linear-gradient(135deg, #0f172a 0%, #047857 100%)",
          color: "white", fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 72, fontWeight: 800 }}>
          Vitrina<span style={{ color: "#34d399" }}>Tech</span>
        </div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 24, maxWidth: 900 }}>
          Tecnología que vende para negocios que no tienen un departamento de sistemas
        </div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 40, color: "#a7f3d0" }}>
          Diagnóstico gratuito de 30 minutos · WhatsApp automatizado con IA
        </div>
      </div>
    ),
    size
  );
}
