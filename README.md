# Grupo Valbas

Sitio de **Grupo Valbas**. La página Design presenta invitaciones digitales personalizadas e interactivas; Experiencias y Soluciones están en preparación. Está desarrollado con Astro y se publica como sitio estático en GitHub Pages.

## Desarrollo

Requiere Node.js 22 o superior.

```bash
npm ci
npm run dev
```

Para crear la versión de producción:

```bash
npm run check
npm run build
```

El resultado se crea en `dist/`. El despliegue en GitHub Pages se realiza mediante [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) al enviar cambios a `main`.

## Estructura

- `src/pages/`: inicio, Design, Experiencias, Soluciones, información de Grupo Valbas, contacto, páginas legales y 404.
- `src/data/`: textos, preguntas, tipos de invitación y proceso.
- `src/styles/`: identidad visual y diseño adaptable.
- `src/config/business.ts`: datos de marca y contacto.
- `src/config/site.ts`: configuración SEO.
- `visual.design`: guía de identidad gráfica.

## Derechos y licencias

La identidad y los contenidos de Grupo Valbas pertenecen a su titular. La base técnica deriva de **SWP Freelancer Portfolio** y conserva su licencia [MIT](LICENSE) para el software. Consulta [CREDITS.md](CREDITS.md) para las licencias de fuentes e iconos.
