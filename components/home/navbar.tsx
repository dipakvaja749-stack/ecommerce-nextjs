// // // "use client";

// // // import { useState, useEffect, useRef, useCallback } from "react";
// // // import Link from "next/link";
// // // import { motion, AnimatePresence } from "framer-motion";
// // // import {
// // //   Search, ShoppingCart, Heart, User, Menu, X,
// // //   ChevronDown, Bell, Zap, Truck, Phone,
// // // } from "lucide-react";

// // // const CATEGORIES = [
// // //   { name: "Electronics",    href: "/electronics",    sub: ["Smartphones", "Laptops", "Tablets", "Cameras", "Audio", "Wearables"] },
// // //   { name: "Fashion",        href: "/fashion",        sub: ["Men", "Women", "Kids", "Footwear", "Accessories", "Watches"] },
// // //   { name: "Home & Living",  href: "/home-living",    sub: ["Furniture", "Decor", "Kitchen", "Bedding", "Lighting", "Garden"] },
// // //   { name: "Beauty",         href: "/beauty",         sub: ["Skincare", "Makeup", "Haircare", "Fragrances", "Wellness"] },
// // //   { name: "Sports",         href: "/sports",         sub: ["Fitness", "Outdoor", "Team Sports", "Cycling", "Swimming"] },
// // //   { name: "Books",          href: "/books",          sub: ["Fiction", "Non-Fiction", "Children", "Textbooks", "Comics"] },
// // // ];

// // // const SUGGESTIONS = [
// // //   "iPhone 15 Pro", "Nike Air Max", "MacBook Pro", "Samsung 65\" TV",
// // //   "boAt Earbuds", "Levi's Jeans", "Instant Pot", "Kindle Paperwhite",
// // // ];

// // // export function Navbar() {
// // //   const [scrolled,      setScrolled]      = useState(false);
// // //   const [mobileOpen,    setMobileOpen]    = useState(false);
// // //   const [searchFocused, setSearchFocused] = useState(false);
// // //   const [searchQuery,   setSearchQuery]   = useState("");
// // //   const [megaMenu,      setMegaMenu]      = useState<string | null>(null);
// // //   const searchRef = useRef<HTMLInputElement>(null);

// // //   const filtered = SUGGESTIONS.filter((s) =>
// // //     searchQuery.length > 0 && s.toLowerCase().includes(searchQuery.toLowerCase())
// // //   );

// // //   useEffect(() => {
// // //     const onScroll = () => setScrolled(window.scrollY > 10);
// // //     window.addEventListener("scroll", onScroll);
// // //     return () => window.removeEventListener("scroll", onScroll);
// // //   }, []);

// // //   useEffect(() => {
// // //     const onKey = (e: KeyboardEvent) => {
// // //       if ((e.metaKey || e.ctrlKey) && e.key === "k") {
// // //         e.preventDefault();
// // //         searchRef.current?.focus();
// // //         setSearchFocused(true);
// // //       }
// // //       if (e.key === "Escape") {
// // //         setSearchFocused(false);
// // //         setMegaMenu(null);
// // //         setMobileOpen(false);
// // //       }
// // //     };
// // //     window.addEventListener("keydown", onKey);
// // //     return () => window.removeEventListener("keydown", onKey);
// // //   }, []);

// // //   return (
// // //     <>
// // //       {/* Announcement bar */}
// // //       <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-white text-xs py-2 text-center font-medium">
// // //         🎉 FREE SHIPPING on orders ₹999+ &nbsp;|&nbsp; Use{" "}
// // //         <span className="text-amber-400 font-bold">AURUM10</span> for 10% off
// // //         &nbsp;|&nbsp;
// // //         <span className="text-amber-400 cursor-pointer hover:underline">View Offers →</span>
// // //       </div>

// // //       <header
// // //         className={`fixed top-[33px] left-0 right-0 z-50 transition-all duration-300 ${
// // //           scrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-white"
// // //         }`}
// // //       >
// // //         {/* Main navbar row */}
// // //         <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
// // //           {/* Logo */}
// // //           <Link href="/" className="flex items-center gap-2 shrink-0">
// // //             <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-200">
// // //               <span className="text-white font-black text-base leading-none">A</span>
// // //             </div>
// // //             <span className="font-black text-xl tracking-tight text-zinc-900 hidden sm:block">Aurum</span>
// // //           </Link>

// // //           {/* Search */}
// // //           <div className="flex-1 max-w-2xl relative">
// // //             <div className="relative group">
// // //               <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
// // //               <input
// // //                 ref={searchRef}
// // //                 type="text"
// // //                 value={searchQuery}
// // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // //                 onFocus={() => setSearchFocused(true)}
// // //                 onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
// // //                 placeholder="Search products, brands, categories…"
// // //                 className="w-full h-11 pl-10 pr-12 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white focus:border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-50 text-sm text-zinc-800 placeholder:text-zinc-400 transition-all"
// // //               />
// // //               <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
// // //                 {searchQuery ? (
// // //                   <button onClick={() => setSearchQuery("")}>
// // //                     <X className="w-4 h-4 text-zinc-400 hover:text-zinc-600" />
// // //                   </button>
// // //                 ) : (
// // //                   <kbd className="hidden md:block text-[10px] text-zinc-400 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200 font-mono">
// // //                     ⌘K
// // //                   </kbd>
// // //                 )}
// // //               </div>
// // //             </div>

