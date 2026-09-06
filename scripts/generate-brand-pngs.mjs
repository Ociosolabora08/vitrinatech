// Script de rasterización one-time (genera los PNG binarios de marca que sí se
// commitean). Usa sharp, que ya está disponible como dependencia transitiva de
// next (next -> sharp). Si algún día se elimina de node_modules, instalar con:
//   npm i -D sharp
//
// Uso: node scripts/generate-brand-pngs.mjs
//
// Genera:
//   1. app/icon.png  — 512x512 desde app/icon.svg (favicon de marca para
//      navegadores sin soporte de SVG favicon, p. ej. Safari).
//   2. public/og.png — 1200x630 desde el og.svg equivalente (incrustado abajo)
//      que replica el diseño de la OG dinámica (app/opengraph-image.tsx,
//      eliminada a favor de esta imagen estática con extensión garantizada).

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// --- 1. app/icon.png (512x512) -------------------------------------------
// Se inyecta width/height para que librsvg rasterice los vectores directo a
// 512x512 (sin upscale de un raster de 32px).
const iconSvg = readFileSync(path.join(root, "app", "icon.svg"), "utf8");
const iconSized = iconSvg.replace("<svg ", '<svg width="512" height="512" ');
await sharp(Buffer.from(iconSized)).png().toFile(path.join(root, "app", "icon.png"));
console.log("OK app/icon.png (512x512)");

// --- 2. public/og.png (1200x630) ------------------------------------------
// Equivalente SVG del diseño de opengraph-image.tsx: gradiente diagonal
// #0f172a -> #047857, "VitrinaTech" con "Tech" en #34d399, tagline y línea de
// diagnóstico. Font-family sans-serif genérica (resuelta por fontconfig).
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#047857"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="80" y="242" font-family="sans-serif" font-size="72" font-weight="800" fill="#ffffff">Vitrina<tspan fill="#34d399">Tech</tspan></text>
  <text x="80" y="322" font-family="sans-serif" font-size="40" fill="#ffffff">Tecnología que vende para negocios</text>
  <text x="80" y="372" font-family="sans-serif" font-size="40" fill="#ffffff">que no tienen un departamento de sistemas</text>
  <text x="80" y="448" font-family="sans-serif" font-size="28" fill="#a7f3d0">Diagnóstico gratuito de 30 minutos · WhatsApp automatizado con IA</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(root, "public", "og.png"));
console.log("OK public/og.png (1200x630)");
