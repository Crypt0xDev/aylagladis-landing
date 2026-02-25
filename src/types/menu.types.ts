export interface MenuItem {
  id: number;
  name: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  price: string;
  image: string;
  rating: number;
  tag?: {
    es: string;
    en: string;
  };
  category?: string;
  isAvailable?: boolean;
}

export interface MenuCategory {
  id: string;
  name: {
    es: string;
    en: string;
  };
  description?: {
    es: string;
    en: string;
  };
}
