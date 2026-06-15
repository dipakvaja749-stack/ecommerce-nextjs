"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Trash2, ShoppingCart, Package, ArrowLeft,
  Search, X, Star,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image?: string;
  stock: number;
  category?: { id: string; name: string };
  brand?:    { id: string; name: string; logo?: string };
}

interface WishlistItem {
  id: string;
  productId: string;
  product: Product;
  createdAt?: string;
}

interface WishlistResponse {
  success: boolean;
  wishlist: WishlistItem[];
  message?: string;
}

interface CartMutationResponse {
  success: boolean;
  message?: string;
}

// ─── Toast ────────────────────────────────────────────────────────────────────

interface Toast {
  id: number;
  message: string;
  type: "success" | "error";
}

function ToastContainer({
  toasts,
  dismiss,
}: {
  toasts: Toast[];
  dismiss: (id: number) => void;
}) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{   opacity: 0, y: 16, scale: 0.95  }}
            onClick={() => dismiss(t.id)}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl cursor-pointer
              ${t.type === "success"
                ? "bg-zinc-900 border-emerald-600/50 text-emerald-400"
                : "bg-zinc-900 border-red-600/50 text-red-400"
              }`}
          >
            <span>{t.type === "success" ? "✓" : "✕"}</span>
            {t.message}
            <X className="w-3.5 h-3.5 ml-1 opacity-60" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function WishlistSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
          <div className="h-48 bg-zinc-800" />
          <div className="p-4 space-y-2.5">
            <div className="h-2.5 bg-zinc-800 rounded w-1/4" />
            <div className="h-3.5 bg-zinc-800 rounded w-4/5" />
            <div className="h-3 bg-zinc-800 rounded w-3/5" />
            <div className="h-2 bg-zinc-800 rounded w-1/3" />
            <div className="flex gap-2 mt-3">
              <div className="flex-1 h-9 bg-zinc-800 rounded-xl" />
              <div className="w-9 h-9 bg-zinc-800 rounded-xl" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyWishlist({ hasSearch }: { hasSearch: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-28 gap-5"
    >
      <div className="relative">
        <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center shadow-2xl">
          {hasSearch
            ? <Search className="w-10 h-10 text-zinc-700" />
            : <Heart className="w-10 h-10 text-zinc-700" />
          }
        </div>
        {!hasSearch && (
          <div className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xs">♡</span>
          </div>
        )}
      </div>
      <div className="text-center">
        <h2 className="text-xl font-black text-zinc-200 mb-2">
          {hasSearch ? "No matching items" : "Your wishlist is empty"}
        </h2>
        <p className="text-zinc-500 text-sm max-w-xs">
          {hasSearch
            ? "Try different search terms to find what you're looking for."
            : "Save items you love to your wishlist and come back to them later."
          }
        </p>
      </div>
      {!hasSearch && (
        <Link
          href="/products"
          className="flex items-center gap-2 px-7 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all shadow-xl shadow-amber-500/20 hover:scale-105"
        >
          <ShoppingCart className="w-4 h-4" />
          Discover Products
        </Link>
      )}
    </motion.div>
  );
}

// ─── Wishlist Item Card ───────────────────────────────────────────────────────

interface WishlistCardProps {
  item:      WishlistItem;
  onRemove:  (id: string) => void;
  onMoveToCart: (item: WishlistItem) => void;
  removing:  boolean;
  addingToCart: boolean;
}

function WishlistCard({
  item, onRemove, onMoveToCart, removing, addingToCart,
}: WishlistCardProps) {
  const [imgErr, setImgErr] = useState(false);
  const src = item.product.image ?? item.product.brand?.logo ?? null;
  const outOfStock = item.product.stock === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: removing ? 0.4 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, height: 0 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5"
    >
      {/* Stock badge */}
      {outOfStock && (
        <div className="absolute top-2.5 left-2.5 z-10 bg-zinc-800/90 border border-zinc-700 text-zinc-400 text-[10px] font-bold px-2 py-1 rounded-lg">
          Out of Stock
        </div>
      )}
      {!outOfStock && item.product.stock <= 5 && (
        <div className="absolute top-2.5 left-2.5 z-10 bg-red-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg animate-pulse">
          Only {item.product.stock} left!
        </div>
      )}

      {/* Remove button */}
      <button
        onClick={() => onRemove(item.id)}
        disabled={removing}
        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 bg-zinc-800/80 backdrop-blur-sm border border-zinc-700 hover:border-red-500/60 hover:bg-red-500/10 rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-40"
        aria-label="Remove from wishlist"
      >
        {removing ? (
          <span className="w-3 h-3 border border-zinc-500 border-t-red-400 rounded-full animate-spin" />
        ) : (
          <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
        )}
      </button>

      {/* Image */}
      <Link href={`/products/${item.product.slug}`}>
        <div className="relative h-48 bg-zinc-800/50 overflow-hidden">
          {src && !imgErr ? (
            <Image
              src={src}
              alt={item.product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="w-12 h-12 text-zinc-700" />
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        {item.product.brand && (
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-0.5">
            {item.product.brand.name}
          </p>
        )}

        <Link href={`/products/${item.product.slug}`}>
          <h3 className="text-sm font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2">
            {item.product.name}
          </h3>
        </Link>

        {item.product.category && (
          <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-500 text-[10px] rounded-full mb-2">
            {item.product.category.name}
          </span>
        )}

        <p className="text-lg font-black text-amber-400 mb-1">
          ₹{Number(item.product.price).toLocaleString("en-IN")}
        </p>

        {/* Stock indicator */}
        <div className={`text-[10px] font-semibold mb-3 ${
          outOfStock ? "text-red-400" :
          item.product.stock <= 5 ? "text-orange-400" :
          "text-emerald-500"
        }`}>
          {outOfStock
            ? "✕ Out of stock"
            : item.product.stock <= 5
            ? `⚡ Only ${item.product.stock} left`
            : `✓ In stock`}
        </div>

        {/* CTA row */}
        <div className="flex gap-2">
          <button
            onClick={() => onMoveToCart(item)}
            disabled={outOfStock || addingToCart}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
              outOfStock
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : "bg-amber-500 hover:bg-amber-400 text-zinc-900 shadow-lg shadow-amber-500/10"
            } disabled:opacity-50`}
          >
            {addingToCart ? (
              <span className="w-3 h-3 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
            ) : (
              <ShoppingCart className="w-3.5 h-3.5" />
            )}
            {outOfStock ? "Unavailable" : "Add to Cart"}
          </button>

          <button
            onClick={() => onRemove(item.id)}
            disabled={removing}
            className="w-9 h-9 flex items-center justify-center bg-zinc-800 hover:bg-red-500/10 border border-zinc-700 hover:border-red-500/40 rounded-xl text-zinc-500 hover:text-red-400 transition-all disabled:opacity-40"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function WishlistPage() {
  const [items,       setItems]       = useState<WishlistItem[]>([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState<string | null>(null);
  const [removing,    setRemoving]    = useState<Record<string, boolean>>({});
  const [addingCart,  setAddingCart]  = useState<Record<string, boolean>>({});
  const [search,      setSearch]      = useState("");
  const [sortBy,      setSortBy]      = useState<"newest" | "price_asc" | "price_desc" | "name">("newest");
  const [toasts,      setToasts]      = useState<Toast[]>([]);

  // ── Toast helpers ──────────────────────────────────────────────────────────

  const pushToast = useCallback((message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((p) => p.filter((t) => t.id !== id));
  }, []);

  // ── Auth helper ────────────────────────────────────────────────────────────

  const authHeader = useCallback(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("aurum_token") : null;
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, []);

  // ── Load wishlist ──────────────────────────────────────────────────────────

//   const loadWishlist = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const { data } = await axios.get<WishlistResponse>("/api/wishlist", {
//         headers: authHeader(),
//       });
//       setItems(data.wishlist ?? []);
//     } catch (err: unknown) {
//       const msg = axios.isAxiosError(err)
//         ? (err.response?.data?.message ?? "Failed to load wishlist")
//         : "Failed to load wishlist";
//       setError(msg);
//     } finally {
//       setLoading(false);
//     }
//   }, [authHeader]);
const loadWishlist = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {

    const { data } =
      await axios.get("/api/wishlist", {
        headers: authHeader(),
      });

    console.log(
      "Wishlist Response:",
      data
    );

    setItems(
      Array.isArray(data.items)
        ? data.items
        : []
    );

  } catch (err: unknown) {

    const msg =
      axios.isAxiosError(err)
        ? (
            err.response?.data?.message ??
            "Failed to load wishlist"
          )
        : "Failed to load wishlist";

    setError(msg);

  } finally {

    setLoading(false);

  }
}, [authHeader]);
  useEffect(() => { loadWishlist(); }, [loadWishlist]);

  // ── Remove from wishlist ───────────────────────────────────────────────────

  const handleRemove = async (itemId: string) => {
    setRemoving((p) => ({ ...p, [itemId]: true }));
    try {
      await axios.delete(`/api/wishlist/${itemId}`, { headers: authHeader() });
      // Optimistic remove
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      pushToast("Removed from wishlist", "success");
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Failed to remove")
        : "Failed to remove";
      pushToast(msg, "error");
    } finally {
      setRemoving((p) => ({ ...p, [itemId]: false }));
    }
  };

  // ── Move to cart ───────────────────────────────────────────────────────────

  const handleMoveToCart = async (wishItem: WishlistItem) => {
    setAddingCart((p) => ({ ...p, [wishItem.id]: true }));
    try {
      const { data } = await axios.post<CartMutationResponse>(
        "/api/cart",
        { productId: wishItem.productId, quantity: 1 },
        { headers: authHeader() }
      );
      if (data.success) {
        pushToast(`${wishItem.product.name} added to cart!`, "success");
      } else {
        pushToast(data.message ?? "Failed to add to cart", "error");
      }
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Failed to add to cart")
        : "Failed to add to cart";
      pushToast(msg, "error");
    } finally {
      setAddingCart((p) => ({ ...p, [wishItem.id]: false }));
    }
  };

  // ── Derived: filter + sort ─────────────────────────────────────────────────

  const filtered = items
    .filter((i) =>
      !search.trim() ||
      i.product.name.toLowerCase().includes(search.toLowerCase()) ||
      (i.product.brand?.name ?? "").toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "price_asc":  return Number(a.product.price) - Number(b.product.price);
        case "price_desc": return Number(b.product.price) - Number(a.product.price);
        case "name":       return a.product.name.localeCompare(b.product.name);
        case "newest":
        default: return 0; // keep API order (latest first)
      }
    });

  const inStockCount   = items.filter((i) => i.product.stock > 0).length;
  const outOfStockCount = items.filter((i) => i.product.stock === 0).length;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');
        .wishlist-page { font-family: 'Syne', sans-serif; }
      `}</style>

      <div className="wishlist-page min-h-screen bg-zinc-950 text-zinc-100">
        {/* Header */}
        <div className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-md sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
            <Link href="/products" className="p-2 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center">
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              </div>
              <div>
                <h1 className="text-lg font-black text-zinc-100 leading-none">My Wishlist</h1>
                {!loading && (
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {items.length} saved · {inStockCount} in stock
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          {/* Error */}
          {error && !loading && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center justify-between">
              <p className="text-red-400 text-sm">{error}</p>
              <button
                onClick={loadWishlist}
                className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-all"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <WishlistSkeleton />
          ) : items.length === 0 ? (
            <EmptyWishlist hasSearch={false} />
          ) : (
            <>
              {/* Stats + controls */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                {/* Stats pills */}
                <div className="flex gap-2">
                  <span className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full">
                    ✓ {inStockCount} in stock
                  </span>
                  {outOfStockCount > 0 && (
                    <span className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-full">
                      ✕ {outOfStockCount} unavailable
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 sm:ml-auto">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500 pointer-events-none" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search saved items…"
                      className="bg-zinc-900 border border-zinc-700 focus:border-amber-500/60 focus:outline-none rounded-xl pl-9 pr-8 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 w-52 transition-all"
                    />
                    {search && (
                      <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        <X className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                      </button>
                    )}
                  </div>

                  {/* Sort */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="bg-zinc-900 border border-zinc-700 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-500/60"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price_asc">Price: Low → High</option>
                    <option value="price_desc">Price: High → Low</option>
                    <option value="name">Name A–Z</option>
                  </select>
                </div>
              </div>

              {/* Results count */}
              {search && (
                <p className="text-sm text-zinc-500 mb-4">
                  {filtered.length} result{filtered.length !== 1 ? "s" : ""} for 
                  <span className="text-zinc-300">{search}</span>
                </p>
              )}

              {/* Grid */}
              {filtered.length === 0 ? (
                <EmptyWishlist hasSearch={true} />
              ) : (
                <>
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      layout
                      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
                    >
                      {filtered.map((item) => (
                        <WishlistCard
                          key={item.id}
                          item={item}
                          onRemove={handleRemove}
                          onMoveToCart={handleMoveToCart}
                          removing={!!removing[item.id]}
                          addingToCart={!!addingCart[item.id]}
                        />
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  {/* Move all in-stock to cart */}
                  {inStockCount > 0 && (
                    <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-sm text-zinc-400">
                        <span className="font-bold text-zinc-200">{inStockCount}</span> in-stock item{inStockCount !== 1 ? "s" : ""} ready to order
                      </p>
                      <button
                        onClick={async () => {
                          const inStock = items.filter((i) => i.product.stock > 0);
                          for (const item of inStock) await handleMoveToCart(item);
                        }}
                        className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all shadow-xl shadow-amber-500/20"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add All In-Stock to Cart
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>

      <ToastContainer toasts={toasts} dismiss={dismissToast} />
    </>
  );
}