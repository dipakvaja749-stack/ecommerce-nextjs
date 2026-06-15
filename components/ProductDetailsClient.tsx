// // // "use client";

// // // import { useState } from "react";
// // // import { useRouter } from "next/navigation";
// // // import Image from "next/image";
// // // import Link from "next/link";

// // // // ── Type (repo include based) ──────────────────────
// // // interface Product {
// // //   id: string;
// // //   name: string;
// // //   slug: string;
// // //   description: string | null;
// // //   price: number;
// // //   mrp: number | null;
// // //   image: string | null;
// // //   images: string[];           // multiple images હોય તો
// // //   stock: number;
// // //   sku: string | null;
// // //   category: { id: string; name: string } | null;
// // //   brand:    { id: string; name: string } | null;
// // // }

// // // // ── Component ──────────────────────────────────────
// // // export default function ProductDetailsClient({
// // //   product,
// // // }: {
// // //   product: Product;
// // // }) {
// // //   const router = useRouter();
// // //   const [quantity, setQuantity]       = useState(1);
// // //   const [activeTab, setActiveTab]     = useState<"desc" | "spec" | "reviews">("desc");
// // //   const [activeImage, setActiveImage] = useState(0);
// // //   const [loading, setLoading]         = useState(false);

// // //   // ── Images array ──
// // //   const images =
// // //     product.images?.length > 0
// // //       ? product.images
// // //       : product.image
// // //       ? [product.image]
// // //       : [];

// // //   // ── Discount % ──
// // //   const discount =
// // //     product.mrp && product.mrp > product.price
// // //       ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
// // //       : null;

// // //   // ── Handlers ──
// // //   const handleAddToCart = () => {
// // //     const cart = JSON.parse(localStorage.getItem("cart") || "[]");
// // //     const existing = cart.find((i: any) => i.productId === product.id);
// // //     if (existing) {
// // //       existing.quantity += quantity;
// // //     } else {
// // //       cart.push({ productId: product.id, quantity });
// // //     }
// // //     localStorage.setItem("cart", JSON.stringify(cart));
// // //     router.push("/cart");
// // //   };

// // //   const handleBuyNow = () => {
// // //     setLoading(true);
// // //     localStorage.setItem(
// // //       "buyNow",
// // //       JSON.stringify({ productId: product.id, quantity })
// // //     );
// // //     router.push("/checkout");
// // //   };

// // //   const isOutOfStock = product.stock === 0;

// // //   // ── Render ──
// // //   return (
// // //     <div className="max-w-6xl mx-auto px-4 py-8">

// // //       {/* Breadcrumb */}
// // //       <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-6">
// // //         <Link href="/" className="hover:text-gray-600">Home</Link>
// // //         <span>/</span>
// // //         {product.category && (
// // //           <>
// // //             <Link
// // //               href={`/products?category=${product.category.id}`}
// // //               className="hover:text-gray-600"
// // //             >
// // //               {product.category.name}
// // //             </Link>
// // //             <span>/</span>
// // //           </>
// // //         )}
// // //         <span className="text-gray-800 truncate max-w-[200px]">{product.name}</span>
// // //       </nav>

// // //       {/* Main Grid */}
// // //       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

// // //         {/* ── Left: Images ── */}
// // //         <div>
// // //           {/* Main Image */}
// // //           <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
// // //             {images.length > 0 ? (
// // //               <Image
// // //                 src={images[activeImage]}
// // //                 alt={product.name}
// // //                 fill
// // //                 className="object-contain p-6"
// // //                 priority
// // //               />
// // //             ) : (
// // //               <div className="w-full h-full flex items-center justify-center text-gray-200">
// // //                 <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
// // //                   <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
// // //                   <polyline points="21 15 16 10 5 21"/>
// // //                 </svg>
// // //               </div>
// // //             )}

// // //             {/* Stock Badge */}
// // //             <div className="absolute top-3 left-3">
// // //               {isOutOfStock ? (
// // //                 <span className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-full font-medium border border-red-100">
// // //                   Out of stock
// // //                 </span>
// // //               ) : (
// // //                 <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium border border-green-100">
// // //                   ✓ In stock · {product.stock} left
// // //                 </span>
// // //               )}
// // //             </div>
// // //           </div>

// // //           {/* Thumbnails */}
// // //           {images.length > 1 && (
// // //             <div className="flex gap-2 mt-3">
// // //               {images.map((img, i) => (
// // //                 <button
// // //                   key={i}
// // //                   onClick={() => setActiveImage(i)}
// // //                   className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-colors ${
// // //                     activeImage === i
// // //                       ? "border-gray-900"
// // //                       : "border-transparent bg-gray-50 hover:border-gray-300"
// // //                   }`}
// // //                 >
// // //                   <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" />
// // //                 </button>
// // //               ))}
// // //             </div>
// // //           )}
// // //         </div>

// // //         {/* ── Right: Info ── */}
// // //         <div className="flex flex-col gap-5">

// // //           {/* Category + Brand */}
// // //           <div className="flex items-center gap-2 flex-wrap">
// // //             {product.category && (
// // //               <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
// // //                 {product.category.name}
// // //               </span>
// // //             )}
// // //             {product.brand && (
// // //               <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500 border border-gray-200">
// // //                 {product.brand.name}
// // //               </span>
// // //             )}
// // //           </div>

// // //           {/* Name */}
// // //           <div>
// // //             <h1 className="text-2xl font-semibold text-gray-900 leading-snug">
// // //               {product.name}
// // //             </h1>
// // //             <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
// // //               <span className="text-amber-400 text-base">★★★★☆</span>
// // //               <span>4.2 (128 reviews)</span>
// // //               {product.sku && (
// // //                 <span className="text-gray-300">· SKU: {product.sku}</span>
// // //               )}
// // //             </div>
// // //           </div>

