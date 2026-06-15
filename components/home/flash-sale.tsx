// // // "use client";

// // // import { useState, useEffect, useRef } from "react";
// // // import { motion, useInView } from "framer-motion";
// // // import { ShoppingCart, Heart, Star, Zap, Eye } from "lucide-react";

// // // // ── Countdown hook ────────────────────────────────────────────────────────────
// // // function useCountdown(targetHours = 6) {
// // //   // eslint-disable-next-line react-hooks/purity
// // //   const target = useRef(Date.now() + targetHours * 3600 * 1000);
// // //   const [time, setTime] = useState({ h: 0, m: 0, s: 0 });

// // //   useEffect(() => {
// // //     const tick = () => {
// // //       const diff = target.current - Date.now();
// // //       if (diff <= 0) return setTime({ h: 0, m: 0, s: 0 });
// // //       setTime({
// // //         h: Math.floor(diff / 3600000),
// // //         m: Math.floor((diff % 3600000) / 60000),
// // //         s: Math.floor((diff % 60000) / 1000),
// // //       });
// // //     };
// // //     tick();
// // //     const id = setInterval(tick, 1000);
// // //     return () => clearInterval(id);
// // //   }, []);

// // //   return time;
// // // }

// // // // ── Types ─────────────────────────────────────────────────────────────────────
// // // interface FlashProduct {
// // //   id: number;
// // //   name: string;
// // //   brand: string;
// // //   price: number;
// // //   original: number;
// // //   discount: number;
// // //   rating: number;
// // //   reviews: number;
// // //   emoji: string;
// // //   sold: number;
// // //   total: number;
// // //   badge?: string;
// // // }

// // // const FLASH_PRODUCTS: FlashProduct[] = [
// // //   { id: 1, name: "boAt Airdopes 141",      brand: "boAt",    price: 1299,  original: 3499,  discount: 63, rating: 4.3, reviews: 12400, emoji: "🎧", sold: 847,  total: 1000 },
// // //   { id: 2, name: "Noise ColorFit Pro 4",   brand: "Noise",   price: 2499,  original: 5999,  discount: 58, rating: 4.1, reviews: 8200,  emoji: "⌚", sold: 612,  total: 800  },
// // //   { id: 3, name: "Mi Power Bank 20000mAh", brand: "Xiaomi",  price: 1499,  original: 2999,  discount: 50, rating: 4.5, reviews: 22100, emoji: "🔋", sold: 950,  total: 1000, badge: "Almost Gone!" },
// // //   { id: 4, name: "Logitech M280 Mouse",    brand: "Logitech",price: 899,   original: 1895,  discount: 53, rating: 4.4, reviews: 15600, emoji: "🖱️", sold: 534,  total: 700  },
// // //   { id: 5, name: "JBL Clip 4 Speaker",     brand: "JBL",     price: 3499,  original: 6999,  discount: 50, rating: 4.6, reviews: 9800,  emoji: "🔊", sold: 789,  total: 900  },
// // //   { id: 6, name: "Skullcandy Indy ANC",    brand: "Skullcandy",price: 4999,original: 9999, discount: 50, rating: 4.2, reviews: 3400,  emoji: "🎵", sold: 342,  total: 500  },
// // // ];

// // // // ── FlipUnit component ────────────────────────────────────────────────────────
// // // function FlipUnit({ value, label }: { value: number; label: string }) {
// // //   const formatted = String(value).padStart(2, "0");
// // //   return (
// // //     <div className="flex flex-col items-center gap-1">
// // //       <div className="relative w-14 h-16 bg-zinc-900 rounded-xl flex items-center justify-center overflow-hidden shadow-lg border border-zinc-800">
// // //         <span className="text-3xl font-black text-white font-mono tabular-nums">{formatted}</span>
// // //         <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-700" />
// // //       </div>
// // //       <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{label}</span>
// // //     </div>
// // //   );
// // // }

// // // // ── Flash Product Card ────────────────────────────────────────────────────────
// // // function FlashProductCard({ p }: { p: FlashProduct }) {
// // //   const [wished,    setWished]    = useState(false);
// // //   const [addedCart, setAddedCart] = useState(false);
// // //   const soldPct = Math.round((p.sold / p.total) * 100);

