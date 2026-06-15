// // // "use client";

// // // import { useCallback, useState } from "react";
// // // import Image from "next/image";
// // // import Link from "next/link";
// // // import { AnimatePresence, motion } from "framer-motion";
// // // import { Heart, ShoppingCart, Star, Package } from "lucide-react";
// // // import type { Product } from "@/lib/services";
// // // import { Toast } from "radix-ui";
// // // import { toast } from "sonner";

// // // interface ProductCardProps {
// // //   product: Product;
// // //   onAddToCart: (productId: string) => Promise<void>;
// // //   onWishlistToggle: (productId: string) => Promise<void>;
// // //   isWished: boolean;
// // //   compact?: boolean;
// // // }

// // // interface Toast {
// // //   id: number;
// // //   message: string;
// // //   type: "success" | "error";
// // // }
// // // function ToastContainer({
// // //   toasts,
// // //   dismiss,
// // // }: {
// // //   toasts: Toast[];
// // //   dismiss: (id: number) => void;
// // // }) {
// // //   return (
// // //     <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
// // //       <AnimatePresence>
// // //         {toasts.map((t) => (
// // //           <motion.div
// // //             key={t.id}
// // //             initial={{ opacity: 0, y: 16, scale: 0.95 }}
// // //             animate={{ opacity: 1, y: 0,  scale: 1    }}
// // //             exit={{   opacity: 0, y: 16, scale: 0.95  }}
// // //             onClick={() => dismiss(t.id)}
// // //             className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl cursor-pointer backdrop-blur-md
// // //               ${t.type === "success"
// // //                 ? "bg-zinc-900 border-emerald-600/50 text-emerald-400"
// // //                 : "bg-zinc-900 border-red-600/50 text-red-400"
// // //               }`}
// // //           >
// // //             <span>{t.type === "success" ? "✓" : "✕"}</span>
// // //             {t.message}
// // //             <X className="w-3.5 h-3.5 ml-1 opacity-60" />
// // //           </motion.div>
// // //         ))}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // }
// // // export function ProductCard({ product, onAddToCart, onWishlistToggle, isWished, compact }: ProductCardProps) {
// // //   const [cartAdded,  setCartAdded]  = useState(false);
// // //   const [cartBusy,   setCartBusy]   = useState(false);
// // //   const [wishBusy,   setWishBusy]   = useState(false);
// // //   const [imgError,   setImgError]   = useState(false);
// // //    const [toasts,     setToasts]     = useState<Toast[]>([]);

// // //   const src = product.image ?? product.brand?.logo ?? null;
// // //     const pushToast = useCallback((message: string, type: "success" | "error") => {
// // //       const id = Date.now();
// // //       setToasts((p) => [...p, { id, message, type }]);
// // //       setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
// // //     }, []);

// // //   // const handleCart = async () => {
// // //   //   setCartBusy(true);
// // //   //   try {
// // //   //      const res=await onAddToCart(product.id);
// // //   //      console.log("add cart ========================================>>>>>>>>",res)
// // //   //     setCartAdded(true);
// // //   //     setTimeout(() => setCartAdded(false), 2500);
// // //   //   } finally {
// // //   //     setCartBusy(false);
// // //   //   }
// // //   // };
// // //   const handleCart = async () => {
// // //   setCartBusy(true);

// // //   try {
// // //     await onAddToCart(product.id);

// // //     setCartAdded(true);

// // //     toast.success(
// // //       "Added to cart"
// // //     );

// // //     setTimeout(() => {
// // //       setCartAdded(false);
// // //     }, 2500);

// // //   } catch (error) {
// // //     console.error(error);

// // //     toast.error(
// // //       "Failed to add cart"
// // //     );
// // //   } finally {
// // //     setCartBusy(false);
// // //   }
// // // };

// // // const handleWish = async () => {
// // //   setWishBusy(true);

// // //   try {
// // //     await onWishlistToggle(
// // //       product.id
// // //     );

// // //     if (isWished) {
// // //       toast.success(
// // //         "Removed from wishlist"
// // //       );
// // //     } else {
// // //       toast.success(
// // //         "Added to wishlist"
// // //       );
// // //     }

// // //   } catch (error) {
// // //     console.error(error);

// // //     toast.error(
// // //       "Wishlist action failed"
// // //     );
// // //   } finally {
// // //     setWishBusy(false);
// // //   }
// // // };
// // //   const outOfStock = product.stock === 0;

// // //   return (
// // //     <motion.div
// // //       whileHover={{ y: -6, scale: 1.01 }}
// // //       transition={{ type: "spring", stiffness: 320, damping: 22 }}
// // //       className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
// // //     >
// // //       {/* Badges */}
// // //       <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
// // //         {outOfStock && (
// // //           <span className="px-2.5 py-1 bg-zinc-600 text-zinc-200 text-[10px] font-black rounded-lg">OUT OF STOCK</span>
// // //         )}
// // //         {!outOfStock && product.stock <= 5 && (
// // //           <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg animate-pulse">ONLY {product.stock} LEFT</span>
// // //         )}
// // //       </div>

// // //       {/* Wishlist */}
// // //       <button
// // //         onClick={handleWish}
// // //         disabled={wishBusy}
// // //         className="absolute top-3 right-3 z-10 w-8 h-8 bg-zinc-800/80 backdrop-blur-sm border border-zinc-700 hover:border-red-400 rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-50"
// // //         aria-label="Toggle wishlist"
// // //       >
// // //         <Heart className={`w-3.5 h-3.5 transition-colors ${isWished ? "fill-red-500 text-red-500" : "text-zinc-400"}`} />
// // //       </button>

