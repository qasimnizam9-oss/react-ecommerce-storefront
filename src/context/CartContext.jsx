import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";

const CART_STORAGE_KEY = "mystore_cart_v1";
const FREE_SHIPPING_THRESHOLD = 5000; // PKR
const STANDARD_SHIPPING_FEE = 250; // PKR

const CartContext = createContext(null);

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCartFromStorage);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [cart]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product || product.inStock === false) return;

    const safeQty = Math.max(1, Number(quantity) || 1);

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, qty: item.qty + safeQty } : item
        );
      }
      return [...prev, { ...product, qty: safeQty }];
    });

    setIsOpen(true);
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const setItemQty = useCallback((id, qty) => {
    const nextQty = Math.floor(Number(qty) || 0);
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const summary = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (item.qty || 0),
      0
    );
    const shippingFee =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
    const totalPrice = subtotal + shippingFee;
    const remainingForFreeShipping = Math.max(
      0,
      FREE_SHIPPING_THRESHOLD - subtotal
    );

    return {
      totalItems,
      subtotal,
      shippingFee,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      remainingForFreeShipping,
      totalPrice,
    };
  }, [cart]);

  const value = useMemo(
    () => ({
      cart,
      isOpen,
      setIsOpen,
      searchQuery,
      setSearchQuery,
      addToCart,
      updateQty,
      setItemQty,
      removeFromCart,
      clearCart,
      ...summary,
    }),
    [cart, isOpen, searchQuery, addToCart, updateQty, setItemQty, removeFromCart, clearCart, summary]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}