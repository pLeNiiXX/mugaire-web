# Web de Mugaire (Astro)

## Arrancar en local

```bash
npm install
npm run dev        # http://localhost:4321
```

## Construir y comprobar

```bash
npm run build                      # genera dist/
npm run preview                    # sirve dist/ en local
node scripts/check-links.mjs       # enlaces, titles, descriptions, canonical, H1, JSON-LD y sitemap
node scripts/desbordes.mjs http://localhost:4321   # desbordamiento horizontal a 360, 390, 768 y 1024 px (con preview arrancado)
node scripts/capturas.mjs <url> <salida.png> 1440 900 --full   # capturas de revisión
```

## Contenido

- `src/content/propiedades/*.md`: un archivo por inmueble (datos, certificado energético y galería).
- `src/content/guias/*.md`: una guía por archivo, con sus fuentes en el frontmatter.
- `src/data/site.ts`: NAP, horario, menú y enlaces. Aquí va el número de WhatsApp cuando esté.
- `src/data/precios.ts`: tabla de precios de referencia (se actualiza cada trimestre).

## Antes de publicar

1. Conectar los formularios: `FORM_ENDPOINT` en `src/components/Formulario.astro`.
2. Desplegar `dist/` en cualquier alojamiento estático (Cloudflare Pages, Netlify, Vercel) con el dominio mugaire.com y HTTPS.
