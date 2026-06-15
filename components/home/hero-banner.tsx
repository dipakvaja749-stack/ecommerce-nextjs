// // // "use client";

// // // import { useState, useEffect, useCallback } from "react";
// // // import Link from "next/link";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import { ChevronLeft, ChevronRight, Truck, Shield, RotateCcw, Zap } from "lucide-react";

// // // interface Banner {
// // //   id: number;
// // //   badge: string;
// // //   title: string;
// // //   subtitle: string;
// // //   description: string;
// // //   cta: string;
// // //   ctaSecondary?: string;
// // //   href: string;
// // //   bg: string;
// // //   accent: string;
// // //   emoji: string;
// // //   stats: { label: string; value: string }[];
// // // }

// // // const BANNERS: Banner[] = [
// // //   {
// // //     id: 1,
// // //     badge: "🚀 New Launch",
// // //     title: "iPhone 15 Pro",
// // //     subtitle: "Titanium. So light. So strong.",
// // //     description: "A17 Pro chip. Pro camera system. USB 3. All in stunning natural titanium.",
// // //     cta: "Shop Now",
// // //     ctaSecondary: "Learn More",
// // //     href: "/products/iphone-15-pro",
// // //     bg: "from-zinc-900 via-slate-800 to-zinc-900",
// // //     accent: "amber",
// // //     emoji: "📱",
// // //     stats: [{ label: "A17 Pro Chip", value: "6-core GPU" }, { label: "Camera", value: "48MP Pro" }, { label: "Battery", value: "29hr video" }],
// // //   },
// // //   {
// // //     id: 2,
// // //     badge: "⚡ Flash Sale",
// // //     title: "Up to 70% Off",
// // //     subtitle: "Summer Mega Sale is LIVE",
// // //     description: "Massive discounts across all categories. New deals drop every hour!",
// // //     cta: "Grab Deals",
// // //     href: "/sale",
// // //     bg: "from-red-600 via-orange-500 to-amber-500",
// // //     accent: "white",
// // //     emoji: "🛍️",
// // //     stats: [{ label: "Categories", value: "500+" }, { label: "Brands", value: "200+" }, { label: "Discount", value: "Up to 70%" }],
// // //   },
// // //   {
// // //     id: 3,
// // //     badge: "✨ Premium",
// // //     title: "MacBook Pro M3",
// // //     subtitle: "Scary fast for pros.",
// // //     description: "The most advanced Mac laptop ever. M3 chip, ProMotion display, all-day battery.",
// // //     cta: "Explore",
// // //     ctaSecondary: "Compare Models",
// // //     href: "/products/macbook-pro-m3",
// // //     bg: "from-slate-900 via-blue-950 to-slate-900",
// // //     accent: "blue",
// // //     emoji: "💻",
// // //     stats: [{ label: "M3 Chip", value: "8-16 CPU" }, { label: "Display", value: "ProMotion XDR" }, { label: "Battery", value: "22 hours" }],
// // //   },
// // //   {
// // //     id: 4,
// // //     badge: "🏠 Smart Living",
// // //     title: "Smart Home Bundle",
// // //     subtitle: "Automate everything.",
// // //     description: "Transform your home with AI-powered devices. Control everything from your phone.",
// // //     cta: "Bundle & Save",
// // //     href: "/smart-home",
// // //     bg: "from-emerald-900 via-teal-800 to-emerald-900",
// // //     accent: "emerald",
// // //     emoji: "🏠",
// // //     stats: [{ label: "Devices", value: "50+" }, { label: "Saving", value: "Up to 40%" }, { label: "Setup", value: "5 minutes" }],
// // //   },
// // // ];

// // // const TRUST_BADGES = [
// // //   { icon: Truck,      label: "Free Delivery", sub: "On orders ₹999+" },
// // //   { icon: Shield,     label: "Secure Payments", sub: "256-bit encrypted" },
// // //   { icon: RotateCcw,  label: "Easy Returns", sub: "30-day hassle-free" },
// // //   { icon: Zap,        label: "Lightning Fast", sub: "Express delivery" },
// // // ];