// // //       {/* Image */}
// // //       <Link href={`/products/${product.slug}`}>
// // //         <div className={`relative ${compact ? "h-40" : "h-52"} bg-zinc-800/50 flex items-center justify-center overflow-hidden`}>
// // //           {src && !imgError ? (
// // //             <Image
// // //               src={src}
// // //               alt={product.name}
// // //               fill
// // //               sizes="(max-width: 640px) 50vw, 25vw"
// // //               className="object-cover group-hover:scale-105 transition-transform duration-500"
// // //               onError={() => setImgError(true)}
// // //             />
// // //           ) : (
// // //             <div className="flex flex-col items-center gap-2 text-zinc-600">
// // //               <Package className="w-12 h-12" />
// // //               <span className="text-xs font-medium">{product.name.charAt(0)}</span>
// // //             </div>
// // //           )}

// // //           {/* Add to cart hover overlay */}
// // //           <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
// // //             <button
// // //               onClick={(e) => { e.preventDefault(); handleCart(); }}
// // //               disabled={outOfStock || cartBusy}
// // //               className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
// // //                 cartAdded     ? "bg-emerald-600 text-white" :
// // //                 outOfStock    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed" :
// // //                 "bg-amber-500 hover:bg-amber-400 text-zinc-900"
// // //               }`}
// // //             >
// // //               {cartBusy ? (
// // //                 <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
// // //               ) : (
// // //                 <ShoppingCart className="w-4 h-4" />
// // //               )}
// // //               {cartAdded ? "Added ✓" : outOfStock ? "Out of Stock" : "Add to Cart"}
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </Link>

// // //       {/* Info */}
// // //       <div className={`${compact ? "p-3" : "p-4"}`}>
// // //         {product.brand && (
// // //           <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">{product.brand.name}</p>
// // //         )}
// // //         <Link href={`/products/${product.slug}`}>
// // //           <h3 className={`font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 ${compact ? "text-xs" : "text-sm"}`}>
// // //             {product.name}
// // //           </h3>
// // //         </Link>
// // //         {product.category && (
// // //           <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] rounded-full mb-2">{product.category.name}</span>
// // //         )}
// // //         <div className="flex items-center justify-between mt-2">
// // //           <span className={`font-black text-amber-400 ${compact ? "text-base" : "text-xl"}`}>
// // //             ₹{Number(product.price).toLocaleString("en-IN")}
// // //           </span>
// // //           <button
// // //             onClick={handleCart}
// // //             disabled={outOfStock || cartBusy}
// // //             className="w-8 h-8 bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:text-zinc-900 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
// // //           >
// // //             {cartBusy
// // //               ? <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
// // //               : <ShoppingCart className="w-3.5 h-3.5" />
// // //             }
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // // ── Skeleton ───────────────────────────────────────────────────────────────────

// // // export function ProductCardSkeleton({ compact }: { compact?: boolean }) {
// // //   return (
// // //     <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
// // //       <div className={`${compact ? "h-40" : "h-52"} bg-zinc-800`} />
// // //       <div className={`${compact ? "p-3" : "p-4"} space-y-2.5`}>
// // //         <div className="h-2 bg-zinc-800 rounded w-1/3" />
// // //         <div className="h-3 bg-zinc-800 rounded w-4/5" />
// // //         <div className="h-3 bg-zinc-800 rounded w-3/5" />
// // //         <div className="h-2 bg-zinc-800 rounded w-1/4" />
// // //         <div className="flex justify-between items-center">
// // //           <div className="h-5 bg-zinc-800 rounded w-1/3" />
// // //           <div className="w-8 h-8 bg-zinc-800 rounded-lg" />
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }



// // "use client";

// // import { useState, useCallback } from "react";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { Heart, ShoppingCart, Package, X, LogIn, Lock } from "lucide-react";
// // import { useSession } from "next-auth/react";
// // import { toast } from "sonner";
// // import type { Product } from "@/lib/services";

// // // ─── Types ────────────────────────────────────────────────────────────────────

// // interface ProductCardProps {
// //   product: Product;
// //   onAddToCart:      (productId: string) => Promise<void>;
// //   onWishlistToggle: (productId: string) => Promise<void>;
// //   isWished:  boolean;
// //   compact?:  boolean;
// // }

// // // ─── Login Prompt Modal ───────────────────────────────────────────────────────

// // function LoginPromptModal({
// //   open,
// //   onClose,
// //   action,
// // }: {
// //   open: boolean;
// //   onClose: () => void;
// //   action: "cart" | "wishlist";
// // }) {
// //   const router = useRouter();

// //   return (
// //     <AnimatePresence>
// //       {open && (
// //         <>
// //           {/* Backdrop */}
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             onClick={onClose}
// //             className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
// //           />

// //           {/* Modal */}
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.88, y: 24 }}
// //             animate={{ opacity: 1, scale: 1,    y: 0  }}
// //             exit={{   opacity: 0, scale: 0.88, y: 24  }}
// //             transition={{ type: "spring", stiffness: 320, damping: 26 }}
// //             className="fixed inset-0 z-[90] flex items-center justify-center px-4 pointer-events-none"
// //           >
// //             <div
// //               className="pointer-events-auto w-full max-w-sm bg-zinc-900 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden"
// //               onClick={(e) => e.stopPropagation()}
// //             >
// //               {/* Accent top bar */}
// //               <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-amber-400" />