// // //             {/* Search suggestions */}
// // //             <AnimatePresence>
// // //               {searchFocused && (
// // //                 <motion.div
// // //                   initial={{ opacity: 0, y: 8, scale: 0.98 }}
// // //                   animate={{ opacity: 1, y: 0, scale: 1 }}
// // //                   exit={{ opacity: 0, y: 8 }}
// // //                   transition={{ duration: 0.15 }}
// // //                   className="absolute top-full mt-2 w-full bg-white border border-zinc-100 rounded-2xl shadow-2xl overflow-hidden z-50"
// // //                 >
// // //                   {filtered.length > 0 ? (
// // //                     <div className="p-2">
// // //                       <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest px-3 py-1.5">
// // //                         Suggestions
// // //                       </p>
// // //                       {filtered.map((s) => (
// // //                         <button
// // //                           key={s}
// // //                           onClick={() => { setSearchQuery(s); setSearchFocused(false); }}
// // //                           className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl hover:bg-zinc-50 text-sm text-zinc-700 transition-colors"
// // //                         >
// // //                           <Search className="w-3.5 h-3.5 text-zinc-400" />
// // //                           {s}
// // //                         </button>
// // //                       ))}
// // //                     </div>
// // //                   ) : (
// // //                     <div className="p-3">
// // //                       <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest px-2 py-1">
// // //                         Popular Searches
// // //                       </p>
// // //                       <div className="flex flex-wrap gap-2 p-2">
// // //                         {SUGGESTIONS.slice(0, 6).map((s) => (
// // //                           <button
// // //                             key={s}
// // //                             onClick={() => { setSearchQuery(s); setSearchFocused(false); }}
// // //                             className="px-3 py-1.5 bg-zinc-50 hover:bg-amber-50 hover:text-amber-700 border border-zinc-100 hover:border-amber-200 rounded-full text-xs text-zinc-600 transition-all"
// // //                           >
// // //                             {s}
// // //                           </button>
// // //                         ))}
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                 </motion.div>
// // //               )}
// // //             </AnimatePresence>
// // //           </div>

// // //           {/* Right actions */}
// // //           <div className="flex items-center gap-0.5 shrink-0">
// // //             {/* Wishlist */}
// // //             <Link href="/wishlist" className="relative p-2.5 rounded-xl hover:bg-zinc-50 text-zinc-600 hover:text-red-500 transition-all hidden sm:flex">
// // //               <Heart className="w-5 h-5" />
// // //               <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
// // //             </Link>

// // //             {/* Cart */}
// // //             <Link href="/cart" className="relative p-2.5 rounded-xl hover:bg-zinc-50 text-zinc-600 hover:text-amber-600 transition-all flex">
// // //               <ShoppingCart className="w-5 h-5" />
// // //               <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-amber-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">5</span>
// // //             </Link>

// // //             {/* Auth */}
// // //             <div className="hidden sm:flex items-center gap-2 ml-1">
// // //               <Link href="/login" className="px-4 py-2 text-sm font-semibold text-zinc-700 hover:text-amber-600 rounded-xl hover:bg-amber-50 transition-all">
// // //                 Login
// // //               </Link>
// // //               <Link href="/register" className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-amber-200 hover:shadow-amber-300 hover:scale-105">
// // //                 Register
// // //               </Link>
// // //             </div>

// // //             {/* Mobile menu */}
// // //             <button onClick={() => setMobileOpen(true)} className="md:hidden p-2.5 rounded-xl hover:bg-zinc-50 text-zinc-600 transition-all ml-1">
// // //               <Menu className="w-5 h-5" />
// // //             </button>
// // //           </div>
// // //         </nav>

// // //         {/* Category nav bar */}
// // //         <div className="border-t border-zinc-100 hidden md:block">
// // //           <div className="max-w-7xl mx-auto px-6 h-10 flex items-center gap-6">
// // //             {CATEGORIES.map((cat) => (
// // //               <div
// // //                 key={cat.name}
// // //                 className="relative"
// // //                 onMouseEnter={() => setMegaMenu(cat.name)}
// // //                 onMouseLeave={() => setMegaMenu(null)}
// // //               >
// // //                 <button className="flex items-center gap-1 text-sm text-zinc-600 hover:text-amber-600 font-medium transition-colors whitespace-nowrap h-10">
// // //                   {cat.name}
// // //                   <ChevronDown className="w-3 h-3" />
// // //                 </button>