// // // export function HeroBanner() {
// // //   const [current,   setCurrent]   = useState(0);
// // //   const [direction, setDirection] = useState(1);
// // //   const [paused,    setPaused]    = useState(false);

// // //   const go = useCallback((idx: number, dir: number) => {
// // //     setDirection(dir);
// // //     setCurrent(idx);
// // //   }, []);

// // //   const next = useCallback(() => go((current + 1) % BANNERS.length, 1), [current, go]);
// // //   const prev = useCallback(() => go((current - 1 + BANNERS.length) % BANNERS.length, -1), [current, go]);

// // //   useEffect(() => {
// // //     if (paused) return;
// // //     const t = setInterval(next, 5000);
// // //     return () => clearInterval(t);
// // //   }, [next, paused]);

// // //   const b = BANNERS[current];

// // //   const slide = {
// // //     enter:  (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
// // //     center: { x: 0, opacity: 1 },
// // //     exit:   (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
// // //   };

// // //   return (
// // //     <section>
// // //       {/* Slider */}
// // //       <div
// // //         className={`relative h-[480px] sm:h-[540px] lg:h-[580px] bg-gradient-to-br ${b.bg} overflow-hidden`}
// // //         onMouseEnter={() => setPaused(true)}
// // //         onMouseLeave={() => setPaused(false)}
// // //       >
// // //         <AnimatePresence initial={false} custom={direction} mode="popLayout">
// // //           <motion.div
// // //             key={b.id}
// // //             custom={direction}
// // //             variants={slide}
// // //             initial="enter"
// // //             animate="center"
// // //             exit="exit"
// // //             transition={{ type: "spring", stiffness: 280, damping: 32 }}
// // //             className="absolute inset-0 flex items-center"
// // //           >
// // //             <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 items-center">
// // //               {/* Text */}
// // //               <div>
// // //                 <motion.span
// // //                   initial={{ opacity: 0, y: 16 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.1 }}
// // //                   className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 ${
// // //                     b.accent === "white" ? "bg-white text-zinc-900" :
// // //                     b.accent === "blue"  ? "bg-blue-500 text-white" :
// // //                     b.accent === "emerald" ? "bg-emerald-400 text-emerald-900" :
// // //                     "bg-amber-500 text-zinc-900"
// // //                   }`}
// // //                 >
// // //                   {b.badge}
// // //                 </motion.span>

// // //                 <motion.h1
// // //                   initial={{ opacity: 0, y: 24 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.15 }}
// // //                   className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-3"
// // //                 >
// // //                   {b.title}
// // //                 </motion.h1>

// // //                 <motion.p
// // //                   initial={{ opacity: 0, y: 20 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.2 }}
// // //                   className="text-lg sm:text-xl font-semibold text-white/90 mb-2"
// // //                 >
// // //                   {b.subtitle}
// // //                 </motion.p>

// // //                 <motion.p
// // //                   initial={{ opacity: 0, y: 16 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.25 }}
// // //                   className="text-sm text-white/65 mb-6 max-w-md leading-relaxed"
// // //                 >
// // //                   {b.description}
// // //                 </motion.p>

// // //                 {/* Stats */}
// // //                 <motion.div
// // //                   initial={{ opacity: 0, y: 16 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.3 }}
// // //                   className="flex gap-6 mb-8"
// // //                 >
// // //                   {b.stats.map((s) => (
// // //                     <div key={s.label}>
// // //                       <p className="text-white font-black text-lg leading-none">{s.value}</p>
// // //                       <p className="text-white/50 text-xs mt-0.5">{s.label}</p>
// // //                     </div>
// // //                   ))}
// // //                 </motion.div>

