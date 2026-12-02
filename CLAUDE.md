# Kiko Lareo — Web de portfolio (fotógrafo y videógrafo)

Portfolio one-page + panel de administración para Kiko Lareo, fotógrafo y
videógrafo en A Coruña (Galicia). Él publica el contenido, no es programador:
**explícale las cosas sin jerga y en español, con pasos concretos.**

- **Producción:** https://kikolareo.com (Netlify; `kikolareo.es` → 301 al .com)
- **Repo:** github.com/kikoLareo/kiko-lareo-web · **Idioma de web, contenido y commits: español.**
- **Estado y hoja de ruta:** ver `ROADMAP.md` (fases hechas/pendientes, decisiones, descartes).
  Si vas a planificar o retomar trabajo, lee ROADMAP.md, no hace falta releer todo el código.

## Kiko Studio NO vive aquí

La app privada de gestión (Kiko Studio) tiene su propio repo privado `kikoLareo/kiko-studio` y su proyecto de Netlify `kiko-studio`. Estuvo un rato en `studio/` (23/11/2026) y se movió. Este repo es solo el portfolio.

## Stack

- **Astro 5** estático + **Decap CMS** en `/admin` (backend git-gateway + Netlify Identity).
- El proyecto vive en `web/` (el `netlify.toml` de la raíz apunta ahí: base `web`, build `npm run build`, publish `dist`).
- Sin framework de UI ni librerías de animación: todo HTML/CSS/JS a mano. No añadir dependencias sin motivo.

## Comandos (siempre desde `web/`)

```
npm ci           # instalar
npm run build    # compila a web/dist  (verifica aquí antes de commitear)
npm run dev      # servidor local
npm run fotos -- <categoria> <carpeta> [fecha]   # volcado por lotes (scripts/subir-fotos.mjs)
```

## Mapa de archivos (salta directo, no explores a ciegas)

