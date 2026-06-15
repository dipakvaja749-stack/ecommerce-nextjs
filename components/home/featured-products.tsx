// // // "use client";

// // // import { useState, useRef } from "react";
// // // import { motion, useInView } from "framer-motion";
// // // import { Star, Heart, ShoppingCart, Eye, Zap } from "lucide-react";

// // "use client";

// // import { useRef, useState } from "react";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { motion, useInView } from "framer-motion";
// // import { Heart, ShoppingCart, Star, Package } from "lucide-react";
// // import type { Product } from "@/lib/services";

// // interface ProductCardProps {
// //   product: Product;
// //   onAddToCart: (productId: string) => Promise<void>;
// //   onWishlistToggle: (productId: string) => Promise<void>;
// //   isWished: boolean;
// //   compact?: boolean;
// // }

// // export function ProductCard({ product, onAddToCart, onWishlistToggle, isWished, compact }: ProductCardProps) {
// //   const [cartAdded,  setCartAdded]  = useState(false);
// //   const [cartBusy,   setCartBusy]   = useState(false);
// //   const [wishBusy,   setWishBusy]   = useState(false);
// //   const [imgError,   setImgError]   = useState(false);

// //   const src = product.image ?? product.brand?.logo ?? null;

// //   const handleCart = async () => {
// //     setCartBusy(true);
// //     try {
// //       await onAddToCart(product.id);
// //       setCartAdded(true);
// //       setTimeout(() => setCartAdded(false), 2500);
// //     } finally {
// //       setCartBusy(false);
// //     }
// //   };

// //   const handleWish = async () => {
// //     setWishBusy(true);
// //     try { await onWishlistToggle(product.id); }
// //     finally { setWishBusy(false); }
// //   };

// //   const outOfStock = product.stock === 0;

// //   return (
// //     <motion.div
// //       whileHover={{ y: -6, scale: 1.01 }}
// //       transition={{ type: "spring", stiffness: 320, damping: 22 }}
// //       className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
// //     >
// //       {/* Badges */}
// //       <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
// //         {outOfStock && (
// //           <span className="px-2.5 py-1 bg-zinc-600 text-zinc-200 text-[10px] font-black rounded-lg">OUT OF STOCK</span>
// //         )}
// //         {!outOfStock && product.stock <= 5 && (
// //           <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg animate-pulse">ONLY {product.stock} LEFT</span>
// //         )}
// //       </div>

// //       {/* Wishlist */}
// //       <button
// //         onClick={handleWish}
// //         disabled={wishBusy}
// //         className="absolute top-3 right-3 z-10 w-8 h-8 bg-zinc-800/80 backdrop-blur-sm border border-zinc-700 hover:border-red-400 rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-50"
// //         aria-label="Toggle wishlist"
// //       >
// //         <Heart className={`w-3.5 h-3.5 transition-colors ${isWished ? "fill-red-500 text-red-500" : "text-zinc-400"}`} />
// //       </button>

// //       {/* Image */}
// //       <Link href={`/products/${product.slug}`}>
// //         <div className={`relative ${compact ? "h-40" : "h-52"} bg-zinc-800/50 flex items-center justify-center overflow-hidden`}>
// //           {src && !imgError ? (
// //             <Image
// //               src={src}
// //               alt={product.name}
// //               fill
// //               sizes="(max-width: 640px) 50vw, 25vw"
// //               className="object-cover group-hover:scale-105 transition-transform duration-500"
// //               onError={() => setImgError(true)}
// //             />
// //           ) : (
// //             <div className="flex flex-col items-center gap-2 text-zinc-600">
// //               <Package className="w-12 h-12" />
// //               <span className="text-xs font-medium">{product.name.charAt(0)}</span>
// //             </div>
// //           )}

