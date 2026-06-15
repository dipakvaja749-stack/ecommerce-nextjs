"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart, Trash2, Plus, Minus, Package,
  ArrowLeft, Tag, Truck, ShieldCheck, RotateCcw, X,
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

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: Product;
}

interface CartResponse {
  success: boolean;
  cart: CartItem[];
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
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl cursor-pointer backdrop-blur-md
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

function CartItemSkeleton() {
  return (
    <div className="flex items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 rounded-2xl animate-pulse">
      <div className="w-20 h-20 bg-zinc-800 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2.5">
        <div className="h-3 bg-zinc-800 rounded w-3/5" />
        <div className="h-2.5 bg-zinc-800 rounded w-2/5" />
        <div className="h-2.5 bg-zinc-800 rounded w-1/4" />
      </div>
      <div className="flex flex-col items-end gap-3">
        <div className="h-4 bg-zinc-800 rounded w-20" />
        <div className="h-8 bg-zinc-800 rounded-lg w-28" />
      </div>
    </div>
  );
}

function OrderSummarySkeleton() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 animate-pulse space-y-4">
      <div className="h-4 bg-zinc-800 rounded w-2/5" />
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex justify-between">
          <div className="h-3 bg-zinc-800 rounded w-1/3" />
          <div className="h-3 bg-zinc-800 rounded w-1/4" />
        </div>
      ))}
      <div className="h-12 bg-zinc-800 rounded-xl mt-2" />
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0  }}
      className="flex flex-col items-center justify-center py-28 gap-5"
    >
      <div className="relative">
        <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-center shadow-2xl">
          <ShoppingCart className="w-10 h-10 text-zinc-700" />
        </div>
        <div className="absolute -top-2 -right-2 w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
          <span className="text-zinc-900 font-black text-xs">0</span>
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-xl font-black text-zinc-200 mb-2">Your cart is empty</h2>
        <p className="text-zinc-500 text-sm max-w-xs">
          Looks like you haven't added anything yet. Start shopping and find something you'll love!
        </p>
      </div>
      <Link
        href="/products"
        className="flex items-center gap-2 px-7 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all shadow-xl shadow-amber-500/20 hover:scale-105"
      >
        <ShoppingCart className="w-4 h-4" />
        Start Shopping
      </Link>
    </motion.div>
  );
}

// ─── Cart Item Row ─────────────────────────────────────────────────────────────

interface CartItemRowProps {
  item: CartItem;
  onRemove:   (id: string) => void;
  onQuantity: (id: string, qty: number) => void;
  removing:   boolean;
  updating:   boolean;
}