// // //           {/* Price */}
// // //           <div className="border-t border-gray-100 pt-4">
// // //             <div className="flex items-baseline gap-3 flex-wrap">
// // //               <span className="text-3xl font-semibold text-gray-900">
// // //                 ₹{product.price.toLocaleString("en-IN")}
// // //               </span>
// // //               {product.mrp && product.mrp > product.price && (
// // //                 <span className="text-gray-400 line-through text-lg">
// // //                   ₹{product.mrp.toLocaleString("en-IN")}
// // //                 </span>
// // //               )}
// // //               {discount && (
// // //                 <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-0.5 rounded-full">
// // //                   {discount}% off
// // //                 </span>
// // //               )}
// // //             </div>
// // //             <p className="text-xs text-gray-400 mt-1">
// // //               Inclusive of all taxes · Free delivery
// // //             </p>
// // //           </div>

// // //           {/* Quantity */}
// // //           <div>
// // //             <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">
// // //               Quantity
// // //             </p>
// // //             <div className="flex items-center gap-3">
// // //               <button
// // //                 onClick={() => setQuantity((q) => Math.max(1, q - 1))}
// // //                 className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40"
// // //                 disabled={isOutOfStock}
// // //               >−</button>

// // //               <span className="text-base font-medium w-6 text-center text-gray-900">
// // //                 {quantity}
// // //               </span>

// // //               <button
// // //                 onClick={() =>
// // //                   setQuantity((q) => Math.min(product.stock, q + 1))
// // //                 }
// // //                 className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-lg text-gray-600 hover:bg-gray-50 disabled:opacity-40"
// // //                 disabled={isOutOfStock}
// // //               >+</button>

// // //               <span className="text-xs text-gray-400">
// // //                 {product.stock} items available
// // //               </span>
// // //             </div>
// // //           </div>

// // //           {/* CTA Buttons */}
// // //           <div className="flex gap-3">
// // //             <button
// // //               onClick={handleAddToCart}
// // //               disabled={isOutOfStock}
// // //               className="flex-1 py-3 border-2 border-gray-900 rounded-xl font-medium text-gray-900 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
// // //             >
// // //               🛒 Add to cart
// // //             </button>
// // //             <button
// // //               onClick={handleBuyNow}
// // //               disabled={isOutOfStock || loading}
// // //               className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
// // //             >
// // //               {loading ? (
// // //                 <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
// // //               ) : (
// // //                 <>⚡ Buy now</>
// // //               )}
// // //             </button>
// // //           </div>

// // //           {/* Trust Badges */}
// // //           <div className="grid grid-cols-3 gap-2">
// // //             {[
// // //               { icon: "🚚", text: "Free delivery" },
// // //               { icon: "🛡️", text: "1 yr warranty" },
// // //               { icon: "↩️",  text: "7-day return"  },
// // //             ].map((b) => (
// // //               <div
// // //                 key={b.text}
// // //                 className="bg-gray-50 rounded-xl p-3 text-center"
// // //               >
// // //                 <p className="text-lg">{b.icon}</p>
// // //                 <p className="text-xs text-gray-500 mt-1">{b.text}</p>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* ── Tabs ── */}
// // //       <div className="mt-12 border-t border-gray-100">
// // //         <div className="flex gap-0 border-b border-gray-100">
// // //           {(["desc", "spec", "reviews"] as const).map((tab) => (
// // //             <button
// // //               key={tab}
// // //               onClick={() => setActiveTab(tab)}
// // //               className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
// // //                 activeTab === tab
// // //                   ? "border-gray-900 text-gray-900"
// // //                   : "border-transparent text-gray-400 hover:text-gray-600"
// // //               }`}
// // //             >
// // //               {{ desc: "Description", spec: "Specifications", reviews: "Reviews" }[tab]}
// // //             </button>
// // //           ))}
// // //         </div>

// // //         {/* Description */}
// // //         {activeTab === "desc" && (
// // //           <div className="py-6 text-sm text-gray-600 leading-relaxed max-w-2xl">
// // //             {product.description || "No description available."}
// // //           </div>
// // //         )}

// // //         {/* Specifications */}
// // //         {activeTab === "spec" && (
// // //           <div className="py-6 divide-y divide-gray-100 max-w-2xl">
// // //             {product.sku && (
// // //               <div className="flex justify-between py-2.5">
// // //                 <span className="text-sm text-gray-400">SKU</span>
// // //                 <span className="text-sm font-medium text-gray-800">{product.sku}</span>
// // //               </div>
// // //             )}
// // //             {product.category && (
// // //               <div className="flex justify-between py-2.5">
// // //                 <span className="text-sm text-gray-400">Category</span>
// // //                 <span className="text-sm font-medium text-gray-800">{product.category.name}</span>
// // //               </div>
// // //             )}
// // //             {product.brand && (
// // //               <div className="flex justify-between py-2.5">
// // //                 <span className="text-sm text-gray-400">Brand</span>
// // //                 <span className="text-sm font-medium text-gray-800">{product.brand.name}</span>
// // //               </div>
// // //             )}
// // //             <div className="flex justify-between py-2.5">
// // //               <span className="text-sm text-gray-400">Availability</span>
// // //               <span className={`text-sm font-medium ${isOutOfStock ? "text-red-500" : "text-green-600"}`}>
// // //                 {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
// // //               </span>
// // //             </div>
// // //           </div>
// // //         )}

// // //         {/* Reviews */}
// // //         {activeTab === "reviews" && (
// // //           <div className="py-6">
// // //             <p className="text-sm text-gray-400">Reviews coming soon...</p>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }
// // "use client";

// // import { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import Image from "next/image";
// // import Link from "next/link";