- `web/src/pages/index.astro` — **portada** (hero, selección de proyectos, categorías, manifiesto, reel, sobre mí, "qué aporto", clientes, contacto). Se alimenta sola del contenido.
- `web/src/pages/[categoria].astro` — páginas `/deportes /eventos /moda /hosteleria /naturaleza` (listado de proyectos + galería de fotos). Son la entrada por SEO; la navegación principal va a `/trabajo`.
- `web/src/pages/proyectos/[slug].astro` — **caso de estudio** por proyecto (reto→idea→ejecución→historia→resultado, código de archivo, barra de progreso, embeds).
- `web/src/pages/trabajo.astro` — **la lista completa de proyectos** (`/trabajo`), con DOS filas de filtro que se combinan: categoría y `tipo`. Filtro en JS a mano, oculta con `hidden`. Vivía en `/archivo` hasta el 28/09/2026; el 301 está en `netlify.toml`.
- `web/src/pages/proceso.astro` — **PROCESS BOARD** (manual de marca pág. 35): tablero con 4 zonas (AHORA / PROBANDO / YA SALIÓ / LO QUE VIENE). El giro de cada nota se calcula del `id`, así que el desorden es estable entre compilaciones.
- `web/src/pages/prueba.astro` + `web/src/styles/prueba.css` — **PÁGINA DE PRUEBAS** (`/prueba/`, noindex, fuera del sitemap y sin enlazar; la conoce solo el dueño). Banco de ensayo de los movimientos nuevos con el contenido real, hasta que estén completos y se lleven a las páginas de verdad. **Versión 3 (02/12/2026), tras el feedback del dueño** («se ve pesada»): se QUITARON la escena 3D, el remolino, el rastro de fotos, el lienzo infinito, la hoja de contactos y las pilas (217 imágenes y 28 capas 3D → 41 y 1). Quedan: cabecera = carrusel de portadas a pantalla completa con la firma siempre encima (solo se descarga la foto siguiente); frase que se enciende; «Lo que aporto» = tarjetas colgadas de un hilo con foto (el ancho sale del ALTO disponible para que no se corten en portátiles); PROCESO (idea → rodaje → final, con texto y fotos reales de un proyecto); TRABAJO = tarjetas tipo historias (toque derecho/izquierdo pasa de foto, barritas de progreso, «Ver proyecto» aparte; pared escalonada en escritorio, fila deslizable en móvil); encuadres a pantalla completa; mosaico. Sin librerías; `.lab-quieto` (reducir movimiento) y `html:not(.js)` dan la versión quieta. **Lección: medir el peso (nº de `<img>` y capas `preserve-3d`/`will-change`) antes de añadir otra pieza.** **FLUIDEZ (02/12/2026, «va a saltos en PC»): se mide con una traza (CPU de pintado/raster durante un recorrido completo), no con fps (sin GPU todo sale a 60). Lo que más pesaba: (1) `box-shadow` con blur grande (≈45 % del raster; usar ≤ `0 5px 12px`), (2) efectos que cambian una variable CSS en cada fotograma de scroll (paralaje de los encuadres, ≈25 %; ahora un asentado de una sola vez), (3) tarjetas que se mueven sin `will-change: transform`. `backdrop-filter` (cristal) se quitó del menú por precaución en PCs con gráfica integrada. Resultado: raster 4.363 → 237 ms (−95 %). Regla: sombras pequeñas, nada de `backdrop-filter` ni `filter: drop-shadow` sobre fotos en movimiento, leer el DOM antes de escribir en el bucle de scroll, y tocar solo lo que ha cambiado.** **Cabecera SOLO CON FOTOS (02/12/2026):** se probó con vídeos pero en el móvil del dueño no se reproducían (iOS no descarga un vídeo `preload="none"` hasta darle a play) y los QUITÓ. No volver a meterlos sin probar en un móvil real. Las fotos las elige el dueño desde el panel con el campo `cabecera` de cada proyecto (foto apaisada; salen los más recientes primero, máx. 6; si hay menos de 4 se completa sola). **La portada ya se alimenta del panel:** proceso (proyectos con idea y pasos, los 5 más recientes), «Lo que aporto» y encuadres se reparten solos; las casillas `secciones` de `general.json` también encienden/apagan sus bloques (proyectos, categorías, sobre mí, aportes, clientes). Lleva ya Sobre mí completo (retrato aún gris: falta foto), clientes y formulario de contacto. **Orden de la página = orden del menú (Trabajo → Proceso → Sobre mí → Contacto; el dueño lo pidió): las anclas están en contenedores `<div id>` que agrupan secciones (`#trabajo` = tarjetas + encuadres + mosaico; `#sobre` = frase + lo que aporto). PROCESO enseña VARIOS trabajos con pestañas (solo los que tienen idea y pasos escritos), no siempre el mismo.** **Reparto sin repetir:** cada foto sale una sola vez en toda la página (`tomar()` en `prueba.astro`), salvo la portada de cada proyecto, que es su cara en «Trabajo»; las tarjetas de «Lo que aporto» van SIN hilo (el dueño lo pidió); «Trabajo» lleva chips de categoría. Referencias: capturas de otra diseñadora y el PDF «concept book» del dueño: se copian los MOVIMIENTOS, no su diseño ni sus textos.
- `web/src/components/CarruselMontra.astro` + `web/src/styles/montra.css` — **carrusel «Montra»** (idea de una captura del dueño, 02/12/2026; el dueño pidió MANTENER, al menos en concepto, la tira por categorías de la portada original, y hacerla con este formato): foto enorme de fondo + fila de fotos pequeñas (la activa más grande) + nombre del trabajo con cliente · fecha · lugar + contador + «VER ENTERA» (esconde todo y enseña la foto sin recortar) + «VER PROYECTO →». Props: `items` (thumb, grande, titulo, cliente, fecha, lugar, href, pos?), `num`, `titulo`, `etiqueta`, `verTodo`, `completo`. Móvil: fila pequeña abajo y la foto arriba (el dueño: «la foto se tiene que ver»). Todo `transform`; miniaturas y fondo se descargan solo cuando se acercan; la rueda vertical NO se captura salvo en `completo`; flechas del teclado mueven el carrusel más visible. OJO: no usar `setPointerCapture` en `pointerdown` (el clic dejaría de llegar al enlace); solo al empezar a arrastrar. Usos: `/prueba/` (uno por categoría, fotos sin repetir, rondas entre proyectos, tope 18) y `/prueba/montra/` (todos los proyectos a pantalla completa). **PENDIENTE de aprobación: sustituir `TiraCategoria` de la portada real por este componente.** Naturaleza no sale mientras no tenga proyectos.
- `web/respaldo/2026-12-02/` — **copia de seguridad (no se compila) de las páginas que estaban en producción antes de estrenar la portada, `/trabajo` y la ficha nuevas**: portada, trabajo, categoría, proceso y ficha de proyecto, con un `LEEME.md` que explica cómo volver atrás. Las etiquetas de git no se pueden subir desde este entorno; por eso es una carpeta.
- `web/src/pages/prueba/trabajo.astro` y `web/src/pages/prueba/proyecto/[slug].astro` — propuestas de «Todo el trabajo» (lista con foto que sigue al cursor + vista FOTOS) y de ficha de proyecto (cabecera 100svh, píldora ‹ ›, sesiones con fotos primero, siguiente grande); aprobadas por el dueño el 02/12/2026, pendientes de pasar a `/trabajo` y `/proyectos/[slug]`.
- `web/src/pages/portada-anterior.astro` — **COPIA DE SEGURIDAD de la portada original** (02/12/2026, noindex, fuera del sitemap, sin enlazar). El dueño la guarda «por si acaso» antes de poner `/prueba/` como portada principal. No editarla; si se vuelve atrás, se copia a `index.astro` recuperando título, descripción y JSON-LD.
- `web/src/pages/gracias.astro` — confirmación del formulario (noindex, fuera del sitemap).
- `web/src/pages/404.astro`, `web/src/pages/robots.txt.ts`
- `web/src/layouts/Base.astro` — `<head>` (SEO, OG, favicon, JSON-LD), redirect de tokens de Netlify Identity a `/admin`, script de las tarjetas flip, enlace "saltar al contenido".
- `web/src/components/` — `Firma.astro` (la firma `kiko.lareo` de la cabecera) y `FirmaApilada.astro` (`kiko.` sobre `lareo`, el titular de la portada; con `foto` mete la foto dentro de las letras), las dos en vectores y **GENERADAS**: no se editan a mano, `TiraCategoria.astro` (carrusel horizontal con relieve 3D de cada categoría en la portada), `Nav.astro` (logo + botón MENÚ + menú a pantalla completa; **opción `centrado`**, 02/12/2026: píldora flotante arriba en el medio con logo, accesos rápidos con marca de la sección actual, **submenú de categorías bajo «Trabajo»** (prop `sub` en cada enlace: píldora y menú a pantalla completa), tono y MENÚ; flota sobre las fotos y no ocupa sitio, así que la página que la use debe empezar a 100svh; por ahora SOLO en `/prueba/`, pendiente de que el dueño decida si pasa a toda la web), `Slot.astro` (hueco imagen/vídeo/placeholder), `FlipCard.astro` (tarjeta HISTORIA ↻), `Composicion.astro` (maqueta impresa, la de por defecto), `CarruselVertical.astro` (pila con relieve) y `MosaicoMarca.astro` (rejilla densa a sangre); cuál se usa lo decide `galeria_estilo` del proyecto.
- `web/src/lib/categorias.ts` — las **5 categorías fijas** (id, orden, layout portada, SEO por categoría). Añadir/renombrar categoría se hace AQUÍ + en el enum de `content.config.ts` + en los dos selectores de `config.yml`.
- `web/src/lib/archivo.ts` — `codigoArchivo()` (genera `KL—001` por orden cronológico) y `ACENTOS` (5 colores de proyecto con contraste comprobado).
- `web/src/lib/seo.ts` — JSON-LD: LocalBusiness (geo A Coruña), Person, migas.
- `web/src/styles/global.css` — **todos los estilos** (un solo archivo). Empieza con los tokens `:root`.
- `web/public/admin/config.yml` — configuración del panel Decap. **Rutas relativas a la RAÍZ del repo → llevan prefijo `web/`.** Previews desactivadas.
- `web/public/marca/` — paquete de logo (identidad v3.1): firma `wordmark*.svg` (con punto rojo; `-un-color` toda de un color; `-apilado` para la portada) y `wm-*.png` (limpia y expresiva, negro/crema), monograma `kl.` (`monograma*.svg` con punto; `monograma-solo*` sin él; `mono-*.png`) y avatares. Favicon y `apple-touch-icon.png` en `web/public/`. **Todo sale de `web/scripts/marca/`** (`generar.py` saca los vectores y los componentes desde las imágenes de `fuente-lamina/`; `exportar.cjs` saca los PNG con Chromium; las instrucciones van en la cabecera de cada uno). Si cambia el dibujo, se regenera todo, no se toca a mano.
- `site/`, `project/`, `chats/` — referencia del diseño original. **No tocar.**

