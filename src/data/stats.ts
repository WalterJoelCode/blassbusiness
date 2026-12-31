import type { Stat } from '~/types';

export const stats: Stat[] = [
  { value: 1, label: 'enlace para compartir todo' },
  { value: 100, suffix: '%', label: 'adaptadas a tus dispositivos' },
  { value: 0, label: 'límites para crear a tu manera' },
];

/** Headline above the stats band, split so the tail can be dimmed. */
export const statsHeading = {
  lead: 'Las invitaciones digitales son más prácticas,',
  tail: 'interactivas y memorables desde el primer clic.',
};

export const reel = {
  image: '/images/preview/white.webp',
  alt: 'Vista previa de una invitación digital Valbas',
  width: 1000,
  height: 625,
  embedUrl: '',
  label: 'Reproducir el video de Valbas',
};