// // //                 <motion.div
// // //                   initial={{ opacity: 0, y: 16 }}
// // //                   animate={{ opacity: 1, y: 0 }}
// // //                   transition={{ delay: 0.35 }}
// // //                   className="flex flex-wrap items-center gap-3"
// // //                 >
// // //                   <Link
// // //                     href={b.href}
// // //                     className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all hover:scale-105 shadow-xl shadow-amber-500/30"
// // //                   >
// // //                     {b.cta} →
// // //                   </Link>
// // //                   {b.ctaSecondary && (
// // //                     <Link
// // //                       href={b.href}
// // //                       className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-xl text-sm transition-all backdrop-blur-sm"
// // //                     >
// // //                       {b.ctaSecondary}
// // //                     </Link>
// // //                   )}
// // //                 </motion.div>
// // //               </div>

// // //               {/* Emoji / Image */}
// // //               <motion.div
// // //                 key={`emoji-${b.id}`}
// // //                 initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
// // //                 animate={{ opacity: 1, scale: 1, rotate: 0 }}
// // //                 transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
// // //                 className="hidden lg:flex items-center justify-center"
// // //               >
// // //                 <div className="relative">
// // //                   <div className="w-72 h-72 rounded-full bg-white/5 flex items-center justify-center text-[160px] select-none">
// // //                     {b.emoji}
// // //                   </div>
// // //                   {/* Floating badge */}
// // //                   <motion.div
// // //                     animate={{ y: [0, -10, 0] }}
// // //                     transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
// // //                     className="absolute -top-4 -right-4 bg-amber-500 text-zinc-900 font-black text-sm px-4 py-2 rounded-2xl shadow-xl"
// // //                   >
// // //                     HOT 🔥
// // //                   </motion.div>
// // //                   <motion.div
// // //                     animate={{ y: [0, 10, 0] }}
// // //                     transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
// // //                     className="absolute -bottom-2 -left-4 bg-white text-zinc-900 font-bold text-xs px-3 py-2 rounded-xl shadow-lg"
// // //                   >
// // //                     ⭐ 4.9 Rating
// // //                   </motion.div>
// // //                 </div>
// // //               </motion.div>
// // //             </div>
// // //           </motion.div>
// // //         </AnimatePresence>

// // //         {/* Arrows */}
// // //         <button
// // //           onClick={prev}
// // //           className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
// // //         >
// // //           <ChevronLeft className="w-5 h-5" />
// // //         </button>
// // //         <button
// // //           onClick={next}
// // //           className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
// // //         >
// // //           <ChevronRight className="w-5 h-5" />
// // //         </button>

// // //         {/* Dots */}
// // //         <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
// // //           {BANNERS.map((_, i) => (
// // //             <button
// // //               key={i}
// // //               onClick={() => go(i, i > current ? 1 : -1)}
// // //               className={`h-1.5 rounded-full transition-all duration-500 ${
// // //                 i === current ? "w-8 bg-amber-500" : "w-2 bg-white/30 hover:bg-white/50"
// // //               }`}
// // //             />
// // //           ))}
// // //         </div>

// // //         {/* Progress bar */}
// // //         {!paused && (
// // //           <motion.div
// // //             key={current}
// // //             initial={{ scaleX: 0 }}
// // //             animate={{ scaleX: 1 }}
// // //             transition={{ duration: 5, ease: "linear" }}
// // //             className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 origin-left"
// // //           />
// // //         )}
// // //       </div>

// // //       {/* Trust badges */}
// // //       <div className="bg-zinc-50 border-b border-zinc-100">
// // //         <div className="max-w-7xl mx-auto px-6">
// // //           <div className="grid grid-cols-2 md:grid-cols-4">
// // //             {TRUST_BADGES.map(({ icon: Icon, label, sub }, i) => (
// // //               <div key={label} className={`flex items-center gap-3 py-4 px-6 ${i !== 0 ? "border-l border-zinc-100" : ""}`}>
// // //                 <div className="w-10 h-10 bg-amber-50 border border-amber-100 rounded-xl flex items-center justify-center shrink-0">
// // //                   <Icon className="w-5 h-5 text-amber-600" />
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-sm font-bold text-zinc-800">{label}</p>
// // //                   <p className="text-xs text-zinc-500 mt-0.5">{sub}</p>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // "use client";