// // //                 {/* Mega menu */}
// // //                 <AnimatePresence>
// // //                   {megaMenu === cat.name && (
// // //                     <motion.div
// // //                       initial={{ opacity: 0, y: 8 }}
// // //                       animate={{ opacity: 1, y: 0 }}
// // //                       exit={{ opacity: 0, y: 8 }}
// // //                       transition={{ duration: 0.15 }}
// // //                       className="absolute top-full left-0 mt-0 w-56 bg-white border border-zinc-100 rounded-2xl shadow-2xl p-3 z-50"
// // //                     >
// // //                       {cat.sub.map((s) => (
// // //                         <Link key={s} href={`${cat.href}/${s.toLowerCase().replace(/\s+/g, "-")}`}
// // //                           className="block px-3 py-2 text-sm text-zinc-600 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all">
// // //                           {s}
// // //                         </Link>
// // //                       ))}
// // //                     </motion.div>
// // //                   )}
// // //                 </AnimatePresence>
// // //               </div>
// // //             ))}
// // //             <div className="h-4 w-px bg-zinc-200 mx-1" />
// // //             <Link href="/sale" className="text-sm text-red-500 font-bold flex items-center gap-1 hover:text-red-600 transition-colors">
// // //               <Zap className="w-3.5 h-3.5" /> Flash Sale
// // //             </Link>
// // //             <Link href="/new-arrivals" className="text-sm text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
// // //               New Arrivals
// // //             </Link>
// // //           </div>
// // //         </div>
// // //       </header>

// // //       {/* Mobile drawer */}
// // //       <AnimatePresence>
// // //         {mobileOpen && (
// // //           <>
// // //             <motion.div
// // //               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
// // //               onClick={() => setMobileOpen(false)}
// // //               className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
// // //             />
// // //             <motion.div
// // //               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
// // //               transition={{ type: "spring", damping: 28, stiffness: 250 }}
// // //               className="fixed left-0 top-0 bottom-0 w-80 z-[70] bg-white shadow-2xl flex flex-col"
// // //             >
// // //               <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
// // //                 <div className="flex items-center gap-2">
// // //                   <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
// // //                     <span className="text-white font-black text-sm">A</span>
// // //                   </div>
// // //                   <span className="font-black text-lg text-zinc-900">Aurum</span>
// // //                 </div>
// // //                 <button onClick={() => setMobileOpen(false)} className="p-2 rounded-xl hover:bg-zinc-100 transition-colors">
// // //                   <X className="w-5 h-5 text-zinc-500" />
// // //                 </button>
// // //               </div>

// // //               <div className="p-3 border-b border-zinc-100">
// // //                 <div className="relative">
// // //                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
// // //                   <input type="text" placeholder="Search…" className="w-full pl-9 pr-3 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-400" />
// // //                 </div>
// // //               </div>

// // //               <div className="flex-1 overflow-y-auto p-3">
// // //                 <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest px-3 py-2">Categories</p>
// // //                 {CATEGORIES.map((cat) => (
// // //                   <Link key={cat.name} href={cat.href} onClick={() => setMobileOpen(false)}
// // //                     className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-zinc-50 text-zinc-700 font-medium text-sm transition-colors">
// // //                     {cat.name}
// // //                     <ChevronDown className="w-4 h-4 text-zinc-400 -rotate-90" />
// // //                   </Link>
// // //                 ))}
// // //                 <div className="mt-3 p-3 bg-red-50 rounded-2xl border border-red-100">
// // //                   <Link href="/sale" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-red-600 font-bold text-sm">
// // //                     <Zap className="w-4 h-4" /> Flash Sale — Up to 70% Off
// // //                   </Link>
// // //                 </div>
// // //               </div>

// // //               <div className="p-4 border-t border-zinc-100 flex flex-col gap-2">
// // //                 <Link href="/login" onClick={() => setMobileOpen(false)}
// // //                   className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl text-center text-sm transition-all">
// // //                   Login to Your Account
// // //                 </Link>
// // //                 <Link href="/register" onClick={() => setMobileOpen(false)}
// // //                   className="w-full py-3 border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-semibold rounded-xl text-center text-sm transition-all">
// // //                   Create Account
// // //                 </Link>
// // //                 <div className="flex gap-3 mt-1">
// // //                   <Link href="/wishlist" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-zinc-50 rounded-xl text-sm text-zinc-600 font-medium">
// // //                     <Heart className="w-4 h-4 text-red-500" /> Wishlist
// // //                   </Link>
// // //                   <Link href="/cart" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-zinc-50 rounded-xl text-sm text-zinc-600 font-medium">
// // //                     <ShoppingCart className="w-4 h-4 text-amber-500" /> Cart (5)
// // //                   </Link>
// // //                 </div>
// // //               </div>
// // //             </motion.div>
// // //           </>
// // //         )}
// // //       </AnimatePresence>
// // //     </>
// // //   );
// // // }

// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Search, ShoppingCart, Heart, Menu, X,
//   ChevronDown, User, LogOut, Package, Zap,
// } from "lucide-react";
// import { useCategories } from "@/lib/hooks";
// import { useAuth } from "@/lib/hooks";
// import { useDebounce } from "@/lib/hooks";
// import { productApi, type Product } from "@/lib/services";

// export function Navbar() {
//   const { categories }               = useCategories();
//   const { user, isLoggedIn, logout } = useAuth();
//   const [scrolled,      setScrolled] = useState(false);
//   const [mobileOpen,    setMobile]   = useState(false);
//   const [search,        setSearch]   = useState("");
//   const [suggestions,   setSuggestions] = useState<Product[]>([]);
//   const [searchFocused, setFocused]  = useState(false);
//   const [megaMenu,      setMega]     = useState<string | null>(null);
//   const [userMenu,      setUserMenu] = useState(false);
//   const [cartCount,     setCartCount]= useState(0);
//   const debounced = useDebounce(search, 350);
//   const searchRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Load cart badge count
//   useEffect(() => {
//     if (!isLoggedIn) return;
//     import("@/lib/services").then(({ cartApi }) =>
//       cartApi.get().then((r) => setCartCount(r.cart?.length ?? 0)).catch(() => {})
//     );
//   }, [isLoggedIn]);

//   // Live search suggestions
//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     if (!debounced.trim()) { setSuggestions([]); return; }
//     productApi.getAll({ search: debounced, limit: 5 })
//       .then((r) => setSuggestions(r.products ?? []))
//       .catch(() => setSuggestions([]));
//   }, [debounced]);

//   useEffect(() => {
//     const h = (e: KeyboardEvent) => {
//       if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); searchRef.current?.focus(); }
//       if (e.key === "Escape") { setFocused(false); setMega(null); }
//     };
//     window.addEventListener("keydown", h);
//     return () => window.removeEventListener("keydown", h);
//   }, []);

//   return (
//     <>
//       {/* Announcement */}
//       <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-950 text-zinc-300 text-xs py-2 text-center border-b border-zinc-800">
//         🎉 FREE SHIPPING on ₹999+ &nbsp;·&nbsp;
//         <span className="text-amber-400 font-bold">AURUM10</span> — 10% off first order
//       </div>

//       <header className={`fixed top-[33px] left-0 right-0 z-50 transition-all duration-300 border-b ${
//         scrolled ? "bg-zinc-900/95 backdrop-blur-md border-zinc-800 shadow-xl" : "bg-zinc-900 border-zinc-800"
//       }`}>
//         {/* Main row */}
//         <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-2 shrink-0">
//             <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30">
//               <span className="text-zinc-900 font-black text-base">A</span>
//             </div>
//             <span className="font-black text-xl text-white hidden sm:block">Aurum</span>
//           </Link>

//           {/* Search */}
//           <div className="flex-1 max-w-2xl relative">
//             <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
//             <input
//               ref={searchRef}
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               onFocus={() => setFocused(true)}
//               onBlur={() => setTimeout(() => setFocused(false), 200)}
//               placeholder="Search products, brands…"
//               className="w-full h-11 pl-10 pr-12 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-amber-500/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm text-zinc-100 placeholder:text-zinc-500 transition-all"
//             />
//             <div className="absolute right-3 top-1/2 -translate-y-1/2">
//               {search ? (
//                 <button onClick={() => setSearch("")}><X className="w-4 h-4 text-zinc-500 hover:text-zinc-300" /></button>
//               ) : (
//                 <kbd className="hidden md:block text-[10px] text-zinc-600 bg-zinc-700 px-1.5 py-0.5 rounded font-mono">⌘K</kbd>
//               )}
//             </div>

