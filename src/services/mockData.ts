import { Product, Order } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
{
  id: 1,
  name: 'University Hoodie',
  description:
  'Premium cotton blend hoodie with embroidered university logo. Perfect for chilly campus mornings.',
  price: 8500,
  stock: 50,
  imageUrl:
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Apparel'
},
{
  id: 2,
  name: 'Campus T-Shirt',
  description:
  'Classic crew neck t-shirt featuring the university seal. 100% organic cotton.',
  price: 3500,
  stock: 100,
  imageUrl:
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Apparel'
},
{
  id: 3,
  name: 'Graduation Cap',
  description:
  'Traditional mortarboard cap with tassel. Essential for the big day.',
  price: 2500,
  stock: 200,
  imageUrl:
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Accessories'
},
{
  id: 4,
  name: 'University Mug',
  description:
  'Ceramic coffee mug with university crest. Microwave and dishwasher safe.',
  price: 1500,
  stock: 75,
  imageUrl:
  'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Home'
},
{
  id: 5,
  name: 'Notebook Set',
  description:
  'Set of 3 ruled notebooks with university branding. 80 pages each.',
  price: 1200,
  stock: 150,
  imageUrl:
  'https://images.unsplash.com/photo-1531346878377-a513bc950634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Stationery'
},
{
  id: 6,
  name: 'Student Backpack',
  description:
  'Durable backpack with laptop compartment and multiple pockets.',
  price: 12000,
  stock: 30,
  imageUrl:
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Accessories'
},
{
  id: 7,
  name: 'Water Bottle',
  description:
  'Insulated stainless steel water bottle. Keeps drinks cold for 24 hours.',
  price: 2800,
  stock: 60,
  imageUrl:
  'https://images.unsplash.com/photo-1602143407151-011141959309?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Accessories'
},
{
  id: 8,
  name: 'Pennant Flag',
  description:
  'Felt pennant flag to show your school spirit. Great for dorm decoration.',
  price: 1000,
  stock: 100,
  imageUrl:
  'https://images.unsplash.com/photo-1551029506-0807df4e2031?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  category: 'Decor'
}];


export const INITIAL_ORDERS: Order[] = [
{
  id: 'ORD-001',
  items: [
  { ...INITIAL_PRODUCTS[0], quantity: 1 },
  { ...INITIAL_PRODUCTS[3], quantity: 2 }],

  total: 11500,
  customerName: 'John Silva',
  customerEmail: 'john.silva@university.edu',
  date: '2024-01-15',
  status: 'Completed',
  username: 'User'
},
{
  id: 'ORD-002',
  items: [
  { ...INITIAL_PRODUCTS[1], quantity: 2 },
  { ...INITIAL_PRODUCTS[4], quantity: 1 }],

  total: 8200,
  customerName: 'Sarah Fernando',
  customerEmail: 'sarah.f@university.edu',
  date: '2024-01-16',
  status: 'Pending',
  username: 'User'
},
{
  id: 'ORD-003',
  items: [{ ...INITIAL_PRODUCTS[5], quantity: 1 }],
  total: 12000,
  customerName: 'Mike Perera',
  customerEmail: 'mike.p@university.edu',
  date: '2024-01-17',
  status: 'Pending',
  username: 'User'
}];