"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { productApi, categoryApi, brandApi, cartApi, wishlistApi,
         type Product, type Category, type Brand, type CartItem,
         type WishlistItem, type ProductFilters,heroApi,
type Hero, } from "./services";

// ── Generic fetcher ────────────────────────────────────────────────────────────

function useFetch<T>(fetcher: () => Promise<T>, deps: unknown[] = []) {
  const [data,    setData]    = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetcher());
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line

  useEffect(() => { run(); }, [run]);
  return { data, loading, error, refetch: run };
}

// ── Products hook ──────────────────────────────────────────────────────────────

export function useProducts(filters: ProductFilters = {}) {
  const key = JSON.stringify(filters);
  const [data,    setData]    = useState<{ products: Product[]; total: number; totalPages: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productApi.getAll(filters);
      setData({
        products:   res.products ?? [],
        total:      res.pagination?.total ?? 0,
        totalPages: res.pagination?.totalPages ?? 1,
      });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, [key]); // eslint-disable-line

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load(); }, [load]);
  return { ...data, loading, error, refetch: load };
}

// ── Single product ─────────────────────────────────────────────────────────────

export function useProduct(id: string) {
  return useFetch(() => productApi.getById(id).then((r) => r.product), [id]);
}

// ── Categories ─────────────────────────────────────────────────────────────────

export function useCategories() {
  const { data, loading, error } = useFetch(() => categoryApi.getAll());
  return { categories: data?.categories ?? [], loading, error };
}

// ── Brands ─────────────────────────────────────────────────────────────────────

export function useBrands() {
  const { data, loading, error } = useFetch(() => brandApi.getAll());
  return { brands: data?.data ?? [], loading, error };
}

// ── Cart ───────────────────────────────────────────────────────────────────────

// export function useCart() {
//   const [items,   setItems]   = useState<CartItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   const load = async () => {
//     try {
//       const res = await cartApi.get();
//       setItems(res.cart ?? []);
//     } catch { setItems([]); }
//     finally  { setLoading(false); }
//   };

//   useEffect(() => { load(); }, []);

//   const addToCart = async (productId: string, qty = 1) => {
//     await cartApi.add(productId, qty);
//     await load();
//   };

//   const removeFromCart = async (itemId: string) => {
//     await cartApi.remove(itemId);
//     await load();
//   };

// //   const total = items.reduce((s, i) => s + Number(i.product.price) * i.quantity, 0);
// const total = Array.isArray(items)
//   ? items.reduce(
//       (s, i) =>
//         s +
//         Number(
//           i.product?.price || 0
//         ) *
//           i.quantity,
//       0
//     )
//   : 0;

//   return { items, loading, total, addToCart, removeFromCart, refetch: load };
// }
// ── Cart ───────────────────────────────────────────────────────────────────────


export function useCart() {
  const dispatch  = useAppDispatch();
  const cartCount = useAppSelector((s) => s.cart.count);
  const productIds = useAppSelector((s) => s.cart.productIds) || [];

  const addToCart = async (productId: string, qty = 1) => {
    // જો પહેલેથી જ કાર્ટમાં હોય તો બીજી વાર API કોલ ન થાય તેનું સેફ્ટી ચેક
    if (productIds.includes(productId)) return;

    try {
      await axios.post("/api/cart", { productId, quantity: qty });
      dispatch(incrementCart(productId)); // ✅ ઓપ્ટિમિસ્ટિક અપડેટ માટે ID પાસ કરી
    } catch (error) {
      console.error("Add to cart failed:", error);
      throw error;
    }
  };

  const removeFromCart = async (itemId: string, productId: string) => {
    try {
      await axios.delete(`/api/cart/${itemId}`);
      dispatch(decrementCart(productId)); // ✅ ID પાસ કરી જેથી એરેમાંથી નીકળી જાય
    } catch (error) {
      console.error("Remove from cart failed:", error);
      throw error;
    }
  };

  // ✅ આ કમ્પોનન્ટ્સમાં યુઝ થશે ચેક કરવા માટે
  const isInCart = (productId: string) => productIds.includes(productId);

  return { count: cartCount, addToCart, removeFromCart, isInCart };
}
// export function useCart() {
//   const dispatch  = useAppDispatch();
//   const cartCount = useAppSelector((s) => s.cart.count);

//   const addToCart = async (productId: string, qty = 1) => {
//     try {
//       await axios.post("/api/cart", { productId, quantity: qty });
//       dispatch(incrementCart());        // ✅ optimistic update
//     } catch (error) {
//       console.error("Add to cart failed:", error);
//       throw error;                      // ProductCard catch block handle karase
//     }
//   };

