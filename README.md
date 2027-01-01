# Grupo ValBas

Sitio estático de Grupo ValBas, desarrollado con Astro. Incluye las áreas de Design, Experiencias y Soluciones, además de información institucional y canales de contacto.

## Desarrollo y validación

Se requiere Node.js 22.12 o superior. La versión de referencia para el despliegue es Node.js 22.

```bash
npm ci
npm run dev
npm run check
npm run build
npm run audit:static
```

El sitio compilado se genera en `dist/`. Para revisar el resultado localmente, usa `npm run preview`.

## Cloudflare Pages

Conecta el repositorio a Cloudflare Pages y configura:

- Comando de compilación: `npm run build`.
- Directorio de salida: `dist`.
- Versión de Node.js: 22 (indicada también en `.node-version`).
- `SITE_URL`: origen canónico de producción, por ejemplo `https://grupovalbas.com`.
- `PUBLIC_BASE_URL`: vacío cuando el sitio se publica en la raíz del dominio. Define un subdirectorio solo si el sitio realmente se sirve desde él.

El archivo `public/_headers` configura caché prolongada únicamente para los recursos versionados de `/_astro/` y añade `X-Content-Type-Options`. Cloudflare Pages aplica esas reglas a los recursos estáticos; el despliegue de GitHub Pages conserva su flujo existente.

Antes de publicar, comprueba que el dominio canónico, DNS, HTTPS y redirecciones a la versión preferida estén configurados. Verifica la propiedad en Google Search Console y envía `https://grupovalbas.com/sitemap.xml`, sustituyendo el dominio si corresponde. La indexación y los resultados de búsqueda dependen de Google y del estado real del despliegue.

Privacidad y Términos permanecen excluidos del sitemap y marcados `noindex` porque su contenido está identificado como provisional. Revisa y confirma sus textos antes de cambiar esa decisión.

## Configuración

- `src/config/business.ts`: datos de marca, contacto y redes sociales.
- `src/config/site.ts`: valores compartidos de SEO.
- `astro.config.mjs`: origen, ruta base y sitemap.
- `src/pages/`: rutas del sitio.
- `src/styles/`: identidad visual y diseño adaptable.

## Derechos y licencias

La identidad y los contenidos de Grupo ValBas pertenecen a su titular. La base técnica deriva de **SWP Freelancer Portfolio** y conserva su licencia [MIT](LICENSE) para el software. Consulta [CREDITS.md](CREDITS.md) para las licencias de fuentes e iconos.