// //               <div className="p-7">
// //                 {/* Close */}
// //                 <button
// //                   onClick={onClose}
// //                   className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-all"
// //                 >
// //                   <X className="w-4 h-4" />
// //                 </button>

// //                 {/* Icon */}
// //                 <div className="flex justify-center mb-5">
// //                   <div className="relative">
// //                     <div className="w-16 h-16 bg-amber-500/15 border border-amber-500/30 rounded-2xl flex items-center justify-center">
// //                       {action === "cart" ? (
// //                         <ShoppingCart className="w-7 h-7 text-amber-400" />
// //                       ) : (
// //                         <Heart className="w-7 h-7 text-red-400" />
// //                       )}
// //                     </div>
// //                     <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center">
// //                       <Lock className="w-3.5 h-3.5 text-zinc-400" />
// //                     </div>
// //                   </div>
// //                 </div>

// //                 {/* Text */}
// //                 <div className="text-center mb-6">
// //                   <h3 className="text-lg font-black text-zinc-100 mb-2">
// //                     Login Required
// //                   </h3>
// //                   <p className="text-zinc-400 text-sm leading-relaxed">
// //                     {action === "cart"
// //                       ? "Please login to add items to your cart and start shopping."
// //                       : "Please login to save items to your wishlist."}
// //                   </p>
// //                 </div>

// //                 {/* CTAs */}
// //                 <div className="flex flex-col gap-3">
// //                   <motion.button
// //                     whileTap={{ scale: 0.97 }}
// //                     onClick={() => {
// //                       onClose();
// //                       router.push("/login");
// //                     }}
// //                     className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-amber-500/20"
// //                   >
// //                     <LogIn className="w-4 h-4" />
// //                     Login to Continue
// //                   </motion.button>

// //                   <button
// //                     onClick={() => {
// //                       onClose();
// //                       router.push("/register");
// //                     }}
// //                     className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 font-semibold rounded-xl text-sm transition-all"
// //                   >
// //                     Create an Account
// //                   </button>

// //                   <button
// //                     onClick={onClose}
// //                     className="w-full py-2.5 text-zinc-600 hover:text-zinc-400 text-sm font-medium transition-colors"
// //                   >
// //                     Maybe later
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           </motion.div>
// //         </>
// //       )}
// //     </AnimatePresence>
// //   );
// // }

// // // ─── Product Card ─────────────────────────────────────────────────────────────

// // export function ProductCard({
// //   product,
// //   onAddToCart,
// //   onWishlistToggle,
// //   isWished,
// //   compact,
// // }: ProductCardProps) {
// //   const { status }  = useSession();
   
// //   const isLoggedIn  = status === "authenticated";
 

// //   const [cartAdded,   setCartAdded]   = useState(false);
// //   const [cartBusy,    setCartBusy]    = useState(false);
// //   const [wishBusy,    setWishBusy]    = useState(false);
// //   const [imgError,    setImgError]    = useState(false);

// //   // Login prompt state
// //   const [promptOpen,  setPromptOpen]  = useState(false);
// //   const [promptAction, setPromptAction] = useState<"cart" | "wishlist">("cart");

// //   const src        = product.image ?? product.brand?.logo ?? null;
// //   const outOfStock = product.stock === 0;

// //   // ── Guard: show login modal if not authenticated ───────────────────────────

// //   const requireAuth = useCallback(
// //     (action: "cart" | "wishlist", fn: () => void) => {
// //       if (!isLoggedIn) {
// //         setPromptAction(action);
// //         setPromptOpen(true);
// //         return;
// //       }
// //       fn();
// //     },
// //     [isLoggedIn]
// //   );

// //   // ── Add to cart ────────────────────────────────────────────────────────────

// //   const handleCart = useCallback(() => {
// //     requireAuth("cart", async () => {
// //       setCartBusy(true);
// //       try {
// //         await onAddToCart(product.id);
// //         setCartAdded(true);
// //         toast.success(`${product.name} added to cart 🛒`);
// //         setTimeout(() => setCartAdded(false), 2500);
// //       } catch {
// //         toast.error("Failed to add to cart");
// //       } finally {
// //         setCartBusy(false);
// //       }
// //     });
// //   }, [requireAuth, onAddToCart, product.id, product.name]);

// //  const handleWish = useCallback(() => {
// //   console.log("❤️ wishlist clicked");
// //   console.log("LOGIN STATUS:", isLoggedIn);

// //   requireAuth("wishlist", async () => {
// //     console.log("✅ inside auth");

// //     setWishBusy(true);

// //     try {
// //       console.log("🚀 calling wishlist api");

// //       await onWishlistToggle(product.id);

// //       console.log("✅ wishlist success");

// //       toast.success(
// //         isWished
// //           ? "Removed from wishlist"
// //           : "Saved to wishlist ❤️"
// //       );
// //     } catch (error) {
// //       console.log("❌ wishlist error", error);

// //       toast.error("Wishlist action failed");
// //     } finally {
// //       setWishBusy(false);
// //     }
// //   });
// // }, [
// //   requireAuth,
// //   onWishlistToggle,
// //   product.id,
// //   isWished,
// //   isLoggedIn,
// // ]);
// //   return (
// //     <>
// //       <motion.div
// //         whileHover={{ y: -6, scale: 1.01 }}
// //         transition={{ type: "spring", stiffness: 320, damping: 22 }}
// //         className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
// //       >
// //         {/* ── Stock badges ────────────────────────────────────────────── */}
// //         <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
// //           {outOfStock && (
// //             <span className="px-2.5 py-1 bg-zinc-700 text-zinc-300 text-[10px] font-black rounded-lg">
// //               OUT OF STOCK
// //             </span>
// //           )}
// //           {!outOfStock && product.stock <= 5 && (
// //             <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg animate-pulse">
// //               ONLY {product.stock} LEFT
// //             </span>
// //           )}
// //         </div>

