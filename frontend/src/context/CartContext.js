import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { logActivity } from '../utils/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth(); 
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

 const addToCart = (product, quantity = 1) => {
  setCart(prev => {
    const exists = prev.find(i => i.product === product._id);
    if (exists) {
      return prev.map(i => i.product === product._id
        ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
        : i
      );
    }
    return [...prev, {
      product: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || '',
      stock: product.stock,
      quantity,
    }];
  });

  //  ADD THIS BLOCK (activity tracking)
  if (user?._id) {
    logActivity({
      productId: product._id,
      action: 'cart'
    }).catch(() => {});
  }
};

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.product !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return removeFromCart(productId);
    setCart(prev => prev.map(i => i.product === productId ? { ...i, quantity } : i));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