// //           {/* Add to cart hover overlay */}
// //           <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
// //             <button
// //               onClick={(e) => { e.preventDefault(); handleCart(); }}
// //               disabled={outOfStock || cartBusy}
// //               className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
// //                 cartAdded     ? "bg-emerald-600 text-white" :
// //                 outOfStock    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed" :
// //                 "bg-amber-500 hover:bg-amber-400 text-zinc-900"
// //               }`}
// //             >
// //               {cartBusy ? (
// //                 <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
// //               ) : (
// //                 <ShoppingCart className="w-4 h-4" />
// //               )}
// //               {cartAdded ? "Added ✓" : outOfStock ? "Out of Stock" : "Add to Cart"}
// //             </button>
// //           </div>
// //         </div>
// //       </Link>

// //       {/* Info */}
// //       <div className={`${compact ? "p-3" : "p-4"}`}>
// //         {product.brand && (
// //           <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">{product.brand.name}</p>
// //         )}
// //         <Link href={`/products/${product.slug}`}>
// //           <h3 className={`font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 ${compact ? "text-xs" : "text-sm"}`}>
// //             {product.name}
// //           </h3>
// //         </Link>
// //         {product.category && (
// //           <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] rounded-full mb-2">{product.category.name}</span>
// //         )}
// //         <div className="flex items-center justify-between mt-2">
// //           <span className={`font-black text-amber-400 ${compact ? "text-base" : "text-xl"}`}>
// //             ₹{Number(product.price).toLocaleString("en-IN")}
// //           </span>
// //           <button
// //             onClick={handleCart}
// //             disabled={outOfStock || cartBusy}
// //             className="w-8 h-8 bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:text-zinc-900 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
// //           >
// //             {cartBusy
// //               ? <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
// //               : <ShoppingCart className="w-3.5 h-3.5" />
// //             }
// //           </button>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // // ── Skeleton ───────────────────────────────────────────────────────────────────

// // export function ProductCardSkeleton({ compact }: { compact?: boolean }) {
// //   return (
// //     <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
// //       <div className={`${compact ? "h-40" : "h-52"} bg-zinc-800`} />
// //       <div className={`${compact ? "p-3" : "p-4"} space-y-2.5`}>
// //         <div className="h-2 bg-zinc-800 rounded w-1/3" />
// //         <div className="h-3 bg-zinc-800 rounded w-4/5" />
// //         <div className="h-3 bg-zinc-800 rounded w-3/5" />
// //         <div className="h-2 bg-zinc-800 rounded w-1/4" />
// //         <div className="flex justify-between items-center">
// //           <div className="h-5 bg-zinc-800 rounded w-1/3" />
// //           <div className="w-8 h-8 bg-zinc-800 rounded-lg" />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export function FeaturedProducts() {
// //   const [activeFilter, setFilter] = useState("All");
// //   const ref    = useRef(null);
// //   const inView = useInView(ref, { once: true, margin: "-80px" });

// //   const FILTERS = ["All", "Electronics", "Fashion", "Home", "Kitchen", "Toys"];
// //   const visible = activeFilter === "All"
// //     ? PRODUCTS
// //     : PRODUCTS.filter((p) => p.category.toLowerCase().includes(activeFilter.toLowerCase()));

// //   return (
// //     <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
// //       {/* Header */}
// //       <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
// //         <div>
// //           <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Handpicked for you</p>
// //           <h2 className="text-3xl sm:text-4xl font-black text-zinc-900">Featured Products</h2>
// //           <p className="text-zinc-500 text-sm mt-1.5">Curated selection of top-rated products</p>
// //         </div>
// //         <a href="/products" className="text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
// //           View All Products →
// //         </a>
// //       </div>

// //       {/* Filters */}
// //       <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
// //         {FILTERS.map((f) => (
// //           <button
// //             key={f}
// //             onClick={() => setFilter(f)}
// //             className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
// //               activeFilter === f
// //                 ? "bg-amber-500 text-zinc-900 shadow-lg shadow-amber-200"
// //                 : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
// //             }`}
// //           >
// //             {f}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Grid */}
// //       <motion.div
// //         key={activeFilter}
// //         initial={{ opacity: 0, y: 12 }}
// //         animate={inView ? { opacity: 1, y: 0 } : {}}
// //         transition={{ duration: 0.3 }}
// //         className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
// //       >
// //         {visible.map((p, i) => (
// //           <motion.div
// //             key={p.id}
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={inView ? { opacity: 1, y: 0 } : {}}
// //             transition={{ delay: i * 0.07 }}
// //           >
// //             <ProductCard p={p} />
// //           </motion.div>
// //         ))}
// //       </motion.div>
// //     </section>
// //   );
// // }
// "use client";