// //         {/* ── Wishlist button ──────────────────────────────────────────── */}
// //         <button
// //           onClick={handleWish}
// //           disabled={wishBusy}
// //           className={`absolute top-3 right-3 z-10 w-8 h-8 backdrop-blur-sm border rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-50 ${
// //             isWished
// //               ? "bg-red-500/20 border-red-500/50"
// //               : "bg-zinc-800/80 border-zinc-700 hover:border-red-400"
// //           }`}
// //           aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
// //           title={!isLoggedIn ? "Login to save" : undefined}
// //         >
// //           {wishBusy ? (
// //             <span className="w-3 h-3 border border-zinc-500 border-t-red-400 rounded-full animate-spin" />
// //           ) : (
// //             <Heart
// //               className={`w-3.5 h-3.5 transition-all ${
// //                 isWished ? "fill-red-500 text-red-500" : "text-zinc-400"
// //               }`}
// //             />
// //           )}

// //           {/* Lock overlay hint when not logged in */}
// //           {!isLoggedIn && (
// //             <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
// //               <Lock className="w-2.5 h-2.5 text-zinc-400" />
// //             </span>
// //           )}
// //         </button>

// //         {/* ── Product image ────────────────────────────────────────────── */}
// //         <Link href={`/products/${product.slug}`}>
// //           <div
// //             className={`relative ${compact ? "h-40" : "h-52"} bg-zinc-800/50 flex items-center justify-center overflow-hidden`}
// //           >
// //             {src && !imgError ? (
// //               <Image
// //                 src={src}
// //                 alt={product.name}
// //                 fill
// //                 sizes="(max-width: 640px) 50vw, 25vw"
// //                 className="object-cover group-hover:scale-105 transition-transform duration-500"
// //                 onError={() => setImgError(true)}
// //               />
// //             ) : (
// //               <div className="flex flex-col items-center gap-2 text-zinc-600">
// //                 <Package className="w-12 h-12" />
// //                 <span className="text-xs font-medium">{product.name.charAt(0)}</span>
// //               </div>
// //             )}

// //             {/* Add to cart hover overlay on image */}
// //             <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
// //               <button
// //                 onClick={(e) => { e.preventDefault(); handleCart(); }}
// //                 disabled={outOfStock || cartBusy}
// //                 className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
// //                   cartAdded
// //                     ? "bg-emerald-600 text-white"
// //                     : outOfStock
// //                     ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
// //                     : !isLoggedIn
// //                     ? "bg-amber-500/90 hover:bg-amber-500 text-zinc-900"
// //                     : "bg-amber-500 hover:bg-amber-400 text-zinc-900"
// //                 }`}
// //               >
// //                 {cartBusy ? (
// //                   <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
// //                 ) : !isLoggedIn ? (
// //                   <Lock className="w-4 h-4" />
// //                 ) : (
// //                   <ShoppingCart className="w-4 h-4" />
// //                 )}
// //                 {cartAdded
// //                   ? "Added ✓"
// //                   : outOfStock
// //                   ? "Out of Stock"
// //                   : !isLoggedIn
// //                   ? "Login to Add"
// //                   : "Add to Cart"}
// //               </button>
// //             </div>
// //           </div>
// //         </Link>

// //         {/* ── Info section ─────────────────────────────────────────────── */}
// //         <div className={compact ? "p-3" : "p-4"}>
// //           {product.brand && (
// //             <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
// //               {product.brand.name}
// //             </p>
// //           )}

// //           <Link href={`/products/${product.slug}`}>
// //             <h3
// //               className={`font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 ${
// //                 compact ? "text-xs" : "text-sm"
// //               }`}
// //             >
// //               {product.name}
// //             </h3>
// //           </Link>

// //           {product.category && (
// //             <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] rounded-full mb-2">
// //               {product.category.name}
// //             </span>
// //           )}

// //           {/* Price + cart button row */}
// //           <div className="flex items-center justify-between mt-2">
// //             <span
// //               className={`font-black text-amber-400 ${compact ? "text-base" : "text-xl"}`}
// //             >
// //               ₹{Number(product.price).toLocaleString("en-IN")}
// //             </span>

// //             <button
// //               onClick={handleCart}
// //               disabled={outOfStock || cartBusy}
// //               title={!isLoggedIn ? "Login to add to cart" : "Add to cart"}
// //               className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40 ${
// //                 !isLoggedIn
// //                   ? "bg-zinc-800 hover:bg-amber-500/20 border border-zinc-700 hover:border-amber-500/40 text-zinc-500 hover:text-amber-400"
// //                   : "bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:text-zinc-900"
// //               }`}
// //             >
// //               {cartBusy ? (
// //                 <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
// //               ) : !isLoggedIn ? (
// //                 <Lock className="w-3.5 h-3.5" />
// //               ) : (
// //                 <ShoppingCart className="w-3.5 h-3.5" />
// //               )}
// //             </button>
// //           </div>
// //         </div>
// //       </motion.div>

// //       {/* ── Login Prompt Modal ───────────────────────────────────────────── */}
// //       <LoginPromptModal
// //         open={promptOpen}
// //         onClose={() => setPromptOpen(false)}
// //         action={promptAction}
// //       />
// //     </>
// //   );
// // }

// // // ─── Skeleton ─────────────────────────────────────────────────────────────────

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
// "use client";

