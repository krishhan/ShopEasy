import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const decreaseCartQuantity = (id) => {
    setCart((prev) => prev.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i));
  };

  const getCartTotal = () => cart.reduce((t, i) => t + i.price * i.quantity, 0);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      return exists ? prev.filter((i) => i.id !== product.id) : [...prev, product];
    });
  };

  const isInWishlist = (id) => !!wishlist.find((i) => i.id === id);

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, decreaseCartQuantity, getCartTotal, wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </AppContext.Provider>
  );
};
