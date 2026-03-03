export const BUSINESS_NAME = 'Ay! la Gladis';
export const BUSINESS_TAGLINE = 'Sabores Auténticos de la Selva Peruana';

// Contact Information
export const WHATSAPP_NUMBER = '51920125552';
export const CONTACT_EMAIL = 'contacto@aylagladis.com';
export const BUSINESS_LOCATION = 'Tarapoto, San Martín, Perú';

// Animation Configuration
export const SCROLL_TRIGGER_START = 'top 85%';
export const SCROLL_TRIGGER_START_CARDS = 'top 80%';

// Social Media Links
export const SOCIAL_MEDIA = {
  facebook: '#',
  instagram: '#',
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
} as const;

// Feature Flags (for future use)
export const FEATURES = {
  enableReservations: false,
  enableOnlineOrdering: false,
  enablePayments: false,
} as const;

// Environment
export const IS_PRODUCTION = import.meta.env.PROD;
export const IS_DEVELOPMENT = import.meta.env.DEV;