//             {/* Suggestions dropdown */}
//             <AnimatePresence>
//               {searchFocused && (search.length > 0) && (
//                 <motion.div
//                   initial={{ opacity: 0, y: 8 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 8 }}
//                   className="absolute top-full mt-2 w-full bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden z-50"
//                 >
//                   {suggestions.length > 0 ? (
//                     <div className="p-2">
//                       {suggestions.map((p) => (
//                         <Link
//                           key={p.id}
//                           href={`/products/${p.slug}`}
//                           onClick={() => { setFocused(false); setSearch(""); }}
//                           className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-800 transition-colors"
//                         >
//                           <Search className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
//                           <div className="min-w-0">
//                             <p className="text-sm text-zinc-200 font-medium truncate">{p.name}</p>
//                             <p className="text-xs text-zinc-500">₹{Number(p.price).toLocaleString("en-IN")}</p>
//                           </div>
//                         </Link>
//                       ))}
//                       <Link
//                         href={`/products?search=${search}`}
//                         className="flex items-center justify-center gap-1 py-2.5 text-xs text-amber-400 font-semibold hover:text-amber-300 transition-colors"
//                       >
//                         See all results for {search} →
//                       </Link>
//                     </div>
//                   ) : (
//                     <div className="p-6 text-center text-sm text-zinc-500">
//                       No results for {search}
//                     </div>
//                   )}
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Right actions */}
//           <div className="flex items-center gap-1 shrink-0">
//             {isLoggedIn ? (
//               <div className="relative hidden sm:block">
//                 <button
//                   onClick={() => setUserMenu((v) => !v)}
//                   className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-all text-sm text-zinc-200"
//                 >
//                   <User className="w-4 h-4" />
//                   <span className="max-w-[80px] truncate">{user?.name?.split(" ")[0]}</span>
//                   <ChevronDown className="w-3 h-3" />
//                 </button>
//                 <AnimatePresence>
//                   {userMenu && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 8 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 8 }}
//                       className="absolute right-0 top-full mt-2 w-52 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl p-2 z-50"
//                     >
//                       <div className="px-3 py-2 border-b border-zinc-800 mb-1">
//                         <p className="text-sm font-bold text-zinc-100">{user?.name}</p>
//                         <p className="text-xs text-zinc-500">{user?.email}</p>
//                       </div>
//                       {[
//                         { href: "/orders",   icon: Package, label: "My Orders"  },
//                         { href: "/wishlist", icon: Heart,   label: "Wishlist"   },
//                         { href: "/profile",  icon: User,    label: "Profile"    },
//                       ].map(({ href, icon: Icon, label }) => (
//                         <Link key={href} href={href} onClick={() => setUserMenu(false)}
//                           className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-zinc-800 text-sm text-zinc-300 hover:text-zinc-100 transition-colors">
//                           <Icon className="w-4 h-4" /> {label}
//                         </Link>
//                       ))}
//                       <button
//                         onClick={() => { setUserMenu(false); logout(); }}
//                         className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-sm text-red-400 hover:text-red-300 transition-colors mt-1 border-t border-zinc-800"
//                       >
//                         <LogOut className="w-4 h-4" /> Logout
//                       </button>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             ) : (
//               <div className="hidden sm:flex items-center gap-2">
//                 <Link href="/login"
//                   className="px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-amber-400 rounded-xl hover:bg-zinc-800 transition-all">
//                   Login
//                 </Link>
//                 <Link href="/register"
//                   className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-900 text-sm font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20">
//                   Register
//                 </Link>
//               </div>
//             )}

//             <Link href="/wishlist" className="relative p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-all hidden sm:flex">
//               <Heart className="w-5 h-5" />
//             </Link>

//             <Link href="/cart" className="relative p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 transition-all flex">
//               <ShoppingCart className="w-5 h-5" />
//               {cartCount > 0 && (
//                 <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-zinc-900 text-[9px] font-black rounded-full flex items-center justify-center">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>

//             <button onClick={() => setMobile(true)} className="md:hidden p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 transition-all">
//               <Menu className="w-5 h-5" />
//             </button>
//           </div>
//         </nav>

//         {/* Category nav */}
//         <div className="border-t border-zinc-800 hidden md:block">
//           <div className="max-w-7xl mx-auto px-6 h-10 flex items-center gap-1 overflow-x-auto scrollbar-hide">
//             <Link href="/products" className="text-xs font-semibold text-zinc-400 hover:text-amber-400 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-all whitespace-nowrap">
//               All Products
//             </Link>
//             {categories.slice(0, 8).map((cat) => (
//               <div key={cat.id} className="relative" onMouseEnter={() => setMega(cat.id)} onMouseLeave={() => setMega(null)}>
//                 <Link href={`/products?category=${cat.id}`}
//                   className="text-xs font-semibold text-zinc-400 hover:text-amber-400 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-all flex items-center gap-1 whitespace-nowrap">
//                   {cat.name}
//                 </Link>
//               </div>
//             ))}
//             <div className="h-4 w-px bg-zinc-700 mx-1" />
//             <Link href="/products?sort=latest" className="text-xs text-amber-400 font-bold flex items-center gap-1 px-3 py-1.5 hover:bg-zinc-800 rounded-lg transition-all whitespace-nowrap">
//               <Zap className="w-3 h-3" /> Flash Sale
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* Mobile drawer */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <>
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               onClick={() => setMobile(false)} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
//             <motion.div
//               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
//               transition={{ type: "spring", damping: 28, stiffness: 250 }}
//               className="fixed left-0 top-0 bottom-0 w-80 z-[70] bg-zinc-900 border-r border-zinc-800 flex flex-col"
//             >
//               <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
//                 <div className="flex items-center gap-2">
//                   <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
//                     <span className="text-zinc-900 font-black text-sm">A</span>
//                   </div>
//                   <span className="font-black text-lg text-white">Aurum</span>
//                 </div>
//                 <button onClick={() => setMobile(false)} className="p-2 rounded-xl hover:bg-zinc-800 transition-colors">
//                   <X className="w-5 h-5 text-zinc-400" />
//                 </button>
//               </div>

