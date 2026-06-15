// // "use client";

// // import { useRef } from "react";
// // import { motion, useInView } from "framer-motion";

// // const BRANDS = [
// //   { name: "Apple",    emoji: "🍎", tagline: "Think Different"       },
// //   { name: "Samsung",  emoji: "📺", tagline: "Do What You Can't"     },
// //   { name: "Nike",     emoji: "✔️",  tagline: "Just Do It"            },
// //   { name: "Sony",     emoji: "🎮", tagline: "Be Moved"              },
// //   { name: "Levi's",   emoji: "👖", tagline: "Quality Never Goes Out"},
// //   { name: "Dyson",    emoji: "🌀", tagline: "Engineered for Life"   },
// //   { name: "JBL",      emoji: "🔊", tagline: "Music To Your Ears"    },
// //   { name: "boAt",     emoji: "🎧", tagline: "Plug Into Nirvana"     },
// //   { name: "Adidas",   emoji: "⚡", tagline: "Impossible Is Nothing" },
// //   { name: "LG",       emoji: "📱", tagline: "Life's Good"           },
// // ];

// // const DUPLICATED = [...BRANDS, ...BRANDS];

// // export function BrandShowcase() {
// //   const ref    = useRef(null);
// //   const inView = useInView(ref, { once: true, margin: "-60px" });

// //   return (
// //     <section ref={ref} className="py-16 bg-zinc-50 border-y border-zinc-100 overflow-hidden">
// //       <div className="max-w-7xl mx-auto px-6 mb-10">
// //         <motion.div
// //           initial={{ opacity: 0, y: 16 }}
// //           animate={inView ? { opacity: 1, y: 0 } : {}}
// //           className="text-center"
// //         >
// //           <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-2">Trusted Brands</p>
// //           <h2 className="text-3xl sm:text-4xl font-black text-zinc-900">Shop by Brand</h2>
// //           <p className="text-zinc-500 text-sm mt-2">Authentic products from the world s best brands</p>
// //         </motion.div>
// //       </div>

// //       {/* Marquee row 1 */}
// //       <div className="relative">
// //         <motion.div
// //           animate={{ x: ["0%", "-50%"] }}
// //           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
// //           className="flex gap-4 w-max"
// //         >
// //           {DUPLICATED.map((brand, i) => (
// //             <div
// //               key={i}
// //               className="group flex items-center gap-3 bg-white border border-zinc-100 hover:border-amber-200 hover:shadow-lg rounded-2xl px-6 py-4 cursor-pointer transition-all duration-300 shrink-0 w-52"
// //             >
// //               <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{brand.emoji}</span>
// //               <div>
// //                 <p className="font-black text-zinc-900 text-base leading-none">{brand.name}</p>
// //                 <p className="text-[10px] text-zinc-400 mt-0.5 leading-tight">{brand.tagline}</p>
// //               </div>
// //             </div>
// //           ))}
// //         </motion.div>
// //       </div>

// //       {/* Marquee row 2 (reverse) */}
// //       <div className="relative mt-4">
// //         <motion.div
// //           animate={{ x: ["-50%", "0%"] }}
// //           transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
// //           className="flex gap-4 w-max"
// //         >
// //           {[...DUPLICATED].reverse().map((brand, i) => (
// //             <div
// //               key={i}
// //               className="group flex items-center gap-3 bg-white border border-zinc-100 hover:border-amber-200 hover:shadow-lg rounded-2xl px-6 py-4 cursor-pointer transition-all duration-300 shrink-0 w-52"
// //             >
// //               <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{brand.emoji}</span>
// //               <div>
// //                 <p className="font-black text-zinc-900 text-base leading-none">{brand.name}</p>
// //                 <p className="text-[10px] text-zinc-400 mt-0.5 leading-tight">{brand.tagline}</p>
// //               </div>
// //             </div>
// //           ))}
// //         </motion.div>
// //       </div>

// //       {/* CTA */}
// //       <div className="text-center mt-8">
        
// //          <a href="/brands"
// //           className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 hover:border-amber-300 bg-white hover:bg-amber-50 text-zinc-700 hover:text-amber-700 font-semibold rounded-xl text-sm transition-all"
// //         >
// //           View All Brands →
// //         </a>
// //       </div>
// //     </section>
// //   );
// // }
// "use client";

// import { useRef } from "react";
// import Image from "next/image";
// import { motion, useInView } from "framer-motion";
// import { Package } from "lucide-react";
// import { useBrands } from "@/lib/hooks";

// function BrandSkeleton() {
//   return <div className="w-44 h-20 bg-zinc-800 rounded-2xl animate-pulse shrink-0" />;
// }

// export function BrandShowcase() {
//   const { brands, loading } = useBrands();
//   const ref    = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-60px" });

//   const duplicated = [...brands, ...brands];

//   return (
//     <section ref={ref} className="py-16 bg-zinc-950 border-y border-zinc-800 overflow-hidden">
//       <div className="max-w-7xl mx-auto px-6 mb-10">
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           className="text-center"
//         >
//           <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Authentic Products</p>
//           <h2 className="text-3xl sm:text-4xl font-black text-white">Shop by Brand</h2>
//           <p className="text-zinc-500 text-sm mt-2">Genuine products from the world's best brands</p>
//         </motion.div>
//       </div>

