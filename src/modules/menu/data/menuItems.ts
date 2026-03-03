import type { MenuItem } from '@/core/types';

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: {
      es: 'Juane',
      en: 'Juane',
    },
    description: {
      es: 'Arroz con pollo, aceituna y huevo envuelto en hoja de bijao, acompañado de yuca sancochada',
      en: 'Rice with chicken, olive and egg wrapped in bijao leaf, accompanied by boiled yucca',
    },
    price: 'S/ 15.00',
    image: '/assets/juane.jpg',
    rating: 4.9,
    tag: {
      es: 'Más Pedido',
      en: 'Most Popular',
    },
    isAvailable: true,
  },
  {
    id: 2,
    name: {
      es: 'Tacacho con Cecina',
      en: 'Tacacho with Cecina',
    },
    description: {
      es: 'Bolas de plátano verde machucado con chicharrón, acompañadas de cecina ahumada y ensalada',
      en: 'Mashed green plantain balls with pork crackling, accompanied by smoked cecina and salad',
    },
    price: 'S/ 18.00',
    image: '/assets/tacacho.jpg',
    rating: 4.8,
    tag: {
      es: 'Clásico',
      en: 'Classic',
    },
    isAvailable: true,
  },
  {
    id: 3,
    name: {
      es: 'Inchicapi',
      en: 'Inchicapi',
    },
    description: {
      es: 'Sopa de gallina con maní, choclo y cilantro, tradicional de la selva peruana',
      en: 'Hen soup with peanuts, corn and cilantro, traditional from the Peruvian jungle',
    },
    price: 'S/ 12.00',
    image: '/assets/inchicapi.jpg',
    rating: 4.7,
    isAvailable: true,
  },
  {
    id: 4,
    name: {
      es: 'Patarashca',
      en: 'Patarashca',
    },
    description: {
      es: 'Pescado fresco de la zona envuelto en hoja de bijao con hierbas aromáticas y especias',
      en: 'Fresh local fish wrapped in bijao leaf with aromatic herbs and spices',
    },
    price: 'S/ 22.00',
    image: '/assets/patarashca.jpg',
    rating: 4.8,
    tag: {
      es: 'Recomendado',
      en: 'Recommended',
    },
    isAvailable: true,
  },
  {
    id: 5,
    name: {
      es: 'Arroz Chaufa',
      en: 'Chaufa Rice',
    },
    description: {
      es: 'Arroz frito estilo peruano con pollo, cerdo y vegetales al wok',
      en: 'Peruvian-style fried rice with chicken, pork and wok vegetables',
    },
    price: 'S/ 16.00',
    image: '/assets/arroz_chaufa.jpg',
    rating: 4.6,
    isAvailable: true,
  },
  {
    id: 6,
    name: {
      es: 'Chicharrón',
      en: 'Pork Crackling',
    },
    description: {
      es: 'Chicharrón de cerdo crujiente acompañado de camote, mote y salsa criolla',
      en: 'Crispy pork crackling accompanied by sweet potato, corn and creole sauce',
    },
    price: 'S/ 20.00',
    image: '/assets/chicharron.jpg',
    rating: 4.7,
    isAvailable: true,
  },
  {
    id: 7,
    name: {
      es: 'Pollo Asado',
      en: 'Roasted Chicken',
    },
    description: {
      es: 'Pollo asado a la parrilla con papas fritas y ensalada fresca',
      en: 'Grilled roasted chicken with french fries and fresh salad',
    },
    price: 'S/ 14.00',
    image: '/assets/pollo_asado.jpg',
    rating: 4.5,
    isAvailable: true,
  },
];