function CartItemRow({ item, onRemove, onQuantity, removing, updating }: CartItemRowProps) {
  const [imgErr, setImgErr] = useState(false);
  const src     = item.product.image ?? item.product.brand?.logo ?? null;
  const subtotal = Number(item.product.price) * item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: removing ? 0.4 : 1, x: 0 }}
      exit={{   opacity: 0, x: 40, height: 0, marginBottom: 0, padding: 0 }}
      transition={{ duration: 0.25 }}
      className="flex items-center gap-4 p-5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-2xl transition-colors group"
    >
      {/* Image */}
      <Link href={`/products/${item.product.slug}`} className="shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-zinc-800 border border-zinc-700 rounded-xl overflow-hidden relative">
          {src && !imgErr ? (
            <Image
              src={src}
              alt={item.product.name}
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Package className="w-8 h-8 text-zinc-600" />
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        {item.product.brand && (
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-0.5">
            {item.product.brand.name}
          </p>
        )}
        <Link href={`/products/${item.product.slug}`}>
          <h3 className="text-sm font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-1">
            {item.product.name}
          </h3>
        </Link>
        {item.product.category && (
          <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-500 text-[10px] rounded-full mb-2">
            {item.product.category.name}
          </span>
        )}
        <p className="text-lg font-black text-amber-400">
          ₹{Number(item.product.price).toLocaleString("en-IN")}
          <span className="text-xs text-zinc-500 font-normal ml-1">/ unit</span>
        </p>
      </div>

      {/* Right: qty + subtotal + remove */}
      <div className="flex flex-col items-end gap-3 shrink-0">
        {/* Subtotal */}
        <p className="text-base font-black text-zinc-100">
          ₹{subtotal.toLocaleString("en-IN")}
        </p>

        {/* Quantity controller */}
        <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-xl px-1 py-1">
          <button
            onClick={() => onQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1 || updating || removing}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-sm font-bold text-zinc-200 tabular-nums">
            {updating ? (
              <span className="w-3 h-3 border border-zinc-500 border-t-zinc-200 rounded-full animate-spin inline-block" />
            ) : (
              item.quantity
            )}
          </span>
          <button
            onClick={() => onQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= item.product.stock || updating || removing}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Remove */}
        <button
          onClick={() => onRemove(item.id)}
          disabled={removing}
          className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-red-400 transition-colors disabled:opacity-40 group/rm"
        >
          {removing ? (
            <span className="w-3 h-3 border border-zinc-500 border-t-red-400 rounded-full animate-spin" />
          ) : (
            <Trash2 className="w-3.5 h-3.5 group-hover/rm:scale-110 transition-transform" />
          )}
          Remove
        </button>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CartPage() {
  const [items,      setItems]      = useState<CartItem[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState<string | null>(null);
  const [removing,   setRemoving]   = useState<Record<string, boolean>>({});
  const [updating,   setUpdating]   = useState<Record<string, boolean>>({});
  const [coupon,     setCoupon]     = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [toasts,     setToasts]     = useState<Toast[]>([]);

  // ── Toast helpers ──────────────────────────────────────────────────────────

  const pushToast = useCallback((message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((p) => p.filter((t) => t.id !== id));
  }, []);

  // ── Load cart ──────────────────────────────────────────────────────────────

const loadCart = useCallback(async () => {
  setLoading(true);
  setError(null);

  try {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("aurum_token")
        : null;

    const { data } = await axios.get("/api/cart", {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
    });

    console.log("CART RESPONSE:", data);

    // SAFE ARRAY EXTRACTION
    const cartItems = Array.isArray(data.cart)
      ? data.cart
      : Array.isArray(data.items)
      ? data.items
      : Array.isArray(data.cart?.cartItems)
      ? data.cart.cartItems
      : [];

    setItems(cartItems);

  } catch (err: unknown) {
    const msg = axios.isAxiosError(err)
      ? err.response?.data?.message ||
        "Failed to load cart"
      : "Failed to load cart";

    setError(msg);

    // IMPORTANT
    setItems([]);
  } finally {
    setLoading(false);
  }
}, []);

  useEffect(() => { loadCart(); }, [loadCart]);

  // ── Remove item ────────────────────────────────────────────────────────────

  const handleRemove = async (itemId: string) => {
    setRemoving((p) => ({ ...p, [itemId]: true }));
    try {
      const token = localStorage.getItem("aurum_token");
      await axios.delete(`/api/cart/${itemId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      // Optimistic update
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      pushToast("Item removed from cart", "success");
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Failed to remove item")
        : "Failed to remove item";
      pushToast(msg, "error");
    } finally {
      setRemoving((p) => ({ ...p, [itemId]: false }));
    }
  };

  // ── Update quantity ────────────────────────────────────────────────────────

  const handleQuantity = async (itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setUpdating((p) => ({ ...p, [itemId]: true }));
    // Optimistic update
    setItems((prev) =>
      prev.map((i) => i.id === itemId ? { ...i, quantity: newQty } : i)
    );
    try {
      const token = localStorage.getItem("aurum_token");
      await axios.patch(
        `/api/cart/${itemId}`,
        { quantity: newQty },
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
    } catch (err: unknown) {
      // Revert on error
      await loadCart();
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Failed to update quantity")
        : "Failed to update quantity";
      pushToast(msg, "error");
    } finally {
      setUpdating((p) => ({ ...p, [itemId]: false }));
    }
  };

  // ── Derived values ─────────────────────────────────────────────────────────

 const subtotal = Array.isArray(items)
  ? items.reduce(
      (s, i) =>
        s +
        Number(i.product?.price || 0) *
          i.quantity,
      0
    )
  : 0;
  const discount  = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping  = subtotal >= 999 ? 0 : 79;
  const total     = subtotal - discount + shipping;
const itemCount = Array.isArray(items)
  ? items.reduce(
      (s, i) => s + Number(i.quantity || 0),
      0
    )
  : 0;
  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');
        .cart-page { font-family: 'Syne', sans-serif; }
      `}</style>

      <div className="cart-page min-h-screen bg-zinc-950 text-zinc-100">
        {/* Header */}
        <div className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-md sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
            <Link href="/" className="p-2 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-all">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-4 h-4 text-zinc-900" />
              </div>
              <div>
                <h1 className="text-lg font-black text-zinc-100 leading-none">Shopping Cart</h1>
                {!loading && (
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Error state */}
          {error && !loading && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center justify-between">
              <p className="text-red-400 text-sm">{error}</p>
              <button
                onClick={loadCart}
                className="text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-all"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 flex flex-col gap-4">
                {Array.from({ length: 3 }).map((_, i) => <CartItemSkeleton key={i} />)}
              </div>
              <div>
                <OrderSummarySkeleton />
              </div>
            </div>
          ) : items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Items list */}
              <div className="lg:col-span-2">
                {/* Quick actions bar */}
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-zinc-400">
                    <span className="font-bold text-zinc-200">{items.length}</span> product{items.length !== 1 ? "s" : ""} in cart
                  </p>
                  <button
                    onClick={async () => {
                      const ids = [...items.map((i) => i.id)];
                      for (const id of ids) await handleRemove(id);
                    }}
                    className="text-xs text-zinc-600 hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear all
                  </button>
                </div>

                <AnimatePresence mode="popLayout">
                  <div className="flex flex-col gap-3">
                    {items.map((item) => (
                      <CartItemRow
                        key={item.id}
                        item={item}
                        onRemove={handleRemove}
                        onQuantity={handleQuantity}
                        removing={!!removing[item.id]}
                        updating={!!updating[item.id]}
                      />
                    ))}
                  </div>
                </AnimatePresence>

                {/* Continue shopping */}
                <div className="mt-6 pt-5 border-t border-zinc-800">
                  <Link
                    href="/products"
                    className="flex items-center gap-2 text-sm text-zinc-400 hover:text-amber-400 transition-colors font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" /> Continue Shopping
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sticky top-[88px]">
                  <h2 className="text-base font-black text-zinc-100 mb-5 flex items-center gap-2">
                    <Tag className="w-4 h-4 text-amber-500" />
                    Order Summary
                  </h2>

                  {/* Coupon */}
                  <div className="mb-5">
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-2">Coupon Code</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                        placeholder="Enter code"
                        disabled={couponApplied}
                        className="flex-1 bg-zinc-800 border border-zinc-700 focus:border-amber-500/60 focus:outline-none rounded-xl px-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-600 disabled:opacity-50"
                      />
                      <button
                        onClick={() => {
                          if (coupon.trim() === "AURUM10") {
                            setCouponApplied(true);
                            pushToast("Coupon applied! 10% off", "success");
                          } else {
                            pushToast("Invalid coupon code", "error");
                          }
                        }}
                        disabled={!coupon.trim() || couponApplied}
                        className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-zinc-900 font-bold rounded-xl text-xs transition-all"
                      >
                        Apply
                      </button>
                    </div>
                    {couponApplied && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-emerald-400 mt-1.5 flex items-center gap-1"
                      >
                        ✓ AURUM10 applied — 10% off
                        <button
                          onClick={() => { setCouponApplied(false); setCoupon(""); }}
                          className="ml-auto text-zinc-600 hover:text-red-400 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </motion.p>
                    )}
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-3 pb-4 border-b border-zinc-800">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">Subtotal ({itemCount} items)</span>
                      <span className="font-semibold text-zinc-200">₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    {couponApplied && (
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-400 flex items-center gap-1"><Tag className="w-3 h-3" /> Discount (10%)</span>
                        <span className="font-semibold text-emerald-400">−₹{discount.toLocaleString("en-IN")}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400 flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Shipping</span>
                      <span className={`font-semibold ${shipping === 0 ? "text-emerald-400" : "text-zinc-200"}`}>
                        {shipping === 0 ? "FREE" : `₹${shipping}`}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="text-[11px] text-zinc-600">
                        Add ₹{(999 - subtotal).toLocaleString("en-IN")} more for free shipping
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-center py-4">
                    <span className="font-black text-zinc-100 text-base">Total</span>
                    <span className="font-black text-2xl text-amber-400">₹{total.toLocaleString("en-IN")}</span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-xl text-sm transition-all shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Proceed to Checkout
                  </motion.button>

                  {/* Trust */}
                  <div className="mt-5 flex flex-col gap-2">
                    {[
                      { icon: ShieldCheck, text: "100% Secure Checkout" },
                      { icon: RotateCcw,   text: "Easy 30-day returns"  },
                      { icon: Truck,       text: "Free on orders ₹999+" },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-2 text-xs text-zinc-600">
                        <Icon className="w-3.5 h-3.5 text-amber-500/70 shrink-0" />
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <ToastContainer toasts={toasts} dismiss={dismissToast} />
    </>
  );
}