// // // ── Type (repo include based) ──────────────────────
// // interface Product {
// //   id: string;
// //   name: string;
// //   slug: string;
// //   description: string | null;
// //   price: number;
// //   mrp: number | null;
// //   image: string | null;
// //   images: string[];           // multiple images હોય તો
// //   stock: number;
// //   sku: string | null;
// //   category: { id: string; name: string } | null;
// //   brand:    { id: string; name: string } | null;
// // }

// // // ── Component ──────────────────────────────────────
// // export default function ProductDetailsClient({
// //   product,
// // }: {
// //   product: Product;
// // }) {
// //   const router = useRouter();
// //   const [quantity, setQuantity]       = useState(1);
// //   const [activeTab, setActiveTab]     = useState<"desc" | "spec" | "reviews">("desc");
// //   const [activeImage, setActiveImage] = useState(0);
// //   const [loading, setLoading]         = useState(false);

// //   // ── Images array ──
// //   const images =
// //     product.images?.length > 0
// //       ? product.images
// //       : product.image
// //       ? [product.image]
// //       : [];

// //   // ── Discount % ──
// //   const discount =
// //     product.mrp && product.mrp > product.price
// //       ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
// //       : null;

// //   // ── Handlers ──
// //   const handleAddToCart = () => {
// //     const cart = JSON.parse(localStorage.getItem("cart") || "[]");
// //     const existing = cart.find((i: any) => i.productId === product.id);
// //     if (existing) {
// //       existing.quantity += quantity;
// //     } else {
// //       cart.push({ productId: product.id, quantity });
// //     }
// //     localStorage.setItem("cart", JSON.stringify(cart));
// //     router.push("/cart");
// //   };

// //   const handleBuyNow = () => {
// //     setLoading(true);
// //     localStorage.setItem(
// //       "buyNow",
// //       JSON.stringify({ productId: product.id, quantity })
// //     );
// //     router.push("/checkout");
// //   };

// //   const isOutOfStock = product.stock === 0;

// //   // ── Render ──
// //   return (
// //     <div className="min-h-screen bg-[#0A0A0A] text-gray-100 antialiased">
// //       <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

// //         {/* Breadcrumb */}
// //         <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-8">
// //           <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
// //           <span>/</span>
// //           {product.category && (
// //             <>
// //               <Link
// //                 href={`/products?category=${product.category.id}`}
// //                 className="hover:text-amber-500 transition-colors"
// //               >
// //                 {product.category.name}
// //               </Link>
// //               <span>/</span>
// //             </>
// //           )}
// //           <span className="text-zinc-300 truncate max-w-[200px]">{product.name}</span>
// //         </nav>

// //         {/* Main Grid - Height and Width increased using 1.2fr ratio */}
// //         <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-start">

// //           {/* ── Left: Images Section (Larger Size) ── */}
// //           <div className="w-full flex flex-col gap-4">
// //             {/* Main Image Container */}
// //             <div className="relative aspect-[4/3] sm:aspect-square md:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#121212] border border-zinc-800 flex items-center justify-center group">
// //               {images.length > 0 ? (
// //                 <Image
// //                   src={images[activeImage]}
// //                   alt={product.name}
// //                   fill
// //                   className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
// //                   priority
// //                 />
// //               ) : (
// //                 <div className="w-full h-full flex items-center justify-center text-zinc-700">
// //                   <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
// //                     <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
// //                     <polyline points="21 15 16 10 5 21"/>
// //                   </svg>
// //                 </div>
// //               )}

// //               {/* Stock Badge */}
// //               <div className="absolute top-4 left-4">
// //                 {isOutOfStock ? (
// //                   <span className="text-xs bg-red-950/60 text-red-400 px-3 py-1 rounded-full font-medium border border-red-900/50 backdrop-blur-md">
// //                     Out of stock
// //                   </span>
// //                 ) : (
// //                   <span className="text-xs bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-full font-medium border border-emerald-900/50 backdrop-blur-md">
// //                     ✓ In stock · {product.stock} left
// //                   </span>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Thumbnails */}
// //             {images.length > 1 && (
// //               <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
// //                 {images.map((img, i) => (
// //                   <button
// //                     key={i}
// //                     onClick={() => setActiveImage(i)}
// //                     className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all snap-start ${
// //                       activeImage === i
// //                         ? "border-amber-500 scale-95"
// //                         : "border-zinc-800 bg-[#121212] hover:border-zinc-600"
// //                     }`}
// //                   >
// //                     <Image src={img} alt={`View ${i + 1}`} fill className="object-cover p-1" />
// //                   </button>
// //                 ))}
// //               </div>
// //             )}
// //           </div>

// //           {/* ── Right: Info Section ── */}
// //           <div className="flex flex-col gap-6">

// //             {/* Category + Brand */}
// //             <div className="flex items-center gap-2 flex-wrap">
// //               {product.category && (
// //                 <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
// //                   {product.category.name}
// //                 </span>
// //               )}
// //               {product.brand && (
// //                 <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
// //                   {product.brand.name}
// //                 </span>
// //               )}
// //             </div>

// //             {/* Name & Rating */}
// //             <div>
// //               <h1 className="text-3xl font-bold text-white tracking-tight leading-snug">
// //                 {product.name}
// //               </h1>
// //               <div className="flex items-center gap-2 mt-3 text-sm text-zinc-400">
// //                 <span className="text-amber-400 text-base">★★★★☆</span>
// //                 <span className="text-zinc-300 font-medium">4.2</span>
// //                 <span className="text-zinc-500">(128 reviews)</span>
// //                 {product.sku && (
// //                   <span className="text-zinc-600">· SKU: {product.sku}</span>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Price Block */}
// //             <div className="border-t border-zinc-800 pt-5">
// //               <div className="flex items-baseline gap-4 flex-wrap">
// //                 <span className="text-4xl font-bold text-amber-500">
// //                   ₹{product.price.toLocaleString("en-IN")}
// //                 </span>
// //                 {product.mrp && product.mrp > product.price && (
// //                   <span className="text-zinc-500 line-through text-xl">
// //                     ₹{product.mrp.toLocaleString("en-IN")}
// //                   </span>
// //                 )}
// //                 {discount && (
// //                   <span className="text-amber-400 text-xs font-semibold bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-900/50">
// //                     {discount}% OFF
// //                   </span>
// //                 )}
// //               </div>
// //               <p className="text-xs text-zinc-500 mt-2">
// //                 Inclusive of all taxes · Free standard delivery
// //               </p>
// //             </div>