// // import { useState, useEffect, useCallback } from "react";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { ChevronLeft, ChevronRight, Package } from "lucide-react";
// // import { useHeroes, useProducts } from "@/lib/hooks";
// // import { ProductCardSkeleton } from "@/components/home/product-card";

// // export function HeroBanner() {
// //   // const { products, loading } = useProducts({ limit: 5, sort: "latest" });
// //   const { heroes, loading } = useHeroes();
// //   const [current,   setCurrent]   = useState(0);
// //   const [direction, setDirection] = useState(1);
// //   const [paused,    setPaused]    = useState(false);
// //   const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

// //   const go = useCallback((idx: number, dir: number) => {
// //     setDirection(dir);
// //     setCurrent(idx);
// //   }, []);

// //   // eslint-disable-next-line react-hooks/preserve-manual-memoization
// //   const next = useCallback(() => {
// //     if (!heroes?.length) return;
// //     go((current + 1) % heroes.length, 1);
// //   }, [current, go, heroes?.length]);

// //   // eslint-disable-next-line react-hooks/preserve-manual-memoization
// //   const prev = useCallback(() => {
// //     if (!heroes?.length) return;
// //     go((current - 1 + heroes.length) % heroes.length, -1);
// //   }, [current, go, heroes?.length]);

// //   useEffect(() => {
// //     if (paused || !heroes?.length) return;
// //     const t = setInterval(next, 5000);
// //     return () => clearInterval(t);
// //   }, [next, paused, heroes?.length]);

// //   if (loading) {
// //     return (
// //       <div className="relative h-[500px] bg-zinc-900 border-b border-zinc-800 animate-pulse flex items-center justify-center">
// //         <div className="text-zinc-700 text-sm">Loading featured products…</div>
// //       </div>
// //     );
// //   }

// //   if (!heroes?.length) {
// //     return (
// //       <div className="h-[400px] bg-zinc-900 border-b border-zinc-800 flex items-center justify-center">
// //         <div className="text-center text-zinc-500">
// //           <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
// //           <p className="text-lg font-semibold">No featured products</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const product = heroes[current];

// //   const GRADIENTS = [
// //     "from-zinc-900 via-slate-800 to-zinc-900",
// //     "from-zinc-900 via-zinc-800 to-zinc-900",
// //     "from-slate-900 via-blue-950 to-slate-900",
// //     "from-zinc-900 via-emerald-950 to-zinc-900",
// //     "from-zinc-900 via-purple-950 to-zinc-900",
// //   ];

// //   const slide = {
// //     enter:  (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
// //     center: { x: 0, opacity: 1 },
// //     exit:   (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
// //   };

// //   return (
// //     <section
// //       className={`relative h-[480px] sm:h-[540px] bg-gradient-to-br ${GRADIENTS[current % GRADIENTS.length]} overflow-hidden border-b border-zinc-800`}
// //       onMouseEnter={() => setPaused(true)}
// //       onMouseLeave={() => setPaused(false)}
// //     >
// //       <AnimatePresence initial={false} custom={direction} mode="popLayout">
// //         <motion.div
// //           key={product.id}
// //           custom={direction}
// //           variants={slide}
// //           initial="enter"
// //           animate="center"
// //           exit="exit"
// //           transition={{ type: "spring", stiffness: 280, damping: 32 }}
// //           className="absolute inset-0 flex items-center"
// //         >
// //           <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 items-center">
// //             {/* Text */}
// //             <div>
// //               {heroes.title && (
// //                 <motion.span
// //                   initial={{ opacity: 0, y: 12 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   transition={{ delay: 0.1 }}
// //                   className="inline-flex items-center px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full mb-4"
// //                 >
// //                   {heroes.title}
// //                 </motion.span>
// //               )}

// //               <motion.h1
// //                 initial={{ opacity: 0, y: 24 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: 0.15 }}
// //                 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-4"
// //               >
// //                 {product.title}
// //               </motion.h1>

// //               {product.subtitle && (
// //                 <motion.p
// //                   initial={{ opacity: 0, y: 16 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   transition={{ delay: 0.2 }}
// //                   className="text-sm text-zinc-400 mb-5 max-w-md leading-relaxed line-clamp-2"
// //                 >
// //                   {product.description}
// //                 </motion.p>
// //               )}

