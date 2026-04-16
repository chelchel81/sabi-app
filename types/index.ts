export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  category: string;
  vendor: Vendor;
  rating: number;
  reviewCount: number;
  location: string;
  timeAgo: string;
  inStock: boolean;
  quantity?: number;
}

export interface Vendor {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  location: string;
  productsCount: number;
  joinedDate: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  date: string;
  trackingNumber?: string;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
  read: boolean;
}

export interface Chat {
  id: string;
  vendor: Vendor;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'promo' | 'system';
}