// import { useState, useCallback } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { AnimatePresence, motion } from "framer-motion";
// import { Heart, ShoppingCart, Package, X, LogIn, Lock } from "lucide-react";
// import { useSession } from "next-auth/react";
// import { toast } from "sonner";
// import type { Product } from "@/lib/services";
// import axios from "axios";

// // ─── Types ────────────────────────────────────────────────────────────────────

// interface ProductCardProps {
//   product:          Product;
//   onAddToCart:      (productId: string) => Promise<void>;
//   onWishlistToggle: (productId: string) => Promise<void>;
//   isWished:  boolean;
//   compact?:  boolean;
// }

// // ─── Login Prompt Modal ───────────────────────────────────────────────────────



// // ─── Product Card ─────────────────────────────────────────────────────────────

// export function ProductCard({
//   product,
//   onAddToCart,
//   onWishlistToggle,
//   isWished,
//   compact,
// }: ProductCardProps) {
//   const { status } = useSession();
//   const isLoggedIn = status === "authenticated";

//   const [cartAdded,    setCartAdded]    = useState(false);
//   const [cartBusy,     setCartBusy]     = useState(false);
//   const [wishBusy,     setWishBusy]     = useState(false);
//   const [imgError,     setImgError]     = useState(false);
//   const [promptOpen,   setPromptOpen]   = useState(false);
//   const [promptAction, setPromptAction] = useState<"cart" | "wishlist">("cart");

//   const src        = product.image ?? product.brand?.logo ?? null;
//   const outOfStock = product.stock === 0;

//   // ── Auth guard — returns true if logged in, otherwise opens modal ──────────
//   //
//   // ✅ FIX: Instead of passing a callback into requireAuth (which caused the
//   //         async fn to run unawaited), requireAuth now just returns a boolean.
//   //         handleCart / handleWish are plain async functions that call it first.
//   //
//   const requireAuth = useCallback(
//     (action: "cart" | "wishlist"): boolean => {
//       if (!isLoggedIn) {
//         setPromptAction(action);
//         setPromptOpen(true);
//         return false;          // ← caller should return early
//       }
//       return true;             // ← caller may proceed
//     },
//     [isLoggedIn]
//   );

//   // ── Add to cart ────────────────────────────────────────────────────────────

//   const handleCart = useCallback(async () => {
//     if (!requireAuth("cart")) return;   // ✅ guard — stops here if not logged in

//     setCartBusy(true);
//     try {
//       await onAddToCart(product.id);    // ✅ awaited properly
//       setCartAdded(true);
//       toast.success(`${product.name} added to cart 🛒`);
//       setTimeout(() => setCartAdded(false), 2500);
//     } catch {
//       toast.error("Failed to add to cart");
//     } finally {
//       setCartBusy(false);
//     }
//   }, [requireAuth, onAddToCart, product.id, product.name]);

//   // ── Wishlist toggle (like AND unlike) ─────────────────────────────────────

//   // const handleWish = useCallback(async () => {
//   //   if (!requireAuth("wishlist")) return; // ✅ guard — stops here if not logged in

//   //   setWishBusy(true);
//   //   try {
//   //     await onWishlistToggle(product.id); // ✅ awaited properly — works for both add AND remove
//   //     // isWished reflects state BEFORE this call, so we flip the message
//   //     toast.success(isWished ? "Removed from wishlist" : "Saved to wishlist ❤️");
//   //   } catch {
//   //     toast.error("Wishlist action failed");
//   //   } finally {
//   //     setWishBusy(false);
//   //   }
//   // }, [requireAuth, onWishlistToggle, product.id, isWished]);
//   // In ProductCard — handleWish fixed

// const handleWish = useCallback(async () => {
//   if (!requireAuth("wishlist")) return;

//   setWishBusy(true);
//   try {
//     await onWishlistToggle(product.id);

//     // ✅ isWished is the state BEFORE toggle, so flip the message
//     toast.success(isWished ? "Removed from wishlist" : "Saved to wishlist ❤️");

//   } catch (err: unknown) {
//     // ✅ Log the actual error so you can debug it
//     console.error("Wishlist error:", err);

//     const msg = axios.isAxiosError(err)
//       ? (err.response?.data?.message ?? "Wishlist action failed")
//       : "Wishlist action failed";

//     toast.error(msg);
//   } finally {
//     setWishBusy(false);
//   }
// }, [requireAuth, onWishlistToggle, product.id, isWished]);

//   // ─────────────────────────────────────────────────────────────────────────

//   return (
//     <>
//       <motion.div
//         whileHover={{ y: -6, scale: 1.01 }}
//         transition={{ type: "spring", stiffness: 320, damping: 22 }}
//         className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
//       >
//         {/* ── Stock badges ────────────────────────────────────────────── */}
//         <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
//           {outOfStock && (
//             <span className="px-2.5 py-1 bg-zinc-700 text-zinc-300 text-[10px] font-black rounded-lg">
//               OUT OF STOCK
//             </span>
//           )}
//           {!outOfStock && product.stock <= 5 && (
//             <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg animate-pulse">
//               ONLY {product.stock} LEFT
//             </span>
//           )}
//         </div>

