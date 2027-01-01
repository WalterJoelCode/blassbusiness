import type { FaqItem } from '~/types';

export const faq: FaqItem[] = [
  {
    question: '¿Puedo definir lo que lleva mi invitación?',
    answer:
      'Sí. Puedes elegir la información del evento y elementos como galería, música, mapa, cuenta regresiva y confirmación por WhatsApp, según el diseño contratado.',
  },
  {
    question: '¿La invitación funciona en celulares?',
    answer:
      'Sí. Cada invitación se diseña para funcionar en celulares, tabletas y computadoras.',
  },
  {
    question: '¿Con cuánto tiempo debo solicitar mi invitación?',
    answer:
      'Recomendamos contactarnos al menos 15 días antes de la fecha en que planeas enviar las invitaciones a tus invitados.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer:
      'Los métodos de pago disponibles se acuerdan previamente para tu comodidad.',
  },
  {
    question: '¿Entregan los archivos editables?',
    answer:
      'No están incluidos en el servicio estándar. Podemos evaluar su entrega como un servicio adicional, con un costo según el alcance del proyecto.',
  },
  {
    question: '¿También realizan sitios web personalizados?',
    answer:
      'Sí. Creamos sitios web interactivos y personalizados para tu evento o proyecto, desarrollados con Astro y publicados mediante GitHub Pages.',
  },
];

export const faqHeading = {
  eyebrow: 'FAQ',
  title: 'Todo lo que necesitas saber antes de comenzar.',
  asideTitle: '¿Tienes otra pregunta?',
  asideBody:
    'Escríbenos y cuéntanos sobre tu evento. Te orientamos para elegir una invitación que se sienta completamente tuya.',
};
