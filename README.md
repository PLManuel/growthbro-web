<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/firma-blanco.svg">
  <img src="brand/firma.svg" alt="Growthbro" height="72">
</picture>

# growthbro-web

Landing de [Growthbro](https://growthbro.pe): experiencia real antes de tu primer empleo.

Los universitarios resuelven en equipo un problema de empresa y defienden su propuesta en vivo, en 1 semana.

**Estado:** en construcción. Las páginas ya están programadas y faltan revisiones antes de publicar.

## Desarrollo

Hecha con [Astro](https://docs.astro.build) y [Tailwind CSS](https://tailwindcss.com). Requiere Node 22.23.4 o superior y [pnpm](https://pnpm.io/es/).

```sh
pnpm install
pnpm dev
```

El sitio abre en `localhost:4321`.

| Comando | Qué hace |
|---|---|
| `pnpm build` | Revisa el código y genera el sitio en `dist/` |
| `pnpm preview` | Muestra el resultado de `pnpm build` |
| `node brand/g.mjs` | Regenera el logo y el ícono de la pestaña |

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/` | Páginas, componentes y estilos |
| `public/` | Archivos que se sirven tal cual |
| `brand/` | Logo en SVG y el código que lo dibuja |

Las instrucciones para agentes de código están en [AGENTS.md](AGENTS.md).

## Despliegue

Cada push a `main` se publica automáticamente con Cloudflare Workers Builds. El `name` de `wrangler.jsonc` debe coincidir con el nombre del Worker en Cloudflare. El dominio también se define en ese archivo.

Las visitas se miden con [Umami](https://umami.is), sin cookies. `PUBLIC_UMAMI_ID` va en Cloudflare como variable de build: sin ella, el sitio se publica sin medición.

## Derechos

El código es visible, pero no tiene una licencia de uso. El nombre y el logo de Growthbro están reservados.
