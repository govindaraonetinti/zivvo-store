import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products as seed, type Product } from "@/data/products";

export type CartLine = {
  productId: number;
  qty: number;
};

type State = {
  stock: Record<number, number>;
  lines: CartLine[];
  isOpen: boolean;

  init: () => void;

  add: (id: number) => void;
  inc: (id: number) => void;
  dec: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;

  setOpen: (v: boolean) => void;

  totalCount: () => number;
  total: () => number;

  productById: (id: number) => Product | undefined;
  availableStock: (id: number) => number;
  qtyInCart: (id: number) => number;

  decrementStockForOrder: () => void;

  // ✅ NEW
  resetStock: () => void;
};

export const useCart = create<State>()(
  persist(
    (set, get) => ({
      stock: {},

      lines: [],

      isOpen: false,

      // INIT PRODUCTS
      init: () => {
        const stock: Record<number, number> = {};

        for (const p of seed) {
          stock[p.id] = p.stock;
        }

        set({ stock });
      },

      // GET PRODUCT
      productById: (id) =>
        seed.find((p) => p.id === id),

      // AVAILABLE STOCK
      availableStock: (id) => {
        const s = get().stock[id];

        return typeof s === "number"
          ? s
          : seed.find((p) => p.id === id)?.stock ?? 0;
      },

      // CART QTY
      qtyInCart: (id) =>
        get().lines.find((l) => l.productId === id)
          ?.qty ?? 0,

      // ADD TO CART
      add: (id) => {
        const inCart = get().qtyInCart(id);

        const stock = get().availableStock(id);

        if (inCart >= stock) return;

        const lines = [...get().lines];

        const idx = lines.findIndex(
          (l) => l.productId === id
        );

        if (idx >= 0) {
          lines[idx] = {
            ...lines[idx],
            qty: lines[idx].qty + 1,
          };
        } else {
          lines.push({
            productId: id,
            qty: 1,
          });
        }

        set({ lines });
      },

      // INCREASE
      inc: (id) => get().add(id),

      // DECREASE
      dec: (id) => {
        const lines = [...get().lines];

        const idx = lines.findIndex(
          (l) => l.productId === id
        );

        if (idx < 0) return;

        if (lines[idx].qty <= 1) {
          lines.splice(idx, 1);
        } else {
          lines[idx] = {
            ...lines[idx],
            qty: lines[idx].qty - 1,
          };
        }

        set({ lines });
      },

      // REMOVE
      remove: (id) =>
        set({
          lines: get().lines.filter(
            (l) => l.productId !== id
          ),
        }),

      // CLEAR CART
      clear: () =>
        set({
          lines: [],
        }),

      // OPEN DRAWER
      setOpen: (v) =>
        set({
          isOpen: v,
        }),

      // TOTAL ITEMS
      totalCount: () =>
        get().lines.reduce((a, l) => a + l.qty, 0),

      // TOTAL PRICE
      total: () =>
        get().lines.reduce((a, l) => {
          const p = seed.find(
            (x) => x.id === l.productId
          );

          return a + (p ? p.offerPrice * l.qty : 0);
        }, 0),

      // AFTER ORDER
      decrementStockForOrder: () => {
        const stock = { ...get().stock };

        for (const l of get().lines) {
          stock[l.productId] = Math.max(
            0,
            (stock[l.productId] ?? 0) - l.qty
          );
        }

        set({
          stock,
          lines: [],
        });
      },

      // ✅ RESET STOCK FROM products.ts
      resetStock: () => {
        const stock: Record<number, number> = {};

        for (const p of seed) {
          stock[p.id] = p.stock;
        }

        set({
          stock,
          lines: [],
        });
      },
    }),

    {
      name: "zivvo-cart-v1",
    }
  )
);