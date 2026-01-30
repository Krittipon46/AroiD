import type { Restaurant, Promotion } from './types';
import { PlaceHolderImages } from './placeholder-images';

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

const getImage = (id: string, fallbackSeed: string, fallbackHint: string) => {
    const image = imageMap.get(id);
    return {
        imageUrl: image?.imageUrl ?? `https://picsum.photos/seed/${fallbackSeed}/600/400`,
        imageHint: image?.imageHint ?? fallbackHint
    };
};

const thaiMenu = [
  {
    id: 'thai-1',
    name: 'Pad Thai',
    description: 'Classic stir-fried rice noodles with shrimp, tofu, and peanuts.',
    price: 12.99,
    ...getImage('food-pad-thai', 'food1', 'pad thai'),
  },
  {
    id: 'thai-2',
    name: 'Green Curry',
    description: 'Spicy and aromatic green curry with chicken and Thai eggplant.',
    price: 14.5,
    ...getImage('food-green-curry', 'food2', 'green curry'),
  },
];

const italianMenu = [
    {
      id: 'italian-1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.',
      price: 15.00,
      ...getImage('food-pizza', 'food3', 'margherita pizza'),
    },
    {
      id: 'italian-2',
      name: 'Spaghetti Carbonara',
      description: 'Pasta with eggs, cheese, pancetta, and black pepper.',
      price: 16.50,
      ...getImage('food-pasta', 'food4', 'spaghetti carbonara'),
    },
]

const sushiMenu = [
    {
        id: 'sushi-1',
        name: 'California Roll',
        description: 'Avocado, crab, cucumber, and tobiko.',
        price: 8.00,
        ...getImage('food-sushi', 'food5', 'california roll'),
    },
    {
        id: 'sushi-2',
        name: 'Tonkotsu Ramen',
        description: 'Rich pork broth ramen with chashu pork and soft-boiled egg.',
        price: 15.50,
        ...getImage('food-ramen', 'food6', 'tonkotsu ramen'),
    }
]

const americanMenu = [
    {
        id: 'american-1',
        name: 'Classic Cheeseburger',
        description: 'Juicy beef patty with cheddar cheese, lettuce, and tomato.',
        price: 11.99,
        ...getImage('food-burger', 'food7', 'cheeseburger'),
    },
    {
        id: 'american-2',
        name: 'Buttermilk Pancakes',
        description: 'Fluffy pancakes served with maple syrup and butter.',
        price: 9.50,
        ...getImage('food-pancakes', 'food8', 'pancakes stack'),
    }
]

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Baan Thai',
    cuisine: 'Thai',
    rating: 4.8,
    promotions: ['10% Off', 'Free Delivery'],
    ...getImage('restaurant-1', 'res1', 'thai restaurant'),
    menu: thaiMenu,
  },
  {
    id: '2',
    name: 'Mama Mia Pizzeria',
    cuisine: 'Italian',
    rating: 4.6,
    promotions: ['Buy 1 Get 1 Pizza'],
    ...getImage('restaurant-2', 'res2', 'italian pizzeria'),
    menu: italianMenu,
  },
  {
    id: '3',
    name: 'Sushi Ken',
    cuisine: 'Japanese',
    rating: 4.9,
    promotions: [],
    ...getImage('restaurant-3', 'res3', 'sushi bar'),
    menu: sushiMenu,
  },
  {
    id: '4',
    name: 'The All-American Diner',
    cuisine: 'American',
    rating: 4.4,
    promotions: ['Free Drink with Burger'],
    ...getImage('restaurant-4', 'res4', 'american diner'),
    menu: americanMenu,
  },
];

export const promotions: Promotion[] = [
    {
        id: 'promo-1',
        title: '20% Off Weekend Special',
        description: 'On all orders from Baan Thai',
        ...getImage('promo-1', 'promo1', 'food deal')
    },
    {
        id: 'promo-2',
        title: 'Free Delivery',
        description: 'On orders over $20',
        ...getImage('promo-2', 'promo2', 'delivery scooter')
    },
    {
        id: 'promo-3',
        title: 'Pizza Party!',
        description: 'Buy one get one free at Mama Mia Pizzeria',
        ...getImage('promo-3', 'promo3', 'two pizzas')
    }
]

export const getRestaurantById = (id: string) => restaurants.find(r => r.id === id);
