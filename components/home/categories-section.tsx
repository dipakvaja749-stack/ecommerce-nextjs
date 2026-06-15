// // "use client";

// // import Link from "next/link";
// // import { motion } from "framer-motion";
// // import { useInView } from "framer-motion";
// // import { useRef } from "react";

// // const CATEGORIES = [
// //   { name: "Electronics",   emoji: "📱", href: "/electronics",   color: "from-blue-50 to-blue-100",   border: "border-blue-100",  hover: "hover:border-blue-300",  text: "text-blue-700",   count: "2,400+" },
// //   { name: "Fashion",       emoji: "👗", href: "/fashion",       color: "from-pink-50 to-pink-100",   border: "border-pink-100",  hover: "hover:border-pink-300",  text: "text-pink-700",   count: "8,500+" },
// //   { name: "Home & Living", emoji: "🏠", href: "/home-living",   color: "from-amber-50 to-amber-100", border: "border-amber-100", hover: "hover:border-amber-300", text: "text-amber-700",  count: "3,200+" },
// //   { name: "Beauty",        emoji: "💄", href: "/beauty",        color: "from-rose-50 to-rose-100",   border: "border-rose-100",  hover: "hover:border-rose-300",  text: "text-rose-700",   count: "1,800+" },
// //   { name: "Sports",        emoji: "⚽", href: "/sports",        color: "from-green-50 to-green-100", border: "border-green-100", hover: "hover:border-green-300", text: "text-green-700",  count: "2,100+" },
// //   { name: "Books",         emoji: "📚", href: "/books",         color: "from-purple-50 to-purple-100",border: "border-purple-100",hover: "hover:border-purple-300",text: "text-purple-700", count: "5,600+" },
// //   { name: "Toys & Games",  emoji: "🎮", href: "/toys",          color: "from-yellow-50 to-yellow-100",border: "border-yellow-100",hover: "hover:border-yellow-300",text: "text-yellow-700", count: "980+" },
// //   { name: "Grocery",       emoji: "🛒", href: "/grocery",       color: "from-teal-50 to-teal-100",   border: "border-teal-100",  hover: "hover:border-teal-300",  text: "text-teal-700",   count: "4,300+" },
// //   { name: "Automotive",    emoji: "🚗", href: "/automotive",    color: "from-slate-50 to-slate-100", border: "border-slate-100", hover: "hover:border-slate-300", text: "text-slate-700",  count: "1,200+" },
// //   { name: "Health",        emoji: "💊", href: "/health",        color: "from-red-50 to-red-100",     border: "border-red-100",   hover: "hover:border-red-300",   text: "text-red-700",    count: "3,400+" },
// // ];

// // const container = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.06 } },
// // };
// // const item = {
// //   hidden: { opacity: 0, y: 24, scale: 0.95 },
// //   show:   { opacity: 1, y: 0,  scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
// // };

// // export function CategoriesSection() {
// //   const ref     = useRef(null);
// //   const inView  = useInView(ref, { once: true, margin: "-80px" });

// //   return (
// //     <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
// //       {/* Header */}
// //       <div className="flex items-end justify-between mb-10">
// //         <div>
// //           <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Browse by</p>
// //           <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 leading-tight">
// //             Top Categories
// //           </h2>
// //           <p className="text-zinc-500 text-sm mt-2">Explore thousands of products across popular categories</p>
// //         </div>
// //         <Link href="/categories" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700 transition-colors">
// //           View All →
// //         </Link>
// //       </div>

// //       {/* Grid */}
// //       <motion.div
// //         variants={container}
// //         initial="hidden"
// //         animate={inView ? "show" : "hidden"}
// //         className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
// //       >
// //         {CATEGORIES.map((cat) => (
// //           <motion.div key={cat.name} variants={item}>
// //             <Link href={cat.href} className="group block">
// //               <div className={`relative p-5 rounded-2xl bg-gradient-to-br ${cat.color} border ${cat.border} ${cat.hover} transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden`}>
// //                 {/* Background pattern */}
// //                 <div className="absolute -right-4 -bottom-4 text-[80px] opacity-10 select-none group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
// //                   {cat.emoji}
// //                 </div>

// //                 <div className="relative">
// //                   <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
// //                     {cat.emoji}
// //                   </div>
// //                   <p className="font-bold text-zinc-900 text-sm leading-tight mb-1">{cat.name}</p>
// //                   <p className={`text-xs font-semibold ${cat.text}`}>{cat.count} items</p>
// //                 </div>
// //               </div>
// //             </Link>
// //           </motion.div>
// //         ))}
// //       </motion.div>