// //             {/* Quantity Selector */}
// //             <div className="border-t border-zinc-900 pt-4">
// //               <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
// //                 Quantity
// //               </p>
// //               <div className="flex items-center gap-4">
// //                 <div className="flex items-center bg-[#121212] border border-zinc-800 rounded-xl overflow-hidden">
// //                   <button
// //                     onClick={() => setQuantity((q) => Math.max(1, q - 1))}
// //                     className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
// //                     disabled={isOutOfStock}
// //                   >
// //                     −
// //                   </button>
// //                   <span className="text-base font-semibold w-10 text-center text-white">
// //                     {quantity}
// //                   </span>
// //                   <button
// //                     onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
// //                     className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
// //                     disabled={isOutOfStock}
// //                   >
// //                     +
// //                   </button>
// //                 </div>
// //                 <span className="text-xs text-zinc-500">
// //                   {product.stock} items available
// //                 </span>
// //               </div>
// //             </div>

// //             {/* CTA Buttons (Matches Banner Yellow-Orange style) */}
// //             <div className="flex flex-col sm:flex-row gap-4 pt-2">
// //               <button
// //                 onClick={handleAddToCart}
// //                 disabled={isOutOfStock}
// //                 className="flex-1 py-4 border-2 border-amber-500 rounded-xl font-semibold text-amber-500 hover:bg-amber-500/10 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
// //               >
// //                 🛒 Add to cart
// //               </button>
// //               <button
// //                 onClick={handleBuyNow}
// //                 disabled={isOutOfStock || loading}
// //                 className="flex-1 py-4 bg-amber-500 text-black rounded-xl font-bold hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10"
// //               >
// //                 {loading ? (
// //                   <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
// //                 ) : (
// //                   <>⚡ Buy now</>
// //                 )}
// //               </button>
// //             </div>

// //             {/* Trust Badges */}
// //             <div className="grid grid-cols-3 gap-3 pt-2">
// //               {[
// //                 { icon: "🚚", text: "Free delivery" },
// //                 { icon: "🛡️", text: "1 yr warranty" },
// //                 { icon: "↩️",  text: "7-day return"  },
// //               ].map((b) => (
// //                 <div
// //                   key={b.text}
// //                   className="bg-[#121212] border border-zinc-900 rounded-xl p-3 text-center"
// //                 >
// //                   <p className="text-xl">{b.icon}</p>
// //                   <p className="text-xs text-zinc-400 mt-1">{b.text}</p>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* ── Tabs Section ── */}
// //         <div className="mt-16 border-t border-zinc-800">
// //           <div className="flex gap-2 border-b border-zinc-900">
// //             {(["desc", "spec", "reviews"] as const).map((tab) => (
// //               <button
// //                 key={tab}
// //                 onClick={() => setActiveTab(tab)}
// //                 className={`px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
// //                   activeTab === tab
// //                     ? "border-amber-500 text-amber-500"
// //                     : "border-transparent text-zinc-500 hover:text-zinc-300"
// //                 }`}
// //               >
// //                 {{ desc: "Description", spec: "Specifications", reviews: "Reviews" }[tab]}
// //               </button>
// //             ))}
// //           </div>

// //           {/* Tab Contents */}
// //           <div className="bg-[#121212]/30 rounded-b-2xl p-6 border-b border-x border-zinc-900/50">
// //             {activeTab === "desc" && (
// //               <div className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
// //                 {product.description || "No description available."}
// //               </div>
// //             )}

// //             {activeTab === "spec" && (
// //               <div className="divide-y divide-zinc-800 max-w-3xl">
// //                 {product.sku && (
// //                   <div className="flex justify-between py-3.5">
// //                     <span className="text-sm text-zinc-500">SKU</span>
// //                     <span className="text-sm font-medium text-zinc-200">{product.sku}</span>
// //                   </div>
// //                 )}
// //                 {product.category && (
// //                   <div className="flex justify-between py-3.5">
// //                     <span className="text-sm text-zinc-500">Category</span>
// //                     <span className="text-sm font-medium text-zinc-200">{product.category.name}</span>
// //                   </div>
// //                 )}
// //                 {product.brand && (
// //                   <div className="flex justify-between py-3.5">
// //                     <span className="text-sm text-zinc-500">Brand</span>
// //                     <span className="text-sm font-medium text-zinc-200">{product.brand.name}</span>
// //                   </div>
// //                 )}
// //                 <div className="flex justify-between py-3.5">
// //                   <span className="text-sm text-zinc-500">Availability</span>
// //                   <span className={`text-sm font-medium ${isOutOfStock ? "text-red-400" : "text-emerald-400"}`}>
// //                     {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
// //                   </span>
// //                 </div>
// //               </div>
// //             )}

// //             {activeTab === "reviews" && (
// //               <div className="py-2">
// //                 <p className="text-sm text-zinc-500 italic">Reviews coming soon...</p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// "use client";

// import { useState, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";
// import { Heart, ShoppingCart, Lock, ArrowLeft } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { toast } from "sonner";
// import { motion } from "framer-motion";
// import axios from "axios";

// // ── Type Definitions ────────────────────────────────
// interface Product {
//   id: string;
//   name: string;
//   slug: string;
//   description: string | null;
//   price: number;
//   mrp: number | null;
//   image: string | null;
//   images: string[];
//   stock: number;
//   sku: string | null;
//   category: { id: string; name: string } | null;
//   brand:    { id: string; name: string } | null;
// }

