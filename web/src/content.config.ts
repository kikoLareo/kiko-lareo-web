import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const categoria = z.enum(['deportes', 'eventos', 'moda', 'hosteleria', 'naturaleza']);

// Fotos sueltas: alimentan la portada (últimas por categoría) y la galería
// de cada página de categoría. Si llevan "historia", se muestran como
// tarjeta que gira (HISTORIA ↻).
const fotos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fotos' }),
  schema: z.object({
    titulo: z.string(),
    categoria,
    fecha: z.coerce.date(),
    imagen: z.string().optional(),
    // Clip de vídeo corto (MP4). Si está, se muestra en vez de la imagen
    // (y la imagen, si la hay, hace de fotograma de espera).
    clip: z.string().optional(),
    alt: z.string().optional(),
    historia: z
      .object({
        titulo: z.string(),
        meta: z.string().optional(),
        texto: z.string(),
        proyecto: z.string().optional(), // slug de un proyecto para enlazar
      })
      .optional(),
  }),
});

// Proyectos: cada entrada genera su subpágina en /proyectos/<slug> y
// aparece listada en su página de categoría. El cuerpo markdown es la
// historia del proyecto.
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    categoria,
    // Peso del trabajo: un PROYECTO es un encargo con su caso de estudio (reto, idea,
    // ejecución); una SESIÓN es un reportaje: fotos y una explicación corta.
    // Es el dueño quien lo decide (26/11/2026). Alimenta la etiqueta y el filtro de /trabajo.
    formato: z.enum(['proyecto', 'sesion']).default('proyecto'),
    // Qué ES el trabajo (eje distinto de la categoría, que dice de qué VA).
    // Alimenta el índice filtrable de /archivo. Ver src/lib/tipos.ts.
    tipo: z
      .enum(['fotografia', 'video', 'identidad', 'direccion-arte', 'documento'])
      .default('fotografia'),
    fecha: z.coerce.date(),
    // Los destacados llenan la "Selección de proyectos" de portada;
    // si no hay ninguno marcado, salen los más recientes.
    // Borrador: el proyecto existe pero NO sale en la web. Regla del dueño
    // (09/11/2026): nada se publica a medias, así que se crea en borrador y se
    // publica cuando tiene todas sus fotos. Ver src/lib/contenido.ts.
    borrador: z.boolean().default(false),
    destacado: z.boolean().default(false),
    cliente: z.string(),
    anio: z.coerce.string(),
    servicios: z.string(),
    entrega: z.string(),
    titular: z.string(), // titular de la historia; los saltos de línea se respetan
    // Caso de estudio (opcionales: si se dejan vacíos, la página del
    // proyecto funciona como siempre, solo con la historia y la galería)
    reto: z.string().optional(), // qué había que resolver
    idea: z.string().optional(), // cómo se decidió contarlo
    ejecucion: z.array(z.string()).default([]), // pasos del trabajo, en orden
    // Color de acento del proyecto (lista cerrada, contraste comprobado)
    color: z.enum(['rojo', 'azul', 'verde', 'violeta', 'mostaza']).default('rojo'),
    localidad: z.string().optional(), // dónde se hizo (SEO local): "A Coruña", "Santiago"…
    descripcion_seo: z.string().optional(), // meta description propia; si falta se genera
    portada: z.string().optional(),
    // Qué parte de la portada se ve cuando la caja es apaisada y la foto vertical (CSS object-position).
    // Así NO hay que recortar el archivo: la foto es una sola, la misma en la portada y en la galería.
    portada_encuadre: z.string().default('50% 50%'),
    // Portada en movimiento: MP4 corto que se reproduce solo, en bucle y sin sonido, en la
    // cabecera del proyecto. `portada` (la foto) sigue siendo obligatoria: es el fotograma de
    // espera, la que salen en las tarjetas y al compartir el enlace.
    portada_clip: z.string().optional(),
    // Foto APAISADA para el carrusel de la cabecera de la portada. Si se rellena, el proyecto sale ahí (los más
    // recientes primero). Puede ser cualquiera de sus fotos; si se deja vacía, no sale en la cabecera.
    cabecera: z.string().optional(),
    // Galería mixta: cada pieza puede ser una foto, un clip de vídeo
    // subido (MP4 corto) o ambos (la imagen hace de fotograma de espera)
    galeria: z
      .array(
        z.object({
          etiqueta: z.string(),
          imagen: z.string().optional(),
          clip: z.string().optional(),
        })
      )
      .default([]),
    // Cómo se enseñan las fotos del proyecto. No todas las historias se
    // cuentan igual: una secuencia de fotos pide carrusel, y un trabajo de
    // marca pide ver todas las piezas juntas.
    //   composicion → maqueta impresa: cada bloque con un reparto distinto
    //   carrusel    → pila vertical con relieve, de una en una
    //   mosaico     → rejilla densa a sangre, todas a la vez
    galeria_estilo: z.enum(['composicion', 'carrusel', 'mosaico']).default('composicion'),
    // Bloques de fotos: un proyecto puede mezclar estilos (una parte en maqueta, otra
    // en libro, otra en carrusel…). Si hay bloques, mandan sobre `galeria_estilo`;
    // los clips de la galería siguen saliendo aparte, en su fila.
    bloques: z
      .array(
        z.object({
          estilo: z
            .enum(['composicion', 'libro', 'carrusel', 'contactos', 'mosaico'])
            .default('composicion'),
          titulo: z.string().optional(),
          fotos: z.array(z.string()).default([]),
        })
      )
      .default([]),
    // Acreditación de prensa escaneada. Es un documento real del encargo,
    // no un adorno: se muestra como un pase, junto al código de archivo.
    acreditacion: z
      .object({
        imagen: z.string(),
        pie: z.string().optional(),
      })
      .optional(),
    // Subida múltiple: lista simple de rutas de imagen. Al ser un solo campo
    // por elemento, el panel permite seleccionar muchas fotos a la vez.
    // Se muestran después de la galería con pies.
    fotos: z.array(z.string()).default([]),
    video: z
      .object({
        titulo: z.string().default('AFTERMOVIE'),
        etiqueta: z.string().default('90 SEG · 4K'),
        imagen: z.string().optional(),
        // archivo: MP4 subido al panel; url: embed de YouTube/Vimeo
        // (para piezas largas). Si están los dos, gana el archivo.
        archivo: z.string().optional(),
        url: z.string().optional(),
      })
      .optional(),
  }),
});