## Modelo de contenido (colecciones; esquema en `content.config.ts`, panel en `config.yml`)

- **fotos** (`.md`): `titulo`, `categoria`, `fecha`, `imagen?`, `clip?` (MP4 corto), `alt?`, `historia?` {titulo, meta, texto, proyecto?}. Alimentan portada y galería de categoría. Con `historia` → tarjeta flip.
- **proyectos** (`.md`): `borrador` (los nuevos nacen en borrador; ver «Contenido sin fotos»), `titulo`, `categoria`, `formato` (**proyecto** = encargo con caso de estudio · **sesión** = reportaje, fotos + explicación corta; lo decide el dueño, 26/11/2026; sale como etiqueta «SESIÓN» y como tercer filtro «PESO» en `/trabajo`; los existentes llevan `formato: proyecto` escrito), `tipo` (eje distinto: qué ES el trabajo → `/archivo`, ver `src/lib/tipos.ts`), `fecha`, `destacado` (portada), `cliente`, `anio`, `servicios`, `entrega`, `titular`, `reto?`, `idea?`, `ejecucion[]`, `color` (rojo/azul/verde/violeta/mostaza), `localidad?`, `descripcion_seo?`, `portada?`, `portada_clip?` (MP4 corto que se reproduce solo, en bucle y sin sonido en la cabecera del proyecto; `portada` sigue siendo obligatoria: es el fotograma de espera, la foto de las tarjetas y del enlace compartido; `Slot` con `fondo`; pausado si hay `prefers-reduced-motion`), `galeria[]` {etiqueta, imagen?, clip?}, `fotos[]`, `galeria_estilo` (composicion|carrusel|mosaico), `bloques[]` {estilo composicion|libro|carrusel|contactos|mosaico, titulo?, fotos[]} (si hay bloques MANDAN sobre `galeria_estilo` y las fotos; los clips de `galeria` salen aparte, en su fila), `acreditacion?` {imagen, pie?}, `video?` {titulo, etiqueta, archivo? (MP4), url? (embed), imagen?}. El cuerpo md es la historia.
  - Los campos del panel están ordenados para el móvil: básicos → fotos y vídeo → ficha → textos → lo que casi nunca se toca. Si añades un campo, colócalo en su bloque.