// //               <motion.div
// //                 initial={{ opacity: 0, y: 16 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: 0.25 }}
// //                 className="flex items-center gap-4 mb-7"
// //               >
// //                 <div>
// //                   <p className="text-3xl font-black text-amber-400">
// //                     ₹{Number(product.price).toLocaleString("en-IN")}
// //                   </p>
// //                   {product.brand && (
// //                     <p className="text-xs text-zinc-500 mt-0.5">by {product.brand.name}</p>
// //                   )}
// //                 </div>
// //                 <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${
// //                   product.stock === 0    ? "bg-red-500/20 text-red-400 border border-red-500/30" :
// //                   product.stock  <= 5   ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" :
// //                   "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
// //                 }`}>
// //                   {product.stock === 0 ? "Out of Stock" : product.stock <= 5 ? `Only ${product.stock} left!` : "In Stock"}
// //                 </div>
// //               </motion.div>

// //               <motion.div
// //                 initial={{ opacity: 0, y: 16 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: 0.3 }}
// //                 className="flex flex-wrap gap-3"
// //               >
// //                 <Link
// //                   href={`/products/${product.slug}`}
// //                   className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all hover:scale-105 shadow-xl shadow-amber-500/20"
// //                 >
// //                   View Product →
// //                 </Link>
// //                 <Link
// //                   href="/products"
// //                   className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-medium rounded-xl text-sm transition-all"
// //                 >
// //                   Browse All
// //                 </Link>
// //               </motion.div>
// //             </div>

// //             {/* Image */}
// //             <motion.div
// //               key={`img-${product.id}`}
// //               initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
// //               animate={{ opacity: 1, scale: 1, rotate: 0 }}
// //               transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
// //               className="hidden lg:flex items-center justify-center"
// //             >
// //               <div className="relative w-72 h-72 rounded-3xl overflow-hidden bg-zinc-800/50 border border-zinc-700">
// //                 {product.image && !imgErrors[current] ? (
// //                   <Image
// //                     src={product.image}
// //                     alt={product.name}
// //                     fill
// //                     className="object-cover"
// //                     onError={() => setImgErrors((p) => ({ ...p, [current]: true }))}
// //                     priority
// //                   />
// //                 ) : (
// //                   <div className="w-full h-full flex items-center justify-center">
// //                     <Package className="w-24 h-24 text-zinc-600" />
// //                   </div>
// //                 )}

// //                 {/* Floating price badge */}
// //                 <motion.div
// //                   animate={{ y: [0, -8, 0] }}
// //                   transition={{ duration: 3, repeat: Infinity }}
// //                   className="absolute -top-3 -right-3 bg-amber-500 text-zinc-900 font-black text-sm px-4 py-2 rounded-2xl shadow-xl mt-5 ml-5"
// //                 >
// //                   ₹{Number(product.price).toLocaleString("en-IN")}
// //                 </motion.div>
// //               </div>
// //             </motion.div>
// //           </div>
// //         </motion.div>
// //       </AnimatePresence>

// //       {/* Arrows */}
// //       <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110">
// //         <ChevronLeft className="w-5 h-5" />
// //       </button>
// //       <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110">
// //         <ChevronRight className="w-5 h-5" />
// //       </button>

// //       {/* Dots */}
// //       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
// //         {products.map((_, i) => (
// //           <button key={i} onClick={() => go(i, i > current ? 1 : -1)}
// //             className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? "w-8 bg-amber-500" : "w-2 bg-zinc-600 hover:bg-zinc-500"}`}
// //           />
// //         ))}
// //       </div>

// //       {/* Progress */}
// //       {!paused && (
// //         <motion.div
// //           key={current}
// //           initial={{ scaleX: 0 }}
// //           animate={{ scaleX: 1 }}
// //           transition={{ duration: 5, ease: "linear" }}
// //           className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 origin-left"
// //         />
// //       )}
// //     </section>
// //   );
// // }
// "use client";