// import { useState, useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { useProducts } from "@/lib/hooks";
// import { useCart, useWishlist, useCategories } from "@/lib/hooks";
// import { ProductCard, ProductCardSkeleton } from "@/components/home/product-card";

// export function FeaturedProducts() {
//   const { categories } = useCategories();
//   const [activeCat, setActiveCat] = useState("");
//   const { products, loading }     = useProducts({ category: activeCat || undefined, limit: 8 });
//   const { addToCart }             = useCart();
//   const { toggle, isWished }      = useWishlist();
//   const ref    = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-80px" });

//   return (
//     <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
//       <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
//         <div>
//           <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Handpicked</p>
//           <h2 className="text-3xl sm:text-4xl font-black text-white">Featured Products</h2>
//         </div>
//         <a href="/products" className="text-sm font-bold text-amber-500 hover:text-amber-400">View All →</a>
//       </div>

//       {/* Category filter pills */}
//       <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
//         <button
//           onClick={() => setActiveCat("")}
//           className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
//             !activeCat ? "bg-amber-500 text-zinc-900 shadow-lg shadow-amber-500/20" : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
//           }`}
//         >
//           All
//         </button>
//         {categories.map((c) => (
//           <button
//             key={c.id}
//             onClick={() => setActiveCat(c.id)}
//             className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
//               activeCat === c.id ? "bg-amber-500 text-zinc-900 shadow-lg shadow-amber-500/20" : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
//             }`}
//           >
//             {c.name}
//           </button>
//         ))}
//       </div>

//       {loading ? (
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
//           {Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)}
//         </div>
//       ) : (
//         <motion.div
//           key={activeCat}
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
//         >
//           {products?.map((p, i) => (
//             <motion.div
//               key={p.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: i * 0.06 }}
//             >
//               {/* <ProductCard product={p} 
//               onAddToCart={addToCart} 
//               onWishlistToggle={toggle}
//                isWished={isWished(p.id)} /> */}
//                   <ProductCard
//                   product={p}
//                   onAddToCart={addToCart}
//                   onWishlistToggle={toggle}
//                   isWished={isWished(p.id)}
//                 />
//             </motion.div>
//           ))}
//           {!products?.length && (
//             <div className="col-span-4 py-16 text-center text-zinc-600">No products in this category</div>
//           )}
//         </motion.div>
//       )}
//     </section>
//   );
// }
"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCart, useWishlist } from "@/lib/hooks";
import { ProductCard } from "@/components/home/product-card";
import type { FeaturedProductsProps, Product } from "@/types/home";

// ✅ No more useProducts() — receives products as prop
export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
 const { addToCart, isInCart } = useCart(); // 👈 ✅ isInCart અહિયાં એડ કર્યું
  const { toggle, isWished } = useWishlist();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Derive unique categories from the products list
  const categories = [
    { id: "all", name: "All" },
    ...Array.from(
      new Map(
        products
          .filter((p) => p.category)
          .map((p) => [p.category!.id, p.category!])
      ).values()
    ),
  ];

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category?.id === activeCategory);

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Handpicked</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Featured Products</h2>
          <p className="text-zinc-500 text-sm mt-1.5">Curated selection of top-rated products</p>
        </div>
        <a href="/products" className="text-sm font-bold text-amber-500 hover:text-amber-400">View All →</a>
      </div>

      {/* Category filter pills — derived from prop data */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeCategory === c.id
                ? "bg-amber-500 text-zinc-900 shadow-lg shadow-amber-500/20"
                : "bg-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-zinc-600">No products found</div>
      ) : (
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06 }}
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
        </motion.div>
      )}
    </section>
  );
}