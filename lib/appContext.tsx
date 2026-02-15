'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, User, Product } from './mockData';
import { fetchProducts } from './api';
import { mockProducts as fallbackProducts } from './mockData';

interface AppContextType {
  cart: CartItem[];
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  user: User | null;
  login: (userData: any) => void;
  logout: () => void;
  isLoggedIn: boolean;
  getProduct: (id: string) => Product | undefined;
  products: Product[];
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load products from API
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts();
        if (fetchedProducts.length > 0) {
          setProducts(fetchedProducts);
        } else {
          setProducts(fallbackProducts); // Use fallback if API returns empty/fails
        }
      } catch (error) {
        console.error('Failed to load products:', error);
        setProducts(fallbackProducts);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Load cart from localStorage on mount (client-side only)
  useEffect(() => {
    const savedCart = localStorage.getItem('glowcart_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Failed to load cart:', error);
      }
    }

    const savedUser = localStorage.getItem('glowcart_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Failed to load user:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('glowcart_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId: string, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.productId === productId);
      if (existingItem) {
        return prevCart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  const login = (userData: any) => {
    const newUser: User = {
      id: userData._id || userData.id,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      storeId: userData.storeId?.toString(),
      addresses: [],
      wishlist: [],
      orders: [],
    };
    setUser(newUser);
    localStorage.setItem('glowcart_user', JSON.stringify(newUser));
    if (userData.token) {
      localStorage.setItem('glowcart_token', userData.token);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('glowcart_user');
  };

  const getProduct = (id: string) => {
    return products.find((p) => p.id === id);
  };

  return (
    <div suppressHydrationWarning>
      <AppContext.Provider
        value={{
          cart,
          addToCart,
          removeFromCart,
          updateCartQuantity,
          clearCart,
          cartTotal,
          user,
          login,
          logout,
          isLoggedIn: user !== null,
          getProduct,
          products,
          isLoading
        }}
      >
        {children}
      </AppContext.Provider>
    </div>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
