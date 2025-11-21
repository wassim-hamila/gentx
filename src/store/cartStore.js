import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cart: [],

  addToCart: (product, quantity = 1) => {
    const existing = get().cart.find((p) => p.id === product.id);
    if (existing) {
      set({ cart: get().cart.map(p => p.id === product.id ? { ...p, quantity: p.quantity + quantity } : p) });
    } else {
      set({ cart: [...get().cart, { ...product, quantity }] });
    }
  },

  removeFromCart: (id) => set({ cart: get().cart.filter(p => p.id !== id) }),

  updateQuantity: (id, quantity) => set({ cart: get().cart.map(p => p.id === id ? { ...p, quantity } : p) }),

  clearCart: () => set({ cart: [] }),
}));
