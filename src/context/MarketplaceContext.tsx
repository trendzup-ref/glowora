import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, UserProfile, Brand, SkinConcern } from '../types';

interface MarketplaceContextType {
  cart: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  activeBrand: string;
  activeCategory: string;
  activeConcern: string;
  isCartOpen: boolean;
  isAuthModalOpen: boolean;
  authModalTab: 'signin' | 'register';
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  openCart: () => void;
  closeCart: () => void;
  openAuthModal: (tab?: 'signin' | 'register') => void;
  closeAuthModal: () => void;
  setActiveBrand: (brandId: string) => void;
  setActiveCategory: (category: string) => void;
  setActiveConcern: (concern: string) => void;
  cartSubtotal: number;
  freeShippingRemaining: number;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

const INITIAL_USER: UserProfile = {
  id: 'usr-101',
  name: 'Sophia Reynolds',
  email: 'sophia.reynolds@glowora.com',
  skinType: 'Combination',
  skinConcerns: ['Dryness & Dehydration', 'Pigmentation & Dark Spots'],
  barrierScore: 78,
  routineStreakDays: 18,
  climateZone: 'Temperate Urban',
  loyaltyPoints: 340
};

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  const [activeBrand, setActiveBrand] = useState<string>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeConcern, setActiveConcern] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'register'>('signin');

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openAuthModal = (tab: 'signin' | 'register' = 'signin') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingRemaining = Math.max(0, 65 - cartSubtotal);

  return (
    <MarketplaceContext.Provider
      value={{
        cart,
        wishlist,
        user,
        activeBrand,
        activeCategory,
        activeConcern,
        isCartOpen,
        isAuthModalOpen,
        authModalTab,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        openCart,
        closeCart,
        openAuthModal,
        closeAuthModal,
        setActiveBrand,
        setActiveCategory,
        setActiveConcern,
        cartSubtotal,
        freeShippingRemaining
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