//   const removeFromCart = async (itemId: string) => {
//     try {
//       await axios.delete(`/api/cart/${itemId}`);
//       dispatch(decrementCart());
//     } catch (error) {
//       console.error("Remove from cart failed:", error);
//       throw error;
//     }
//   };

//   return { count: cartCount, addToCart, removeFromCart };
// }

// ── Wishlist ───────────────────────────────────────────────────────────────────
export function useWishlist() {
  const dispatch      = useAppDispatch();
  const ids           = useAppSelector((s) => s.wishlist.ids);   // ✅ ids array
  const wishlistCount = useAppSelector((s) => s.wishlist.count);

  // ✅ isWished — ids array check (no .some on undefined)
  const isWished = (productId: string): boolean =>
    Array.isArray(ids) && ids.includes(productId);

  const toggle = async (productId: string) => {
    const wished = isWished(productId);
    try {
      // ✅ optimistic update before API call
      if (wished) {
        dispatch(removeFromWishlistStore(productId));
      } else {
        dispatch(addToWishlistStore(productId));
      }

      // API call (POST toggles add/remove in your route)
      await axios.post("/api/wishlist", { productId });

    } catch (error) {
      // ✅ rollback on failure
      if (wished) {
        dispatch(addToWishlistStore(productId));
      } else {
        dispatch(removeFromWishlistStore(productId));
      }
      console.error("Wishlist toggle failed:", error);
      throw error;
    }
  };

  return { ids, count: wishlistCount, toggle, isWished };
}

// ── Wishlist ───────────────────────────────────────────────────────────────────

// export function useWishlist() {
//   const [items,   setItems]   = useState<WishlistItem[]>([]);
//   const [loading, setLoading] = useState(true);

// //   const load = async () => {
// //     try {
// //       const res = await wishlistApi.get();
// //       setItems(res.wishlist ?? []);
// //     } catch { setItems([]); }
// //     finally  { setLoading(false); }
// //   };
// const load = async () => {
//   try {
//     const res = await wishlistApi.get();

//     console.log("Wishlist API:", res);

//     const wishlistItems = Array.isArray(res.items)
//       ? res.items
//       : [];
// console.log("wihslist items",wishlistItems)
//     setItems(wishlistItems);

//   } catch (error) {
//     console.error(error);
//     setItems([]);
//   } finally {
//     setLoading(false);
//   }
// };
//   useEffect(() => { load(); }, []);

//   // const toggle = async (productId: string) => {
//   //   const existing = items.find((i) => i.productId === productId);
//   //   if (existing) await wishlistApi.remove(existing.id);
//   //   else          await wishlistApi.add(productId);
//   //   await load();
//   // };

//   const toggle = async (productId: string) => {
//   console.log("PRODUCT ID:", productId);

//   const existing = items.find((i) => i.productId === productId);

//   if (existing) {
//     await wishlistApi.remove(existing.id);
//   } else {
//     await wishlistApi.add(productId);
//   }

//   await load();
// };
//   const isWished = (productId: string) => items.some((i) => i.productId === productId);

//   return { items, loading, toggle, isWished, refetch: load };
// }

// ── Auth ───────────────────────────────────────────────────────────────────────

import { authApi, type AuthUser } from "./services";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { addToWishlistStore, removeFromWishlistStore } from "./store/slices/wishlistSlice";
import axios from "axios";
import { decrementCart, incrementCart } from "./store/slices/cartSlice";

export function useAuth() {
  const [user,    setUser]    = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("aurum_user");
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      try { setUser(JSON.parse(stored)); } catch { /* skip */ }
    }
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      localStorage.setItem("aurum_token", res.token);
      localStorage.setItem("aurum_user",  JSON.stringify(res.user));
      setUser(res.user);
      return { success: true };
    } catch (e: unknown) {
      return { success: false, message: e instanceof Error ? e.message : "Login failed" };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    try {
      const res = await authApi.register(name, email, password);
      localStorage.setItem("aurum_token", res.token);
      localStorage.setItem("aurum_user",  JSON.stringify(res.user));
      setUser(res.user);
      return { success: true };
    } catch (e: unknown) {
      return { success: false, message: e instanceof Error ? e.message : "Registration failed" };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("aurum_token");
    localStorage.removeItem("aurum_user");
    setUser(null);
    window.location.href = "/";
  };

  const isLoggedIn = !!user;

  return { user, isLoggedIn, loading, login, register, logout };
}

// ── Debounced search ───────────────────────────────────────────────────────────

export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

// ── Heroes ───────────────────────────────────────────────

export function useHeroes() {

  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {

    try {

      const res = await heroApi.getAll();

      setHeroes(res.data || []);

    } catch (error) {

      console.error(error);

      setHeroes([]);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  return {
    heroes,
    loading,
    refetch: load,
  };
}