// interface ProductDetailsClientProps {
//   product: Product;
//   onAddToCart: (productId: string, quantity: number) => Promise<void>;
//   onWishlistToggle: (productId: string) => Promise<void>;
//   isWished: boolean;
// }

// // ── Component ──────────────────────────────────────
// export default function ProductDetailsClient({
//   product,
//   onAddToCart,
//   onWishlistToggle,
//   isWished: initialIsWished,
// }: ProductDetailsClientProps) {
//   const router = useRouter();
//   const { status } = useSession();
//   const isLoggedIn = status === "authenticated";

//   // States
//   const [quantity, setQuantity]       = useState(1);
//   const [activeTab, setActiveTab]     = useState<"desc" | "spec" | "reviews">("desc");
//   const [activeImage, setActiveImage] = useState(0);
//   const [cartBusy, setCartBusy]       = useState(false);
//   const [wishBusy, setWishBusy]       = useState(false);
//   const [buyNowLoading, setBuyNowLoading] = useState(false);
//   const [isWished, setIsWished]       = useState(initialIsWished);

//   // Images array setup
//   const images =
//     product.images?.length > 0
//       ? product.images
//       : product.image
//       ? [product.image]
//       : [];

//   // Discount %
//   const discount =
//     product.mrp && product.mrp > product.price
//       ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
//       : null;

//   const isOutOfStock = product.stock === 0;

//   // ── Handlers ──────────────────────────────────────
  
//   const handleCart = useCallback(async () => {
//     if (!isLoggedIn) {
//       toast.error("Please login to add items to your cart");
//       router.push("/login");
//       return;
//     }

//     setCartBusy(true);
//     try {
//       await onAddToCart(product.id, quantity);
//       toast.success(`${product.name} (${quantity} items) added to cart 🛒`);
//     } catch (err) {
//       toast.error("Failed to add to cart");
//     } finally {
//       setCartBusy(false);
//     }
//   }, [isLoggedIn, onAddToCart, product.id, product.name, quantity, router]);

//   const handleWish = useCallback(async () => {
//     if (!isLoggedIn) {
//       toast.error("Please login to save items to your wishlist");
//       router.push("/login");
//       return;
//     }

//     setWishBusy(true);
//     try {
//       await onWishlistToggle(product.id);
//       setIsWished((prev) => !prev);
//       toast.success(!isWished ? "Saved to wishlist ❤️" : "Removed from wishlist");
//     } catch (err) {
//       console.error("Wishlist error:", err);
//       const msg = axios.isAxiosError(err)
//         ? (err.response?.data?.message ?? "Wishlist action failed")
//         : "Wishlist action failed";
//       toast.error(msg);
//     } finally {
//       setWishBusy(false);
//     }
//   }, [isLoggedIn, onWishlistToggle, product.id, isWished, router]);

//   const handleBuyNow = async () => {
//     if (!isLoggedIn) {
//       toast.error("Please login to checkout");
//       router.push("/login");
//       return;
//     }
//     setBuyNowLoading(true);
//     try {
//       localStorage.setItem(
//         "buyNow",
//         JSON.stringify({ productId: product.id, quantity })
//       );
//       router.push("/checkout");
//     } catch {
//       toast.error("Something went wrong");
//     } finally {
//       setBuyNowLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0A0A0A] text-gray-100 antialiased mt-20">
//       <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

//         {/* Breadcrumb & Back action */}
//         <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-8">
//           <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
//           <span>/</span>
//           {product.category && (
//             <>
//               <Link
//                 href={`/products?category=${product.category.id}`}
//                 className="hover:text-amber-500 transition-colors"
//               >
//                 {product.category.name}
//               </Link>
//               <span>/</span>
//             </>
//           )}
//           <span className="text-zinc-300 truncate max-w-[200px]">{product.name}</span>
//         </nav>

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-start">

//           {/* ── Left: Images Section ── */}
//           <div className="w-full flex flex-col gap-4">
//             <div className="relative aspect-[4/3] sm:aspect-square md:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#121212] border border-zinc-800 flex items-center justify-center group">
//               {images.length > 0 ? (
//                 <Image
//                   src={images[activeImage]}
//                   alt={product.name}
//                   fill
//                   className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
//                   priority
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center text-zinc-700">
//                   <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
//                     <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
//                     <polyline points="21 15 16 10 5 21"/>
//                   </svg>
//                 </div>
//               )}

//               {/* Stock Badge */}
//               <div className="absolute top-4 left-4">
//                 {isOutOfStock ? (
//                   <span className="text-xs bg-red-950/60 text-red-400 px-3 py-1 rounded-full font-medium border border-red-900/50 backdrop-blur-md">
//                     Out of stock
//                   </span>
//                 ) : (
//                   <span className="text-xs bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-full font-medium border border-emerald-900/50 backdrop-blur-md">
//                     ✓ In stock · {product.stock} left
//                   </span>
//                 )}
//               </div>
//             </div>

//             {/* Thumbnails */}
//             {images.length > 1 && (
//               <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
//                 {images.map((img, i) => (
//                   <button
//                     key={i}
//                     onClick={() => setActiveImage(i)}
//                     className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all snap-start ${
//                       activeImage === i
//                         ? "border-amber-500 scale-95"
//                         : "border-zinc-800 bg-[#121212] hover:border-zinc-600"
//                     }`}
//                   >
//                     <Image src={img} alt={`View ${i + 1}`} fill className="object-cover p-1" />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* ── Right: Info Section ── */}
//           <div className="flex flex-col gap-6">

//             {/* Category + Brand + Wishlist Button inline */}
//             <div className="flex items-center justify-between gap-4 flex-wrap">
//               <div className="flex items-center gap-2">
//                 {product.category && (
//                   <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
//                     {product.category.name}
//                   </span>
//                 )}
//                 {product.brand && (
//                   <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
//                     {product.brand.name}
//                   </span>
//                 )}
//               </div>