// import { useState, useEffect, useCallback } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Package,
// } from "lucide-react";

// import { useHeroes } from "@/lib/hooks";

// export function HeroBanner() {

//   const { heroes, loading } = useHeroes();

//   const [current, setCurrent] = useState(0);
//   const [direction, setDirection] = useState(1);
//   const [paused, setPaused] = useState(false);

//   const [imgErrors, setImgErrors] =
//     useState<Record<number, boolean>>({});

//   // ─────────────────────────────────────────────────────────

//   const go = useCallback(
//     (idx: number, dir: number) => {
//       setDirection(dir);
//       setCurrent(idx);
//     },
//     []
//   );

//   // ─────────────────────────────────────────────────────────

//   const next = useCallback(() => {

//     if (!heroes?.length) return;

//     go(
//       (current + 1) % heroes.length,
//       1
//     );

//   }, [current, go, heroes]);

//   // ─────────────────────────────────────────────────────────

//   const prev = useCallback(() => {

//     if (!heroes?.length) return;

//     go(
//       (current - 1 + heroes.length) %
//         heroes.length,
//       -1
//     );

//   }, [current, go, heroes]);

//   // ─────────────────────────────────────────────────────────

//   useEffect(() => {

//     if (paused || !heroes?.length) return;

//     const timer =
//       setInterval(next, 5000);

//     return () =>
//       clearInterval(timer);

//   }, [next, paused, heroes]);

//   // ─────────────────────────────────────────────────────────

//   if (loading) {
//     return (
//       <div className="relative h-[500px] bg-zinc-900 border-b border-zinc-800 animate-pulse flex items-center justify-center">
//         <div className="text-zinc-700 text-sm">
//           Loading Hero Banners...
//         </div>
//       </div>
//     );
//   }

//   // ─────────────────────────────────────────────────────────

//   if (!heroes?.length) {
//     return (
//       <div className="h-[400px] bg-zinc-900 border-b border-zinc-800 flex items-center justify-center">
//         <div className="text-center text-zinc-500">
//           <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />

//           <p className="text-lg font-semibold">
//             No Hero Banners
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ─────────────────────────────────────────────────────────

//   const hero = heroes[current];

//   // ─────────────────────────────────────────────────────────

//   const GRADIENTS = [
//     "from-zinc-900 via-slate-800 to-zinc-900",
//     "from-zinc-900 via-zinc-800 to-zinc-900",
//     "from-slate-900 via-blue-950 to-slate-900",
//     "from-zinc-900 via-emerald-950 to-zinc-900",
//     "from-zinc-900 via-purple-950 to-zinc-900",
//   ];

//   // ─────────────────────────────────────────────────────────

//   const slide = {

//     enter: (d: number) => ({
//       x: d > 0 ? "100%" : "-100%",
//       opacity: 0,
//     }),

//     center: {
//       x: 0,
//       opacity: 1,
//     },

//     exit: (d: number) => ({
//       x: d > 0 ? "-100%" : "100%",
//       opacity: 0,
//     }),
//   };

//   // ─────────────────────────────────────────────────────────

//   return (
//     <section
//       className={`relative h-[480px] sm:h-[540px] bg-gradient-to-br ${
//         GRADIENTS[
//           current % GRADIENTS.length
//         ]
//       } overflow-hidden border-b border-zinc-800`}
//       onMouseEnter={() => setPaused(true)}
//       onMouseLeave={() => setPaused(false)}
//     >

//       <AnimatePresence
//         initial={false}
//         custom={direction}
//         mode="popLayout"
//       >

//         <motion.div
//           key={hero.id}
//           custom={direction}
//           variants={slide}
//           initial="enter"
//           animate="center"
//           exit="exit"
//           transition={{
//             type: "spring",
//             stiffness: 280,
//             damping: 32,
//           }}
//           className="absolute inset-0 flex items-center"
//         >

//           <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 items-center">

//             {/* LEFT CONTENT */}

//             <div>

//               {/* TYPE BADGE */}

