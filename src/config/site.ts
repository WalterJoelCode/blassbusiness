import type { SiteConfig } from '~/types';
import business from './business';

/**
 * ============================================================
 *  THE ONE FILE TO EDIT FIRST
 * ============================================================
 *
 * Site-wide configuration is assembled here. Edit `src/config/business.ts`
 * for the business and contact values used by the header, footer, contact
 * page, metadata, structured data and sitemap.
 *
 * The canonical URL lives in `astro.config.mjs` (`site`) and is read
 * back here through `import.meta.env.SITE`.
 */
export const siteConfig: SiteConfig = {
  name: business.name,

  logo: {
    header: business.logo,
    footer: business.logo,
    iso: business.iso,
  },
  designLogo: business.designLogo,

  author: business.brand,
  role: business.role,
  title: `${business.brand} — ${business.role}`,
  description: business.description,
  url: new URL(import.meta.env.BASE_URL, import.meta.env.SITE ?? 'https://grupovalbas.com').toString().replace(/\/$/, ''),
  ogImage: '/og-grupo-valbas.png',
  locale: business.locale,
  themeColor: '#00377b',

  contact: {
    ...business.contact,
    location: business.location,
    availability: business.availability,
  },

  social: business.social,

  about: business.about,

  copyrightHolder: business.copyrightHolder,
};

export default siteConfig;