- **proceso** (`.md`): `titulo`, `zona` (now/building/released/next), `fecha`, `imagen?`, `anotacion?`, `proyecto?`. El cuerpo md explica qué es. Alimenta `/proceso`.
- **paginas/general.json** (singleton): textos globales — hero (`hero_estilo` fondo/tarjeta/letras, `hero_imagen`; el titular ya NO es texto editable: es la firma en vectores), `manifiesto`, `aportes[]`, `aportes_cierre`, `cierre`, `sobre_mi`, `clientes[]`, `redes[]`, `reel`, `email`, `telefono`, `seo`, `direccion`, `marquesina`, `localizacion`, `secciones` (8 casillas para encender/apagar bloques de la portada; todas `true` por defecto).

**Regla de oro:** cualquier campo nuevo se añade EN LOS DOS sitios — `content.config.ts` (zod) y `config.yml` (Decap, con `hint:` en español). Si no, o rompe el build o el dueño no lo ve.

## Sistema de marca (tokens en `:root` de global.css)

- Colores: `--kl-black #0B0B0B` (negro carbón), `--kl-paper #F2EFE8` (blanco papel), `--kl-red #FF4A32` (rojo flash, SOLO acento), `--kl-gray #9B9B95`. Alias: `--negro --crema --rojo --gris`.
- Tipografías: `--display` Bricolage Grotesque (400/600/800, titulares y cuerpo), `--mono` IBM Plex Mono (400/500/600, metadatos/códigos). No añadir una tercera.
- Titulares en mayúsculas, letter-spacing negativo. **Excepción: la firma y el titular del hero van en MINÚSCULAS (`kiko.lareo`).** Rojo como señal (números, líneas, estado activo), nunca como fondo dominante.
- **Escala tras la pasada del 04/11/2026 ("el silencio con tu color"):** los titulares bajaron de tamaño y de peso (800 → 600). El manual de marca lo pedía en su pág. 13: "no convertir siempre el 800 condensado en protagonista". Quedan **dos** momentos altos a propósito, y solo dos: el nombre del hero de la portada (la puerta de entrada) y `.cierre-cta` (el momento de conversión). Si añades un tercero, quita uno.
- **Identidad v3.1 (26/11/2026): la firma es `kiko.lareo`, en minúsculas, con el punto como seña.** El dueño recibió una propuesta de identidad («Brand System 3.1», boceto en validación) y dijo: «todo esto es una idea, manda lo que tú digas, coge lo correcto y lo hacemos». **Se adoptó:** firma en minúsculas de un solo color; tres usos (limpia = web, presupuestos y créditos; expresiva = el mismo dibujo con desgaste, solo portadas y piezas que pidan energía; marca de agua = la limpia, pequeña); monograma `kl.` con punto REDONDO rojo (antes `KL.` con cuadrado). **No se adoptó:** las tipografías de la lámina (Kanio, Airone, Nuega, pincel; el propio PDF dice «licencias por validar» y son descargas extra: la web sigue con Bricolage + IBM Plex Mono) ni el terracota (`#983F2E`: 5,9:1 sobre papel pero 2,9:1 sobre negro; la paleta sigue siendo la del manual). **El © de la lámina no era intencionado y no está.** **Dibujo final (26/11/2026): manda el diseño DEL DUEÑO (propuesta A), no el que yo había rehecho con Bricolage (B, retirado).** El dueño comparó A y B, dijo «Pego un poco más el punto y vamos con el nuevo. Me gusta más». La lámina solo existe como imagen, así que se vectorizó: la firma se traza de la portada del PDF (curvas); el monograma `kl` se reconstruye con sus medidas (el original es rugoso, y autotrazarlo daba esquinas mordidas): palos rectos, diagonales paralelas y una rendija de ~16 entre la punta del brazo y la l, como en la lámina. El punto del monograma va pegado a la l (separación = 27 % del palo) y es SIEMPRE un círculo exacto, rojo. La firma de la cabecera lleva el punto rojo (`.firma-punto`); la portada usa la firma apilada `kiko.`/`lareo` como titular (por eso `hero_titular` desapareció del panel). En el texto corrido el nombre sigue siendo «Kiko Lareo»; la minúscula es solo el logo y el hero.
  - **Iconos de pestaña: los navegadores guardan el favicon DÍAS.** Los enlaces de `Base.astro` llevan `?v=N`; si cambia el icono, hay que subir ese número o cada visitante (y el dueño) sigue viendo el antiguo. `favicon-32.png` y `favicon-48.png` llevan el monograma recortado a la tinta y casi a sangre para leerse a 16-32 px. Va por `?v=4` desde el cambio de identidad (26/11/2026).
  - Conocido y sin resolver: el rojo `#FF4A32` da 2,9:1 sobre papel en texto pequeño (números, «VER PROYECTO →», mono de 11 px), por debajo del 4,5:1. No se ha tocado.