// //       <div className="mt-6 sm:hidden text-center">
// //         <Link href="/categories" className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 border border-amber-200 px-5 py-2.5 rounded-xl hover:bg-amber-50 transition-all">
// //           View All Categories →
// //         </Link>
// //       </div>
// //     </section>
// //   );
// // }
// "use client";

// import { useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion, useInView } from "framer-motion";
// import { Shapes, Package } from "lucide-react";
// import { useCategories } from "@/lib/hooks";

// function CategorySkeleton() {
//   return (
//     <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
//       <div className="h-32 bg-zinc-800" />
//       <div className="p-4 space-y-2">
//         <div className="h-3 bg-zinc-800 rounded w-3/4" />
//         <div className="h-2 bg-zinc-800 rounded w-1/2" />
//       </div>
//     </div>
//   );
// }

// const container = {
//   hidden: {},
//   show:   { transition: { staggerChildren: 0.06 } },
// };
// const item = {
//   hidden: { opacity: 0, y: 24, scale: 0.95 },
//   show:   { opacity: 1, y: 0,  scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
// };

// export function CategoriesSection() {
//   const { categories, loading } = useCategories();
//   const ref    = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-80px" });

//   return (
//     <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
//       <div className="flex items-end justify-between mb-10">
//         <div>
//           <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
//             <Shapes className="w-3.5 h-3.5" /> Browse by
//           </p>
//           <h2 className="text-3xl sm:text-4xl font-black text-white">Top Categories</h2>
//           <p className="text-zinc-500 text-sm mt-2">Explore thousands of products across popular categories</p>
//         </div>
//         <Link href="/products" className="hidden sm:block text-sm font-semibold text-amber-500 hover:text-amber-400 transition-colors">
//           View All →
//         </Link>
//       </div>

//       {loading ? (
//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
//           {Array.from({ length: 10 }).map((_, i) => <CategorySkeleton key={i} />)}
//         </div>
//       ) : categories.length === 0 ? (
//         <div className="text-center py-16 text-zinc-600">
//           <Shapes className="w-12 h-12 mx-auto mb-3 opacity-30" />
//           <p>No categories found</p>
//         </div>
//       ) : (
//         <motion.div
//           variants={container}
//           initial="hidden"
//           animate={inView ? "show" : "hidden"}
//           className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
//         >
//           {categories.map((cat) => (
//             <motion.div key={cat.id} variants={item}>
//               <Link href={`/products?category=${cat.id}`} className="group block">
//                 <div className="relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1">
//                   {/* Image */}
//                   <div className="relative h-32 bg-zinc-800/50">
//                     {cat.image ? (
//                       <Image
//                         src={cat.image}
//                         alt={cat.name}
//                         fill
//                         className="object-cover group-hover:scale-105 transition-transform duration-500"
//                       />
//                     ) : (
//                       <div className="w-full h-full flex items-center justify-center">
//                         <Package className="w-10 h-10 text-zinc-600" />
//                       </div>
//                     )}
//                     <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
//                   </div>

//                   <div className="p-4">
//                     <h3 className="font-bold text-zinc-100 text-sm group-hover:text-amber-400 transition-colors">{cat.name}</h3>
//                     {cat._count && (
//                       <p className="text-xs text-zinc-500 mt-0.5">{cat._count.products} products</p>
//                     )}
//                   </div>
//                 </div>
//               </Link>
//             </motion.div>
//           ))}
//         </motion.div>
//       )}
//     </section>
//   );
// }
"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Shapes, Package } from "lucide-react";
import type { CategoriesProps } from "@/types/home";

const container = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

// ✅ No more useCategories() — receives categories as prop
export function CategoriesSection({ categories }: CategoriesProps) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <Shapes className="w-3.5 h-3.5" /> Browse by
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Top Categories</h2>
          <p className="text-zinc-500 text-sm mt-2">Explore thousands of products across categories</p>
        </div>
        <Link href="/products" className="hidden sm:block text-sm font-semibold text-amber-500 hover:text-amber-400 transition-colors">
          View All →
        </Link>
      </div>

      {/* Empty state */}
      {categories.length === 0 ? (
        <div className="text-center py-16 text-zinc-600">
          <Shapes className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No categories found</p>
        </div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={item}>
              <Link href={`/products?category=${cat.id}`} className="group block">
                <div className="relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 hover:-translate-y-1">
                  <div className="relative h-32 bg-zinc-800/50">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-10 h-10 text-zinc-600" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-zinc-100 text-sm group-hover:text-amber-400 transition-colors">{cat.name}</h3>
                    {cat._count && (
                      <p className="text-xs text-zinc-500 mt-0.5">{cat._count.products} products</p>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}