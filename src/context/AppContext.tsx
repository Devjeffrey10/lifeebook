import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Ebook, User, CartItem, Coupon } from '../types';
import { mockEbooks, mockUser } from '../data/mockData';

interface AppContextType {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // User
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  
  // Cart
  cartItems: CartItem[];
  addToCart: (ebook: Ebook) => void;
  removeFromCart: (ebookId: string) => void;
  updateCartQuantity: (ebookId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Favorites
  favorites: string[];
  addToFavorites: (ebookId: string) => void;
  removeFromFavorites: (ebookId: string) => void;
  
  // Search & Filters
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  
  // Coupon
  appliedCoupon: Coupon | null;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) {
      setIsDarkMode(JSON.parse(savedTheme));
    }
    
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would validate against backend
    const userData = { ...mockUser, email };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCartItems([]);
    setFavorites([]);
  };

  const addToCart = (ebook: Ebook) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.ebook.id === ebook.id);
      if (existing) {
        return prev.map(item =>
          item.ebook.id === ebook.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ebook, quantity: 1 }];
    });
  };

  const removeFromCart = (ebookId: string) => {
    setCartItems(prev => prev.filter(item => item.ebook.id !== ebookId));
  };

  const updateCartQuantity = (ebookId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(ebookId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.ebook.id === ebookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const addToFavorites = (ebookId: string) => {
    setFavorites(prev => [...prev, ebookId]);
  };

  const removeFromFavorites = (ebookId: string) => {
    setFavorites(prev => prev.filter(id => id !== ebookId));
  };

  const applyCoupon = (coupon: Coupon) => {
    setAppliedCoupon(coupon);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const value: AppContextType = {
    isDarkMode,
    toggleDarkMode,
    user,
    login,
    logout,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    favorites,
    addToFavorites,
    removeFromFavorites,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};