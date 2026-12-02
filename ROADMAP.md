# Roadmap — kikolareo.com

Estado del rediseño "KL / Visual Archive → Una idea, muchas formas".
Última actualización: 15/09/2026. Los cambios se desarrollan en ramas y se
publican al fusionar a `main` (Netlify despliega automáticamente).

---

## ✅ Hecho

- **Cumplimiento legal y privacidad** (jul 2026): páginas /aviso-legal y
  /privacidad (LSSI + RGPD, con apartado de cookies), casilla de
  consentimiento obligatoria en el formulario, enlaces en los pies, datos
  identificativos editables en el panel (paginas → Datos legales).
  ⚠️ Pendiente de Kiko: rellenar su NIF (obligatorio) en el panel.
  No hace falta banner de cookies (la web no usa cookies de seguimiento).
- **Tipografías alojadas en la web** (jul 2026): Bricolage + IBM Plex Mono
  servidas desde /fonts/ (woff2, OFL); fuera Google Fonts. Sin peticiones
  a Google, más rápido y sin enviar IP del visitante fuera de la UE.
- **Identidad v3.1** (26/11/2026): la firma pasa a `kiko.lareo` en minúsculas y vectores, monograma `kl.` con punto rojo redondo, generador en `web/scripts/marca/`; ver CLAUDE.md. Versión final = el dibujo del propio dueño (vectorizado), con el punto pegado a la `l`; portada con la firma apilada `kiko.`/`lareo`. (Antes —**Logo y favicon**, jul 2026—: wordmark KIKO LAREO + monograma KL. (con
  cuadrado rojo) en /public/marca/ (PNG negro/crema + SVG + avatares);
  favicon y apple-touch-icon montados.)
- **Índice del proyecto**: CLAUDE.md en la raíz (se carga solo en cada
  sesión) + este ROADMAP.md.
- **Extras post-Fase 4** (17/07/2026): categoría nueva **Naturaleza** (05,
  con página /naturaleza y SEO propio, para fotos personales de costa y
  paisaje); **clips de vídeo subibles** (MP4) en la colección de fotos y en
  las galerías de proyecto — se pueden mezclar fotos y clips — y campo
  "vídeo subido" en el vídeo principal del proyecto (la URL de
  YouTube/Vimeo queda para piezas largas); arreglo del primer proyecto
  real (URL corta /proyectos/coimbra-se-puso-la-bufanda, descripción SEO
  y embed de Instagram) y pista en el panel para que los títulos sean
  cortos; retirado un RAW (.cr3) subido por error a la biblioteca.