//               <motion.span
//                 initial={{
//                   opacity: 0,
//                   y: 12,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 transition={{
//                   delay: 0.1,
//                 }}
//                 className="inline-flex items-center px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full mb-4"
//               >
//                 {hero.type}
//               </motion.span>

//               {/* TITLE */}

//               <motion.h1
//                 initial={{
//                   opacity: 0,
//                   y: 24,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 transition={{
//                   delay: 0.15,
//                 }}
//                 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-4"
//               >
//                 {hero.title}
//               </motion.h1>

//               {/* SUBTITLE */}

//               {hero.subtitle && (
//                 <motion.p
//                   initial={{
//                     opacity: 0,
//                     y: 16,
//                   }}
//                   animate={{
//                     opacity: 1,
//                     y: 0,
//                   }}
//                   transition={{
//                     delay: 0.2,
//                   }}
//                   className="text-sm text-zinc-400 mb-5 max-w-md leading-relaxed"
//                 >
//                   {hero.subtitle}
//                 </motion.p>
//               )}

//               {/* BUTTONS */}

//               <motion.div
//                 initial={{
//                   opacity: 0,
//                   y: 16,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 transition={{
//                   delay: 0.3,
//                 }}
//                 className="flex flex-wrap gap-3"
//               >

//                 <Link
//                   href={
//                     hero.link ||
//                     "/products"
//                   }
//                   className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all hover:scale-105 shadow-xl shadow-amber-500/20"
//                 >
//                   Shop Now →
//                 </Link>

//                 <Link
//                   href="/products"
//                   className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-medium rounded-xl text-sm transition-all"
//                 >
//                   Browse Products
//                 </Link>

//               </motion.div>
//             </div>

//             {/* RIGHT IMAGE */}

//             <motion.div
//               key={`img-${hero.id}`}
//               initial={{
//                 opacity: 0,
//                 scale: 0.85,
//                 rotate: -5,
//               }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 rotate: 0,
//               }}
//               transition={{
//                 delay: 0.1,
//                 type: "spring",
//                 stiffness: 200,
//               }}
//               className="hidden lg:flex items-center justify-center"
//             >

//               <div className="relative w-72 h-72 rounded-3xl overflow-hidden bg-zinc-800/50 border border-zinc-700">

//                 {hero.image &&
//                 !imgErrors[current] ? (

//                   <Image
//                     src={hero.image}
//                     alt={hero.title}
//                     fill
//                     className="object-cover"
//                     priority
//                     onError={() =>
//                       setImgErrors((p) => ({
//                         ...p,
//                         [current]: true,
//                       }))
//                     }
//                   />

//                 ) : (

//                   <div className="w-full h-full flex items-center justify-center">
//                     <Package className="w-24 h-24 text-zinc-600" />
//                   </div>

//                 )}

//                 {/* FLOATING BADGE */}

//                 <motion.div
//                   animate={{
//                     y: [0, -8, 0],
//                   }}
//                   transition={{
//                     duration: 3,
//                     repeat: Infinity,
//                   }}
//                   className="absolute top-4 right-4 bg-amber-500 text-zinc-900 font-black text-xs px-4 py-2 rounded-2xl shadow-xl"
//                 >
//                   {hero.type}
//                 </motion.div>

//               </div>
//             </motion.div>

//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* LEFT ARROW */}

//       <button
//         onClick={prev}
//         className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110"
//       >
//         <ChevronLeft className="w-5 h-5" />
//       </button>

//       {/* RIGHT ARROW */}

//       <button
//         onClick={next}
//         className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110"
//       >
//         <ChevronRight className="w-5 h-5" />
//       </button>

//       {/* DOTS */}

//       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">

//         {heroes.map((_, i) => (

//           <button
//             key={i}
//             onClick={() =>
//               go(
//                 i,
//                 i > current ? 1 : -1
//               )
//             }
//             className={`h-1.5 rounded-full transition-all duration-500 ${
//               i === current
//                 ? "w-8 bg-amber-500"
//                 : "w-2 bg-zinc-600 hover:bg-zinc-500"
//             }`}
//           />

//         ))}
//       </div>

