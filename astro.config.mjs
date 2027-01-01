// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { copyFile } from 'node:fs/promises';

/**
 * The canonical origin of the deployed site.
 *
 * Change `DEFAULT_SITE` (or set a `SITE_URL` environment variable at build time)
 * before deploying — it is used for canonical URLs, Open Graph tags, the
 * sitemap and robots.txt.
 */
const DEFAULT_SITE = 'https://grupovalbas.com';
const GITHUB_PAGES_BASE = '/blassbusiness';
const base = process.env.PUBLIC_BASE_URL ?? (
  process.env.GITHUB_ACTIONS === 'true' ? GITHUB_PAGES_BASE : ''
);
const configuredSite = new URL(process.env.SITE_URL ?? DEFAULT_SITE);

// `configure-pages` returns a full URL that already includes the repository
// path. Astro appends `base` to `site`, so retain only the origin here when
// both values describe the same GitHub Pages project path.
const site = base && configuredSite.pathname.replace(/\/$/, '') === base.replace(/\/$/, '')
  ? configuredSite.origin
  : configuredSite.href;
// Legal and error pages should not appear in the sitemap. All other generated
// routes are public pages and are kept in sync with their canonical URLs.
const excludedSitemapRoutes = /\/(?:404|privacy|terms)(?:\/|$)/;

export default defineConfig({
  site,
  // GitHub Pages supplies its project subpath through the workflow. Leave it
  // empty for local development and custom domains served from their root.
  base: base || undefined,

  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },

  // Astro 7 defaults to 'jsx' whitespace handling; this theme relies on
  // HTML-aware compression so inline spacing in the markup is preserved.
  compressHTML: true,

  integrations: [
    sitemap({
      filter: (page) => !excludedSitemapRoutes.test(new URL(page).pathname),
    }),
    {
      name: 'sitemap-xml-alias',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