- **Fase 4 — Contacto y conversión** (17/07/2026): contacto como
  mini-brief con Netlify Forms ("¿Qué quieres hacer?" + "¿En qué punto
  está?" + "Cuéntamelo como te salga" + VAMOS A DARLE FORMA →), con
  honeypot antispam y página /gracias (noindex, fuera del sitemap);
  redirect de tokens de Netlify Identity a /admin (recuperación de
  contraseña del panel, pendiente desde la sesión inicial); enlace
  "saltar al contenido" y foco accesible en las opciones del brief.
  ⚠️ Pendiente de Kiko: activar la notificación por email de los envíos
  en Netlify (Site → Forms → Form notifications).
- **Fase 3 — Proyectos como casos de estudio** (17/07/2026): página de
  proyecto en secuencia EL RETO → LA IDEA → LA EJECUCIÓN → historia →
  EL RESULTADO (campos opcionales: vacíos, la página funciona como antes);
  código de archivo en la cabecera y en el nav; transición cinematográfica
  tarjeta→proyecto con view transitions nativas (cross-document, sin
  librerías); barra de progreso IDEA━FORMA━RESULTADO; color de acento por
  proyecto (lista cerrada de 5); "SIGUIENTE HISTORIA →" y fórmula de pies
  de foto en el panel. Ajustes de identidad de la misma fecha: hero partido
  con máscara, titular del hero editable (KIKO LAREO), categoría
  Comida→Hostelería (URL incluida) y retirada de fechas/cifras sin respaldo.
- **Fase 2 — Portada editorial** (17/07/2026): hero con titular
  "HISTORIAS CON LUZ" en tres estilos (fondo / tarjeta / **letras-máscara**,
  elegible desde el panel), Selección de proyectos con código de archivo
  autogenerado y casilla "Destacado", menú como índice editorial numerado,
  manifiesto con tipografía que se revela al hacer scroll, sección
  "PUEDO ENTRAR EN UN PROYECTO PARA…" (editable, con la lista antigua de
  servicios como respaldo) y pie vivo "¿ACABAMOS? O EMPEZAMOS ALGO.".
- **Fase 1 — Sistema visual base** (fusionada en `main`, 17/07/2026):
  tipografías Bricolage Grotesque + IBM Plex Mono, paleta del manual
  (negro carbón, blanco papel, rojo flash, gris técnico), botones editoriales
  texto + flecha con línea roja, línea roja en cabecera, firma gráfica en el
  pie, foco de teclado visible y "reducir movimiento" respetado.
- Web desplegada en Netlify con dominio kikolareo.com, panel Decap CMS
  operativo, SEO por categoría, sitemap, robots, JSON-LD y página 404.
- Redirects 301 de kikolareo.es → kikolareo.com confirmados.

## 🎞️ Pasada de movimiento (pedida por Kiko, 26/11/2026)

«Ahora son muy dinámicas todas [las webs]. Y la nuestra en muchos lados quedó muy estática y aburrida.» Le gustaron las 14 ideas. **Esto sustituye a la regla de «no añadir más movimiento sin quitar otro» (28/09).** Siguen mandando la foto, el peso bajo (CSS y JS a mano, sin librerías), el móvil primero (los visitantes llegan de Instagram) y `prefers-reduced-motion`.

Orden acordado:
1. ✅ **Bloques de fotos por proyecto** (campo `bloques` en `proyectos`: composición · libro · carrusel · hoja de contactos · mosaico, cada uno con su rótulo). Libro = hojas 3D en escritorio y tira deslizable en móvil. Probado en AUARA x CERO DE COSTA.
1k. ✅ Quitada de la portada la sección «encuadres a pantalla completa» (parejas de fotos grandes): el dueño no le veía sentido (02/12/2026). Sus fotos vuelven a los carruseles.
1j. ✅ **TODO EN PRODUCCIÓN (02/12/2026).** Portada nueva (`index.astro`), «Todo el trabajo» (`/trabajo`), ficha de proyecto y menú flotante `NavWeb` en TODAS las páginas. `/prueba/*` redirige a `/`. Copia de lo anterior en `web/respaldo/2026-12-02/` (+ `/portada-anterior/` en privado). **Pendiente:** retrato del dueño (recuadro gris en Sobre mí); `/proceso` (tablero) está vacío: decidir si se llena desde el panel o se redirige a `/#proceso`; páginas de categoría con el estilo antiguo bajo el menú nuevo; Hostelería (solo Cabrio Fest) a la espera de Atún Roxo y de admitir vídeos en el carrusel; medir en móvil real.
1i. ✅ **Portada nueva completa y alimentada por el panel (02/12/2026).** Cabecera solo con fotos (los vídeos no arrancaban en móvil); campo `cabecera` en cada proyecto; proceso, aportes y encuadres automáticos; Sobre mí completo, clientes y formulario de contacto añadidos; casillas `secciones` respetadas; copia de seguridad en `web/respaldo/2026-12-02/`. **Falta:** retrato del dueño; adaptar `/deportes…` y `/proceso` al menú nuevo; pasar todo a producción de una vez (portada→`index.astro` con su SEO/JSON-LD, `/prueba/trabajo/`→`/trabajo`, `/prueba/proyecto/`→`/proyectos/[slug]`, menú `centrado` en toda la web) cuando el dueño dé el visto bueno.
1h. 🧪 **Propuesta de FICHA de proyecto en `/prueba/proyecto/<slug>/` (02/12/2026)**, copia de `proyectos/[slug].astro` con: menú nuevo (píldora), cabecera a pantalla completa (86svh en móvil) con el encuadre de cada portada, píldora inferior `‹ KL—014 · TÍTULO ›` con lo leído dentro (sustituye a la barra de progreso), sesiones con las fotos ANTES que el texto (sin reto/idea/ejecución) y «siguiente proyecto» grande con foto. Si el dueño la aprueba, los cambios se llevan a la ficha real (`proyectos/[slug].astro`, quitando noindex y recuperando JSON-LD y el `view-transition-name`).
1g. 🧪 **Propuesta para `/trabajo` en `/prueba/trabajo/` (02/12/2026).** Idea recuperada de las descartadas, en ligero: LISTA de nombres grandes con UNA foto que sigue al cursor (solo ratón; en móvil, miniatura en cada fila) + vista FOTOS en columnas de alturas distintas + interruptor LISTA/FOTOS; filtros de siempre pero solo la categoría a la vista (tipo y peso en «MÁS FILTROS»); los títulos largos se parten en vez de cortarse. Pendiente de que el dueño la vea; si la aprueba sustituye a `src/pages/trabajo.astro` (mantener título, descripción, JSON-LD de migas y el 301 de `/archivo`).
1f. 🧪 **Camino a poner `/prueba/` como portada principal (02/12/2026).** El dueño la aprueba («me encanta la portada, lo de las categorías quedó tremendo») pero pidió NO sustituir nada todavía: antes se guarda la portada actual en `/portada-anterior/` (copia privada: noindex, fuera del sitemap) y se decide el resto. Hecho hoy: copia de seguridad; vídeos de la cabecera arreglados en móvil (ya no esperan a que el vídeo esté descargado: iOS no lo baja hasta darle a reproducir; se enseña el fotograma de espera y, si el móvil no deja reproducirlo, se salta); «MIS ÚLTIMOS PROYECTOS» + «VER TODOS →» ANTES de las categorías (las 6 portadas más recientes; las categorías no repiten esas portadas); fotos verticales de los carruseles encuadradas arriba (`50% 24%`). **Antes de publicar:** (1) decidir `/trabajo` (¿lista actual, selector Montra o los dos con interruptor?), (2) revisar las fichas de proyecto con el menú nuevo (la ficha aún usa la cabecera antigua), (3) pasar `prueba.astro` → `index.astro` quitando la etiqueta de pruebas, el noindex, las anclas y el filtro del sitemap, y restaurar JSON-LD/SEO. **Hostelería:** el dueño añadirá vídeos y fotos de Atún Roxo (hoy solo hay Cabrio Fest); el carrusel de categoría aún no admite vídeos (`clip`), habrá que añadirlo.
1e. 🧪 Carruseles por categoría con el formato Montra (`CarruselMontra`), probados en `/prueba/` (02/12/2026): mantienen el concepto de la tira por categorías de la portada original. Si el dueño los aprueba, sustituyen a `TiraCategoria` en la portada real y las páginas `/deportes`, `/eventos`… siguen siendo su «VER TODO →».
1d. 🧪 Menú flotante centrado arriba (píldora) en `/prueba/` (02/12/2026), primera petición tras ver 5 referencias (Montra, Golf le Fleur, NextZen, Zapiens, Siena). Valoración crítica: ver chat del 02/12. Siguiente candidato fuerte: selector de proyectos a pantalla completa estilo Montra (tira de miniaturas, fondo = foto activa, título grande, cliente · fecha · lugar) y, en las fichas, la píldora con el proyecto actual y ‹ › para pasar de uno a otro (estilo Siena).
1c. 🧪 `/prueba/` v3 (02/12/2026): el dueño la encontró pesada y recortó: fuera escena 3D, remolino, rastro, lienzo, hoja de contactos y pilas. Le gustan PROCESO, «Lo que aporto» y la galería de fotos; pide cabecera con carrusel/vídeo a pantalla completa y nombre siempre visible. Pendiente: decidir qué piezas pasan a la web real y buscar más ideas con potencia (ver propuestas en el chat del 02/12).
1b. 🧪 **Banco de pruebas en `/prueba/`** (01/12/2026): escena 3D, hoja que sube, carrusel con hilo, pilas, encuadres y mosaico, con el contenido real. Pendiente de que el dueño lo vea y diga qué piezas se llevan a la web de verdad y dónde (portada, `/trabajo`, proyectos).
2. ⏳ Transición entre páginas con la propia foto (tarjeta → portada del proyecto).
3. ⏳ `/trabajo` como índice (lista/rejilla, miniaturas al pasar, filtros que reordenan con animación).
4. ⏳ Titular de la portada vivo (la foto que hay dentro de las letras cambia o se mueve).
5. ⏳ Detalles: fotos que «revelan» al entrar, portada de proyecto que se encoge al bajar, «Selección» como lista grande con foto flotante, sección fijada con scroll horizontal, cursor propio («VER», «ARRASTRA»), retrato de «Sobre mí» con cambio, clientes que entran uno a uno, **el punto rojo de la marca como cursor / progreso / «cargando»**.

## ✔️ Decisiones tomadas

1. **Frase de portada** (17/07/2026): se sigue con **"HISTORIAS CON LUZ"**.
   "UNA IDEA. MUCHAS FORMAS." queda en reserva para cuando haya ~6 casos de
   estudio publicados (ver Fase 6).
2. **Entregas a clientes** (17/07/2026): se usa **Pixieset** para las
   galerías privadas. La sección "Entregas" propia queda aparcada.
3. **Despliegue**: mientras la web no esté anunciada se puede desplegar
   directamente a `main` para probar en producción.

## 🧭 Principios acordados (no se negocian sin hablarlo)

- **Las páginas de categoría y su SEO se conservan** (`/deportes`, `/eventos`,
  `/moda`, `/comida`): la narrativa puede ser "una idea, muchas formas", pero
  las URLs y títulos siguen diciendo "fotógrafo y videógrafo en A Coruña".
- **El discurso va medio paso por delante del portfolio, nunca tres**: nada
  de presentarse como estudio/agencia hasta tener casos que lo respalden.
- **Los códigos de archivo y las selecciones de portada se generan solos**:
  Kiko nunca mantiene numeraciones ni listas a mano.
- **Toda animación**: explica el posicionamiento, funciona (o degrada bien)
  en móvil, respeta "reducir movimiento" y no penaliza la carga.
- Cualquier campo nuevo de contenido se añade en `content.config.ts` Y en
  `public/admin/config.yml`, con `hint` en español.

## 📅 Fases pendientes

---

# ✅ Plan del 15/09 — HECHO (pendiente de que Kiko lo pruebe)

Los pasos 1 a 4 están implementados, compilados y probados en navegador
(escritorio 1400 px y móvil 390 px): 0 errores de JS, 0 scroll lateral, y
el panel abierto de verdad con la receta de `CLAUDE.md`.

- **Panel en el móvil**: sueltas las dos reglas `min-width: 800px` de Decap
  (estilos en `public/admin/index.html`). Medido: el ancho ya no salta a
  800 px y no desborda nada.
- **Encender/apagar secciones**: `secciones` en `paginas` (8 casillas, todas
  encendidas por defecto). Apagar no borra.
- **Orden de campos del proyecto**: las fotos suben del píxel 3140 al 822.
  El formulario NO es más corto (4067 px, antes 3427) porque se añadieron
  dos campos; lo que cambia es que lo que más se usa está arriba.
  `ejecucion` lleva `minimize_collapsed` (de 515 px a 137 px).
- **Acreditaciones**: campo `acreditacion` {imagen, pie} en proyectos, con
  aviso en el panel de tapar el QR/código de barras. Se pinta como un pase
  girado junto al código de archivo. Probado con una imagen temporal.
- **Índice /archivo**: campo `tipo` (5 valores, ver `src/lib/tipos.ts`) y
  página filtrable. Los 9 proyectos existentes ya llevan tipo asignado.
  Enlace añadido al menú de portada.
- **Visor a pantalla completa**: en galerías de proyecto y de categoría.
  Teclado (Escape, flechas), pie de foto, contador, y foco devuelto al
  cerrar. Entra por `[data-visor]`; las tarjetas que giran quedan fuera.

⚠️ **Trampa encontrada y corregida, no repetirla**: `.visor` y
`.archivo-item` fijan `display`, que gana al atributo `hidden`. Sin
`.visor[hidden]{display:none}` el visor cerrado tapaba TODA la web y se
tragaba cualquier clic. Si se añade otro elemento que se oculte con
`hidden`, hay que apagar su `display` a mano.

**Pasos 5 y 6 sin empezar**: la sección de prensa (pedida el 28/09) y los
clientes como pestañas de archivador.

---

# ✅ Rediseño 2027 — las 5 piezas elegidas (28/09/2026), HECHAS

Kiko revisó la propuesta (artifact "Dirección visual KL 2027") y eligió
cinco. Construidas y probadas en navegador a 1300 px y a 390 px, sin
errores de JS ni scroll lateral:

1. **Menú a pantalla completa** — `Nav.astro` pinta logo + botón MENÚ en
   todas las páginas; el overlay vive siempre en el HTML (Google lee los
   enlaces) y el script está en `Base.astro`. Cierra con Escape, con el
   botón y al pulsar un enlace; el foco queda atrapado dentro mientras
   está abierto. Navegación: Trabajo · Archivo · Proceso · Sobre mí ·
   Contacto, como pide el manual.
2. **Carrusel vertical con relieve** — `CarruselVertical.astro`, en las
   páginas de proyecto con 2+ fotos. Arrastre, rueda, teclado y clic en
   una foto del fondo. La rueda suelta la página al llegar al extremo,
   para no atrapar al visitante. Con 0-1 fotos se sigue usando la rejilla
   de siempre; los clips de vídeo van fuera del carrusel.
3. **Texto que se enciende al bajar** — `[data-encender]` en el
   manifiesto de la portada, palabra a palabra. Sustituye al revelado de
   golpe anterior.
4. **Tipografía cinética** — UN solo momento, en la llamada final de la
   portada (`.cierre-cta`). Las letras se parten en `<span>` por JS y el
   enlace conserva su `aria-label`.
5. **PROCESS BOARD** — `/proceso`, colección nueva `proceso` con cuatro
   zonas. Las notas caen giradas y se enderezan al pasar por encima.

⚠️ **Lo que Kiko NO eligió: los modos creativos por proyecto.** Es lo
único de la lista que ataca el diagnóstico del manual (pág. 8: "cambiaba
la fotografía, pero no el lenguaje"). Se le dijo una vez y no se insiste.
Se puede añadir después sin rehacer nada de lo anterior.

**Pendiente inmediato:** el tablero está VACÍO hasta que Kiko escriba
notas desde el panel (Proceso → Nueva nota), y siguen faltando 8 de 9
portadas de proyecto.

---

# 🔨 Plan de trabajo acordado (15/09/2026)

Salido de dos referencias que pasó Kiko (cestclair.me y MERCE des BENZ) y
de una petición suya: **el panel tiene que ser cómodo, y sobre todo en el
móvil**. Orden pensado para que lo primero que se note sea su comodidad
diaria, no un efecto visual.

## Paso 1 — El panel cómodo (PRIORIDAD)

Lo más importante para Kiko: hoy publica desde el móvil y el panel no
está pensado para eso.

### 1.1 Encender y apagar secciones desde el panel
Casillas en `paginas/general.json` para mostrar u ocultar cada bloque de
la portada sin tocar código ni borrar contenido: manifiesto, reel, sobre
mí, "qué aporto", clientes, marquesina. Apagar ≠ borrar: el texto se
queda guardado por si lo vuelve a encender.
- Campos nuevos en `content.config.ts` (booleanos con `default: true`,
  para que nada cambie de golpe) **y** en `config.yml` con `hint:`.
- La portada comprueba la casilla antes de pintar cada sección.
- Riesgo bajo. Se puede hacer entero de una vez.

### 1.2 Formularios más cortos
Las fichas de proyecto tienen ~20 campos seguidos; en el móvil es un
scroll eterno. Agrupar los que casi nunca se tocan (SEO, color, entrega,
servicios) dentro de un bloque plegable del panel, dejando arriba lo que
se usa siempre: título, categoría, fecha, fotos, vídeo.
- Solo toca `config.yml`. No cambia ningún dato ya guardado.

### 1.3 El panel en el móvil — CAUSA LOCALIZADA (15/09/2026)
Ya **se puede abrir y probar el panel aquí**, sin el login de Netlify:
receta completa en `CLAUDE.md`, apartado "Probar el PANEL de Decap sin
login". Eso cambia el punto de partida: el intento anterior falló porque
se iba a ciegas, no porque la idea fuera mala.

**Lo medido con pantalla de móvil (390 px):**
- La lista de entradas se ve bien.
- Al abrir una ficha, el ancho **salta a 800 px** y el teléfono lo encoge
  todo. Causa: `min-width: 800px` en `EditorContainer` y `ToolbarContainer`.
- La ficha de proyecto mide 3427 px de alto, unas 5,7 pantallas, dentro de
  un panel con scroll propio. 22 campos.

**Arreglo probado y verificado en el panel abierto** (la ficha sigue
abriéndose y ya no desborda nada):
```css
@media (max-width: 799px) {
  [class*="EditorContainer"], [class*="ToolbarContainer"] { min-width: 0 !important; }
  [class*="ToolbarContainer"] { height: auto !important; flex-wrap: wrap !important;
    gap: 6px !important; padding: 6px 8px !important; }
  [class*="ToolbarSectionMain"],
  [class*="ToolbarSubSectionFirst"], [class*="ToolbarSubSectionLast"] { flex-wrap: wrap !important; }
  [class*="ControlPaneContainer"] { padding-left: 12px !important; padding-right: 12px !important; }
}
```
⚠️ Las clases de Decap son de emotion y llevan hash
(`css-hn3jn7-EditorContainer`): usar SIEMPRE `[class*="..."]`, nunca el
hash entero, o al actualizar Decap deja de aplicar.
⚠️ Sigue haciendo falta que Kiko lo confirme en su iPhone: aquí se prueba
en Chromium emulando el móvil, y Safari real no es idéntico.

Pendiente después, ya con banco de pruebas: barra de guardar fija abajo y
cabecera más corta (hoy ocupa tres filas).

## Paso 2 — Las acreditaciones

Idea de Kiko y la mejor del lote: escanear las acreditaciones físicas de
prensa y enseñarlas en la ficha del proyecto donde se usaron. No es un
adorno prestado de otra web: es su oficio y encaja con la marca "archivo".

- Campo nuevo opcional en **proyectos**: `acreditacion` {imagen, dorso?,
  pie?}. Si está vacío, la ficha funciona igual que hoy.
- Se pinta como un pase escaneado, ligeramente girado, junto al código de
  archivo del proyecto (KL—00X). Sin librerías: CSS.
- Más adelante, si se juntan varias: una pared de acreditaciones en
  "Sobre mí".
- ⚠️ **Aviso a Kiko antes de subir ninguna:** taparle el código de barras
  o el QR si lo lleva, y revisar que no aparezcan datos personales que no
  quiera públicos (DNI, teléfono, número de licencia).

## Paso 3 — El índice de archivo (lo que permite crecer)

El problema real: hoy todo se ordena **por tema** (deportes, eventos,
moda, hostelería, naturaleza). Eso vale mientras todo sean fotos y
vídeos. Un logo no es "deportes"; un moodboard no es "hostelería".

Solución: separar dos ejes que hoy van juntos.
- **Tema** (lo de ahora): se conserva tal cual, es lo que posiciona en
  Google como fotógrafo en A Coruña. No se toca.
- **Tipo de trabajo** (nuevo): campo `tipo` en proyectos, lista cerrada —
  fotografía / vídeo / identidad / dirección de arte / documento de imagen.

Con eso, una página `/archivo` que lista todo el trabajo con una fila de
filtros arriba y una línea en monoespaciada bajo cada miniatura
(cliente a la izquierda, tipo a la derecha), como en MERCE des BENZ.

Esto **absorbe la Fase 6** ("[POR IDEA] [POR FORMATO] [POR CLIENTE]"): es
la misma idea, mejor definida.
⚠️ Con 9 proyectos un filtro se ve vacío. Se monta igualmente porque es
lo que deja subir logos y moodboards sin romper nada, pero el efecto no
llegará hasta que haya material.

## Paso 4 — Visor a pantalla completa

Hoy pulsas una foto de una galería y no pasa nada. Con 17 fotos ya se
nota; con 100 será un problema.
- Al pulsar, la foto se abre grande sobre fondo negro, con ANTERIOR,
  SIGUIENTE, su pie de foto y cierre con Escape o tocando fuera.
- Teclado y lector de pantalla incluidos; respeta "reducir movimiento".
- Sin librerías. Lo más barato del plan y lo que más se agradece.

## Paso 5 — Sección de PRENSA (pedido por Kiko el 28/09/2026)

Recortes de prensa de medios que han publicado su contenido. Es la prueba
social más fuerte que tiene: no lo dice él, lo dice un periódico.

- **Colección nueva `prensa`** en el panel: `medio` (La Voz, Marca…),
  `titular`, `fecha`, `recorte` (imagen del recorte), `url?` (enlace a la
  noticia original), `proyecto?` (relación con un proyecto, para enlazar
  las fotos), `nota?` (qué foto o vídeo suyo se usó).
- **Página `/prensa`**: los recortes en rejilla, cada uno con medio, fecha
  y titular en monoespaciada, y enlace a la noticia. Al pulsar el recorte,
  se abre con el visor que ya existe (basta `data-visor`).
- **En la portada**: una banda discreta tipo "HAN PUBLICADO MI TRABAJO" con
  los nombres de los medios, junto a la de clientes. Con casilla propia en
  `secciones` para poder apagarla.
- **SEO**: nombrar los medios en texto real (no solo dentro de la imagen) y
  enlazar a la noticia original. Eso sí lo lee Google.

⚠️ **Aviso legal a Kiko antes de subir recortes**: la página de un
periódico es contenido de ese periódico, aunque la foto sea suya. Lo
prudente es subir **un recorte pequeño donde se vea su firma o crédito**,
no la página entera, y enlazar siempre a la noticia original. Así es un
dosier de prensa normal y corriente, que es lo que hace todo el mundo.
Si un medio le pide retirar algo, se quita y ya está.

## Paso 6 — Clientes como pestañas de archivador

De cestclair.me: la lista de clientes como pestañas de carpeta, cada
marca en la suya. Muy de archivo, muy suyo.
**Aparcado a propósito**: con los clientes de hoy quedaría flojo. Se
retoma cuando haya más.

## ❌ Lo que NO se copia de las referencias

- **Las ventanas de navegador flotando sobre un atardecer** (MERCE des
  BENZ): eso no es su web, es el anuncio de su web. Copiarlo es el error
  clásico de mirar una referencia.
- **La estética oscura y pesada con capas de movimiento**: es la moda de
  2026, pero cada capa de efecto es peso, y en una web de fotos cada
  segundo de carga se come una foto. Sigue valiendo la regla: ante la
  duda, gana la fotografía.

---

> **Decisión (contenido primero):** antes de la Fase 5, el dueño carga la
> web de contenido real (proyectos como Coimbra, fotos por categoría,
> naturaleza). La Fase 5 se retoma cuando haya 3-4 casos reales publicados
> — luce poco con la web casi vacía. Analítica: pendiente de que el dueño
> elija herramienta y pase el ID (ver conversación).

### Fase 5 — "Ideas en busca de marca"
- Nueva colección en el panel (título + concepto breve), claramente
  etiquetada como ideas conceptuales.
- Presentación v1: palabras flotando despacio y 3–4 combinaciones escritas
  por Kiko que se revelan al tocar/pasar el cursor
  (EL MAR + DATOS + GASTRONOMÍA = UN MENÚ QUE CAMBIA CON LA COSTA).
  *(El combinador libre de conceptos queda descartado: genera mezclas sin
  sentido.)*
- Cierre: "LAS IDEAS NO TIENEN QUE ESTAR TERMINADAS PARA EMPEZAR A HABLAR."
  + "CUÉNTAME LA TUYA →".

### Fase 6 — Cuando haya archivo suficiente (6+ proyectos)
- Selector de vistas [ POR IDEA ] [ POR FORMATO ] [ POR CLIENTE ] con
  reordenación animada de tarjetas.
- Tarjetas que se transforman al interactuar (la imagen invade, el título
  cambia por la idea central; en móvil: primer toque transforma, segundo abre).
- Selector "¿QUÉ QUIERES CONSEGUIR?" orientado al objetivo del cliente,
  con proyectos relacionados por opción.
- Portada "UNA IDEA. MUCHAS FORMAS." si se confirma el cambio de frase.

## 🗄️ Aparcado / descartado (y por qué)

- **Mesa de ideas interactiva con piezas arrastrables**: la pieza más cara
  del documento y fricción para la mayoría de visitantes; el selector de
  vistas + tarjetas transmite lo mismo por una décima parte del coste.
- **Morphing completo de letras del hero** (la I → línea de tiempo, etc.):
  semanas de trabajo frágil; se hace la versión máscara.
- **Cursor contextual con verbos** (VER IDEA / REPRODUCE / HABLEMOS):
  invisible en móvil; al final de todo, si sobra tiempo.
- **Monograma KL vivo**: depende de que primero se diseñe el logo/monograma
  (proyecto de identidad aparte); anotado como dependencia.
- **Modo claro/oscuro con interruptor**: descartado; en su lugar, partitura
  de secciones claras (blanco papel) y oscuras (negro carbón) controlada
  por el diseño.
- **Subir entregas de clientes (fotos/vídeos pesados) al repositorio**:
  inviable por peso, privacidad y descargas; ver decisión pendiente nº 2.

## 📋 Pendientes de contenido (Kiko, desde el panel)

- **Torneo Pádel For You en la pista M9** (sesión de vídeo, cliente Pádel For You; reel https://www.instagram.com/reel/Dey-XzdtR0C/, publicado el 22/10/2026; la fecha del torneo no la recuerda). **Falta una imagen de portada** (un fotograma del vídeo vale): sin portada no se crea. Se monta como sesión de tipo vídeo.

- URLs reales de redes (Instagram, Vimeo, YouTube, TikTok) — hoy vacías.
- Teléfono de contacto.
- Clientes reales (hoy hay placeholders).
- Fotos y vídeos reales en los huecos; material de los casos de estudio.
- **Confirmar que el panel del móvil volvió a funcionar** tras revertir
  los estilos (15/09/2026). Sin esa confirmación no se toca el punto 1.3.
- **Dos vídeos sin publicar**: llegaron en `.mov` y en MP4 con códec H.265,
  que no se ve en Chrome ni Firefox. Ya hay herramienta para convertirlos
  (ffmpeg vía `pip install imageio-ffmpeg`), pero falta saber **a qué
  proyecto va cada uno**.
- **Preguntas sin responder** de la carga de contenido: cliente de las
  fotos del libro y del DeporLocura de Djalminha, y si montó ese vídeo;
  fecha del Cabrio Fest; si la foto de playa es Riazor u Orzán y cómo se
  titula; URL del vídeo de Turismo de A Coruña.
- **Decisión abierta**: renombrar la categoría "Naturaleza". Acumula 12
  fotos y muchas son urbanas de A Coruña, no de naturaleza.

## 🌐 Pendientes externos

- Google Search Console: verificar dominio y enviar el sitemap.
- Perfil de Empresa de Google como fotógrafo en A Coruña.
- Cuenta en Pixieset/Pic-Time si se confirma para entregas.
