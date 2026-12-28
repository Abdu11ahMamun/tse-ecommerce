import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { products, type Product } from './products';

export type CartLine = { id: number; name: string; option?: string; price: number; quantity: number };

type Cart = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (p: Product, quantity?: number, option?: { label: string; price: number }) => void;
  setQuantity: (id: number, option: string | undefined, quantity: number) => void;
  remove: (id: number, option?: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
};

const CartContext = createContext<Cart | null>(null);
const KEY = 'tse-cart';
const WISH_KEY = 'tse-wishlist';

// Saved in the browser so a reload keeps the cart. Storage can be blocked, so it is guarded.
function load<T>(key: string): T[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export const maxQuantity = (id: number) => products.find((p) => p.id === id)?.stockLeft ?? 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState(() => load<CartLine>(KEY));
  const [wishlist, setWishlist] = useState(() => load<number>(WISH_KEY));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const same = (l: CartLine, id: number, option?: string) => l.id === id && l.option === option;
  const limit = (id: number, n: number) => Math.min(Math.max(1, n), maxQuantity(id));

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  useEffect(() => {
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      /* ignore */
    }
  }, [wishlist]);

  const value: Cart = {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: lines.reduce((n, l) => n + l.price * l.quantity, 0),
    add: (p, quantity = 1, option) =>
      setLines((list) =>
        list.some((l) => same(l, p.id, option?.label))
          ? list.map((l) => (same(l, p.id, option?.label) ? { ...l, quantity: limit(p.id, l.quantity + quantity) } : l))
          : [...list, { id: p.id, name: p.name, option: option?.label, price: option?.price ?? p.price, quantity: limit(p.id, quantity) }],
      ),
    setQuantity: (id, option, quantity) => setLines((list) => list.map((l) => (same(l, id, option) ? { ...l, quantity: limit(id, quantity) } : l))),
    remove: (id, option) => setLines((list) => list.filter((l) => !same(l, id, option))),
    clear: () => setLines([]),
    drawerOpen,
    setDrawerOpen,
    wishlist,
    toggleWishlist: (id) => setWishlist((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart needs CartProvider');
  return cart;
}
