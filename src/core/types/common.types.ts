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

export interface MenuItem {
  id: number;
  name: LocalizedString;
  description: LocalizedString;
  price: string;
  image: string;
  rating: number;
  tag?: LocalizedString;
  category?: string;
  isAvailable?: boolean;
}

export interface MenuCategory {
  id: string;
  name: LocalizedString;
  description?: LocalizedString;
}

export interface DrinkItem {
  id: number;
  name: LocalizedString;
  description: LocalizedString;
  price: string;
  image: string;
  rating: number;
  isAlcoholic?: boolean;
  temperature?: 'hot' | 'cold' | 'both';
}
