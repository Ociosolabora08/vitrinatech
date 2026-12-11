# VitrinaTech — Portafolio y landing

Vitrina profesional de Jhonier Romero: proyectos, servicios y contacto.

## Editar contenido SIN tocar código
Todo el texto de la página vive en **`lib/data.ts`**:
- `SITE` — nombre, promesa, número de WhatsApp (`whatsappNumber`), mensaje por defecto.
- `PROJECTS` — proyectos del portafolio (nombre, problema, solución, stack, rol, resultado, URL e imagen en `public/proyectos/`).
- `OFFERS` — las 3 ofertas con precios (cambia el precio ahí y la página se actualiza).
- `DEMOS` — videos: agrega `{ title, description, src: "/demos/video.mp4" }` (sube el
  archivo a `public/demos/`) y el video aparece solo en la sección.
- `TESTIMONIALS` — agregas `{ name, business, quote }` y la sección de testimonios
  aparece sola.
- `STORY` — las 5 líneas de tu historia.

## Desarrollo
```bash
npm install
npm run dev    # http://localhost:3000
npm test       # vitest
npm run build  # genera el sitio estático en out/
```

## Deploy (Vercel, gratis)
1. Sube el repo a GitHub.
2. En vercel.com → Add New Project → importa el repo → Deploy (acepta todo por defecto).
3. Opcional: compra el dominio (vitrinatech.com/.co) y conéctalo en
   Project Settings → Domains. Después actualiza `SITE.url` en `lib/data.ts`.

## Actualizar el sitio después de editar
Solo haz `git push`: Vercel redeployea automáticamente.

## Antes de publicar: 2 minutos
1. Verifica en `lib/data.ts` que `SITE.whatsappNumber` sea tu número real — formato
   internacional, sin espacios ni `+` (ej. `573001234567`).
2. Corre `npm test`: hay un test que valida el formato del número (10 a 15 dígitos)
   y falla si está mal.
3. Sube el repo a GitHub y conecta Vercel con la guía de arriba ("Deploy (Vercel, gratis)").
   El proyecto usa `output: "export"`, así que también sirve cualquier hosting estático.
