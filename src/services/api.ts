import { Product, Order, OrderStatus } from '../types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './mockData';

// Simulating a backend service with local storage
const STORAGE_KEY = 'unimart_products';
const ORDERS_STORAGE_KEY = 'unimart_orders';

const getStoredProducts = (): Product[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
};

const setStoredProducts = (products: Product[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};

const getStoredOrders = (): Order[] => {
  const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }
  return JSON.parse(stored);
};

const setStoredOrders = (orders: Order[]) => {
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
};

// Mock API service
export const api = {
  // Product APIs
  getProducts: async (): Promise<Product[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return getStoredProducts();
  },

  getProductById: async (id: number): Promise<Product | undefined> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = getStoredProducts();
    return products.find((p) => p.id === id);
  },

  createProduct: async (product: Omit<Product, 'id'>): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const products = getStoredProducts();
    const newProduct = {
      ...product,
      id: Math.max(...products.map((p) => p.id), 0) + 1
    };
    setStoredProducts([...products, newProduct]);
    return newProduct;
  },

  updateProduct: async (
  id: number,
  updates: Partial<Product>)
  : Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const products = getStoredProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Product not found');

    const updatedProduct = { ...products[index], ...updates };
    products[index] = updatedProduct;
    setStoredProducts(products);
    return updatedProduct;
  },

  deleteProduct: async (id: number): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const products = getStoredProducts();
    const filtered = products.filter((p) => p.id !== id);
    setStoredProducts(filtered);
  },

  // Order APIs
  getOrders: async (): Promise<Order[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return getStoredOrders();
  },

  createOrder: async (order: Omit<Order, 'id'>): Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const orders = getStoredOrders();
    const newOrder = {
      ...order,
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`
    };
    setStoredOrders([...orders, newOrder]);
    return newOrder;
  },

  updateOrderStatus: async (
  id: string,
  status: OrderStatus)
  : Promise<Order> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const orders = getStoredOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) throw new Error('Order not found');

    const updatedOrder = { ...orders[index], status };
    orders[index] = updatedOrder;
    setStoredOrders(orders);
    return updatedOrder;
  },

  deleteOrder: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const orders = getStoredOrders();
    const filtered = orders.filter((o) => o.id !== id);
    setStoredOrders(filtered);
  }
};