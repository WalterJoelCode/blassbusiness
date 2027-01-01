/**
 * ÚNICO ARCHIVO PARA EDITAR LOS DATOS DEL NEGOCIO Y CONTACTO.
 *
 * Completa los campos vacíos con tus datos reales. Las páginas, botones,
 * footer, SEO y datos estructurados toman la información desde aquí.
 */
const contact = {
  email: 'contacto@grupovalbas.com',
  phone: '81790110',
  /** Número en formato internacional para enlaces tel:, por ejemplo +505... */
  phoneHref: '+50581790110',
  /** URL completa de WhatsApp, generada con el teléfono comercial. */
  whatsapp: 'https://wa.me/50581790110',
  /** URL completa del perfil de Instagram. */
  instagram: 'https://www.instagram.com/grupovalbas/',
  /** Perfil específico de ValBas Design. */
  designInstagram: 'https://www.instagram.com/valbasdesigns/',
  /** URLs opcionales de otras redes. */
  facebook: '',
  linkedin: '',
  tiktok: '',
  github: 'https://github.com/WalterJoelCode',
};

const social = [
  { label: 'Instagram', href: contact.instagram, icon: 'instagram' as const },
  { label: 'Facebook', href: contact.facebook, icon: 'facebook' as const },
  { label: 'LinkedIn', href: contact.linkedin, icon: 'linkedin' as const },
].filter((item) => item.href.trim());

export const business = {
  name: 'Grupo ValBas',
  brand: 'Grupo ValBas',
  role: 'Diseño, experiencias y soluciones',
  description:
    'Grupo ValBas ofrece diseño, experiencias y soluciones para personas y empresas en Nicaragua.',
  locale: 'es-NI',
  countryCode: 'NI',
  location: 'Nicaragua',
  logo: {
    src: '/images/grupo-valbas-logo.svg',
    width: 220,
    height: 104,
  },
  designLogo: {
    src: '/images/valbas-logo.svg',
    width: 334,
    height: 112,
  },
  iso: {
    src: '/images/valbas-iso.svg',
    width: 115,
    height: 112,
  },
  contact,
  social,
  availability: 'Momentos únicos, experiencias digitales inolvidables.',
  about:
    'Diseño, experiencias y soluciones digitales para conectar y celebrar los momentos que importan.',
  copyrightHolder: 'Grupo Valbas',
};

export default business;
