import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  theme: 'light' | 'dark';
  searchQuery: string;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleTheme: () => void;
  setSearchQuery: (query: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      theme: 'light',
      searchQuery: '',
      addToCart: (item) =>
        set((state) => {
          const existingItemIndex = state.cart.findIndex(
            (c) =>
              c.product.id === item.product.id &&
              c.selectedSize === item.selectedSize &&
              c.selectedColor === item.selectedColor
          );

          if (existingItemIndex >= 0) {
            const newCart = [...state.cart];
            newCart[existingItemIndex].quantity += item.quantity;
            return { cart: newCart };
          }
          return { cart: [...state.cart, item] };
        }),
      removeFromCart: (productId, size, color) =>
        set((state) => ({
          cart: state.cart.filter(
            (c) =>
              !(c.product.id === productId && c.selectedSize === size && c.selectedColor === color)
          ),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => ({
          cart: state.cart.map((c) =>
            c.product.id === productId && c.selectedSize === size && c.selectedColor === color
              ? { ...c, quantity }
              : c
          ),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: 'vibe-store',
    }
  )
);