//               {/* Wishlist Heart Action inside details */}
//               <button
//                 onClick={handleWish}
//                 disabled={wishBusy}
//                 className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all active:scale-95 ${
//                   isWished 
//                     ? "bg-red-500/10 border-red-500/40 text-red-500 shadow-lg shadow-red-500/5" 
//                     : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-zinc-700"
//                 }`}
//               >
//                 {wishBusy ? (
//                   <span className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
//                 ) : (
//                   <Heart className={`w-5 h-5 ${isWished ? "fill-current" : ""}`} />
//                 )}
//               </button>
//             </div>

//             {/* Name & Rating */}
//             <div>
//               <h1 className="text-3xl font-bold text-white tracking-tight leading-snug">
//                 {product.name}
//               </h1>
//               <div className="flex items-center gap-2 mt-3 text-sm text-zinc-400">
//                 <span className="text-amber-400 text-base">★★★★☆</span>
//                 <span className="text-zinc-300 font-medium">4.2</span>
//                 <span className="text-zinc-500">(128 reviews)</span>
//                 {product.sku && (
//                   <span className="text-zinc-600">· SKU: {product.sku}</span>
//                 )}
//               </div>
//             </div>

//             {/* Price Block — Dynamic calculations based on quantity */}
//             <div className="border-t border-zinc-800 pt-5">
//               <div className="flex items-baseline gap-4 flex-wrap">
//                 <span className="text-4xl font-bold text-amber-500 tracking-tight">
//                   ₹{(product.price * quantity).toLocaleString("en-IN")}
//                 </span>
//                 {product.mrp && product.mrp > product.price && (
//                   <span className="text-zinc-500 line-through text-xl">
//                     ₹{(product.mrp * quantity).toLocaleString("en-IN")}
//                   </span>
//                 )}
//                 {discount && (
//                   <span className="text-amber-400 text-xs font-semibold bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-900/50">
//                     {discount}% OFF
//                   </span>
//                 )}
//               </div>
//               <p className="text-xs text-zinc-500 mt-2">
//                 Inclusive of all taxes · Free standard delivery
//               </p>
//             </div>

//             {/* Quantity Selector */}
//             <div className="border-t border-zinc-900 pt-4">
//               <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
//                 Quantity
//               </p>
//               <div className="flex items-center gap-4">
//                 <div className="flex items-center bg-[#121212] border border-zinc-800 rounded-xl overflow-hidden">
//                   <button
//                     onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                     className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
//                     disabled={isOutOfStock || quantity <= 1}
//                   >
//                     −
//                   </button>
//                   <span className="text-base font-semibold w-10 text-center text-white">
//                     {quantity}
//                   </span>
//                   <button
//                     onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
//                     className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
//                     disabled={isOutOfStock || quantity >= product.stock}
//                   >
//                     +
//                   </button>
//                 </div>
//                 <span className="text-xs text-zinc-500">
//                   {product.stock} items available
//                 </span>
//               </div>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4 pt-2">
//               <button
//                 onClick={handleCart}
//                 disabled={isOutOfStock || cartBusy}
//                 className="flex-1 py-4 border-2 border-amber-500 rounded-xl font-semibold text-amber-500 hover:bg-amber-500/10 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
//               >
//                 {cartBusy ? (
//                   <span className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
//                 ) : (
//                   <><ShoppingCart className="w-4 h-4" /> Add to cart</>
//                 )}
//               </button>
              
//               <button
//                 onClick={handleBuyNow}
//                 disabled={isOutOfStock || buyNowLoading}
//                 className="flex-1 py-4 bg-amber-500 text-black rounded-xl font-bold hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10"
//               >
//                 {buyNowLoading ? (
//                   <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
//                 ) : (
//                   <>⚡ Buy now</>
//                 )}
//               </button>
//             </div>

//             {/* Trust Badges */}
//             <div className="grid grid-cols-3 gap-3 pt-2">
//               {[
//                 { icon: "🚚", text: "Free delivery" },
//                 { icon: "🛡️", text: "1 yr warranty" },
//                 { icon: "↩️",  text: "7-day return"  },
//               ].map((b) => (
//                 <div
//                   key={b.text}
//                   className="bg-[#121212] border border-zinc-900 rounded-xl p-3 text-center"
//                 >
//                   <p className="text-xl">{b.icon}</p>
//                   <p className="text-xs text-zinc-400 mt-1">{b.text}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ── Tabs Section ── */}
//         <div className="mt-16 border-t border-zinc-800">
//           <div className="flex gap-2 border-b border-zinc-900">
//             {(["desc", "spec", "reviews"] as const).map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
//                   activeTab === tab
//                     ? "border-amber-500 text-amber-500"
//                     : "border-transparent text-zinc-500 hover:text-zinc-300"
//                 }`}
//               >
//                 {{ desc: "Description", spec: "Specifications", reviews: "Reviews" }[tab]}
//               </button>
//             ))}
//           </div>

//           {/* Tab Contents */}
//           <div className="bg-[#121212]/30 rounded-b-2xl p-6 border-b border-x border-zinc-900/50">
//             {activeTab === "desc" && (
//               <div className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
//                 {product.description || "No description available."}
//               </div>
//             )}