// // //   const handleCart = () => {
// // //     setAddedCart(true);
// // //     setTimeout(() => setAddedCart(false), 2000);
// // //   };

// // //   return (
// // //     <motion.div
// // //       whileHover={{ y: -4, scale: 1.01 }}
// // //       className="group relative bg-white rounded-2xl border border-zinc-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300 overflow-hidden w-[220px] shrink-0"
// // //     >
// // //       {/* Discount badge */}
// // //       <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-lg shadow-lg">
// // //         -{p.discount}%
// // //       </div>
// // //       {p.badge && (
// // //         <div className="absolute top-3 right-10 z-10 bg-amber-500 text-zinc-900 text-[9px] font-black px-2 py-0.5 rounded-md">
// // //           {p.badge}
// // //         </div>
// // //       )}

// // //       {/* Wishlist */}
// // //       <button
// // //         onClick={() => setWished((w) => !w)}
// // //         className="absolute top-3 right-3 z-10 w-7 h-7 bg-white rounded-full shadow-md flex items-center justify-center border border-zinc-100 hover:scale-110 transition-transform"
// // //       >
// // //         <Heart className={`w-3.5 h-3.5 ${wished ? "fill-red-500 text-red-500" : "text-zinc-400"}`} />
// // //       </button>

// // //       {/* Image area */}
// // //       <div className="h-44 bg-gradient-to-br from-zinc-50 to-zinc-100 flex items-center justify-center text-[80px] group-hover:scale-110 transition-transform duration-500 select-none">
// // //         {p.emoji}
// // //       </div>

// // //       <div className="p-4">
// // //         <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider mb-0.5">{p.brand}</p>
// // //         <h3 className="text-sm font-bold text-zinc-900 mb-2 line-clamp-2 leading-snug">{p.name}</h3>

// // //         {/* Rating */}
// // //         <div className="flex items-center gap-1 mb-3">
// // //           <div className="flex items-center gap-0.5">
// // //             {Array.from({ length: 5 }).map((_, i) => (
// // //               <Star key={i} className={`w-3 h-3 ${i < Math.floor(p.rating) ? "fill-amber-400 text-amber-400" : "text-zinc-200"}`} />
// // //             ))}
// // //           </div>
// // //           <span className="text-[10px] text-zinc-400">({p.reviews.toLocaleString()})</span>
// // //         </div>

// // //         {/* Price */}
// // //         <div className="flex items-center gap-2 mb-3">
// // //           <span className="text-xl font-black text-zinc-900">₹{p.price.toLocaleString()}</span>
// // //           <span className="text-xs text-zinc-400 line-through">₹{p.original.toLocaleString()}</span>
// // //         </div>

// // //         {/* Stock bar */}
// // //         <div className="mb-3">
// // //           <div className="flex justify-between text-[10px] mb-1">
// // //             <span className="text-zinc-500">Sold: {p.sold}</span>
// // //             <span className={soldPct > 80 ? "text-red-500 font-bold" : "text-zinc-500"}>{soldPct}% gone</span>
// // //           </div>
// // //           <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
// // //             <motion.div
// // //               initial={{ width: 0 }}
// // //               animate={{ width: `${soldPct}%` }}
// // //               transition={{ duration: 1, delay: 0.3 }}
// // //               className={`h-full rounded-full ${soldPct > 80 ? "bg-red-500" : "bg-amber-500"}`}
// // //             />
// // //           </div>
// // //         </div>

// // //         {/* CTA */}
// // //         <button
// // //           onClick={handleCart}
// // //           className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${
// // //             addedCart
// // //               ? "bg-emerald-500 text-white"
// // //               : "bg-zinc-900 hover:bg-zinc-800 text-white active:scale-95"
// // //           }`}
// // //         >
// // //           <ShoppingCart className="w-3.5 h-3.5" />
// // //           {addedCart ? "Added ✓" : "Add to Cart"}
// // //         </button>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // // ── Main Section ──────────────────────────────────────────────────────────────
// // // export function FlashSale() {
// // //   const { h, m, s } = useCountdown(5);
// // //   const ref    = useRef(null);
// // //   const inView = useInView(ref, { once: true, margin: "-60px" });