//         {/* ── Wishlist heart button ────────────────────────────────────── */}
//         <button
//           onClick={handleWish}            // ← now a plain async fn, no callback wrapper
//           disabled={wishBusy}
//           aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
//           title={!isLoggedIn ? "Login to save" : isWished ? "Remove from wishlist" : "Add to wishlist"}
//           className={`absolute top-3 right-3 z-10 w-8 h-8 backdrop-blur-sm border rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-50 ${
//             isWished
//               ? "bg-red-500/20 border-red-500/50 hover:bg-red-500/30"
//               : "bg-zinc-800/80 border-zinc-700 hover:border-red-400"
//           }`}
//         >
//           {wishBusy ? (
//             <span className="w-3 h-3 border border-zinc-500 border-t-red-400 rounded-full animate-spin" />
//           ) : (
//             <motion.div
//               key={isWished ? "wished" : "unwished"}
//               initial={{ scale: 0.7 }}
//               animate={{ scale: 1 }}
//               transition={{ type: "spring", stiffness: 400, damping: 15 }}
//             >
//               <Heart
//                 className={`w-3.5 h-3.5 transition-all ${
//                   isWished ? "fill-red-500 text-red-500" : "text-zinc-400"
//                 }`}
//               />
//             </motion.div>
//           )}

//           {/* Lock badge for guests */}
//           {!isLoggedIn && (
//             <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
//               <Lock className="w-2.5 h-2.5 text-zinc-400" />
//             </span>
//           )}
//         </button>

//         {/* ── Product image ────────────────────────────────────────────── */}
//         <Link href={`/products/${product.slug}`}>
//           <div
//             className={`relative ${compact ? "h-40" : "h-52"} bg-zinc-800/50 flex items-center justify-center overflow-hidden`}
//           >
//             {src && !imgError ? (
//               <Image
//                 src={src}
//                 alt={product.name}
//                 fill
//                 sizes="(max-width: 640px) 50vw, 25vw"
//                 className="object-cover group-hover:scale-105 transition-transform duration-500"
//                 onError={() => setImgError(true)}
//               />
//             ) : (
//               <div className="flex flex-col items-center gap-2 text-zinc-600">
//                 <Package className="w-12 h-12" />
//                 <span className="text-xs font-medium">{product.name.charAt(0)}</span>
//               </div>
//             )}

//             {/* Hover Add-to-Cart overlay */}
//             <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
//               <button
//                 onClick={(e) => { e.preventDefault(); handleCart(); }}
//                 disabled={outOfStock || cartBusy}
//                 className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
//                   cartAdded
//                     ? "bg-emerald-600 text-white"
//                     : outOfStock
//                     ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
//                     : "bg-amber-500 hover:bg-amber-400 text-zinc-900"
//                 }`}
//               >
//                 {cartBusy ? (
//                   <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
//                 ) : cartAdded ? null : !isLoggedIn ? (
//                   <Lock className="w-4 h-4" />
//                 ) : (
//                   <ShoppingCart className="w-4 h-4" />
//                 )}
//                 {cartAdded
//                   ? "Added ✓"
//                   : outOfStock
//                   ? "Out of Stock"
//                   : !isLoggedIn
//                   ? "Login to Add"
//                   : "Add to Cart"}
//               </button>
//             </div>
//           </div>
//         </Link>

//         {/* ── Info ─────────────────────────────────────────────────────── */}
//         <div className={compact ? "p-3" : "p-4"}>
//           {product.brand && (
//             <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
//               {product.brand.name}
//             </p>
//           )}

//           <Link href={`/products/${product.slug}`}>
//             <h3
//               className={`font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 ${
//                 compact ? "text-xs" : "text-sm"
//               }`}
//             >
//               {product.name}
//             </h3>
//           </Link>

//           {product.category && (
//             <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] rounded-full mb-2">
//               {product.category.name}
//             </span>
//           )}

//           {/* Price + small cart button */}
//           <div className="flex items-center justify-between mt-2">
//             <span
//               className={`font-black text-amber-400 ${compact ? "text-base" : "text-xl"}`}
//             >
//               ₹{Number(product.price).toLocaleString("en-IN")}
//             </span>

//             <button
//               onClick={handleCart}
//               disabled={outOfStock || cartBusy}
//               title={!isLoggedIn ? "Login to add to cart" : "Add to cart"}
//               className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40 ${
//                 !isLoggedIn
//                   ? "bg-zinc-800 hover:bg-amber-500/20 border border-zinc-700 hover:border-amber-500/40 text-zinc-500 hover:text-amber-400"
//                   : "bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:text-zinc-900"
//               }`}
//             >
//               {cartBusy ? (
//                 <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
//               ) : !isLoggedIn ? (
//                 <Lock className="w-3.5 h-3.5" />
//               ) : (
//                 <ShoppingCart className="w-3.5 h-3.5" />
//               )}
//             </button>
//           </div>
//         </div>
//       </motion.div>

//       {/* ── Login Prompt Modal ───────────────────────────────────────────── */}
//       <LoginPromptModal
//         open={promptOpen}
//         onClose={() => setPromptOpen(false)}
//         action={promptAction}
//       />
//     </>
//   );
// }

// // ─── Skeleton ─────────────────────────────────────────────────────────────────

// export function ProductCardSkeleton({ compact }: { compact?: boolean }) {
//   return (
//     <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
//       <div className={`${compact ? "h-40" : "h-52"} bg-zinc-800`} />
//       <div className={`${compact ? "p-3" : "p-4"} space-y-2.5`}>
//         <div className="h-2 bg-zinc-800 rounded w-1/3" />
//         <div className="h-3 bg-zinc-800 rounded w-4/5" />
//         <div className="h-3 bg-zinc-800 rounded w-3/5" />
//         <div className="h-2 bg-zinc-800 rounded w-1/4" />
//         <div className="flex justify-between items-center">
//           <div className="h-5 bg-zinc-800 rounded w-1/3" />
//           <div className="w-8 h-8 bg-zinc-800 rounded-lg" />
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
// ✅ Check આઇકોન ઉમેર્યો છે
import { Heart, ShoppingCart, Package, X, LogIn, Lock, Check } from "lucide-react"; 
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import type { Product } from "@/lib/services";
import axios from "axios";   



