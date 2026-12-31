# growthbro-web

Landing de Growthbro, en `growthbro.pe`. Sitio estático hecho con Astro, TypeScript y Tailwind 4.

## Comandos

- `pnpm install`: instala las dependencias. Usa solo `pnpm`.
- `pnpm astro dev --background`: abre el servidor en segundo plano. Se maneja con `pnpm astro dev status`, `logs` y `stop`.
- `pnpm build`: debe pasar antes de dar un cambio por terminado.

## Estructura

- `src/pages/`: una página por archivo.
- `src/layouts/Layout.astro`: documento base; recibe `title` y `description`.
- `src/components/`: secciones y piezas que se repiten.
- `src/config.ts`: datos de contacto.
- `src/styles/global.css`: Tailwind 4 y los colores y tamaños de la marca. Usa esos nombres, no valores sueltos.
- `public/`: archivos que se sirven tal cual. `_headers` son las cabeceras de seguridad: un servicio externo nuevo se permite ahí. Una página nueva se suma a `sitemap.xml`.
- `wrangler.jsonc`: configuración de Cloudflare. No desplegar sin que la persona lo pida.
- `brand/`: la marca. Los SVG y `public/favicon.svg` se generan con `node brand/g.mjs`; no se editan a mano.

## Reglas

- Textos en español del Perú, de tú, con frases cortas.
- No inventar cifras, testimonios, clientes ni alianzas. Todo dato de ejemplo lleva su rótulo.
- La landing no inicia sesión ni guarda datos personales: los estudiantes se registran en la app (`enlaceApp` en `src/config.ts`) y las empresas escriben por WhatsApp o correo.
- HTML y CSS primero. JavaScript solo donde haya interacción.
- Accesible: contraste AA, uso con teclado y `prefers-reduced-motion`.
- El repositorio es público: nada de claves, datos personales ni documentos internos.
- No hacer commits, push ni publicar sin que la persona lo pida.

## Marca

- Azul `#2251FF` para acciones, sellos y fondos de tarjetas. Las tarjetas de rutas y de la semana usan además azul marino, `ok` y `ladrillo`, con texto blanco. Azul marino `#051C2C`, texto `#0B1220`, texto secundario `#4B5563`.
- Source Serif 4 (600) en títulos; Inter en el resto.
- El logo va sin recuadro. `icono` junto al nombre y hasta 48 px; `firma` en tamaños mayores.

## Documentación de Astro

- [Páginas y rutas](https://docs.astro.build/en/guides/routing/)
- [Componentes](https://docs.astro.build/en/basics/astro-components/)
- [Estilos](https://docs.astro.build/en/guides/styling/)
