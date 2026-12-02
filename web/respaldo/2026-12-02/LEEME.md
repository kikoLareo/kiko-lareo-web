# Copia de seguridad de las páginas de la web ANTERIOR (02/12/2026)

Se guarda antes de pasar la portada nueva (`/prueba/`), «Todo el trabajo» (`/prueba/trabajo/`) y la ficha
(`/prueba/proyecto/`) a la web de verdad. Son los archivos tal como estaban en producción (commit `8b18b75`).
Esta carpeta NO se compila: Astro solo mira `src/pages/`, así que no aparece en la web ni pesa.

| Archivo aquí            | Dónde vivía                          | Qué es                                  |
|-------------------------|--------------------------------------|-----------------------------------------|
| `index.astro`           | `src/pages/index.astro`              | portada, COMPLETA (con su título, SEO y JSON-LD). `/portada-anterior/` es la misma pero para verla en privado |
| `trabajo.astro`         | `src/pages/trabajo.astro`            | lista de todos los proyectos            |
| `categoria.astro`       | `src/pages/[categoria].astro`        | /deportes /eventos /moda /hosteleria…   |
| `proceso.astro`         | `src/pages/proceso.astro`            | tablero del proceso                     |
| `proyectos/slug.astro`  | `src/pages/proyectos/[slug].astro`   | ficha de cada proyecto                  |

**Volver atrás de una página:** copiar el archivo a su sitio (renombrándolo como en la tabla) y hacer `npm run build`.
Los componentes (`Nav`, `TiraCategoria`, `Slot`…) y `global.css` no se tocan al estrenar lo nuevo: lo nuevo vive en
archivos propios (`prueba*.css`, `montra.css`, `CarruselMontra`), así que lo viejo sigue funcionando con ellos.
**Volver atrás de todo:** `git checkout 8b18b75 -- web/src` (el historial de git lo guarda todo para siempre).
