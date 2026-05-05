import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Cookies from 'js-cookie';
import { Product } from '@/data/data';

export interface CartItem {
  product: Product;
  quantity: number;
  price: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productKey: string) => void;
  updateQuantity: (productKey: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getItemQuantity: (productKey: string) => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.key === product.key
          );

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.key === product.key
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                product,
                quantity,
                price: product.price || 0,
              },
            ],
          };
        });
      },

      removeItem: (productKey: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.key !== productKey),
        }));
      },

      updateQuantity: (productKey: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productKey);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.product.key === productKey
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getItemQuantity: (productKey: string) => {
        const item = get().items.find((item) => item.product.key === productKey);
        return item ? item.quantity : 0;
      },
    }),
    {
      name: 'cart-storage',
      // Only persist cart data if user has consented to cookies
      partialize: (state) => ({ items: state.items }),
    }
  )
); 