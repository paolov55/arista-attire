'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add(product, color, size) {
        const key = `${product.id}-${color}-${size}`;
        set(state => {
          const existing = state.items.find(i => i._key === key);
          if (existing) return { items: state.items.map(i => i._key === key ? { ...i, qty: i.qty + 1 } : i) };
          return { items: [...state.items, { _key: key, ...product, color, size, qty: 1 }] };
        });
      },
      updateQty(key, qty) {
        set(state => ({
          items: qty <= 0
            ? state.items.filter(i => i._key !== key)
            : state.items.map(i => i._key === key ? { ...i, qty } : i),
        }));
      },
      clear() { set({ items: [] }); },
      open() { set({ isOpen: true }); },
      close() { set({ isOpen: false }); },
      get count() { return get().items.reduce((s, i) => s + i.qty, 0); },
    }),
    { name: 'aa-cart', skipHydration: true }
  )
);

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggle(id) {
        set(state => ({
          items: state.items.includes(id) ? state.items.filter(i => i !== id) : [...state.items, id],
        }));
      },
      has(id) { return get().items.includes(id); },
    }),
    { name: 'aa-wishlist', skipHydration: true }
  )
);

export const useUIStore = create(set => ({
  searchOpen: false,
  quickViewProduct: null,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  openQuickView: product => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),
}));

export const useUserStore = create(set => ({
  user: null,
  setUser: user => set({ user }),
}));