//       {loading ? (
//         <div className="flex gap-4 px-6 overflow-hidden">
//           {Array.from({ length: 8 }).map((_, i) => <BrandSkeleton key={i} />)}
//         </div>
//       ) : brands.length === 0 ? (
//         <div className="text-center text-zinc-600 py-8">No brands found</div>
//       ) : (
//         <>
//           {/* Row 1 */}
//           <div className="relative overflow-hidden mb-4">
//             <motion.div
//               animate={{ x: ["0%", "-50%"] }}
//               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
//               className="flex gap-4 w-max"
//             >
//               {duplicated.map((brand, i) => (
//                 <a key={i} href={`/products?brand=${brand.id}`}
//                   className="group flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl px-6 py-4 transition-all duration-300 shrink-0 w-48 hover:shadow-xl hover:shadow-amber-500/5">
//                   <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
//                     {brand.image ?? brand.logo ? (
//                       <Image
//                         src={(brand.image ?? brand.logo)!}
//                         alt={brand.name}
//                         width={40}
//                         height={40}
//                         className="object-cover"
//                         onError={() => {}}
//                       />
//                     ) : (
//                       <span className="text-lg font-black text-zinc-500">{brand.name[0]}</span>
//                     )}
//                   </div>
//                   <p className="font-black text-zinc-200 group-hover:text-amber-400 transition-colors text-sm truncate">{brand.name}</p>
//                 </a>
//               ))}
//             </motion.div>
//           </div>

//           {/* Row 2 (reverse) */}
//           <div className="relative overflow-hidden">
//             <motion.div
//               animate={{ x: ["-50%", "0%"] }}
//               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//               className="flex gap-4 w-max"
//             >
//               {[...duplicated].reverse().map((brand, i) => (
//                 <a key={i} href={`/products?brand=${brand.id}`}
//                   className="group flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl px-6 py-4 transition-all duration-300 shrink-0 w-48">
//                   <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
//                     {brand.image ?? brand.logo ? (
//                       <Image src={(brand.image ?? brand.logo)!} alt={brand.name} width={40} height={40} className="object-cover" onError={() => {}} />
//                     ) : (
//                       <span className="text-lg font-black text-zinc-500">{brand.name[0]}</span>
//                     )}
//                   </div>
//                   <p className="font-black text-zinc-200 group-hover:text-amber-400 transition-colors text-sm truncate">{brand.name}</p>
//                 </a>
//               ))}
//             </motion.div>
//           </div>
//         </>
//       )}

//       <div className="text-center mt-8">
//         <a href="/brands" className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 hover:border-amber-500/40 bg-zinc-900 text-zinc-300 hover:text-amber-400 font-semibold rounded-xl text-sm transition-all">
//           View All Brands →
//         </a>
//       </div>
//     </section>
//   );
// }
"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import type { BrandShowcaseProps } from "@/types/home";

// ✅ No more useBrands() — receives brands as prop
export function BrandShowcase({ brands }: BrandShowcaseProps) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const duplicated = [...brands, ...brands];

  return (
    <section ref={ref} className="py-16 bg-zinc-950 border-y border-zinc-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Authentic Products</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Shop by Brand</h2>
          <p className="text-zinc-500 text-sm mt-2">Genuine products from the world's best brands</p>
        </motion.div>
      </div>

      {brands.length === 0 ? (
        <div className="text-center text-zinc-600 py-8">No brands available</div>
      ) : (
        <>
          {/* Row 1 — left to right */}
          <div className="relative overflow-hidden mb-4">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex gap-4 w-max"
            >
              {duplicated.map((brand, i) => (
                <a key={i} href={`/products?brand=${brand.id}`}
                  className="group flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl px-6 py-4 transition-all duration-300 shrink-0 w-48 hover:shadow-xl hover:shadow-amber-500/5">
                  <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                    {(brand.image ?? brand.logo) ? (
                      <Image src={(brand.image ?? brand.logo)!} alt={brand.name} width={40} height={40} className="object-cover" />
                    ) : (
                      <span className="text-lg font-black text-zinc-500">{brand.name[0]}</span>
                    )}
                  </div>
                  <p className="font-black text-zinc-200 group-hover:text-amber-400 transition-colors text-sm truncate">{brand.name}</p>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Row 2 — right to left */}
          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex gap-4 w-max"
            >
              {[...duplicated].reverse().map((brand, i) => (
                <a key={i} href={`/products?brand=${brand.id}`}
                  className="group flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl px-6 py-4 transition-all shrink-0 w-48">
                  <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden flex items-center justify-center shrink-0">
                    {(brand.image ?? brand.logo) ? (
                      <Image src={(brand.image ?? brand.logo)!} alt={brand.name} width={40} height={40} className="object-cover" />
                    ) : (
                      <span className="text-lg font-black text-zinc-500">{brand.name[0]}</span>
                    )}
                  </div>
                  <p className="font-black text-zinc-200 group-hover:text-amber-400 transition-colors text-sm truncate">{brand.name}</p>
                </a>
              ))}
            </motion.div>
          </div>
        </>
      )}

      <div className="text-center mt-8">
        <a href="/brands" className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 hover:border-amber-500/40 bg-zinc-900 text-zinc-300 hover:text-amber-400 font-semibold rounded-xl text-sm transition-all">
          View All Brands →
        </a>
      </div>
    </section>
  );
}