function LoginPromptModal({
  open,
  onClose,
  action,
}: {
  open:    boolean;
  onClose: () => void;
  action:  "cart" | "wishlist";
}) {
  const router = useRouter();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{   opacity: 0, scale: 0.88, y: 24  }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="fixed inset-0 z-[90] flex items-center justify-center px-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto relative w-full max-w-sm bg-zinc-900 border border-zinc-700 rounded-3xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Amber accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-amber-400" />

              <div className="p-7">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-xl text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Icon */}
                <div className="flex justify-center mb-5">
                  <div className="relative">
                    <div className="w-16 h-16 bg-amber-500/15 border border-amber-500/30 rounded-2xl flex items-center justify-center">
                      {action === "cart" ? (
                        <ShoppingCart className="w-7 h-7 text-amber-400" />
                      ) : (
                        <Heart className="w-7 h-7 text-red-400" />
                      )}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center">
                      <Lock className="w-3.5 h-3.5 text-zinc-400" />
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="text-center mb-6">
                  <h3 className="text-lg font-black text-zinc-100 mb-2">
                    Login Required
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {action === "cart"
                      ? "Please login to add items to your cart and start shopping."
                      : "Please login to save items to your wishlist."}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { onClose(); router.push("/login"); }}
                    className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-black rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-amber-500/20"
                  >
                    <LogIn className="w-4 h-4" />
                    Login to Continue
                  </motion.button>

                  <button
                    onClick={() => { onClose(); router.push("/register"); }}
                    className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 font-semibold rounded-xl text-sm transition-all"
                  >
                    Create an Account
                  </button>

                  <button
                    onClick={onClose}
                    className="w-full py-2.5 text-zinc-600 hover:text-zinc-400 text-sm font-medium transition-colors"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
// ─── Types ────────────────────────────────────────────────────────────────────

interface ProductCardProps {
  product:          Product;
  onAddToCart:      (productId: string) => Promise<void>;
  onWishlistToggle: (productId: string) => Promise<void>;
  isWished:         boolean;
  isAlreadyInCart?: boolean; // ✅ Redux માંથી પાસ કરેલી પ્રોપ અહિયાં લીધી
  compact?:         boolean;
}

// ─── Login Prompt Modal ───────────────────────────────────────────────────────
// (LoginPromptModal કોડ સેમ રહેશે એટલે અહિયાં રીપીટ નથી કર્યો...)

// ─── Product Card ─────────────────────────────────────────────────────────────

