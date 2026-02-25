export interface DrinkItem {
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
  isAlcoholic?: boolean;
  temperature?: 'hot' | 'cold' | 'both';
}
