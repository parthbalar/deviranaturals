'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { data: session, status } = useSession();
  const [cartItems, setCartItems] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  // Create a unique storage key based on the user's email. 
  // If not logged in, it defaults to a guest cart.
  const cartKey = session?.user?.email ? `cart_${session.user.email}` : 'cart_guest';

  // Load the correct cart when the app loads OR when the user switches accounts
  useEffect(() => {
    setIsMounted(true);
    
    // Do not attempt to load the cart while NextAuth is still figuring out who is logged in
    if (status === 'loading') return; 

    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      setCartItems([]); // Start with a fresh cart if this user hasn't saved anything yet
    }
  }, [cartKey, status]);

  // Save the cart to this specific user's local storage key whenever they add/remove items
  useEffect(() => {
    if (isMounted && status !== 'loading') {
      localStorage.setItem(cartKey, JSON.stringify(cartItems));
    }
  }, [cartItems, isMounted, cartKey, status]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item._id === product._id);
      if (existing) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, removeFromCart, getCartTotal, isMounted }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  
  if (context === undefined) {
    console.warn("useCart was called outside of CartProvider.");
    return { 
      cartItems: [], 
      addToCart: () => {}, 
      updateQuantity: () => {}, 
      removeFromCart: () => {}, 
      getCartTotal: () => 0, 
      isMounted: false 
    };
  }
  
  return context;
}