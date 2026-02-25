export type Language = 'es' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedString {
  es: string;
  en: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp: string;
  address: LocalizedString;
}

export interface BusinessHours {
  day: LocalizedString;
  hours: string;
  isOpen: boolean;
}

export interface Promotion {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  discount?: string;
  validUntil?: string;
  image?: string;
  isActive: boolean;
}
