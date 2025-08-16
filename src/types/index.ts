export interface Ebook {
  id: string;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  cover: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  pages: number;
  language: string;
  publishDate: string;
  bestseller?: boolean;
  onSale?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  library: string[];
}

export interface CartItem {
  ebook: Ebook;
  quantity: number;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minValue?: number;
}