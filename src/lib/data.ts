import type { Restaurant, Promotion } from './types';

const thaiMenu = [
  {
    id: 'thai-1',
    name: 'Pad Thai',
    description: 'Classic stir-fried rice noodles with shrimp, tofu, and peanuts.',
    price: 12.99,
    imageUrl: 'https://picsum.photos/seed/food1/400/300',
    imageHint: 'pad thai',
  },
  {
    id: 'thai-2',
    name: 'Green Curry',
    description: 'Spicy and aromatic green curry with chicken and Thai eggplant.',
    price: 14.5,
    imageUrl: 'https://picsum.photos/seed/food2/400/300',
    imageHint: 'green curry',
  },
];

const italianMenu = [
    {
      id: 'italian-1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.',
      price: 15.00,
      imageUrl: 'https://picsum.photos/seed/food3/400/300',
      imageHint: 'margherita pizza',
    },
    {
      id: 'italian-2',
      name: 'Spaghetti Carbonara',
      description: 'Pasta with eggs, cheese, pancetta, and black pepper.',
      price: 16.50,
      imageUrl: 'https://picsum.photos/seed/food4/400/300',
      imageHint: 'spaghetti carbonara',
    },
]

const sushiMenu = [
    {
        id: 'sushi-1',
        name: 'California Roll',
        description: 'Avocado, crab, cucumber, and tobiko.',
        price: 8.00,
        imageUrl: 'https://picsum.photos/seed/food5/400/300',
        imageHint: 'california roll',
    },
    {
        id: 'sushi-2',
        name: 'Tonkotsu Ramen',
        description: 'Rich pork broth ramen with chashu pork and soft-boiled egg.',
        price: 15.50,
        imageUrl: 'https://picsum.photos/seed/food6/400/300',
        imageHint: 'tonkotsu ramen',
    }
]

const americanMenu = [
    {
        id: 'american-1',
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with cheddar cheese, lettuce, and tomato.',
        price: 11.99,
        imageUrl: 'https://picsum.photos/seed/food7/400/300',
        imageHint: 'cheeseburger',
    },
    {
        id: 'american-2',
        name: 'Buttermilk Pancakes',
        description: 'Fluffy pancakes served with maple syrup and butter.',
        price: 9.50,
        imageUrl: 'https://picsum.photos/seed/food8/400/300',
        imageHint: 'pancakes stack',
    }
]

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Baan Thai',
    cuisine: 'Thai',
    rating: 4.8,
    promotions: ['10% Off', 'Free Delivery'],
    imageUrl: 'https://picsum.photos/seed/res1/600/400',
    imageHint: 'thai restaurant',
    menu: thaiMenu,
  },
  {
    id: '2',
    name: 'Mama Mia Pizzeria',
    cuisine: 'Italian',
    rating: 4.6,
    promotions: ['Buy 1 Get 1 Pizza'],
    imageUrl: 'https://picsum.photos/seed/res2/600/400',
    imageHint: 'italian pizzeria',
    menu: italianMenu,
  },
  {
    id: '3',
    name: 'Sushi Ken',
    cuisine: 'Japanese',
    rating: 4.9,
    promotions: [],
    imageUrl: 'https://picsum.photos/seed/res3/600/400',
    imageHint: 'sushi bar',
    menu: sushiMenu,
  },
  {
    id: '4',
    name: 'The All-American Diner',
    cuisine: 'American',
    rating: 4.4,
    promotions: ['Free Drink with Burger'],
    imageUrl: 'https://picsum.photos/seed/res4/600/400',
    imageHint: 'american diner',
    menu: americanMenu,
  },
];

export const promotions: Promotion[] = [
    {
        id: 'promo-1',
        title: '20% Off Weekend Special',
        description: 'On all orders from Baan Thai',
        imageUrl: 'https://picsum.photos/seed/promo1/600/400',
        imageHint: 'food deal'
    },
    {
        id: 'promo-2',
        title: 'Free Delivery',
        description: 'On orders over $20',
        imageUrl: 'https://picsum.photos/seed/promo2/600/400',
        imageHint: 'delivery scooter'
    },
    {
        id: 'promo-3',
        title: 'Pizza Party!',
        description: 'Buy one get one free at Mama Mia Pizzeria',
        imageUrl: 'https://picsum.photos/seed/promo3/600/400',
        imageHint: 'two pizzas'
    }
]

export const getRestaurantById = (id: string) => restaurants.find(r => r.id === id);