- **Tono oscuro (opcional, 09/11/2026).** Botón ◐ en la cabecera; `data-tema="oscuro"` en `<html>`, guardado en `localStorage` (`kl-tono`) y aplicado por un script en el `<head>` ANTES de pintar (si no, fogonazo de blanco). **Por defecto claro y NO sigue el ajuste del sistema**: la identidad es el papel. Cuatro tokens cambian con el tono: `--fondo`, `--tinta`, `--bloque` (secciones oscuras) y `--slot-bg`. `--crema` y `--negro` NO cambian nunca: son la paleta fija (papel de las notas del tablero, texto sobre fotos). **Regla al escribir CSS nuevo: fondo/texto/líneas de la página → `--fondo`/`--tinta`; bloque oscuro → `--bloque`; texto encima de una foto → `--crema`.** Los colores de proyecto tienen versión clara en `ACENTOS_OSCURO` (`lib/archivo.ts`): los originales daban 2,8–3,7:1 sobre negro.
- Toda animación respeta `prefers-reduced-motion` y no bloquea la carga. Ante la duda, gana la fotografía.

## Despliegue — IMPORTANTE

- Cada push a `main` debería desplegar en Netlify solo, **pero el webhook se salta pushes de forma intermitente** (los commits del panel de Decap sí despliegan; los pushes de código a veces no).
- Tras cada push a `main`, **avisar al dueño de que confirme/pulse "Trigger deploy" en Netlify** si no aparece el commit nuevo. No dar por publicado algo solo porque el push funcionó.
- Rama de trabajo de esta línea: `claude/project-context-review-m4mzmq`. El panel commitea directo a `main`: `git fetch/merge origin main` antes de trabajar.