//               <div className="flex-1 overflow-y-auto p-3">
//                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-3 py-2 mt-2">Categories</p>
//                 {categories.map((cat) => (
//                   <Link key={cat.id} href={`/products?category=${cat.id}`} onClick={() => setMobile(false)}
//                     className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-zinc-300 font-medium text-sm transition-colors">
//                     {cat.name}
//                     {cat._count && <span className="text-xs text-zinc-600">{cat._count.products}</span>}
//                   </Link>
//                 ))}
//               </div>

//               <div className="p-4 border-t border-zinc-800 flex flex-col gap-2">
//                 {isLoggedIn ? (
//                   <>
//                     <div className="px-3 py-2 bg-zinc-800 rounded-xl mb-1">
//                       <p className="text-sm font-bold text-zinc-100">{user?.name}</p>
//                       <p className="text-xs text-zinc-500">{user?.email}</p>
//                     </div>
//                     <Link href="/orders" onClick={() => setMobile(false)} className="py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-zinc-300 text-sm flex items-center gap-2">
//                       <Package className="w-4 h-4" /> My Orders
//                     </Link>
//                     <button onClick={logout} className="py-2.5 px-3 rounded-xl bg-red-500/10 text-red-400 text-sm flex items-center gap-2">
//                       <LogOut className="w-4 h-4" /> Logout
//                     </button>
//                   </>
//                 ) : (
//                   <>
//                     <Link href="/login" onClick={() => setMobile(false)} className="py-3 bg-amber-500 text-zinc-900 font-bold rounded-xl text-center text-sm">Login</Link>
//                     <Link href="/register" onClick={() => setMobile(false)} className="py-3 border border-zinc-700 text-zinc-300 font-semibold rounded-xl text-center text-sm">Register</Link>
//                   </>
//                 )}
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }


"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, ShoppingCart, Heart, Menu, X,
  ChevronDown, User, LogOut, Package, Zap,
  Settings,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useCategories } from "@/lib/hooks";
import { useDebounce } from "@/lib/hooks";
import { productApi, type Product } from "@/lib/services";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";