//             {activeTab === "spec" && (
//               <div className="divide-y divide-zinc-800 max-w-3xl">
//                 {product.sku && (
//                   <div className="flex justify-between py-3.5">
//                     <span className="text-sm text-zinc-500">SKU</span>
//                     <span className="text-sm font-medium text-zinc-200">{product.sku}</span>
//                   </div>
//                 )}
//                 {product.category && (
//                   <div className="flex justify-between py-3.5">
//                     <span className="text-sm text-zinc-500">Category</span>
//                     <span className="text-sm font-medium text-zinc-200">{product.category.name}</span>
//                   </div>
//                 )}
//                 {product.brand && (
//                   <div className="flex justify-between py-3.5">
//                     <span className="text-sm text-zinc-500">Brand</span>
//                     <span className="text-sm font-medium text-zinc-200">{product.brand.name}</span>
//                   </div>
//                 )}
//                 <div className="flex justify-between py-3.5">
//                   <span className="text-sm text-zinc-500">Availability</span>
//                   <span className={`text-sm font-medium ${isOutOfStock ? "text-red-400" : "text-emerald-400"}`}>
//                     {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
//                   </span>
//                 </div>
//               </div>
//             )}

//             {activeTab === "reviews" && (
//               <div className="py-2">
//                 <p className="text-sm text-zinc-500 italic">Reviews coming soon...</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Lock, Check } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import axios from "axios";

// ── Type Definitions ────────────────────────────────
interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  mrp: number | null;
  image: string | null;
  images: string[];
  stock: number;
  sku: string | null;
  category: { id: string; name: string } | null;
  brand:    { id: string; name: string } | null;
}

interface ProductDetailsClientProps {
  product: Product;
  onAddToCart: (productId: string, quantity: number) => Promise<void>;
  onWishlistToggle: (productId: string) => Promise<void>;
  isWished: boolean;
}

