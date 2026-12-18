import { Booking, MenuItem, Table } from '../types/models';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov',
    name: 'Samarkand Plov',
    category: 'Mains',
    priceUZS: 45000,
    prepTimeMin: 60,
    description: 'Traditional Tashkent/Samarkand wedding plov with tender beef, yellow carrots, chickpeas, and raisins.',
  },
  {
    id: 'lagman',
    name: 'Uyghur Lagman',
    category: 'Mains',
    priceUZS: 42000,
    prepTimeMin: 35,
    description: 'Hand-pulled noodles in a rich aromatic broth with beef, bell peppers, and fresh herbs.',
  },
  {
    id: 'manti',
    name: 'Steamed Manti (5 pcs)',
    category: 'Mains',
    priceUZS: 38000,
    prepTimeMin: 30,
    description: 'Hand-folded dumplings filled with spiced lamb and onions, served with sour cream.',
  },
  {
    id: 'achichuk',
    name: 'Achichuk Salad',
    category: 'Salads',
    priceUZS: 18000,
    prepTimeMin: 10,
    description: 'Fresh sliced Tashkent tomatoes, sweet white onions, basil, and chili pepper.',
  },
  {
    id: 'chiroqchi',
    name: 'Fresh Garden Salad',
    category: 'Salads',
    priceUZS: 20000,
    prepTimeMin: 10,
    description: 'Cucumbers, tomatoes, dill, and olive oil dressing.',
  },
  {
    id: 'non',
    name: 'Tandyr Non (Bread)',
    category: 'Sides',
    priceUZS: 8000,
    prepTimeMin: 5,
    description: 'Warm crispy flatbread baked in our clay tandyr oven.',
  },
  {
    id: 'green-tea',
    name: 'Green Tea (Pot)',
    category: 'Drinks',
    priceUZS: 12000,
    prepTimeMin: 5,
    description: 'Classic Kok Choy brewed in a traditional ceramic teapot.',
  },
  {
    id: 'lemonade',
    name: 'Homemade Lemonade',
    category: 'Drinks',
    priceUZS: 16000,
    prepTimeMin: 5,
    description: 'Refreshing lemon and mint drink served chilled.',
  },
];

export const TABLES: Table[] = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 6 },
  { number: 6, seats: 8 },
];

export const AVAILABLE_DATES = [
  'Fri, Dec 18',
  'Sat, Dec 19',
  'Sun, Dec 20',
];

export const AVAILABLE_TIMES = ['18:00', '19:00', '20:00', '21:00'];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'SRK-0988',
    customer: { name: 'Dilshod', phone: '+998 90 111 22 33' },
    table: { number: 2, seats: 2 },
    date: 'Sat, Dec 12',
    time: '20:00',
    guests: 2,
    status: 'cancelled',
  },
];