// // //   return (
// // //     <section ref={ref} className="py-16 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 overflow-hidden">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6">
// // //         {/* Header */}
// // //         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
// // //           <div>
// // //             <motion.div
// // //               initial={{ opacity: 0, x: -20 }}
// // //               animate={inView ? { opacity: 1, x: 0 } : {}}
// // //               className="flex items-center gap-2 mb-2"
// // //             >
// // //               <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center animate-pulse">
// // //                 <Zap className="w-4 h-4 text-white" />
// // //               </div>
// // //               <span className="text-red-400 font-black text-lg uppercase tracking-widest">Flash Sale</span>
// // //             </motion.div>
// // //             <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
// // //               Deals that don t last. <span className="text-amber-400">Grab now.</span>
// // //             </h2>
// // //           </div>

// // //           {/* Timer */}
// // //           <motion.div
// // //             initial={{ opacity: 0, scale: 0.8 }}
// // //             animate={inView ? { opacity: 1, scale: 1 } : {}}
// // //             className="flex items-center gap-2"
// // //           >
// // //             <div className="text-zinc-400 text-sm font-medium mr-1">Ends in</div>
// // //             <FlipUnit value={h} label="HRS" />
// // //             <span className="text-zinc-500 font-black text-2xl pb-5">:</span>
// // //             <FlipUnit value={m} label="MIN" />
// // //             <span className="text-zinc-500 font-black text-2xl pb-5">:</span>
// // //             <FlipUnit value={s} label="SEC" />
// // //           </motion.div>
// // //         </div>

// // //         {/* Products horizontal scroll */}
// // //         <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
// // //           {FLASH_PRODUCTS.map((p, i) => (
// // //             <motion.div
// // //               key={p.id}
// // //               initial={{ opacity: 0, x: 40 }}
// // //               animate={inView ? { opacity: 1, x: 0 } : {}}
// // //               transition={{ delay: i * 0.08 }}
// // //               className="snap-start"
// // //             >
// // //               <FlashProductCard p={p} />
// // //             </motion.div>
// // //           ))}
// // //         </div>

// // //         <div className="mt-6 text-center">
// // //           <motion.a
// // //             href="/sale"
// // //             whileHover={{ scale: 1.03 }}
// // //             whileTap={{ scale: 0.97 }}
// // //             className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/20"
// // //           >
// // //             <Zap className="w-4 h-4" /> View All Flash Deals
// // //           </motion.a>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // "use client";

// // import { useState, useEffect, useRef, useCallback } from "react";
// // import { motion, useInView } from "framer-motion";
// // import { Zap } from "lucide-react";
// // import { useProducts } from "@/lib/hooks";
// // import { useCart, useWishlist } from "@/lib/hooks";
// // import { ProductCard, ProductCardSkeleton } from "@/components/home/product-card";

// // function FlipUnit({ value, label }: { value: number; label: string }) {
// //   const s = String(value).padStart(2, "0");
// //   return (
// //     <div className="flex flex-col items-center gap-1">
// //       <div className="w-14 h-16 bg-zinc-800 border border-zinc-700 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
// //         <span className="text-3xl font-black text-white font-mono">{s}</span>
// //         <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-600" />
// //       </div>
// //       <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{label}</span>
// //     </div>
// //   );
// // }

// // function useCountdown(hours = 6) {
// //   const target = useRef(Date.now() + hours * 3600000);
// //   const [t, setT] = useState({ h: 0, m: 0, s: 0 });
// //   useEffect(() => {
// //     const tick = () => {
// //       const d = target.current - Date.now();
// //       if (d <= 0) return setT({ h: 0, m: 0, s: 0 });
// //       setT({ h: Math.floor(d / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) });
// //     };
// //     tick();
// //     const id = setInterval(tick, 1000);
// //     return () => clearInterval(id);
// //   }, []);
// //   return t;
// // }

