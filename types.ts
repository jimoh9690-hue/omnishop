
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: 'Clothing' | 'Electronics' | 'Beauty & Health';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: number;
  items: CartItem[];
  total: number;
  date: Date;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

export interface User {
  id: number;
  email: string;
  role: 'user' | 'admin';
}

export interface Review {
  id: number;
  userName: string;
  text: string;
  date: Date;
}

export enum View {
  Home = 'HOME',
  ProductDetail = 'PRODUCT_DETAIL',
  Cart = 'CART',
  Checkout = 'CHECKOUT',
  OrderHistory = 'ORDER_HISTORY',
  Admin = 'ADMIN',
  Reviews = 'REVIEWS',
}
