"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem, Product, ProductVariant, SavedOrder } from "./types";
import { getEffectivePricing } from "./catalog";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  compareIds: number[];
  orders: SavedOrder[];
  cartOpen: boolean;
  searchOpen: boolean;
  compareOpen: boolean;
  cartCount: number;
  subtotal: number;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setCompareOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  updateQuantity: (productId: number, quantity: number, variantId?: string) => void;
  removeFromCart: (productId: number, variantId?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  toggleCompare: (productId: number) => void;
  isCompared: (productId: number) => boolean;
  clearCompare: () => void;
  saveOrder: (order: SavedOrder) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "aodeparts_cart_v1";
const WISHLIST_KEY = "aodeparts_wishlist_v1";
const COMPARE_KEY = "aodeparts_compare_v1";
const ORDERS_KEY = "aodeparts_orders_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem(CART_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedWishlist = localStorage.getItem(WISHLIST_KEY);
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed))
            setWishlist(parsed.map(Number).filter(Number.isFinite));
        }
        const savedCompare = localStorage.getItem(COMPARE_KEY);
        if (savedCompare) {
          const parsed = JSON.parse(savedCompare);
          if (Array.isArray(parsed))
            setCompareIds(parsed.map(Number).filter(Number.isFinite).slice(0, 3));
        }
        const savedOrders = localStorage.getItem(ORDERS_KEY);
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          if (Array.isArray(parsed)) setOrders(parsed);
        }
      } catch {
        // Ignore storage errors
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(compareIds));
    } catch {}
  }, [compareIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, variant?: ProductVariant) => {
      const pricing = getEffectivePricing(variant ?? product);
      if (pricing.currentPrice === null) return;

      const variantId = variant?.id;
      const variantLabel = variant?.options
        .map((o) => `${o.label}: ${o.value}`)
        .join(" / ");

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === variantId
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            variantId,
            variantLabel,
            name: product.name,
            sku: variant?.sku || product.sku,
            brand: product.brand,
            machineModels: product.machineModels,
            image: variant?.image || product.thumbnail,
            placeholderCategory: product.placeholderCategory,
            unitPrice: pricing.currentPrice!,
            originalPrice: pricing.originalPrice,
            quantity,
          },
        ];
      });
      setCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: number, quantity: number, variantId?: string) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: number, variantId?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: number) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleCompare = useCallback((productId: number) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  }, []);

  const isCompared = useCallback(
    (productId: number) => compareIds.includes(productId),
    [compareIds]
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const saveOrder = useCallback((order: SavedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 20));
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      compareIds,
      orders,
      cartOpen,
      searchOpen,
      compareOpen,
      cartCount,
      subtotal,
      setCartOpen,
      setSearchOpen,
      setCompareOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      isCompared,
      clearCompare,
      saveOrder,
    }),
    [
      cart,
      wishlist,
      compareIds,
      orders,
      cartOpen,
      searchOpen,
      compareOpen,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toggleCompare,
      isCompared,
      clearCompare,
      saveOrder,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