## Ver cambios de verdad (recipe de captura)

No hay salida a servicios externos como instagram.com (los embeds no cargan en pruebas). Para ver el render:
```
cd web && npm run build
cd dist && python3 -m http.server 4321 &     # 'serve' puede fallar; usar python
# Playwright: NO fijar la versión de chromium, cambia con el entorno.
#   ls /opt/pw-browsers/   →  p. ej. chromium-1243/chrome-linux64/chrome
# (playwright-core se instala en el scratchpad, no en el proyecto)
```

**ffmpeg** (para inspeccionar/convertir vídeos y para redimensionar fotos si Pillow
falla): `pip install imageio-ffmpeg`. OJO: pip puede instalar en otra versión de
Python que la del `python3` por defecto; si el import falla, coger el binario a mano
de `/usr/local/lib/python3.*/site-packages/imageio_ffmpeg/binaries/`.
Pillow ha aparecido roto (`cannot import name '_imaging'`): para escalar imágenes
sirve `ffmpeg -i in.jpg -vf scale=820:-2 -q:v 6 out.jpg`.

## Probar el PANEL de Decap sin login (¡importante!)

Sí se puede abrir y probar el panel aquí. `config.yml` ya trae
`local_backend: true`, así que **no hace falta Netlify Identity**:

```
# 1) proxy de ficheros de Decap, SIEMPRE desde la raíz del repo
#    (config.yml lleva rutas con prefijo web/)
npm install --no-save --prefix <scratchpad> decap-server
cd /home/user/kiko-lareo-web && node <scratchpad>/node_modules/decap-server/dist/index.js   # puerto 8081

# 2) unpkg.com está BLOQUEADO por el proxy → bajar el bundle de npm
#    OJO: instalar decap-cms y decap-server en la MISMA carpeta hace que npm
#    se cargue el otro. Usar prefijos distintos (p. ej. <scratchpad>/srv).
npm install --no-save --prefix <scratchpad>/cms decap-cms@^3.0.0   # OJO: `npm init -y` antes en cada carpeta; sin package.json npm sube al padre y BORRA lo que haya (se llevó playwright-core y decap-cms el 09/11/2026)
cp <scratchpad>/node_modules/decap-cms/dist/*.js web/dist/admin/vendor/

# 3) admin de PRUEBA en dist (NO tocar web/public/admin/index.html,
#    que en producción debe seguir cargando unpkg + netlify-identity)
#    <script src="vendor/decap-cms.js"></script>  y nada más

# 4) servir dist y abrir con Playwright; pulsar "Iniciar sesión"
#    (con local_backend no pide credenciales)
```

Visto así, con viewport 390x844: la lista de entradas se ve bien, pero
**al abrir una ficha el ancho salta a 800 px** y el móvil lo encoge todo.
Causa localizada: `min-width: 800px` en `EditorContainer` y en
`ToolbarContainer` (clases de emotion con hash → usar selectores
`[class*="EditorContainer"]`, nunca el hash completo).

## Contenido sin fotos: NUNCA se publica (regla del dueño, 09/11/2026)

«A partir de ahora no dejemos proyectos o cosas sin fotos: las dejamos en borrador y publicamos cuando esté completo.»

- **Un proyecto nuevo solo se crea cuando ya se tienen TODAS sus fotos** (portada incluida). Si el dueño pasa la lista de lo pendiente sin fotos, NO se crean archivos: se apunta y se espera.
- Para lo que se cree desde el panel hay un campo `borrador` (casilla; **por defecto marcada en fichas nuevas**). Un proyecto es visible solo si `borrador` es falso **y** tiene `portada`. Si se desmarca sin portada, el compilador lo avisa con `⚠ "X" NO se publica` y no sale.
- **Todas las páginas leen proyectos y fotos por `src/lib/contenido.ts` (`proyectosVisibles()`, `fotosVisibles()`), NUNCA con `getCollection` directo.** Si una página nueva usa `getCollection('proyectos')`, un borrador se colará en portada, `/trabajo`, «siguiente proyecto» y sitemap.
- **Los proyectos existentes llevan `borrador: false` escrito a propósito.** Decap rellena con el `default` (marcado) cualquier campo que falte en el archivo: sin la línea, abrir un proyecto publicado desde el panel y guardarlo lo escondería de la web.
- Pendiente de aplicar la misma regla: el retrato de «Sobre mí» y el fotograma del reel siguen saliendo como recuadro gris hasta que haya foto.

