import type { DrinkItem } from '@/core/types';

export const drinkItems: DrinkItem[] = [
  {
    id: 1,
    name: {
      es: 'Aguaje',
      en: 'Aguaje Juice',
    },
    description: {
      es: 'Delicioso refresco de aguaje, fruta amazónica rica en vitaminas',
      en: 'Delicious aguaje refreshment, vitamin-rich Amazonian fruit',
    },
    price: 'S/ 8.00',
    image: '/assets/aguaje.jpg',
    rating: 4.7,
    isAlcoholic: false,
    temperature: 'cold',
  },
  {
    id: 2,
    name: {
      es: 'Camu Camu',
      en: 'Camu Camu Juice',
    },
    description: {
      es: 'Jugo natural de camu camu, fuente natural de vitamina C',
      en: 'Natural camu camu juice, natural source of vitamin C',
    },
    price: 'S/ 9.00',
    image: '/assets/camu_camu.jpg',
    rating: 4.8,
    isAlcoholic: false,
    temperature: 'cold',
  },
  {
    id: 3,
    name: {
      es: 'Cocona',
      en: 'Cocona Juice',
    },
    description: {
      es: 'Refresco cítrico de cocona, perfecto para el calor amazónico',
      en: 'Citrus cocona refreshment, perfect for the Amazonian heat',
    },
    price: 'S/ 7.00',
    image: '/assets/cocona.jpg',
    rating: 4.6,
    isAlcoholic: false,
    temperature: 'cold',
  },
  {
    id: 4,
    name: {
      es: 'Chirimoya',
      en: 'Chirimoya Smoothie',
    },
    description: {
      es: 'Cremoso batido de chirimoya con leche, dulce y nutritivo',
      en: 'Creamy chirimoya smoothie with milk, sweet and nutritious',
    },
    price: 'S/ 10.00',
    image: '/assets/chirimoya.jpg',
    rating: 4.9,
    isAlcoholic: false,
    temperature: 'cold',
  },
  {
    id: 5,
    name: {
      es: 'Chicha Morada',
      en: 'Purple Corn Drink',
    },
    description: {
      es: 'Tradicional bebida peruana de maíz morado con piña y especias',
      en: 'Traditional Peruvian purple corn drink with pineapple and spices',
    },
    price: 'S/ 6.00',
    image: '/assets/chicha_morada.jpg',
    rating: 4.8,
    isAlcoholic: false,
    temperature: 'cold',
  },
  {
    id: 6,
    name: {
      es: 'Smoothie Tropical',
      en: 'Tropical Smoothie',
    },
    description: {
      es: 'Mezcla de frutas tropicales con yogurt natural',
      en: 'Mix of tropical fruits with natural yogurt',
    },
    price: 'S/ 11.00',
    image: '/assets/smoothie.jpg',
    rating: 4.7,
    isAlcoholic: false,
    temperature: 'cold',
  },
];
