export type Role = 'ADMIN' | 'USER';

export type OrderStatus = 'Pending' | 'Completed';

export interface User {
  username: string;
  role: Role;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  category?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerEmail: string;
  date: string;
  status: OrderStatus;
  username?: string;
}