export function ProductCard({
  product,
  onAddToCart,
  onWishlistToggle,
  isWished,
  isAlreadyInCart = false, // ✅ ડિફોલ્ટ વેલ્યુ false સેટ કરી
  compact,
}: ProductCardProps) {
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";
  const router = useRouter(); // ✅ રીડાયરેક્શન માટે રાઉટર

  const [cartAdded,    setCartAdded]    = useState(false);
  const [cartBusy,     setCartBusy]     = useState(false);
  const [wishBusy,     setWishBusy]     = useState(false);
  const [imgError,     setImgError]     = useState(false);
  const [promptOpen,   setPromptOpen]   = useState(false);
  const [promptAction, setPromptAction] = useState<"cart" | "wishlist">("cart");

  const src        = product.image ?? product.brand?.logo ?? null;
  const outOfStock = product.stock === 0;

  // ── Auth guard ───────────────────────────────────────────────────────────
  const requireAuth = useCallback(
    (action: "cart" | "wishlist"): boolean => {
      if (!isLoggedIn) {
        setPromptAction(action);
        setPromptOpen(true);
        return false;
      }
      return true;
    },
    [isLoggedIn]
  );

  // ── Add to cart ────────────────────────────────────────────────────────────
  const handleCart = useCallback(async () => {
    if (!requireAuth("cart")) return;

    setCartBusy(true);
    try {
      await onAddToCart(product.id);
      setCartAdded(true);
      toast.success(`${product.name} added to cart 🛒`);
      setTimeout(() => setCartAdded(false), 2500);
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setCartBusy(false);
    }
  }, [requireAuth, onAddToCart, product.id, product.name]);

  // ── Wishlist toggle ────────────────────────────────────────────────────────
  const handleWish = useCallback(async () => {
    if (!requireAuth("wishlist")) return;

    setWishBusy(true);
    try {
      await onWishlistToggle(product.id);
      toast.success(isWished ? "Removed from wishlist" : "Saved to wishlist ❤️");
    } catch (err: unknown) {
      console.error("Wishlist error:", err);
      const msg = axios.isAxiosError(err)
        ? (err.response?.data?.message ?? "Wishlist action failed")
        : "Wishlist action failed";
      toast.error(msg);
    } finally {
      setWishBusy(false);
    }
  }, [requireAuth, onWishlistToggle, product.id, isWished]);

  return (
    <>
      <motion.div
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        className="group relative bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
      >
        {/* ── Stock badges ────────────────────────────────────────────── */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {outOfStock && (
            <span className="px-2.5 py-1 bg-zinc-700 text-zinc-300 text-[10px] font-black rounded-lg">
              OUT OF STOCK
            </span>
          )}
          {!outOfStock && product.stock <= 5 && (
            <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-black rounded-lg animate-pulse">
              ONLY {product.stock} LEFT
            </span>
          )}
        </div>

        {/* ── Wishlist heart button ────────────────────────────────────── */}
        <button
          onClick={handleWish}
          disabled={wishBusy}
          aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 z-10 w-8 h-8 backdrop-blur-sm border rounded-full flex items-center justify-center transition-all hover:scale-110 disabled:opacity-50 ${
            isWished
              ? "bg-red-500/20 border-red-500/50 hover:bg-red-500/30"
              : "bg-zinc-800/80 border-zinc-700 hover:border-red-400"
          }`}
        >
          {wishBusy ? (
            <span className="w-3 h-3 border border-zinc-500 border-t-red-400 rounded-full animate-spin" />
          ) : (
            <motion.div key={isWished ? "wished" : "unwished"} initial={{ scale: 0.7 }} animate={{ scale: 1 }}>
              <Heart className={`w-3.5 h-3.5 ${isWished ? "fill-red-500 text-red-500" : "text-zinc-400"}`} />
            </motion.div>
          )}
        </button>

        {/* ── Product image ────────────────────────────────────────────── */}
        <Link href={`/products/${product.slug}`}>
          <div className={`relative ${compact ? "h-40" : "h-52"} bg-zinc-800/50 flex items-center justify-center overflow-hidden`}>
            {src && !imgError ? (
              <Image
                src={src}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-zinc-600">
                <Package className="w-12 h-12" />
                <span className="text-xs font-medium">{product.name.charAt(0)}</span>
              </div>
            )}

            {/* ✅ Hover Add-to-Cart overlay */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  // 🛒 જો ઓલરેડી કાર્ટમાં હોય, તો સીધો કાર્ટ પેજ પર મોકલો
                  if (isAlreadyInCart) {
                    router.push("/cart");
                  } else {
                    handleCart();
                  }
                }}
                disabled={(!isAlreadyInCart && outOfStock) || cartBusy}
                className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all ${
                  isAlreadyInCart
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white" // 👈 ઓલરેડી એડ હોય ત્યારે ગ્રીન લુક
                    : cartAdded
                    ? "bg-emerald-600 text-white"
                    : outOfStock
                    ? "bg-zinc-700 text-zinc-400 cursor-not-allowed"
                    : "bg-amber-500 hover:bg-amber-400 text-zinc-900"
                }`}
              >
                {cartBusy ? (
                  <span className="w-4 h-4 border-2 border-zinc-900/30 border-t-zinc-900 rounded-full animate-spin" />
                ) : isAlreadyInCart ? (
                  <Check className="w-4 h-4" /> // 👈 ચેકમાર્ક આઇકોન
                ) : !isLoggedIn ? (
                  <Lock className="w-4 h-4" />
                ) : (
                  <ShoppingCart className="w-4 h-4" />
                )}
                
                {isAlreadyInCart
                  ? "Go to Cart" // 👈 કન્ડિશનલ ટેક્સ્ટ
                  : cartAdded
                  ? "Added ✓"
                  : outOfStock
                  ? "Out of Stock"
                  : !isLoggedIn
                  ? "Login to Add"
                  : "Add to Cart"}
              </button>
            </div>
          </div>
        </Link>

        {/* ── Info ─────────────────────────────────────────────────────── */}
        <div className={compact ? "p-3" : "p-4"}>
          {product.brand && (
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">
              {product.brand.name}
            </p>
          )}

          <Link href={`/products/${product.slug}`}>
            <h3 className={`font-bold text-zinc-100 hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 ${compact ? "text-xs" : "text-sm"}`}>
              {product.name}
            </h3>
          </Link>

          {product.category && (
            <span className="inline-block px-2 py-0.5 bg-zinc-800 text-zinc-400 text-[10px] rounded-full mb-2">
              {product.category.name}
            </span>
          )}

          {/* ✅ Price + small bottom right cart button */}
          <div className="flex items-center justify-between mt-2">
            <span className={`font-black text-amber-400 ${compact ? "text-base" : "text-xl"}`}>
              ₹{Number(product.price).toLocaleString("en-IN")}
            </span>

            <button
              onClick={(e) => {
                e.preventDefault();
                if (isAlreadyInCart) {
                  router.push("/cart");
                } else {
                  handleCart();
                }
              }}
              disabled={(!isAlreadyInCart && outOfStock) || cartBusy}
              title={isAlreadyInCart ? "Go to cart" : !isLoggedIn ? "Login to add to cart" : "Add to cart"}
              className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-40 ${
                isAlreadyInCart
                  ? "bg-emerald-500/10 hover:bg-emerald-500 border border-emerald-500/30 text-emerald-400 hover:text-white" // 👈 ગ્રીન થીમ
                  : !isLoggedIn
                  ? "bg-zinc-800 hover:bg-amber-500/20 border border-zinc-700 hover:border-amber-500/40 text-zinc-500 hover:text-amber-400"
                  : "bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-500 hover:text-zinc-900"
              }`}
            >
              {cartBusy ? (
                <span className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
              ) : isAlreadyInCart ? (
                <Check className="w-3.5 h-3.5" /> // 👈 ચેકમાર્ક આઇકોન
              ) : !isLoggedIn ? (
                <Lock className="w-3.5 h-3.5" />
              ) : (
                <ShoppingCart className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* ── Login Prompt Modal ───────────────────────────────────────────── */}
      <LoginPromptModal open={promptOpen} onClose={() => setPromptOpen(false)} action={promptAction} />
    </>
  );
}