// PROCESS BOARD: el tablero de proceso que pide el manual de marca.
// Cada nota es una cosa que está pasando, ordenada por zona: lo que se
// hace ahora, lo que se está probando, lo que ya salió y lo que viene.
const proceso = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proceso' }),
  schema: z.object({
    titulo: z.string(),
    zona: z.enum(['now', 'building', 'released', 'next']),
    fecha: z.coerce.date(),
    imagen: z.string().optional(),
    // Nota escrita a mano sobre la foto (se pinta como anotación, no como pie)
    anotacion: z.string().optional(),
    // Enlace opcional a un proyecto ya publicado
    proyecto: z.string().optional(),
  }),
});

// Textos generales de la web (portada, sobre mí, servicios, clientes, contacto).
const paginas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/paginas' }),
  schema: z.object({
    claim_izquierda: z.string(),
    claim_derecha: z.string(),
    marquesina: z.string(),
    // Encender y apagar bloques de la portada desde el panel. Apagar NO
    // borra nada: el texto y las fotos siguen guardados. Todas empiezan
    // encendidas para que nada cambie solo al desplegar esto.
    secciones: z
      .object({
        proyectos: z.boolean().default(true),
        categorias: z.boolean().default(true),
        manifiesto: z.boolean().default(true),
        reel: z.boolean().default(true),
        sobre_mi: z.boolean().default(true),
        aportes: z.boolean().default(true),
        clientes: z.boolean().default(true),
        marquesina: z.boolean().default(true),
        tablon: z.boolean().default(true),
      })
      .default({}),
    hero_imagen: z.string().optional(),
    // 'fondo': foto a sangre completa con el titular encima;
    // 'tarjeta': foto centrada sobre el blanco papel (diseño original);
    // 'letras': la foto se ve DENTRO de las letras gigantes (máscara)
    hero_estilo: z.enum(['fondo', 'tarjeta', 'letras']).default('fondo'),
    // Titular gigante del hero. El nombre no caduca; una frase, encasilla.
    reel: z.object({
      titulo: z.string(),
      etiqueta: z.string(),
      imagen: z.string().optional(),
    }),
    sobre_mi: z.object({
      retrato: z.string().optional(),
      parrafos: z.array(z.string()),
      stats: z.array(z.object({ linea1: z.string(), linea2: z.string() })),
    }),
    // Manifiesto: el momento de tipografía cinética de la portada
    manifiesto: z
      .object({ antes: z.string(), despues: z.string() })
      .default({
        antes: 'NO EMPIEZO POR LA CÁMARA.',
        despues: 'EMPIEZO POR LA HISTORIA.',
      }),
    // "Puedo entrar en un proyecto para…": sustituye a la lista cerrada
    // de servicios sin etiquetar a Kiko como estudio o agencia.
    aportes: z
      .array(z.object({ titulo: z.string(), texto: z.string() }))
      .default([]),
    aportes_cierre: z.string().default(''),
    // Tablón de acreditaciones («Sobre mí»): las fotos recortadas de las credenciales,
    // colocadas solas sobre un tablón que se arrastra. `proyecto` = slug del proyecto
    // del evento (si lo hay, la acreditación enlaza a él).
    acreditaciones: z
      .array(
        z.object({
          imagen: z.string(),
          titulo: z.string(),
          meta: z.string().optional(),
          proyecto: z.string().optional(),
        }),
      )
      .default([]),
    // Cierre del pie: "¿ACABAMOS?\nO EMPEZAMOS ALGO."
    cierre: z.string().default('¿ACABAMOS?\nO EMPEZAMOS ALGO.'),
    // Datos identificativos para las páginas legales (Aviso Legal + Privacidad).
    // El dueño los rellena desde el panel; son su responsabilidad.
    legal: z
      .object({
        nombre_legal: z.string().default('Kiko Lareo'),
        nif: z.string().default(''),
        direccion: z.string().default('A Coruña, Galicia (España)'),
      })
      .default({ nombre_legal: 'Kiko Lareo', nif: '', direccion: 'A Coruña, Galicia (España)' }),
    // Se mantiene por compatibilidad con contenido antiguo (ya no se muestra)
    servicios: z.array(z.object({ nombre: z.string(), tag: z.string() })).default([]),
    clientes: z.array(z.string()),
    email: z.string(),
    telefono: z.string().optional(),
    localizacion: z.string(),
    redes: z.array(z.object({ nombre: z.string(), url: z.string() })),
    seo: z.object({
      descripcion: z.string(),
      imagen_compartir: z.string().optional(),
    }),
    direccion: z.object({
      ciudad: z.string(),
      region: z.string(),
      pais: z.string(),
      lat: z.coerce.number().optional(),
      lng: z.coerce.number().optional(),
    }),
  }),
});

export const collections = { fotos, proyectos, proceso, paginas };
