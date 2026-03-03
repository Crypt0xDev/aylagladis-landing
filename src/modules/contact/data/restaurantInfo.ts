import type { BusinessHours, ContactInfo, Promotion } from '@/core/types';

export const contactInfo: ContactInfo = {
  phone: '+51 920 125 552',
  email: 'contacto@aylagladis.com',
  whatsapp: '51920125552',
  address: {
    es: 'Jr. Los Laureles 123, Tarapoto, San Martín, Perú',
    en: '123 Los Laureles Street, Tarapoto, San Martín, Peru',
  },
};

export const businessHours: BusinessHours[] = [
  {
    day: { es: 'Lunes - Viernes', en: 'Monday - Friday' },
    hours: '11:00 AM - 10:00 PM',
    isOpen: true,
  },
  {
    day: { es: 'Sábado', en: 'Saturday' },
    hours: '11:00 AM - 11:00 PM',
    isOpen: true,
  },
  {
    day: { es: 'Domingo', en: 'Sunday' },
    hours: '12:00 PM - 9:00 PM',
    isOpen: true,
  },
];

export const promotions: Promotion[] = [
  {
    id: 1,
    title: {
      es: '2x1 en Bebidas',
      en: '2 for 1 Drinks',
    },
    description: {
      es: 'Todos los martes y jueves, lleva 2 bebidas al precio de 1',
      en: 'Every Tuesday and Thursday, get 2 drinks for the price of 1',
    },
    discount: '50%',
    validUntil: '2026-03-31',
    isActive: true,
  },
  {
    id: 2,
    title: {
      es: 'Menú Familiar',
      en: 'Family Menu',
    },
    description: {
      es: 'Combo para 4 personas con entradas, platos principales y bebidas',
      en: 'Combo for 4 people with appetizers, main dishes and drinks',
    },
    discount: '30%',
    validUntil: '2026-04-30',
    isActive: true,
  },
  {
    id: 3,
    title: {
      es: 'Delivery Gratis',
      en: 'Free Delivery',
    },
    description: {
      es: 'Envío gratuito en pedidos mayores a S/ 50',
      en: 'Free shipping on orders over S/ 50',
    },
    isActive: true,
  },
];

// Configuración del mapa (coordenadas de ejemplo para Tarapoto)
export const mapConfig = {
  center: {
    lat: -6.4969, // Coordenadas de Tarapoto, Perú
    lng: -76.3679,
  },
  zoom: 15,
  markerTitle: {
    es: 'Ay! la Gladis - Antojitos Peruanos',
    en: 'Ay! la Gladis - Peruvian Snacks',
  },
};