//       {/* PROGRESS BAR */}

//       {!paused && (
//         <motion.div
//           key={current}
//           initial={{ scaleX: 0 }}
//           animate={{ scaleX: 1 }}
//           transition={{
//             duration: 5,
//             ease: "linear",
//           }}
//           className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 origin-left"
//         />
//       )}
//     </section>
//   );
// }
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";
import type { HeroBannerProps } from "@/types/home";

// ✅ No more useHeroes() — receives data as prop
export function HeroBanner({ data }: HeroBannerProps) {
  const [current,   setCurrent]   = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused,    setPaused]    = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const go = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    if (!data.length) return;
    go((current + 1) % data.length, 1);
  }, [current, go, data.length]);

  const prev = useCallback(() => {
    if (!data.length) return;
    go((current - 1 + data.length) % data.length, -1);
  }, [current, go, data.length]);

  useEffect(() => {
    if (paused || !data.length) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next, paused, data.length]);

  // ── Empty state ────────────────────────────────────────────────────────────

  if (!data.length) {
    return (
      <div className="h-[400px] bg-zinc-900 border-b border-zinc-800 flex items-center justify-center">
        <div className="text-center text-zinc-500">
          <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-semibold">No Hero Banners</p>
        </div>
      </div>
    );
  }

  const hero = data[current];

  const GRADIENTS = [
    "from-zinc-900 via-slate-800 to-zinc-900",
    "from-zinc-900 via-zinc-800 to-zinc-900",
    "from-slate-900 via-blue-950 to-slate-900",
    "from-zinc-900 via-emerald-950 to-zinc-900",
    "from-zinc-900 via-purple-950 to-zinc-900",
  ];

  const slide = {
    enter:  (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <section
      className={`relative h-[480px] sm:h-[540px] bg-gradient-to-br ${GRADIENTS[current % GRADIENTS.length]} overflow-hidden border-b border-zinc-800`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={hero.id}
          custom={direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "spring", stiffness: 280, damping: 32 }}
          className="absolute inset-0 flex items-center"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 items-center">
            {/* Left — text */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center px-3 py-1.5 bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold rounded-full mb-4"
              >
                {hero.type}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ delay: 0.15 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-4"
              >
                {hero.title}
              </motion.h1>

              {hero.subtitle && (
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0  }}
                  transition={{ delay: 0.2 }}
                  className="text-sm text-zinc-400 mb-5 max-w-md leading-relaxed"
                >
                  {hero.subtitle}
                </motion.p>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0  }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href={hero.link ?? "/products"}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-sm transition-all hover:scale-105 shadow-xl shadow-amber-500/20"
                >
                  Shop Now →
                </Link>
                <Link
                  href="/products"
                  className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-medium rounded-xl text-sm transition-all"
                >
                  Browse All
                </Link>
              </motion.div>
            </div>

            {/* Right — image */}
            <motion.div
              key={`img-${hero.id}`}
              initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
              animate={{ opacity: 1, scale: 1,    rotate: 0  }}
              transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
              className="hidden lg:flex items-center justify-center"
            >
              <div className="relative w-72 h-72 rounded-3xl overflow-hidden bg-zinc-800/50 border border-zinc-700">
                {hero.image && !imgErrors[current] ? (
                  <Image
                    src={hero.image}
                    alt={hero.title}
                    fill
                    className="object-cover"
                    priority
                    onError={() => setImgErrors((p) => ({ ...p, [current]: true }))}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-24 h-24 text-zinc-600" />
                  </div>
                )}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-4 right-4 bg-amber-500 text-zinc-900 font-black text-xs px-4 py-2 rounded-2xl shadow-xl"
                >
                  {hero.type}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-800/70 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 rounded-full flex items-center justify-center text-zinc-300 transition-all hover:scale-110">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {data.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i, i > current ? 1 : -1)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-amber-500" : "w-2 bg-zinc-600 hover:bg-zinc-500"
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      {!paused && (
        <motion.div
          key={current}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5, ease: "linear" }}
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 origin-left"
        />
      )}
    </section>
  );
}