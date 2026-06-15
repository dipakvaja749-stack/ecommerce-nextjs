// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";

// const DEALS = [
//   {
//     id: 1, title: "Electronics Mega Sale",  subtitle: "Up to 60% off on top brands",
//     emoji: "📱", bg: "from-blue-600 to-indigo-700", badge: "Limited Time",
//     cta: "Shop Electronics", href: "/electronics",
//     items: ["iPhone", "MacBook", "Samsung TV", "+200 more"],
//   },
//   {
//     id: 2, title: "Fashion Fiesta",         subtitle: "Styles starting from ₹199",
//     emoji: "👗", bg: "from-pink-500 to-rose-600",   badge: "Top Brands",
//     cta: "Shop Fashion",    href: "/fashion",
//     items: ["Nike", "Levi's", "H&M", "+500 more"],
//   },
//   {
//     id: 3, title: "Home Makeover",          subtitle: "Transform your space — 40% off",
//     emoji: "🏠", bg: "from-amber-500 to-orange-600", badge: "Bestsellers",
//     cta: "Shop Home",       href: "/home",
//     items: ["Furniture", "Decor", "Kitchen", "+300 more"],
//   },
//   {
//     id: 4, title: "Fitness & Wellness",     subtitle: "Build your best self — deals inside",
//     emoji: "💪", bg: "from-emerald-500 to-teal-600", badge: "New Arrivals",
//     cta: "Shop Fitness",    href: "/fitness",
//     items: ["Dumbbells", "Yoga mats", "Cycles", "+150 more"],
//   },
// ];

// export function TopDeals() {
//   const ref    = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });

//   return (
//     <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
//       <div className="text-center mb-10">
//         <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Don t Miss Out</p>
//         <h2 className="text-3xl sm:text-4xl font-black text-zinc-900">Top Deals of the Day</h2>
//         <p className="text-zinc-500 text-sm mt-2">Handpicked promotions updated every 24 hours</p>
//       </div>

//       {/* 2x2 grid — first card is wide */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         {DEALS.map((deal, i) => (
//           <motion.a
//             key={deal.id}
//             href={deal.href}
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={inView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ delay: i * 0.1 }}
//             whileHover={{ scale: 1.02, y: -4 }}
//             className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${deal.bg} p-7 flex flex-col justify-between min-h-[220px] shadow-lg hover:shadow-2xl transition-all duration-300 ${i === 0 ? "lg:col-span-2 lg:row-span-2 lg:min-h-[280px]" : ""}`}
//           >
//             {/* Background emoji */}
//             <div className="absolute -right-4 -bottom-6 text-[120px] opacity-15 select-none group-hover:opacity-25 group-hover:scale-110 transition-all duration-500">
//               {deal.emoji}
//             </div>

//             <div>
//               <span className="inline-flex items-center px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold rounded-full mb-3 border border-white/20">
//                 {deal.badge}
//               </span>
//               <h3 className="text-2xl font-black text-white leading-tight mb-1">{deal.title}</h3>
//               <p className="text-white/70 text-sm">{deal.subtitle}</p>
//             </div>

//             <div>
//               <div className="flex flex-wrap gap-1.5 mb-4">
//                 {deal.items.map((item) => (
//                   <span key={item} className="px-2.5 py-1 bg-white/15 border border-white/20 backdrop-blur-sm text-white text-[10px] font-semibold rounded-full">
//                     {item}
//                   </span>
//                 ))}
//               </div>
//               <span className="inline-flex items-center gap-1 bg-white text-zinc-900 font-black text-sm px-5 py-2.5 rounded-xl hover:bg-amber-50 transition-colors shadow-lg">
//                 {deal.cta} →
//               </span>
//             </div>
//           </motion.a>
//         ))}
//       </div>
//     </section>
//   );
// }
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCart, useWishlist } from "@/lib/hooks";
import { ProductCard } from "@/components/home/product-card";
import type { TopDealsProps } from "@/types/home";

// ✅ No more API call — receives bestSellers as prop
export function TopDeals({ products }: TopDealsProps) {
  const { addToCart, isInCart } = useCart(); // 👈 ✅ isInCart અહિયાં એડ કર્યું
  const { toggle, isWished } = useWishlist();
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  if (products.length === 0) return null;

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Don't Miss</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Top Deals</h2>
          <p className="text-zinc-500 text-sm mt-1.5">Best-selling products at unbeatable prices</p>
        </div>
        <a href="/products" className="text-sm font-bold text-amber-500 hover:text-amber-400">View All →</a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((p, i) => (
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
              compact
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}