## Gotchas aprendidos

- **Slugs:** el `slug` de proyecto sale del `titulo`; títulos largos → URLs kilométricas malas para SEO. El panel avisa de usar títulos cortos. Corregir renombrando el `.md`.
- **Peso:** vídeos subidos y fotos viven en el repo. Fotos en JPG (no PNG de 1–2 MB); clips MP4 H.264 < ~20 MB. Piezas largas → URL de YouTube/Vimeo, no subir. Nunca subir RAW (.cr3).
- **Embeds verticales** (Instagram/TikTok): marco estrecho centrado (`.embed-vertical`) + script que ajusta alto por postMessage. Horizontales (YT/Vimeo) → 16:9.
- **Entregas a clientes:** se usa Pixieset (externo), no se suben al repo.
- **Textos que suenan a máquina (el dueño lo detecta y lo odia, 04/11/2026).** Lo que delataba al "Sobre mí" original: (1) dos puntos seguidos de una lista de cuatro cosas con la misma forma ("la tensión de un sprint, el caos bonito de un concierto, la actitud de un lookbook…"); (2) el adjetivo poético fabricado ("el caos bonito"); (3) frases de catálogo encadenadas ("cámara en mano, sin poses forzadas y con obsesión por el detalle"). **Regla: frases cortas, hechos concretos de trabajos reales, y como mucho DOS elementos en una enumeración.** Si un párrafo sirve para cualquier fotógrafo, está mal.
- **El nombre NO está registrado: nada de ® (ni ™) junto a «Kiko Lareo»** (el dueño lo pidió el 12/11/2026). Lo mismo que no inventar años de experiencia: no afirmar algo que no es cierto. El © del pie (derechos de autor) sí se queda: no requiere registro. El código del hero aún pinta una ® pequeña si el titular acaba en ella, por si algún día se registra.
- **Sin datos inventados:** el dueño lleva <1 año; no poner años de experiencia, "desde 20XX" ni nº de proyectos falsos.
- **`hidden` vs `display`:** varios elementos se ocultan con el atributo `hidden` (el visor, las tarjetas del archivo al filtrar). Si el CSS les fija un `display`, ese `display` GANA al atributo y el elemento sigue ahí. El visor cerrado llegó a tapar toda la web y a tragarse todos los clics por esto. Regla: al ocultar con `hidden`, añadir siempre `.loquesea[hidden] { display: none; }`.
- **NO hay subida múltiple de fotos en Decap 3 (comprobado en el código, 28/09/2026).** El botón de subir crea el input **sin** el atributo `multiple` (`<input type="file" accept="image/*">`, hardcodeado en `FileUploadButton`) y el manejador se queda con el primero: `const{files:a}=e.dataTransfer||e.target, s=[...a][0]`. Probado también `allow_multiple: true` en el campo y ctrl+clic en la biblioteca: sigue insertando una sola. **No perder tiempo buscando la opción de configuración: no existe.** Salidas reales: (a) subir de una en una, (b) que el dueño pase las fotos y se suban por repo, (c) cambiar a una biblioteca externa (Cloudinary/Uploadcare), que sí soporta `multiple: true` pero saca las imágenes del repo.
- **En la composición, el ancho de una foto es SIEMPRE un porcentaje.** En móvil `.compo-pieza` tenía `width: auto`: el bloque de ancho completo cogía el tamaño real de la foto (1800 px) y salía barra horizontal en toda la página. Se vio el 09/11/2026, al llenar Riazor de fotos: hasta entonces no había contenido suficiente para que se notara.
- **`.slot` lleva `height: 100%`** para llenar los huecos de las rejillas. Si lo reutilizas fuera de una rejilla (p. ej. dentro de una tarjeta), hay que devolverle `height: auto` o el contenido siguiente se sale de la caja. Pasó en las notas del tablero.
- **Tira de categoría de la portada (pedida por el dueño, 09/11/2026).** Cada categoría enseña un carrusel horizontal con relieve 3D (`TiraCategoria.astro`) con TODAS las fotos de sus proyectos (galería + `fotos[]`, sin la portada salvo que sea la única) más las fotos sueltas de la categoría, repartidas en rondas (una de cada proyecto) y con tope de 40. Sustituye a la rejilla de tres celdas; **las tarjetas que giran (`historia`) ya no salen en la portada**, solo en las páginas de categoría. Scroll nativo con imanes; el relieve lo calcula un script (`--d`, `--a` por foto). **OJO: el giro va en el `<a>` y NO en el `<li>`**: `scroll-snap` mide la caja ya transformada y, con las fotos lejanas hundidas por la perspectiva, el recorrido se cortaba a media tira (se quedaba en la 31 de 40). Y los atributos `data-*` de los enlaces no deben coincidir con los de los textos de debajo (`querySelector` cogía el primer enlace y le escribía texto encima).
- **Movimiento de la web — NUEVA DIRECCIÓN (26/11/2026):** el dueño pidió una web mucho más dinámica; la regla de «no añadir movimiento sin quitar otro» queda **sustituida** por el plan de `ROADMAP.md` («Pasada de movimiento»). Se mantiene: peso bajo, sin librerías, móvil primero, `prefers-reduced-motion`, la foto manda. `Bloques.astro` reparte los bloques de un proyecto; `Libro.astro` (hojas 3D en escritorio, tira deslizable en móvil) y `Contactos.astro` (tira de negativos, abre el visor) son nuevos. Un bloque con menos de 2 fotos se enseña en composición. **Libro: el contenedor NO lleva `data-visor`** (pulsar pasa hoja).
- **Movimiento anterior (decidido con el dueño, 28/09/2026):** menú a pantalla completa (`Nav.astro` + script en `Base.astro`), carrusel vertical con relieve en proyectos, texto que se enciende palabra a palabra (`[data-encender]` en la portada) y UN solo momento de tipografía cinética, en `.cierre-cta`. Todo degrada sin JS y respeta `prefers-reduced-motion`. No añadir más movimiento sin quitar otro.
- **Tres formas de enseñar las fotos de un proyecto**, elegidas con `galeria_estilo`: `composicion` (por defecto; maqueta impresa, cada bloque con otro reparto, ciclo fijo de 5 en `Composicion.astro`), `carrusel` (secuencia, una a una) o `mosaico` (todas juntas a sangre, para trabajos de marca).
- **Lo que el dueño valora de las webs que le gustan NO es el color** (lo dijo él, 04/11/2026): son "las composiciones, estructura, transiciones y movimientos". Traducción práctica: huir de las rejillas de celdas iguales. Dos fotos seguidas no deberían tener el mismo ancho ni la misma altura. El mosaico usa un patrón fijo de 12 posiciones sobre 6 columnas que suma 36 celdas, múltiplo de 6: así nunca queda un hueco suelto. Si cambias el patrón, mantén esa condición.
- **NUNCA recortar una foto para hacer la portada (el dueño lo detectó el 02/12/2026: salían duplicadas).** Un archivo recortado cuenta como OTRA foto en tiras y galerías. La portada es la foto ORIGINAL y el campo `portada_encuadre` (arriba / un poco arriba / centro…, es un `object-position`) decide qué franja se ve en las cajas apaisadas; `Slot` lo recibe como `posicion` y hay que pasárselo en todo sitio donde se pinte una portada. La tira de la portada (`index.astro`) lee `bloques[]`, `galeria[]` y `fotos[]`, quita la portada y las repetidas.
- **Ojo con las portadas que son montajes:** la de `coimbra-se-puso-la-bufanda` lleva "KL_ARCHIVE / 001" y "DEPORTES / COIMBRA" quemados dentro del PNG, y se duplican con las etiquetas que pinta la propia página. Las portadas tienen que ser la foto limpia.
- **Visor de fotos:** entra por las imágenes dentro de `[data-visor] .slot.filled img`. Para que una galería nueva lo tenga, basta con marcar su contenedor con `data-visor`. Las tarjetas que giran (`.flip`) se excluyen a propósito.
