"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isLoading: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "whatbytes_cart_v1";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_CART;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_CART;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedItems;
  } catch {
    return EMPTY_CART;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

const emptySubscribe = () => () => {};
const getClientHydrated = () => false;
const getServerHydrated = () => true;

function writeCart(nextItems: CartItem[]) {
  try {
    const raw = JSON.stringify(nextItems);
    localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedItems = nextItems;
    emitChange();
  } catch {
    // Ignore storage quota errors
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isLoading = useSyncExternalStore(
    emptySubscribe,
    getClientHydrated,
    getServerHydrated
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const value = useMemo<CartContextType>(() => {
    const addToCart = (product: Product, quantity = 1) => {
      const current = getSnapshot();
      const existing = current.find((i) => i.product.id === product.id);
      const next = existing
        ? current.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          )
        : [...current, { product, quantity }];
      writeCart(next);
      setToast(`Added ${product.title} to cart`);
    };

    const updateQuantity = (productId: string, quantity: number) => {
      if (quantity <= 0) {
        writeCart(getSnapshot().filter((i) => i.product.id !== productId));
        return;
      }
      writeCart(
        getSnapshot().map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        )
      );
    };

    const removeFromCart = (productId: string) => {
      writeCart(getSnapshot().filter((i) => i.product.id !== productId));
    };

    const clearCart = () => writeCart(EMPTY_CART);

    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce(
      (sum, i) => sum + i.product.price * i.quantity,
      0
    );

    return {
      items,
      totalItems,
      subtotal,
      isLoading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    };
  }, [items, isLoading]);

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#042A60] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}