// ── Component ──────────────────────────────────────
export default function ProductDetailsClient({
  product,
  onAddToCart,
  onWishlistToggle,
  isWished: initialIsWished,
}: ProductDetailsClientProps) {
  const router = useRouter();
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  // States
  const [quantity, setQuantity]       = useState(1);
  const [activeTab, setActiveTab]     = useState<"desc" | "spec" | "reviews">("desc");
  const [activeImage, setActiveImage] = useState(0);
  const [cartBusy, setCartBusy]       = useState(false);
  const [cartAdded, setCartAdded]     = useState(false); // ✅ કાર્ટ સ્ટેટ ટ્રેક કરવા માટે
  const [wishBusy, setWishBusy]       = useState(false);
  const [buyNowLoading, setBuyNowLoading] = useState(false);
  const [isWished, setIsWished]       = useState(initialIsWished);

  // Images array setup
  const images =
    product.images?.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [];

  // Discount %
  const discount =
    product.mrp && product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : null;

  const isOutOfStock = product.stock === 0;

  // ── Handlers ──────────────────────────────────────
  
  const handleCart = useCallback(async () => {
    if (!isLoggedIn) {
      toast.error("Please login to add items to your cart");
      router.push("/login");
      return;
    }

    // ✅ જો પ્રોડક્ટ પહેલેથી એડ થઈ ગઈ હોય તો અહિયાં જ રોકીને મેસેજ બતાવો
    if (cartAdded) {
      toast.info(`"${product.name}" is already in your cart! 🛒`);
      return;
    }

    setCartBusy(true);
    try {
      await onAddToCart(product.id, quantity);
      setCartAdded(true); // ✅ સક્સેસ થવા પર ટ્રુ સેટ કરો
      toast.success(`${product.name} (${quantity} items) added to cart 🛒`);
      
      // જો ૨.૫ સેકન્ડ પછી બટન નોર્મલ કરવું હોય તો આ અનકમેન્ટ કરી શકો:
      // setTimeout(() => setCartAdded(false), 2500);
    } catch (err) {
      toast.error("Failed to add to cart");
    } finally {
      setCartBusy(false);
    }
  }, [isLoggedIn, cartAdded, onAddToCart, product.id, product.name, quantity, router]);

  const handleWish = useCallback(async () => {
    if (!isLoggedIn) {
      toast.error("Please login to save items to your wishlist");
      router.push("/login");
      return;
    }

    setWishBusy(true);
    try {
      await onWishlistToggle(product.id);
      setIsWished((prev) => !prev);
      toast.success(!isWished ? "Saved to wishlist ❤️" : "Removed from wishlist");
    } catch (err) {
      console.error("Wishlist error:", err);
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Wishlist action failed")
        : "Wishlist action failed";
      toast.error(msg);
    } finally {
      setWishBusy(false);
    }
  }, [isLoggedIn, onWishlistToggle, product.id, isWished, router]);

  const handleBuyNow = async () => {
    if (!isLoggedIn) {
      toast.error("Please login to checkout");
      router.push("/login");
      return;
    }
    setBuyNowLoading(true);
    try {
      localStorage.setItem(
        "buyNow",
        JSON.stringify({ productId: product.id, quantity })
      );
      router.push("/checkout");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setBuyNowLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100 antialiased mt-20">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-zinc-500 mb-8">
          <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <span>/</span>
          {product.category && (
            <>
              <Link
                href={`/products?category=${product.category.id}`}
                className="hover:text-amber-500 transition-colors"
              >
                {product.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-zinc-300 truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-start">

          {/* ── Left: Images Section ── */}
          <div className="w-full flex flex-col gap-4">
            <div className="relative aspect-[4/3] sm:aspect-square md:aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#121212] border border-zinc-800 flex items-center justify-center group">
              {images.length > 0 ? (
                <Image
                  src={images[activeImage]}
                  alt={product.name}
                  fill
                  className="object-contain p-8 transition-transform duration-300 group-hover:scale-105"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-700">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
              )}

              {/* Stock Badge */}
              <div className="absolute top-4 left-4">
                {isOutOfStock ? (
                  <span className="text-xs bg-red-950/60 text-red-400 px-3 py-1 rounded-full font-medium border border-red-900/50 backdrop-blur-md">
                    Out of stock
                  </span>
                ) : (
                  <span className="text-xs bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-full font-medium border border-emerald-900/50 backdrop-blur-md">
                    ✓ In stock · {product.stock} left
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all snap-start ${
                      activeImage === i
                        ? "border-amber-500 scale-95"
                        : "border-zinc-800 bg-[#121212] hover:border-zinc-600"
                    }`}
                  >
                    <Image src={img} alt={`View ${i + 1}`} fill className="object-cover p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Info Section ── */}
          <div className="flex flex-col gap-6">

            {/* Category + Brand + Wishlist */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                {product.category && (
                  <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {product.category.name}
                  </span>
                )}
                {product.brand && (
                  <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {product.brand.name}
                  </span>
                )}
              </div>

              <button
                onClick={handleWish}
                disabled={wishBusy}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all active:scale-95 ${
                  isWished 
                    ? "bg-red-500/10 border-red-500/40 text-red-500 shadow-lg shadow-red-500/5" 
                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-zinc-700"
                }`}
              >
                {wishBusy ? (
                  <span className="w-4 h-4 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Heart className={`w-5 h-5 ${isWished ? "fill-current" : ""}`} />
                )}
              </button>
            </div>

            {/* Name & Rating */}
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight leading-snug">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mt-3 text-sm text-zinc-400">
                <span className="text-amber-400 text-base">★★★★☆</span>
                <span className="text-zinc-300 font-medium">4.2</span>
                <span className="text-zinc-500">(128 reviews)</span>
                {product.sku && (
                  <span className="text-zinc-600">· SKU: {product.sku}</span>
                )}
              </div>
            </div>

            {/* Price Block */}
            <div className="border-t border-zinc-800 pt-5">
              <div className="flex items-baseline gap-4 flex-wrap">
                <span className="text-4xl font-bold text-amber-500 tracking-tight">
                  ₹{(product.price * quantity).toLocaleString("en-IN")}
                </span>
                {product.mrp && product.mrp > product.price && (
                  <span className="text-zinc-500 line-through text-xl">
                    ₹{(product.mrp * quantity).toLocaleString("en-IN")}
                  </span>
                )}
                {discount && (
                  <span className="text-amber-400 text-xs font-semibold bg-amber-950/50 px-2.5 py-1 rounded-full border border-amber-900/50">
                    {discount}% OFF
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 mt-2">
                Inclusive of all taxes · Free standard delivery
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="border-t border-zinc-900 pt-4">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                Quantity
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-[#121212] border border-zinc-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
                    disabled={isOutOfStock || quantity <= 1 || cartAdded} // એડ થયા પછી લોક કરો
                  >
                    −
                  </button>
                  <span className="text-base font-semibold w-10 text-center text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:bg-zinc-800 transition-colors disabled:opacity-30"
                    disabled={isOutOfStock || quantity >= product.stock || cartAdded}
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-zinc-500">
                  {product.stock} items available
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              {/* ✅ જો એડ થઈ ગયું હોય તો બટન ગ્રીન થઈ જશે અને મેસેજ બદલાઈ જશે */}
              <button
                onClick={handleCart}
                disabled={isOutOfStock || cartBusy}
                className={`flex-1 py-4 border-2 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  cartAdded 
                    ? "border-emerald-500 text-emerald-400 bg-emerald-950/20" 
                    : "border-amber-500 text-amber-500 hover:bg-amber-500/10"
                }`}
              >
                {cartBusy ? (
                  <span className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                ) : cartAdded ? (
                  <><Check className="w-4 h-4 text-emerald-400" /> Already in Cart</>
                ) : (
                  <><ShoppingCart className="w-4 h-4" /> Add to cart</>
                )}
              </button>
              
              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock || buyNowLoading}
                className="flex-1 py-4 bg-amber-500 text-black rounded-xl font-bold hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10"
              >
                {buyNowLoading ? (
                  <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>⚡ Buy now</>
                )}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: "🚚", text: "Free delivery" },
                { icon: "🛡️", text: "1 yr warranty" },
                { icon: "↩️",  text: "7-day return"  },
              ].map((b) => (
                <div
                  key={b.text}
                  className="bg-[#121212] border border-zinc-900 rounded-xl p-3 text-center"
                >
                  <p className="text-xl">{b.icon}</p>
                  <p className="text-xs text-zinc-400 mt-1">{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs Section ── */}
        <div className="mt-16 border-t border-zinc-800">
          <div className="flex gap-2 border-b border-zinc-900">
            {(["desc", "spec", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
                  activeTab === tab
                    ? "border-amber-500 text-amber-500"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {{ desc: "Description", spec: "Specifications", reviews: "Reviews" }[tab]}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="bg-[#121212]/30 rounded-b-2xl p-6 border-b border-x border-zinc-900/50">
            {activeTab === "desc" && (
              <div className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                {product.description || "No description available."}
              </div>
            )}

            {activeTab === "spec" && (
              <div className="divide-y divide-zinc-800 max-w-3xl">
                {product.sku && (
                  <div className="flex justify-between py-3.5">
                    <span className="text-sm text-zinc-500">SKU</span>
                    <span className="text-sm font-medium text-zinc-200">{product.sku}</span>
                  </div>
                )}
                {product.category && (
                  <div className="flex justify-between py-3.5">
                    <span className="text-sm text-zinc-500">Category</span>
                    <span className="text-sm font-medium text-zinc-200">{product.category.name}</span>
                  </div>
                )}
                {product.brand && (
                  <div className="flex justify-between py-3.5">
                    <span className="text-sm text-zinc-500">Brand</span>
                    <span className="text-sm font-medium text-zinc-200">{product.brand.name}</span>
                  </div>
                )}
                <div className="flex justify-between py-3.5">
                  <span className="text-sm text-zinc-500">Availability</span>
                  <span className={`text-sm font-medium ${isOutOfStock ? "text-red-400" : "text-emerald-400"}`}>
                    {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
                  </span>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="py-2">
                <p className="text-sm text-zinc-500 italic">Reviews coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}