export function Navbar() {
  const { data: session, status } = useSession();

  const isLoggedIn  = status === "authenticated";
  const isLoading   = status === "loading";
  const user        = session?.user;

  const { categories }               = useCategories();
  const [scrolled,      setScrolled] = useState(false);
  const [mobileOpen,    setMobile]   = useState(false);
  const [search,        setSearch]   = useState("");
  const [suggestions,   setSuggestions] = useState<Product[]>([]);
  const [searchFocused, setFocused]  = useState(false);
  const [userMenu,      setUserMenu] = useState(false);
  const debounced = useDebounce(search, 350);
  const searchRef = useRef<HTMLInputElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const dispatch     = useAppDispatch();
const cartCount    = useAppSelector((s) => s.cart.count);
const wishlistCount = useAppSelector((s) => s.wishlist.count);

  // ── Scroll shadow ──────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Close user menu on outside click ──────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Cart badge count ───────────────────────────────────────────────────────
// component ની અંદર — replace existing cartCount state:


  // ── Live search suggestions ────────────────────────────────────────────────
  useEffect(() => {
    if (!debounced.trim()) { setSuggestions([]); return; }
    productApi
      .getAll({ search: debounced, limit: 5 })
      .then((r) => setSuggestions(r.products ?? []))
      .catch(() => setSuggestions([]));
  }, [debounced]);

  // ── Keyboard shortcuts ─────────────────────────────────────────────────────
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        setFocused(false);
        setUserMenu(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  // ── Get user initials for avatar ───────────────────────────────────────────
  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  // ── Handle logout ──────────────────────────────────────────────────────────
  const handleLogout = async () => {
    setUserMenu(false);
    setMobile(false);
    await signOut({ callbackUrl: "/" });
  };

  return (
    <>
      {/* ── Announcement bar ────────────────────────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-950 text-zinc-300 text-xs py-2 text-center border-b border-zinc-800">
        🎉 FREE SHIPPING on ₹999+ &nbsp;·&nbsp;
        <span className="text-amber-400 font-bold">AURUM10</span> — 10% off first order
      </div>

      {/* ── Main Header ─────────────────────────────────────────────────── */}
      <header
        className={`fixed top-[33px] left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-zinc-900/95 backdrop-blur-md border-zinc-800 shadow-xl"
            : "bg-zinc-900 border-zinc-800"
        }`}
      >
        {/* ── Main nav row ──────────────────────────────────────────────── */}
        <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/30">
              <span className="text-zinc-900 font-black text-base">A</span>
            </div>
            <span className="font-black text-xl text-white hidden sm:block">Aurum</span>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder="Search products, brands…"
              className="w-full h-11 pl-10 pr-12 rounded-xl bg-zinc-800 border border-zinc-700 focus:border-amber-500/60 focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-sm text-zinc-100 placeholder:text-zinc-500 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {search ? (
                <button onClick={() => setSearch("")}>
                  <X className="w-4 h-4 text-zinc-500 hover:text-zinc-300" />
                </button>
              ) : (
                <kbd className="hidden md:block text-[10px] text-zinc-600 bg-zinc-700 px-1.5 py-0.5 rounded font-mono">
                  ⌘K
                </kbd>
              )}
            </div>

            {/* Search dropdown */}
            <AnimatePresence>
              {searchFocused && search.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full mt-2 w-full bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden z-50"
                >
                  {suggestions.length > 0 ? (
                    <div className="p-2">
                      <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest px-3 py-1.5">
                        Suggestions
                      </p>
                      {suggestions.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={() => { setFocused(false); setSearch(""); }}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-zinc-800 transition-colors"
                        >
                          <Search className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm text-zinc-200 font-medium truncate">{p.name}</p>
                            <p className="text-xs text-amber-400 font-mono">
                              ₹{Number(p.price).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </Link>
                      ))}
                      <Link
                        href={`/products?search=${encodeURIComponent(search)}`}
                        onClick={() => { setFocused(false); setSearch(""); }}
                        className="flex items-center justify-center gap-1 py-2.5 text-xs text-amber-400 font-semibold hover:text-amber-300 transition-colors border-t border-zinc-800 mt-1"
                      >
                        See all results for {search} →
                      </Link>
                    </div>
                  ) : (
                    <div className="p-6 text-center">
                      <Search className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
                      <p className="text-sm text-zinc-500">No results for {search}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Right Actions ──────────────────────────────────────────── */}
          <div className="flex items-center gap-1 shrink-0">

            {/* ── User section ──────────────────────────────────────────── */}
            {isLoading ? (
              /* Loading skeleton */
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-xl animate-pulse">
                <div className="w-6 h-6 bg-zinc-700 rounded-full" />
                <div className="w-16 h-3 bg-zinc-700 rounded" />
              </div>
            ) : isLoggedIn ? (
              /* Logged-in user menu */
              <div ref={userMenuRef} className="relative hidden sm:block">
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 transition-all text-sm text-zinc-200 group"
                >
                  {/* Avatar circle with initials */}
                  <div className="w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
                    {user?.image ? (
                      <img
                        src={user.image}
                        alt={user.name ?? "User"}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-zinc-900 font-black text-[11px] leading-none">
                        {getInitials(user?.name)}
                      </span>
                    )}
                  </div>

                  {/* Name */}
                  <span className="max-w-[100px] truncate font-semibold text-zinc-100">
                    {user?.name?.split(" ")[0] ?? "Account"}
                  </span>

                  <ChevronDown
                    className={`w-3.5 h-3.5 text-zinc-500 transition-transform duration-200 ${
                      userMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                  {userMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0,  scale: 1    }}
                      exit={{   opacity: 0, y: 8, scale: 0.97  }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-60 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden z-50"
                    >
                      {/* User info header */}
                      <div className="px-4 py-3.5 border-b border-zinc-800 flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
                          {user?.image ? (
                            <img
                              src={user.image}
                              alt={user.name ?? "User"}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-zinc-900 font-black text-sm">
                              {getInitials(user?.name)}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-zinc-100 truncate">{user?.name}</p>
                          <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
                        </div>
                      </div>

                      {/* Menu items */}
                      <div className="p-1.5">
                        {[
                          { href: "/orders",   icon: Package,  label: "My Orders"   },
                          { href: "/wishlist", icon: Heart,    label: "Wishlist"    },
                          { href: "/profile",  icon: User,     label: "Profile"     },
                          { href: "/settings", icon: Settings, label: "Settings"    },
                        ].map(({ href, icon: Icon, label }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setUserMenu(false)}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-zinc-800 text-sm text-zinc-300 hover:text-zinc-100 transition-all group/item"
                          >
                            <Icon className="w-4 h-4 text-zinc-500 group-hover/item:text-amber-400 transition-colors" />
                            {label}
                          </Link>
                        ))}
                      </div>

                      {/* Logout */}
                      <div className="p-1.5 border-t border-zinc-800">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-red-500/10 text-sm text-red-400 hover:text-red-300 transition-all group/logout"
                        >
                          <LogOut className="w-4 h-4 group-hover/logout:translate-x-0.5 transition-transform" />
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Guest — Login / Register buttons */
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-zinc-300 hover:text-amber-400 rounded-xl hover:bg-zinc-800 transition-all"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-900 text-sm font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20 hover:scale-105"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Wishlist icon */}
            {/* <Link
              href="/wishlist"
              className="relative p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-all hidden sm:flex"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link> */}
            <Link
  href="/wishlist"
  className="relative p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-red-400 transition-all hidden sm:flex"
>
  <Heart className="w-5 h-5" />
  <AnimatePresence>
    {wishlistCount > 0 && (
      <motion.span
        key={wishlistCount}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center shadow-md"
      >
        {wishlistCount > 9 ? "9+" : wishlistCount}
      </motion.span>
    )}
  </AnimatePresence>
</Link>

            {/* Cart icon */}
            <Link
              href="/cart"
              className="relative p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 transition-all flex"
              title="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-zinc-900 text-[9px] font-black rounded-full flex items-center justify-center shadow-md"
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobile(true)}
              className="md:hidden p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>

        {/* ── Category nav bar ────────────────────────────────────────── */}
        <div className="border-t border-zinc-800 hidden md:block">
          <div className="max-w-7xl mx-auto px-6 h-10 flex items-center gap-1 overflow-x-auto scrollbar-hide">
            <Link
              href="/products"
              className="text-xs font-semibold text-zinc-400 hover:text-amber-400 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-all whitespace-nowrap"
            >
              All Products
            </Link>

            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="text-xs font-semibold text-zinc-400 hover:text-amber-400 px-3 py-1.5 rounded-lg hover:bg-zinc-800 transition-all whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}

            <div className="h-4 w-px bg-zinc-700 mx-1 shrink-0" />

            <Link
              href="/products?sort=latest"
              className="text-xs text-amber-400 font-bold flex items-center gap-1 px-3 py-1.5 hover:bg-zinc-800 rounded-lg transition-all whitespace-nowrap"
            >
              <Zap className="w-3 h-3" /> Flash Sale
            </Link>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobile(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="fixed left-0 top-0 bottom-0 w-80 z-[70] bg-zinc-900 border-r border-zinc-800 flex flex-col"
            >
              {/* Drawer header */}
              <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setMobile(false)}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 bg-amber-500 rounded-lg flex items-center justify-center">
                    <span className="text-zinc-900 font-black text-sm">A</span>
                  </div>
                  <span className="font-black text-lg text-white">Aurum</span>
                </Link>
                <button
                  onClick={() => setMobile(false)}
                  className="p-2 rounded-xl hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>

              {/* Mobile search */}
              <div className="p-3 border-b border-zinc-800">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search products…"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
              </div>

              {/* Categories list */}
              <div className="flex-1 overflow-y-auto p-3">
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest px-3 py-2 mt-1">
                  Categories
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products?category=${cat.id}`}
                    onClick={() => setMobile(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-zinc-300 font-medium text-sm transition-colors"
                  >
                    {cat.name}
                    {cat._count && (
                      <span className="text-xs text-zinc-600 bg-zinc-800 px-1.5 py-0.5 rounded-md">
                        {cat._count.products}
                      </span>
                    )}
                  </Link>
                ))}

                <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                  <Link
                    href="/products?sort=latest"
                    onClick={() => setMobile(false)}
                    className="flex items-center gap-2 text-amber-400 font-bold text-sm"
                  >
                    <Zap className="w-4 h-4" /> Flash Sale — Live Deals
                  </Link>
                </div>
              </div>

              {/* Mobile footer — user section */}
              <div className="p-4 border-t border-zinc-800 flex flex-col gap-2">
                {isLoading ? (
                  <div className="h-16 bg-zinc-800 rounded-xl animate-pulse" />
                ) : isLoggedIn ? (
                  <>
                    {/* User info card */}
                    <div className="flex items-center gap-3 px-3 py-3 bg-zinc-800 rounded-xl mb-1">
                      <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shrink-0">
                        {user?.image ? (
                          <img
                            src={user.image}
                            alt={user.name ?? ""}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-zinc-900 font-black text-sm">
                            {getInitials(user?.name)}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-zinc-100 truncate">{user?.name}</p>
                        <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
                      </div>
                    </div>

                    {/* Nav links */}
                    {[
                      { href: "/orders",   icon: Package, label: "My Orders" },
                      { href: "/wishlist", icon: Heart,   label: "Wishlist"  },
                      { href: "/profile",  icon: User,    label: "Profile"   },
                    ].map(({ href, icon: Icon, label }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setMobile(false)}
                        className="flex items-center gap-2.5 py-2.5 px-3 rounded-xl hover:bg-zinc-800 text-zinc-300 text-sm transition-colors"
                      >
                        <Icon className="w-4 h-4 text-zinc-500" /> {label}
                      </Link>
                    ))}

                    {/* Mobile logout */}
                    <button
                      onClick={handleLogout}
                      className="flex items-center justify-center gap-2 py-3 mt-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold rounded-xl text-sm transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobile(false)}
                      className="py-3 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold rounded-xl text-center text-sm transition-all"
                    >
                      Login to Account
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobile(false)}
                      className="py-3 border border-zinc-700 hover:border-zinc-600 text-zinc-300 font-semibold rounded-xl text-center text-sm transition-all"
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}