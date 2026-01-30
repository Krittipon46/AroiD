export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  promotions: string[];
  imageUrl: string;
  imageHint: string;
  menu: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  options?: {
    name: string;
    choices: { name: string; priceModifier: number }[];
  }[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Order Placed' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  customerName: string;
  deliveryAddress: string;
  orderDate: Date;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface PromotionSuggestion {
  title: string;
  description: string;
  details: {
    restaurant: string;
    dish: string;
    promotionType: string;
  };
}
