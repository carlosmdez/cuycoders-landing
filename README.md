# Cuy Coders

Sitio de software a la medida construido con Astro, Tailwind CSS v4 y Lucide. Genera HTML estático: no necesita un servidor de aplicación.

## Desarrollo

Requiere Bun 1.4.2 o posterior; `bun.lock` es el único lockfile del proyecto.

```sh
bun install --frozen-lockfile
bun run dev --background
bun run astro dev status
bun run astro dev logs
bun run astro dev stop
```

Abre [Cuy Coders en local](http://127.0.0.1:4322/es/). El servidor usa IPv4 y un puerto propio para evitar conflictos con otros proyectos Astro.

## Verificar y compilar

```sh
bun run check
bun run test:seo
bun run build
bun run verify:build
bun run verify:serving  # requiere Caddy
bun run preview
```

La salida estática está en `dist/`. Caddy redirige la raíz a `/es/` con HTTP 301; el inglés está en `/en/`.

El dominio de producción confirmado es `https://cuycoders.com`. La compilación genera canonical, hreflang, Open Graph URL y sitemap con ese origen. `SITE_URL` permite cambiarlo si el dominio de publicación cambia; debe contener únicamente el origen, sin subcarpetas. `robots.txt` incluye la ubicación del sitemap.

## Editar contenido

- `src/i18n/catalog.ts` centraliza rutas, categorías, tarifas en MXN y preguntas frecuentes. Las fichas de servicio se generan para cada idioma.
- `src/i18n/launch.ts` contiene la oferta para publicar apps hechas con IA: paquetes, revisión y preguntas.
- `src/i18n/hosting.ts` contiene planes, límites y horas de mantenimiento. Si cambias las horas, actualiza también las condiciones en `src/pages/[lang]/hosting.astro`. Las condiciones conservan las rutas `/es/hosting/` y `/en/hosting/`.
- `src/i18n/content.ts`: textos compartidos en español e inglés.
- `src/components/`: secciones con una responsabilidad cada una.
- `src/content/blog/`: artículos Markdown. `translationKey` enlaza versiones equivalentes.
- `src/content.config.ts`: validación del contenido del blog.
- `src/styles/global.css`: tokens y diseño adaptable; tipografías alojadas localmente.
- `PRODUCT.md` y `DESIGN.md`: contexto de producto y sistema visual.
- `docs/pricing-research-2026-12.md`: comparación de precios en México y criterio de las tarifas.
- `docs/seo-audit-2026-10-08.md`: auditoría SEO, resultados de Lighthouse y pendientes del hosting.

El formulario envía a `https://formserve.io/f/rvcKqtYUGPA` mediante Formserve. Con JavaScript muestra una tarjeta de agradecimiento animada solo tras confirmar el envío; conserva los datos ante errores y evita envíos simultáneos. Sin JavaScript usa POST HTML. En Formserve, autoriza `cuycoders.com` y los orígenes locales que utilices (por ejemplo `127.0.0.1:4322`); revisa las notificaciones del endpoint.

Los casos y las cifras de la vista de producto son ilustrativos. Sustitúyelos por casos documentados cuando estén disponibles. La marca tiene un monograma de dos letras C; los gráficos geométricos pueden reemplazarse por imágenes de marca.

## Despliegue en Dokploy

Selecciona **Dockerfile**, ruta `Dockerfile` y contexto `.` en la aplicación
conectada a la rama `main`. Deja vacíos la etapa y el comando de arranque.
Bun compila Astro con el lockfile congelado y la imagen final sirve `dist/`
con Caddy.

Caddy escucha en el puerto `3000` por defecto y comprueba `/health`.
Si cambias `PORT` en **Environment Settings**, usa ese mismo puerto como
destino del dominio en Dokploy.

Astro usa `https://cuycoders.com` como origen predeterminado. Si necesitas
otro origen, configura `SITE_URL` en **Build Time Arguments** y recompila
para regenerar las URL canónicas y el sitemap.

Caddy redirige `www.cuycoders.com` al dominio principal. Dokploy termina HTTPS.
Autoriza el dominio en Formserve y verifica la recepción de solicitudes
después del despliegue.

Caddy comprime con gzip/zstd, conserva la caché de los archivos con hash
y devuelve un 404 en las rutas inexistentes.

Verificación local

```sh
bun install --frozen-lockfile
bun run check
bun run test:seo
bun run build
bun run verify:build
bun run verify:serving  # requiere Caddy
docker build -t cuycoders-landing .
```

Consulta la [configuración de Dockerfile en Dokploy](https://docs.dokploy.com/docs/core/applications/build-type).

## Logos de clientes

Coloca cada logo en `src/assets/clients/` como SVG, PNG, WebP o JPG. El nombre del archivo sin extensión identifica al cliente y los guiones se convierten en espacios. La lista `featured` de `Clients.astro` define el orden inicial. Si falta un logo, se muestra el nombre. Para sustituir el texto de FG2G, agrega `FG2G.svg` o `FG2G.png`. Los demás archivos aparecen al final.

## Revisión editorial del blog

- Antes de publicar, identifica qué decisión podrá tomar el lector al terminar el artículo. Usa los dos a cuatro puntos de `takeaways` para resumir lo que necesita saber.
- Escribe la nota como un párrafo con `> ` en Markdown. La plantilla añade el emoji y la etiqueta en el idioma correspondiente. Colócala junto al tema que aclara y aporta una acción, un ejemplo o una excepción que el resumen no cubra.
- Comprueba que la acción tenga un resultado observable. En un artículo sobre formularios, por ejemplo, pide abrir el aviso de privacidad y volver al formulario para comprobar si conserva los campos.
- Contrasta cifras, plazos y requisitos con sus fuentes originales antes de publicar. Enlaza la fuente junto al dato y revisa que ambas versiones del artículo coincidan.
- Revisa el artículo en móvil y escritorio. Conserva las tablas para comparaciones y las tarjetas de estadísticas para cifras con contexto.
