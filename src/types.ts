export type DishCategory = 'Noodles & Rice' | 'Mains' | 'Dumplings & Soup';

export interface Dish {
  id: string;
  name: string;
  shortName: string;
  category: DishCategory;
  price: number;
  description: string;
  fullDescription: string;
  image: string;
  spiceLevel: 'Mild' | 'Medium' | 'Spicy';
  prepTime: string;
  servingSize: string;
  calories: string;
  popular: boolean;
  ingredients: string[];
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup';
export type PaymentMethod = 'cash' | 'card_on_delivery';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  fulfillment: FulfillmentType;
  paymentMethod: PaymentMethod;
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  estimatedTime: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  dishOrdered: string;
  rating: number;
  date: string;
  comment: string;
}

export interface StoryChapter {
  id: string;
  title: string;
  caption: string;
  image: string;
  durationMs: number;
}