// // export function FlashSale() {
// //   const { products, loading } = useProducts({ limit: 8, sort: "latest" });
// //   const { addToCart }  = useCart();
// //   const { toggle, isWished } = useWishlist();
// //   const { h, m, s }   = useCountdown(8);
// //   const ref    = useRef(null);
// //   const inView = useInView(ref, { once: true, margin: "-60px" });

// //   return (
// //     <section ref={ref} className="py-16 bg-zinc-950 border-y border-zinc-800 overflow-hidden">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6">
// //         {/* Header */}
// //         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
// //           <div>
// //             <div className="flex items-center gap-2 mb-2">
// //               <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
// //                 <Zap className="w-4 h-4 text-white" />
// //               </div>
// //               <span className="text-red-400 font-black text-lg uppercase tracking-wide">Flash Sale</span>
// //             </div>
// //             <h2 className="text-3xl sm:text-4xl font-black text-white">
// //               Limited Time <span className="text-amber-400">Deals</span>
// //             </h2>
// //           </div>

// //           <div className="flex items-center gap-2">
// //             <span className="text-zinc-500 text-sm">Ends in</span>
// //             <FlipUnit value={h} label="HRS" />
// //             <span className="text-zinc-600 font-black text-xl mb-5">:</span>
// //             <FlipUnit value={m} label="MIN" />
// //             <span className="text-zinc-600 font-black text-xl mb-5">:</span>
// //             <FlipUnit value={s} label="SEC" />
// //           </div>
// //         </div>

// //         {/* Products */}
// //         {loading ? (
// //           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
// //             {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
// //           </div>
// //         ) : products?.length === 0 ? (
// //           <div className="text-center py-12 text-zinc-600">No flash deals right now</div>
// //         ) : (
// //           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
// //             {products?.map((p, i) => (
// //               <motion.div
// //                 key={p.id}
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={inView ? { opacity: 1, y: 0 } : {}}
// //                 transition={{ delay: i * 0.07 }}
// //               >
// //                 <ProductCard
// //                   product={p}
// //                   onAddToCart={addToCart}
// //                   onWishlistToggle={toggle}
// //                   isWished={isWished(p.id)}
// //                 />
// //               </motion.div>
// //             ))}
// //           </div>
// //         )}

// //         <div className="mt-8 text-center">
// //           <a href="/products" className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/20">
// //             <Zap className="w-4 h-4" /> View All Deals
// //           </a>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// "use client";

// import { useState, useEffect, useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { Zap } from "lucide-react";
// import { useCart, useWishlist } from "@/lib/hooks";
// import { ProductCard, ProductCardSkeleton } from "@/components/home/product-card";
// import type { FlashSaleProps } from "@/types/home";

// function FlipUnit({ value, label }: { value: number; label: string }) {
//   const s = String(value).padStart(2, "0");
//   return (
//     <div className="flex flex-col items-center gap-1">
//       <div className="w-14 h-16 bg-zinc-800 border border-zinc-700 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
//         <span className="text-3xl font-black text-white font-mono">{s}</span>
//         <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-600" />
//       </div>
//       <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{label}</span>
//     </div>
//   );
// }

// function useCountdown(hours = 8) {
//   const target = useRef(Date.now() + hours * 3600000);
//   const [t, setT] = useState({ h: 0, m: 0, s: 0 });
//   useEffect(() => {
//     const tick = () => {
//       const d = target.current - Date.now();
//       if (d <= 0) return setT({ h: 0, m: 0, s: 0 });
//       setT({
//         h: Math.floor(d / 3600000),
//         m: Math.floor((d % 3600000) / 60000),
//         s: Math.floor((d % 60000) / 1000),
//       });
//     };
//     tick();
//     const id = setInterval(tick, 1000);
//     return () => clearInterval(id);
//   }, []);
//   return t;
// }

// // ✅ No more useProducts() — receives products as prop
// export function FlashSale({ products }: FlashSaleProps) {
//   const { addToCart }        = useCart();
//   const { toggle, isWished } = useWishlist();
//   const { h, m, s }          = useCountdown(8);
//   const ref    = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });

//   return (
//     <section ref={ref} className="py-16 bg-zinc-950 border-y border-zinc-800 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
//           <div>
//             <div className="flex items-center gap-2 mb-2">
//               <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
//                 <Zap className="w-4 h-4 text-white" />
//               </div>
//               <span className="text-red-400 font-black text-lg uppercase tracking-wide">Flash Sale</span>
//             </div>
//             <h2 className="text-3xl sm:text-4xl font-black text-white">
//               Limited Time <span className="text-amber-400">Deals</span>
//             </h2>
//           </div>
//           <div className="flex items-center gap-2">
//             <span className="text-zinc-500 text-sm">Ends in</span>
//             <FlipUnit value={h} label="HRS" />
//             <span className="text-zinc-600 font-black text-xl mb-5">:</span>
//             <FlipUnit value={m} label="MIN" />
//             <span className="text-zinc-600 font-black text-xl mb-5">:</span>
//             <FlipUnit value={s} label="SEC" />
//           </div>
//         </div>

//         {/* Products */}
//         {products.length === 0 ? (
//           <div className="text-center py-12 text-zinc-600">No flash deals right now</div>
//         ) : (
//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//             {products.map((p, i) => (
//               <motion.div
//                 key={p.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={inView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ delay: i * 0.07 }}
//               >
//                 <ProductCard
//                   product={p}
//                   onAddToCart={addToCart}
//                   onWishlistToggle={toggle}
//                   isWished={isWished(p.id)}
//                 />
//               </motion.div>
//             ))}
//           </div>
//         )}

//         <div className="mt-8 text-center">
//           <a href="/products"
//             className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/20">
//             <Zap className="w-4 h-4" /> View All Deals
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }
// components/home/flash-sale.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap } from "lucide-react";
import { useCart, useWishlist } from "@/lib/hooks";
import { ProductCard } from "@/components/home/product-card";
import type { FlashSaleProps } from "@/types/home";


// ✅ Backend time-based countdown
function useCountdown(endTime?: string | null) {
  const target = useRef(endTime ? new Date(endTime).getTime() : 0);
  const [t, setT] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    if (!endTime) return;
    target.current = new Date(endTime).getTime();

    const tick = () => {
      const d = target.current - Date.now();
      if (d <= 0) return setT({ h: 0, m: 0, s: 0 });
      setT({
        h: Math.floor(d / 3600000),
        m: Math.floor((d % 3600000) / 60000),
        s: Math.floor((d % 60000) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  return t;
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const s = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-14 h-16 bg-zinc-800 border border-zinc-700 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
        <span className="text-3xl font-black text-white font-mono">{s}</span>
        <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-600" />
      </div>
      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

// ✅ Accept flashSaleEnd from parent (fetched server-side)
export function FlashSale({ products, flashSaleEnd }: FlashSaleProps) {
  const { toggle, isWished } = useWishlist();
 const { addToCart, isInCart } = useCart(); // 👈 ✅ isInCart અહિયાં એડ કર્યું
 
  const { h, m, s }          = useCountdown(flashSaleEnd); // ← backend time
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-16 bg-zinc-950 border-y border-zinc-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-red-400 font-black text-lg uppercase tracking-wide">
                Flash Sale
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Limited Time <span className="text-amber-400">Deals</span>
            </h2>
          </div>

          {/* ✅ Only show timer if sale is active */}
          {flashSaleEnd && (
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 text-sm">Ends in</span>
              <FlipUnit value={h} label="HRS" />
              <span className="text-zinc-600 font-black text-xl mb-5">:</span>
              <FlipUnit value={m} label="MIN" />
              <span className="text-zinc-600 font-black text-xl mb-5">:</span>
              <FlipUnit value={s} label="SEC" />
            </div>
          )}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 text-zinc-600">No flash deals right now</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07 }}
              >
                <ProductCard
                  product={p}
                  onAddToCart={addToCart}
                  onWishlistToggle={toggle}
                isWished={isWished(p.id)} 
                isAlreadyInCart={isInCart(p.id)}
                />
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          
         <a   href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-2xl text-sm transition-all shadow-xl shadow-amber-500/20"
          >
            <Zap className="w-4 h-4" /> View All Deals
          </a>
        </div>
      </div>
    </section>
  );
}