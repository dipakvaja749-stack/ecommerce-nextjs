// // // // // "use client";

// // // // // import { useEffect, useState, useTransition } from "react";
// // // // // import {
// // // // //   getProducts,
// // // // //   createProduct,
// // // // //   updateProduct,
// // // // //   deleteProduct,
// // // // // } from "@/app/lib/actions/product/product.controller"; // adjust path to your controller

// // // // // // ─── Types ────────────────────────────────────────────────────────────────────

// // // // // interface Product {
// // // // //   id: string;
// // // // //   name: string;
// // // // //   slug: string;
// // // // //   price: number;
// // // // //   stock: number;
// // // // //   description?: string;
// // // // //   createdAt?: string;
// // // // // }

// // // // // interface Toast {
// // // // //   id: number;
// // // // //   message: string;
// // // // //   type: "success" | "error";
// // // // // }

// // // // // const EMPTY_FORM = {
// // // // //   name: "",
// // // // //   price: "",
// // // // //   stock: "",
// // // // //   description: "",
// // // // // };

// // // // // // ─── Toast Component ──────────────────────────────────────────────────────────

// // // // // function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
// // // // //   return (
// // // // //     <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
// // // // //       {toasts.map((t) => (
// // // // //         <div
// // // // //           key={t.id}
// // // // //           onClick={() => dismiss(t.id)}
// // // // //           className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all duration-300
// // // // //             ${t.type === "success"
// // // // //               ? "bg-emerald-950 border-emerald-700 text-emerald-300"
// // // // //               : "bg-red-950 border-red-700 text-red-300"
// // // // //             }`}
// // // // //         >
// // // // //           <span className="text-base">{t.type === "success" ? "✓" : "✕"}</span>
// // // // //           {t.message}
// // // // //         </div>
// // // // //       ))}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // ─── Modal Component ──────────────────────────────────────────────────────────

// // // // // function Modal({
// // // // //   open,
// // // // //   onClose,
// // // // //   title,
// // // // //   children,
// // // // // }: {
// // // // //   open: boolean;
// // // // //   onClose: () => void;
// // // // //   title: string;
// // // // //   children: React.ReactNode;
// // // // // }) {
// // // // //   if (!open) return null;
// // // // //   return (
// // // // //     <div
// // // // //       className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm"
// // // // //       onClick={onClose}
// // // // //     >
// // // // //       <div
// // // // //         className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl p-8"
// // // // //         onClick={(e) => e.stopPropagation()}
// // // // //       >
// // // // //         <button
// // // // //           onClick={onClose}
// // // // //           className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 transition-colors text-xl leading-none"
// // // // //         >
// // // // //           ×
// // // // //         </button>
// // // // //         <h2 className="text-lg font-semibold text-zinc-100 mb-6 tracking-tight">{title}</h2>
// // // // //         {children}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // ─── Product Form ─────────────────────────────────────────────────────────────

// // // // // function ProductForm({
// // // // //   initial,
// // // // //   onSubmit,
// // // // //   isPending,
// // // // // }: {
// // // // //   initial: typeof EMPTY_FORM;
// // // // //   onSubmit: (data: typeof EMPTY_FORM) => void;
// // // // //   isPending: boolean;
// // // // // }) {
// // // // //   const [form, setForm] = useState(initial);

// // // // //   useEffect(() => {
// // // // //     setForm(initial);
// // // // //   }, [initial]);

// // // // //   const field = (key: keyof typeof EMPTY_FORM) =>
// // // // //     ({
// // // // //       value: form[key],
// // // // //       onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// // // // //         setForm((prev) => ({ ...prev, [key]: e.target.value })),
// // // // //     } as const);

// // // // //   return (
// // // // //     <div className="flex flex-col gap-4">
// // // // //       <div>
// // // // //         <label className="block text-xs text-zinc-400 mb-1.5 uppercase tracking-widest">Name *</label>
// // // // //         <input
// // // // //           {...field("name")}
// // // // //           placeholder="Product name"
// // // // //           className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
// // // // //         />
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div>
// // // // //           <label className="block text-xs text-zinc-400 mb-1.5 uppercase tracking-widest">Price *</label>
// // // // //           <input
// // // // //             {...field("price")}
// // // // //             type="number"
// // // // //             placeholder="0.00"
// // // // //             className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
// // // // //           />
// // // // //         </div>
// // // // //         <div>
// // // // //           <label className="block text-xs text-zinc-400 mb-1.5 uppercase tracking-widest">Stock *</label>
// // // // //           <input
// // // // //             {...field("stock")}
// // // // //             type="number"
// // // // //             placeholder="0"
// // // // //             className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors"
// // // // //           />
// // // // //         </div>
// // // // //       </div>
// // // // //       <div>
// // // // //         <label className="block text-xs text-zinc-400 mb-1.5 uppercase tracking-widest">Description</label>
// // // // //         <textarea
// // // // //           {...field("description")}
// // // // //           placeholder="Optional description…"
// // // // //           rows={3}
// // // // //           className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
// // // // //         />
// // // // //       </div>
// // // // //       <button
// // // // //         onClick={() => onSubmit(form)}
// // // // //         disabled={isPending}
// // // // //         className="mt-2 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors"
// // // // //       >
// // // // //         {isPending ? "Saving…" : "Save Product"}
// // // // //       </button>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // ─── Delete Confirm ───────────────────────────────────────────────────────────

// // // // // function DeleteConfirm({
// // // // //   product,
// // // // //   onConfirm,
// // // // //   onCancel,
// // // // //   isPending,
// // // // // }: {
// // // // //   product: Product;
// // // // //   onConfirm: () => void;
// // // // //   onCancel: () => void;
// // // // //   isPending: boolean;
// // // // // }) {
// // // // //   return (
// // // // //     <div className="flex flex-col gap-5">
// // // // //       <p className="text-zinc-400 text-sm leading-relaxed">
// // // // //         Are you sure you want to delete{" "}
// // // // //         <span className="text-zinc-100 font-medium">{product.name}</span>? This action cannot be undone.
// // // // //       </p>
// // // // //       <div className="flex gap-3">
// // // // //         <button
// // // // //           onClick={onCancel}
// // // // //           className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
// // // // //         >
// // // // //           Cancel
// // // // //         </button>
// // // // //         <button
// // // // //           onClick={onConfirm}
// // // // //           disabled={isPending}
// // // // //           className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
// // // // //         >
// // // // //           {isPending ? "Deleting…" : "Delete"}
// // // // //         </button>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // ─── Skeleton Row ─────────────────────────────────────────────────────────────

// // // // // function SkeletonRow() {
// // // // //   return (
// // // // //     <tr className="border-b border-zinc-800">
// // // // //       {[120, 64, 64, 80, 90].map((w, i) => (
// // // // //         <td key={i} className="px-5 py-4">
// // // // //           <div
// // // // //             className="h-3.5 bg-zinc-800 rounded animate-pulse"
// // // // //             style={{ width: `${w}px` }}
// // // // //           />
// // // // //         </td>
// // // // //       ))}
// // // // //     </tr>
// // // // //   );
// // // // // }

// // // // // // ─── Badge ────────────────────────────────────────────────────────────────────

// // // // // function StockBadge({ stock }: { stock: number }) {
// // // // //   if (stock === 0)
// // // // //     return (
// // // // //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-950 text-red-400 border border-red-900">
// // // // //         Out of stock
// // // // //       </span>
// // // // //     );
// // // // //   if (stock < 10)
// // // // //     return (
// // // // //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-950 text-amber-400 border border-amber-900">
// // // // //         Low — {stock}
// // // // //       </span>
// // // // //     );
// // // // //   return (
// // // // //     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-950 text-emerald-400 border border-emerald-900">
// // // // //       {stock} in stock
// // // // //     </span>
// // // // //   );
// // // // // }

// // // // // // ─── Page ─────────────────────────────────────────────────────────────────────

// // // // // export default function ProductsPage() {
// // // // //   const [products, setProducts] = useState<Product[]>([]);
// // // // //   const [loading, setLoading] = useState(true);

// // // // //   // Modal state
// // // // //   const [createOpen, setCreateOpen] = useState(false);
// // // // //   const [editTarget, setEditTarget] = useState<Product | null>(null);
// // // // //   const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

// // // // //   // Transitions
// // // // //   const [isSaving, startSaving] = useTransition();
// // // // //   const [isDeleting, startDeleting] = useTransition();

// // // // //   // Toast
// // // // //   const [toasts, setToasts] = useState<Toast[]>([]);

// // // // //   const pushToast = (message: string, type: "success" | "error") => {
// // // // //     const id = Date.now();
// // // // //     setToasts((prev) => [...prev, { id, message, type }]);
// // // // //     setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
// // // // //   };

// // // // //   const dismissToast = (id: number) =>
// // // // //     setToasts((prev) => prev.filter((t) => t.id !== id));

// // // // //   // Search / filter
// // // // //   const [search, setSearch] = useState("");

// // // // //   const filtered = products.filter((p) =>
// // // // //     p.name.toLowerCase().includes(search.toLowerCase())
// // // // //   );

// // // // //   // ── Load ──────────────────────────────────────────────────────────────────

// // // // //   const load = async () => {
// // // // //     setLoading(true);
// // // // //     const res = await getProducts();
// // // // //     if (res.success) setProducts((res.data as Product[]) ?? []);
// // // // //     else pushToast(res.message ?? "Failed to load products", "error");
// // // // //     setLoading(false);
// // // // //   };

// // // // //   useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

// // // // //   // ── Create ────────────────────────────────────────────────────────────────

// // // // //   const handleCreate = (form: typeof EMPTY_FORM) => {
// // // // //     startSaving(async () => {
// // // // //       const res = await createProduct({
// // // // //         name: form.name,
// // // // //         price: parseFloat(form.price),
// // // // //         stock: parseInt(form.stock, 10),
// // // // //         description: form.description || undefined,
// // // // //       });
// // // // //       if (res.success) {
// // // // //         pushToast(res.message ?? "Product created", "success");
// // // // //         setCreateOpen(false);
// // // // //         await load();
// // // // //       } else {
// // // // //         pushToast(res.message ?? "Failed to create product", "error");
// // // // //       }
// // // // //     });
// // // // //   };

// // // // //   // ── Update ────────────────────────────────────────────────────────────────

// // // // //   const handleUpdate = (form: typeof EMPTY_FORM) => {
// // // // //     if (!editTarget) return;
// // // // //     startSaving(async () => {
// // // // //       const res = await updateProduct(editTarget.id, {
// // // // //         name: form.name,
// // // // //         price: parseFloat(form.price),
// // // // //         stock: parseInt(form.stock, 10),
// // // // //         description: form.description || undefined,
// // // // //       });
// // // // //       if (res.success) {
// // // // //         pushToast(res.message ?? "Product updated", "success");
// // // // //         setEditTarget(null);
// // // // //         await load();
// // // // //       } else {
// // // // //         pushToast(res.message ?? "Failed to update product", "error");
// // // // //       }
// // // // //     });
// // // // //   };

// // // // //   // ── Delete ────────────────────────────────────────────────────────────────

// // // // //   const handleDelete = () => {
// // // // //     if (!deleteTarget) return;
// // // // //     startDeleting(async () => {
// // // // //       const res = await deleteProduct(deleteTarget.id);
// // // // //       if (res.success) {
// // // // //         pushToast(res.message ?? "Product deleted", "success");
// // // // //         setDeleteTarget(null);
// // // // //         await load();
// // // // //       } else {
// // // // //         pushToast(res.message ?? "Failed to delete product", "error");
// // // // //       }
// // // // //     });
// // // // //   };

// // // // //   // ─────────────────────────────────────────────────────────────────────────

// // // // //   return (
// // // // //     <>
// // // // //       {/* ── Google Font ───────────────────────────────────────────────────── */}
// // // // //       <style>{`
// // // // //         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
// // // // //         * { font-family: 'Syne', sans-serif; }
// // // // //         .mono { font-family: 'JetBrains Mono', monospace; }
// // // // //       `}</style>

// // // // //       <div className="min-h-screen bg-zinc-950 text-zinc-100">
// // // // //         {/* ── Header ──────────────────────────────────────────────────────── */}
// // // // //         <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-30">
// // // // //           <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
// // // // //             <div className="flex items-center gap-3">
// // // // //               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center">
// // // // //                 <span className="text-zinc-950 text-sm font-bold">P</span>
// // // // //               </div>
// // // // //               <span className="text-base font-bold tracking-tight">Products</span>
// // // // //               <span className="mono text-xs text-zinc-600 bg-zinc-900 border border-zinc-800 rounded px-2 py-0.5">
// // // // //                 {loading ? "…" : products.length} items
// // // // //               </span>
// // // // //             </div>

// // // // //             <div className="flex items-center gap-3">
// // // // //               <input
// // // // //                 type="text"
// // // // //                 placeholder="Search products…"
// // // // //                 value={search}
// // // // //                 onChange={(e) => setSearch(e.target.value)}
// // // // //                 className="hidden sm:block bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 w-52 transition-colors"
// // // // //               />
// // // // //               <button
// // // // //                 onClick={() => setCreateOpen(true)}
// // // // //                 className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
// // // // //               >
// // // // //                 <span className="text-base leading-none">+</span> New Product
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </header>

// // // // //         {/* ── Main ────────────────────────────────────────────────────────── */}
// // // // //         <main className="max-w-6xl mx-auto px-6 py-8">
// // // // //           {/* Mobile search */}
// // // // //           <div className="sm:hidden mb-4">
// // // // //             <input
// // // // //               type="text"
// // // // //               placeholder="Search products…"
// // // // //               value={search}
// // // // //               onChange={(e) => setSearch(e.target.value)}
// // // // //               className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
// // // // //             />
// // // // //           </div>

// // // // //           {/* Table card */}
// // // // //           <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
// // // // //             <div className="overflow-x-auto">
// // // // //               <table className="w-full text-sm">
// // // // //                 <thead>
// // // // //                   <tr className="border-b border-zinc-800 bg-zinc-950/40">
// // // // //                     <th className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-zinc-500 font-semibold">
// // // // //                       Name
// // // // //                     </th>
// // // // //                     <th className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-zinc-500 font-semibold">
// // // // //                       Slug
// // // // //                     </th>
// // // // //                     <th className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-zinc-500 font-semibold">
// // // // //                       Price
// // // // //                     </th>
// // // // //                     <th className="text-left px-5 py-3.5 text-xs uppercase tracking-widest text-zinc-500 font-semibold">
// // // // //                       Stock
// // // // //                     </th>
// // // // //                     <th className="px-5 py-3.5" />
// // // // //                   </tr>
// // // // //                 </thead>
// // // // //                 <tbody>
// // // // //                   {loading ? (
// // // // //                     Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
// // // // //                   ) : filtered.length === 0 ? (
// // // // //                     <tr>
// // // // //                       <td colSpan={5} className="px-5 py-16 text-center text-zinc-600">
// // // // //                         {search ? `No products matching "${search}"` : "No products yet — create one above."}
// // // // //                       </td>
// // // // //                     </tr>
// // // // //                   ) : (
// // // // //                     filtered.map((product) => (
// // // // //                       <tr
// // // // //                         key={product.id}
// // // // //                         className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/40 transition-colors group"
// // // // //                       >
// // // // //                         <td className="px-5 py-4">
// // // // //                           <span className="font-semibold text-zinc-100">{product.name}</span>
// // // // //                           {product.description && (
// // // // //                             <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{product.description}</p>
// // // // //                           )}
// // // // //                         </td>
// // // // //                         <td className="px-5 py-4">
// // // // //                           <span className="mono text-xs text-zinc-500 bg-zinc-800 px-2 py-1 rounded">
// // // // //                             {product.slug}
// // // // //                           </span>
// // // // //                         </td>
// // // // //                         <td className="px-5 py-4">
// // // // //                           <span className="mono font-medium text-amber-400">
// // // // //                             ${Number(product.price).toFixed(2)}
// // // // //                           </span>
// // // // //                         </td>
// // // // //                         <td className="px-5 py-4">
// // // // //                           <StockBadge stock={product.stock} />
// // // // //                         </td>
// // // // //                         <td className="px-5 py-4">
// // // // //                           <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
// // // // //                             <button
// // // // //                               onClick={() =>
// // // // //                                 setEditTarget(product)
// // // // //                               }
// // // // //                               className="text-xs px-3 py-1.5 border border-zinc-700 hover:border-amber-500 hover:text-amber-400 rounded-md transition-colors"
// // // // //                             >
// // // // //                               Edit
// // // // //                             </button>
// // // // //                             <button
// // // // //                               onClick={() => setDeleteTarget(product)}
// // // // //                               className="text-xs px-3 py-1.5 border border-zinc-700 hover:border-red-500 hover:text-red-400 rounded-md transition-colors"
// // // // //                             >
// // // // //                               Delete
// // // // //                             </button>
// // // // //                           </div>
// // // // //                         </td>
// // // // //                       </tr>
// // // // //                     ))
// // // // //                   )}
// // // // //                 </tbody>
// // // // //               </table>
// // // // //             </div>
// // // // //           </div>

// // // // //           {/* Footer stats */}
// // // // //           {!loading && products.length > 0 && (
// // // // //             <div className="mt-4 flex items-center gap-6 text-xs text-zinc-600 mono">
// // // // //               <span>
// // // // //                 Total value:{" "}
// // // // //                 <span className="text-zinc-400">
// // // // //                   ${products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toFixed(2)}
// // // // //                 </span>
// // // // //               </span>
// // // // //               <span>
// // // // //                 Out of stock:{" "}
// // // // //                 <span className="text-zinc-400">
// // // // //                   {products.filter((p) => p.stock === 0).length}
// // // // //                 </span>
// // // // //               </span>
// // // // //             </div>
// // // // //           )}
// // // // //         </main>
// // // // //       </div>

// // // // //       {/* ── Create Modal ───────────────────────────────────────────────────── */}
// // // // //       <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
// // // // //         <ProductForm initial={EMPTY_FORM} onSubmit={handleCreate} isPending={isSaving} />
// // // // //       </Modal>

// // // // //       {/* ── Edit Modal ─────────────────────────────────────────────────────── */}
// // // // //       <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
// // // // //         {editTarget && (
// // // // //           <ProductForm
// // // // //             initial={{
// // // // //               name: editTarget.name,
// // // // //               price: String(editTarget.price),
// // // // //               stock: String(editTarget.stock),
// // // // //               description: editTarget.description ?? "",
// // // // //             }}
// // // // //             onSubmit={handleUpdate}
// // // // //             isPending={isSaving}
// // // // //           />
// // // // //         )}
// // // // //       </Modal>

// // // // //       {/* ── Delete Modal ───────────────────────────────────────────────────── */}
// // // // //       <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
// // // // //         {deleteTarget && (
// // // // //           <DeleteConfirm
// // // // //             product={deleteTarget}
// // // // //             onConfirm={handleDelete}
// // // // //             onCancel={() => setDeleteTarget(null)}
// // // // //             isPending={isDeleting}
// // // // //           />
// // // // //         )}
// // // // //       </Modal>

// // // // //       {/* ── Toasts ─────────────────────────────────────────────────────────── */}
// // // // //       <ToastContainer toasts={toasts} dismiss={dismissToast} />
// // // // //     </>
// // // // //   );
// // // // // }
// // // // "use client";

// // // // import { useEffect, useRef, useState, useTransition } from "react";
// // // // import {
// // // //   getProducts,
// // // //   createProduct,
// // // //   updateProduct,
// // // //   deleteProduct,
// // // // } from "@/app/lib/actions/product/product.controller"; // ← adjust path

// // // // // ─── Types ────────────────────────────────────────────────────────────────────

// // // // interface Category { id: string; name: string; slug: string; }
// // // // interface Brand    { id: string; name: string; slug: string; logo?: string; }

// // // // interface Product {
// // // //   id: string;
// // // //   name: string;
// // // //   slug: string;
// // // //   description?: string;
// // // //   sku: string;
// // // //   price: number;
// // // //   stock: number;
// // // //   image?: string;
// // // //   category?: Category;
// // // //   brand?: Brand;
// // // // }

// // // // interface Pagination {
// // // //   total: number; page: number; limit: number; totalPages: number;
// // // // }

// // // // interface Toast { id: number; message: string; type: "success" | "error"; }

// // // // const EMPTY_FORM = {
// // // //   name: "", description: "", sku: "",
// // // //   price: "", stock: "",
// // // //   image: "", categoryId: "", brandId: "",
// // // // };

// // // // // ─── Toast ────────────────────────────────────────────────────────────────────

// // // // function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
// // // //   return (
// // // //     <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
// // // //       {toasts.map((t) => (
// // // //         <div
// // // //           key={t.id}
// // // //           onClick={() => dismiss(t.id)}
// // // //           className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
// // // //             ${t.type === "success"
// // // //               ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
// // // //               : "bg-zinc-900 border-red-700/60 text-red-400"}`}
// // // //         >
// // // //           <span>{t.type === "success" ? "✓" : "✕"}</span>
// // // //           {t.message}
// // // //         </div>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // }

// // // // // ─── Modal ────────────────────────────────────────────────────────────────────

// // // // function Modal({ open, onClose, title, children }: {
// // // //   open: boolean; onClose: () => void; title: string; children: React.ReactNode;
// // // // }) {
// // // //   useEffect(() => {
// // // //     const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
// // // //     if (open) document.addEventListener("keydown", handler);
// // // //     return () => document.removeEventListener("keydown", handler);
// // // //   }, [open, onClose]);

// // // //   if (!open) return null;
// // // //   return (
// // // //     <div
// // // //       className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm"
// // // //       onClick={onClose}
// // // //     >
// // // //       <div
// // // //         className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-7"
// // // //         onClick={(e) => e.stopPropagation()}
// // // //       >
// // // //         <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none transition-colors">
// // // //           ×
// // // //         </button>
// // // //         <h2 className="text-base font-semibold text-zinc-100 mb-5 tracking-tight">{title}</h2>
// // // //         {children}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // // ─── Input primitive ──────────────────────────────────────────────────────────

// // // // const inputCls = "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
// // // // const labelCls = "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// // // // // ─── Product Form ─────────────────────────────────────────────────────────────
// // // // // ─── Product Form ─────────────────────────────────────────────────────────────

// // // // function ProductForm({ initial, onSubmit, isPending }: {
// // // //   initial: typeof EMPTY_FORM;
// // // //   onSubmit: (data: typeof EMPTY_FORM) => void;
// // // //   isPending: boolean;
// // // // }) {
// // // //   const [form, setForm] = useState(initial);
// // // //   const [uploadMode, setUploadMode] = useState<"url" | "file">("url");
// // // //   const fileRef = useRef<HTMLInputElement>(null);

// // // //   useEffect(() => setForm(initial), [initial]);

// // // //   const set = (k: keyof typeof EMPTY_FORM) =>
// // // //     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// // // //       setForm((p) => ({ ...p, [k]: e.target.value }));

// // // //   // Handle file selection → convert to base64
// // // //   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // //     const file = e.target.files?.[0];
// // // //     if (!file) return;

// // // //     if (!file.type.startsWith("image/")) {
// // // //       alert("Please select an image file (jpg, png, webp, etc.)");
// // // //       if (fileRef.current) fileRef.current.value = "";
// // // //       return;
// // // //     }

// // // //     const reader = new FileReader();
// // // //     reader.onloadend = () => {
// // // //       setForm((p) => ({ ...p, image: reader.result as string }));
// // // //     };
// // // //     reader.readAsDataURL(file);
// // // //   };

// // // //   const clearImage = () => {
// // // //     setForm((p) => ({ ...p, image: "" }));
// // // //     if (fileRef.current) fileRef.current.value = "";
// // // //   };

// // // //   return (
// // // //     <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-1">

// // // //       {/* Image preview */}
// // // //       {form.image && (
// // // //         <div className="relative w-full h-36 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group">
// // // //           <img
// // // //             src={form.image}
// // // //             alt="preview"
// // // //             className="w-full h-full object-cover"
// // // //             onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
// // // //           />
// // // //           <button
// // // //             type="button"
// // // //             onClick={clearImage}
// // // //             className="absolute top-2 right-2 bg-zinc-950/80 hover:bg-red-600 text-white text-xs px-2 py-1 rounded-md border border-zinc-700 transition-colors"
// // // //           >
// // // //             Remove
// // // //           </button>
// // // //         </div>
// // // //       )}

// // // //       {/* Toggle: URL vs File Upload */}
// // // //       <div className="flex items-center gap-2">
// // // //         <button
// // // //           type="button"
// // // //           onClick={() => { setUploadMode("url"); clearImage(); }}
// // // //           className={`text-[11px] px-3 py-1.5 rounded-md border transition-colors ${
// // // //             uploadMode === "url"
// // // //               ? "bg-zinc-800 border-zinc-600 text-zinc-200"
// // // //               : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
// // // //           }`}
// // // //         >
// // // //           Image URL
// // // //         </button>
// // // //         <button
// // // //           type="button"
// // // //           onClick={() => { setUploadMode("file"); clearImage(); }}
// // // //           className={`text-[11px] px-3 py-1.5 rounded-md border transition-colors ${
// // // //             uploadMode === "file"
// // // //               ? "bg-zinc-800 border-zinc-600 text-zinc-200"
// // // //               : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
// // // //           }`}
// // // //         >
// // // //           Upload File
// // // //         </button>
// // // //       </div>

// // // //       {uploadMode === "url" ? (
// // // //         <div>
// // // //           <label className={labelCls}>Image URL</label>
// // // //           <input
// // // //             value={form.image}
// // // //             onChange={set("image")}
// // // //             placeholder="https://example.com/product.jpg"
// // // //             className={inputCls}
// // // //           />
// // // //         </div>
// // // //       ) : (
// // // //         <div>
// // // //           <label className={labelCls}>Upload Image</label>
// // // //           <input
// // // //             ref={fileRef}
// // // //             type="file"
// // // //             accept="image/*"
// // // //             onChange={handleFileChange}
// // // //             className={`${inputCls} file:mr-3 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-zinc-700 file:text-zinc-200 hover:file:bg-zinc-600`}
// // // //           />
// // // //           <p className="text-[11px] text-zinc-600 mt-1.5">Max file size depends on your server limit. Base64 encoded.</p>
// // // //         </div>
// // // //       )}

// // // //       <div>
// // // //         <label className={labelCls}>Name *</label>
// // // //         <input value={form.name} onChange={set("name")} placeholder="Product name" className={inputCls} />
// // // //       </div>

// // // //       <div>
// // // //         <label className={labelCls}>Description</label>
// // // //         <textarea value={form.description} onChange={set("description")} placeholder="Optional description…" rows={2} className={`${inputCls} resize-none`} />
// // // //       </div>

// // // //       <div className="grid grid-cols-2 gap-3">
// // // //         <div>
// // // //           <label className={labelCls}>SKU *</label>
// // // //           <input value={form.sku} onChange={set("sku")} placeholder="PROD-001" className={inputCls} />
// // // //         </div>
// // // //         <div>
// // // //           <label className={labelCls}>Price *</label>
// // // //           <input value={form.price} onChange={set("price")} type="number" placeholder="0" className={inputCls} />
// // // //         </div>
// // // //       </div>

// // // //       <div className="grid grid-cols-2 gap-3">
// // // //         <div>
// // // //           <label className={labelCls}>Stock *</label>
// // // //           <input value={form.stock} onChange={set("stock")} type="number" placeholder="0" className={inputCls} />
// // // //         </div>
// // // //         <div>
// // // //           <label className={labelCls}>Category ID</label>
// // // //           <input value={form.categoryId} onChange={set("categoryId")} placeholder="Category ID" className={inputCls} />
// // // //         </div>
// // // //       </div>

// // // //       <div>
// // // //         <label className={labelCls}>Brand ID</label>
// // // //         <input value={form.brandId} onChange={set("brandId")} placeholder="Brand ID" className={inputCls} />
// // // //       </div>

// // // //       <button
// // // //         onClick={() => onSubmit(form)}
// // // //         disabled={isPending}
// // // //         className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors"
// // // //       >
// // // //         {isPending ? "Saving…" : "Save Product"}
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }
// // // // // function ProductForm({ initial, onSubmit, isPending }: {
// // // // //   initial: typeof EMPTY_FORM;
// // // // //   onSubmit: (data: typeof EMPTY_FORM) => void;
// // // // //   isPending: boolean;
// // // // // }) {
// // // // //   const [form, setForm] = useState(initial);
// // // // //   useEffect(() => setForm(initial), [initial]);

// // // // //   const set = (k: keyof typeof EMPTY_FORM) =>
// // // // //     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// // // // //       setForm((p) => ({ ...p, [k]: e.target.value }));

// // // // //   return (
// // // // //     <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-1">

// // // // //       {/* Image preview */}
// // // // //       {form.image && (
// // // // //         <div className="w-full h-36 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700">
// // // // //           <img src={form.image} alt="preview" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = "none")} />
// // // // //         </div>
// // // // //       )}

// // // // //       <div>
// // // // //         <label className={labelCls}>Image URL</label>
// // // // //         <input value={form.image} onChange={set("image")} placeholder="https://example.com/product.jpg" className={inputCls} />
// // // // //       </div>

// // // // //       <div>
// // // // //         <label className={labelCls}>Name *</label>
// // // // //         <input value={form.name} onChange={set("name")} placeholder="Product name" className={inputCls} />
// // // // //       </div>

// // // // //       <div>
// // // // //         <label className={labelCls}>Description</label>
// // // // //         <textarea value={form.description} onChange={set("description")} placeholder="Optional description…" rows={2} className={`${inputCls} resize-none`} />
// // // // //       </div>

// // // // //       <div className="grid grid-cols-2 gap-3">
// // // // //         <div>
// // // // //           <label className={labelCls}>SKU *</label>
// // // // //           <input value={form.sku} onChange={set("sku")} placeholder="PROD-001" className={inputCls} />
// // // // //         </div>
// // // // //         <div>
// // // // //           <label className={labelCls}>Price *</label>
// // // // //           <input value={form.price} onChange={set("price")} type="number" placeholder="0" className={inputCls} />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div className="grid grid-cols-2 gap-3">
// // // // //         <div>
// // // // //           <label className={labelCls}>Stock *</label>
// // // // //           <input value={form.stock} onChange={set("stock")} type="number" placeholder="0" className={inputCls} />
// // // // //         </div>
// // // // //         <div>
// // // // //           <label className={labelCls}>Category ID</label>
// // // // //           <input value={form.categoryId} onChange={set("categoryId")} placeholder="Category ID" className={inputCls} />
// // // // //         </div>
// // // // //       </div>

// // // // //       <div>
// // // // //         <label className={labelCls}>Brand ID</label>
// // // // //         <input value={form.brandId} onChange={set("brandId")} placeholder="Brand ID" className={inputCls} />
// // // // //       </div>

// // // // //       <button
// // // // //         onClick={() => onSubmit(form)}
// // // // //         disabled={isPending}
// // // // //         className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors"
// // // // //       >
// // // // //         {isPending ? "Saving…" : "Save Product"}
// // // // //       </button>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // ─── Delete Confirm ───────────────────────────────────────────────────────────

// // // // function DeleteConfirm({ product, onConfirm, onCancel, isPending }: {
// // // //   product: Product; onConfirm: () => void; onCancel: () => void; isPending: boolean;
// // // // }) {
// // // //   return (
// // // //     <div className="flex flex-col gap-5">
// // // //       <div className="flex items-center gap-4">
// // // //         {product.image && (
// // // //           <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0" />
// // // //         )}
// // // //         <p className="text-zinc-400 text-sm leading-relaxed">
// // // //           Delete <span className="text-zinc-100 font-medium">{product.name}</span>?{" "}
// // // //           This action cannot be undone.
// // // //         </p>
// // // //       </div>
// // // //       <div className="flex gap-3">
// // // //         <button onClick={onCancel} className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors">
// // // //           Cancel
// // // //         </button>
// // // //         <button onClick={onConfirm} disabled={isPending} className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors">
// // // //           {isPending ? "Deleting…" : "Delete"}
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // // ─── Skeleton ─────────────────────────────────────────────────────────────────

// // // // function SkeletonRow() {
// // // //   return (
// // // //     <tr className="border-b border-zinc-800/60">
// // // //       <td className="px-4 py-3.5">
// // // //         <div className="flex items-center gap-3">
// // // //           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
// // // //           <div className="space-y-1.5">
// // // //             <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
// // // //             <div className="h-2.5 bg-zinc-800/70 rounded animate-pulse w-20" />
// // // //           </div>
// // // //         </div>
// // // //       </td>
// // // //       {[56, 72, 68, 64, 48].map((w, i) => (
// // // //         <td key={i} className="px-4 py-3.5">
// // // //           <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
// // // //         </td>
// // // //       ))}
// // // //     </tr>
// // // //   );
// // // // }

// // // // // ─── Stock Badge ──────────────────────────────────────────────────────────────

// // // // function StockBadge({ stock }: { stock: number }) {
// // // //   if (stock === 0)
// // // //     return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-950/60 text-red-400 border border-red-900/50">Out of stock</span>;
// // // //   if (stock < 10)
// // // //     return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-950/60 text-amber-400 border border-amber-900/50">Low — {stock}</span>;
// // // //   return <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">{stock} in stock</span>;
// // // // }

// // // // // ─── Pagination ───────────────────────────────────────────────────────────────

// // // // function Pagination({ pagination, onPage }: { pagination: Pagination; onPage: (p: number) => void }) {
// // // //   if (pagination.totalPages <= 1) return null;
// // // //   return (
// // // //     <div className="flex items-center justify-between mt-4">
// // // //       <span className="text-xs text-zinc-600 font-mono">
// // // //         Page {pagination.page} of {pagination.totalPages} &middot; {pagination.total} total
// // // //       </span>
// // // //       <div className="flex items-center gap-1.5">
// // // //         <button
// // // //           disabled={pagination.page === 1}
// // // //           onClick={() => onPage(pagination.page - 1)}
// // // //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// // // //         >
// // // //           ← Prev
// // // //         </button>
// // // //         {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
// // // //           .filter(p => Math.abs(p - pagination.page) <= 2)
// // // //           .map(p => (
// // // //             <button
// // // //               key={p}
// // // //               onClick={() => onPage(p)}
// // // //               className={`w-8 h-7 text-xs rounded-md border transition-colors
// // // //                 ${p === pagination.page
// // // //                   ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
// // // //                   : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
// // // //                 }`}
// // // //             >
// // // //               {p}
// // // //             </button>
// // // //           ))}
// // // //         <button
// // // //           disabled={pagination.page === pagination.totalPages}
// // // //           onClick={() => onPage(pagination.page + 1)}
// // // //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// // // //         >
// // // //           Next →
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // // ─── Page ─────────────────────────────────────────────────────────────────────

// // // // export default function ProductsPage() {
// // // //   const [products, setProducts]     = useState<Product[]>([]);
// // // //   const [pagination, setPagination] = useState<Pagination>({ total: 0, page: 1, limit: 10, totalPages: 1 });
// // // //   const [loading, setLoading]       = useState(true);
// // // //   const [search, setSearch]         = useState("");
// // // //   const [page, setPage]             = useState(1);

// // // //   const [createOpen, setCreateOpen]   = useState(false);
// // // //   const [editTarget, setEditTarget]   = useState<Product | null>(null);
// // // //   const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

// // // //   const [isSaving, startSaving]     = useTransition();
// // // //   const [isDeleting, startDeleting] = useTransition();

// // // //   const [toasts, setToasts] = useState<Toast[]>([]);
// // // //   const pushToast = (message: string, type: "success" | "error") => {
// // // //     const id = Date.now();
// // // //     setToasts(p => [...p, { id, message, type }]);
// // // //     setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
// // // //   };

// // // //   // ── Load ──────────────────────────────────────────────────────────────────

// // // //   const load = async (p = page, s = search) => {
// // // //     setLoading(true);
// // // //     const res = await getProducts({ page: p, limit: 10, search: s });
// // // //     if (res.success) {
// // // //       // Handle both response shapes: res.products or res.data
// // // //       const list = (res as any).products ?? (res as any).data ?? [];
// // // //       setProducts(list);
// // // //       if ((res as any).pagination) setPagination((res as any).pagination);
// // // //     } else {
// // // //       pushToast((res as any).message ?? "Failed to load", "error");
// // // //     }
// // // //     setLoading(false);
// // // //   };

// // // //   useEffect(() => { load(page, search); }, [page]); // eslint-disable-line

// // // //   // Debounce search
// // // //   useEffect(() => {
// // // //     const t = setTimeout(() => { setPage(1); load(1, search); }, 350);
// // // //     return () => clearTimeout(t);
// // // //   }, [search]); // eslint-disable-line

// // // //   // ── CRUD ──────────────────────────────────────────────────────────────────

// // // //   const handleCreate = (form: typeof EMPTY_FORM) =>
// // // //     startSaving(async () => {
// // // //       const res = await createProduct({
// // // //         name: form.name,
// // // //         description: form.description || undefined,
// // // //         sku: form.sku,
// // // //         price: parseFloat(form.price),
// // // //         stock: parseInt(form.stock, 10),
// // // //         image: form.image || undefined,
// // // //         categoryId: form.categoryId || undefined,
// // // //         brandId: form.brandId || undefined,
// // // //       });
// // // //       if (res.success) { pushToast((res as any).message ?? "Created", "success"); setCreateOpen(false); await load(); }
// // // //       else pushToast((res as any).message ?? "Failed to create", "error");
// // // //     });

// // // //   const handleUpdate = (form: typeof EMPTY_FORM) => {
// // // //     if (!editTarget) return;
// // // //     startSaving(async () => {
// // // //       const res = await updateProduct(editTarget.id, {
// // // //         name: form.name,
// // // //         description: form.description || undefined,
// // // //         sku: form.sku,
// // // //         price: parseFloat(form.price),
// // // //         stock: parseInt(form.stock, 10),
// // // //         image: form.image || undefined,
// // // //         categoryId: form.categoryId || undefined,
// // // //         brandId: form.brandId || undefined,
// // // //       });
// // // //       if (res.success) { pushToast((res as any).message ?? "Updated", "success"); setEditTarget(null); await load(); }
// // // //       else pushToast((res as any).message ?? "Failed to update", "error");
// // // //     });
// // // //   };

// // // //   const handleDelete = () => {
// // // //     if (!deleteTarget) return;
// // // //     startDeleting(async () => {
// // // //       const res = await deleteProduct(deleteTarget.id);
// // // //       if (res.success) { pushToast((res as any).message ?? "Deleted", "success"); setDeleteTarget(null); await load(); }
// // // //       else pushToast((res as any).message ?? "Failed to delete", "error");
// // // //     });
// // // //   };

// // // //   // ─────────────────────────────────────────────────────────────────────────

// // // //   return (
// // // //     <>
// // // //       <style>{`
// // // //         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
// // // //         .products-page { font-family: 'Syne', sans-serif; }
// // // //         .mono { font-family: 'JetBrains Mono', monospace; }
// // // //       `}</style>

// // // //       <div className="products-page min-h-screen bg-zinc-950 text-zinc-100">

// // // //         {/* ── Sticky toolbar ────────────────────────────────────────────── */}
// // // //         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
// // // //           <div className="px-6 py-3.5 flex items-center justify-between gap-4">

// // // //             {/* Left — title */}
// // // //             <div className="flex items-center gap-2.5">
// // // //               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
// // // //                 <span className="text-zinc-950 text-xs font-bold">P</span>
// // // //               </div>
// // // //               <span className="text-[15px] font-semibold tracking-tight">Products</span>
// // // //               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
// // // //                 {loading ? "…" : `${pagination.total} items`}
// // // //               </span>
// // // //             </div>

// // // //             {/* Right — search + new */}
// // // //             <div className="flex items-center gap-2.5">
// // // //               <input
// // // //                 type="text"
// // // //                 placeholder="Search products…"
// // // //                 value={search}
// // // //                 onChange={(e) => setSearch(e.target.value)}
// // // //                 className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
// // // //               />
// // // //               <button
// // // //                 onClick={() => setCreateOpen(true)}
// // // //                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
// // // //               >
// // // //                 <span className="text-base leading-none font-bold">+</span> New Product
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* ── Content ───────────────────────────────────────────────────── */}
// // // //         <div className="px-6 py-6">

// // // //           {/* Mobile search */}
// // // //           <div className="sm:hidden mb-4">
// // // //             <input type="text" placeholder="Search…" value={search}
// // // //               onChange={(e) => setSearch(e.target.value)}
// // // //               className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
// // // //             />
// // // //           </div>

// // // //           {/* Table */}
// // // //           <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
// // // //             <div className="overflow-x-auto">
// // // //               <table className="w-full text-sm">
// // // //                 <thead>
// // // //                   <tr className="border-b border-zinc-800/80">
// // // //                     {["Product", "SKU", "Category", "Brand", "Price", "Stock", "action"].map(h => (
// // // //                       <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap">
// // // //                         {h}
// // // //                       </th>
// // // //                     ))}
// // // //                   </tr>
// // // //                 </thead>
// // // //                 <tbody>
// // // //                   {loading ? (
// // // //                     Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
// // // //                   ) : products.length === 0 ? (
// // // //                     <tr>
// // // //                       <td colSpan={7} className="px-4 py-16 text-center text-zinc-600 text-sm">
// // // //                         {search ? `No results for "${search}"` : "No products yet — create one above."}
// // // //                       </td>
// // // //                     </tr>
// // // //                   ) : products.map((product) => (
// // // //                     <tr key={product.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group">

// // // //                       {/* Product (image + name + desc) */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         <div className="flex items-center gap-3">
// // // //                           <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0">
// // // //                             {product.image
// // // //                               ? <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
// // // //                               : <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">?</div>
// // // //                             }
// // // //                           </div>
// // // //                           <div className="min-w-0">
// // // //                             <p className="font-semibold text-zinc-100 truncate max-w-[160px]">{product.name}</p>
// // // //                             {product.description && (
// // // //                               <p className="text-[11px] text-zinc-500 mt-0.5 truncate max-w-[160px]">{product.description}</p>
// // // //                             )}
// // // //                           </div>
// // // //                         </div>
// // // //                       </td>

// // // //                       {/* SKU */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
// // // //                           {product.sku}
// // // //                         </span>
// // // //                       </td>

// // // //                       {/* Category */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         {product.category
// // // //                           ? <span className="text-xs text-zinc-400 bg-zinc-800/70 border border-zinc-700/50 px-2 py-0.5 rounded-full">{product.category.name}</span>
// // // //                           : <span className="text-zinc-700 text-xs">—</span>
// // // //                         }
// // // //                       </td>

// // // //                       {/* Brand */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         {product.brand ? (
// // // //                           <div className="flex items-center gap-1.5">
// // // //                             {product.brand.logo && (
// // // //                               <img src={product.brand.logo} alt={product.brand.name} className="w-4 h-4 rounded object-contain" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
// // // //                             )}
// // // //                             <span className="text-xs text-zinc-400">{product.brand.name}</span>
// // // //                           </div>
// // // //                         ) : <span className="text-zinc-700 text-xs">—</span>}
// // // //                       </td>

// // // //                       {/* Price */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         <span className="mono font-medium text-amber-400 whitespace-nowrap">
// // // //                           ₹{Number(product.price)}
// // // //                         </span>
// // // //                       </td>

// // // //                       {/* Stock */}
// // // //                       <td className="px-4 py-3.5">
// // // //                         <StockBadge stock={product.stock} />
// // // //                       </td>

// // // //                       {/* Actions */}
// // // //                       <td className="px-4  py-3.5">
// // // //                         <div className="flex items-center justify-end gap-1.5 opacity-0 opacity-100 transition-opacity">
// // // //                           <button
// // // //                             onClick={() => setEditTarget(product)}
// // // //                             className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors whitespace-nowrap"
// // // //                           >
// // // //                             Edit
// // // //                           </button>
// // // //                           <button
// // // //                             onClick={() => setDeleteTarget(product)}
// // // //                             className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors whitespace-nowrap"
// // // //                           >
// // // //                             Delete
// // // //                           </button>
// // // //                         </div>
// // // //                       </td>
// // // //                     </tr>
// // // //                   ))}
// // // //                 </tbody>
// // // //               </table>
// // // //             </div>
// // // //           </div>

// // // //           {/* Footer */}
// // // //           {!loading && products.length > 0 && (
// // // //             <div className="mt-4 flex items-center justify-between">
// // // //               <div className="flex items-center gap-5 mono text-[11px] text-zinc-600">
// // // //                 <span>
// // // //                   Total value:{" "}
// // // //                   <span className="text-zinc-400">
// // // //                     ₹{products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toLocaleString("en-IN")}
// // // //                   </span>
// // // //                 </span>
// // // //                 <span>
// // // //                   Out of stock:{" "}
// // // //                   <span className="text-zinc-400">{products.filter(p => p.stock === 0).length}</span>
// // // //                 </span>
// // // //               </div>
// // // //               <Pagination pagination={pagination} onPage={(p) => setPage(p)} />
// // // //             </div>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       {/* ── Modals ──────────────────────────────────────────────────────── */}

// // // //       <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
// // // //         <ProductForm initial={EMPTY_FORM} onSubmit={handleCreate} isPending={isSaving} />
// // // //       </Modal>

// // // //       <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
// // // //         {editTarget && (
// // // //           <ProductForm
// // // //             initial={{
// // // //               name: editTarget.name,
// // // //               description: editTarget.description ?? "",
// // // //               sku: editTarget.sku,
// // // //               price: String(editTarget.price),
// // // //               stock: String(editTarget.stock),
// // // //               image: editTarget.image ?? "",
// // // //               categoryId: editTarget.category?.id ?? "",
// // // //               brandId: editTarget.brand?.id ?? "",
// // // //             }}
// // // //             onSubmit={handleUpdate}
// // // //             isPending={isSaving}
// // // //           />
// // // //         )}
// // // //       </Modal>

// // // //       <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
// // // //         {deleteTarget && (
// // // //           <DeleteConfirm
// // // //             product={deleteTarget}
// // // //             onConfirm={handleDelete}
// // // //             onCancel={() => setDeleteTarget(null)}
// // // //             isPending={isDeleting}
// // // //           />
// // // //         )}
// // // //       </Modal>

// // // //       <ToastContainer toasts={toasts} dismiss={(id) => setToasts(p => p.filter(t => t.id !== id))} />
// // // //     </>
// // // //   );
// // // // }

// // // "use client";

// // // import { useEffect, useRef, useState, useTransition } from "react";
// // // import axios from "axios";
// // // import api from "@/app/lib/axios";

// // // // ─── Types ────────────────────────────────────────────────────────────────────

// // // interface Category { id: string; name: string; slug: string; }
// // // interface Brand    { id: string; name: string; slug: string; logo?: string; }

// // // interface Product {
// // //   id: string;
// // //   name: string;
// // //   slug: string;
// // //   description?: string;
// // //   sku: string;
// // //   price: number;
// // //   stock: number;
// // //   image?: string;
// // //   category?: Category;
// // //   brand?: Brand;
// // // }

// // // interface PaginationMeta {
// // //   total: number; page: number; limit: number; totalPages: number;
// // // }

// // // interface Toast { id: number; message: string; type: "success" | "error"; }

// // // // ─── Helpers ──────────────────────────────────────────────────────────────────

// // // const inputCls =
// // //   "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
// // // const labelCls =
// // //   "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// // // // ─── Toast ────────────────────────────────────────────────────────────────────

// // // function ToastContainer({
// // //   toasts,
// // //   dismiss,
// // // }: {
// // //   toasts: Toast[];
// // //   dismiss: (id: number) => void;
// // // }) {
// // //   return (
// // //     <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
// // //       {toasts.map((t) => (
// // //         <div
// // //           key={t.id}
// // //           onClick={() => dismiss(t.id)}
// // //           className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
// // //             ${t.type === "success"
// // //               ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
// // //               : "bg-zinc-900 border-red-700/60 text-red-400"}`}
// // //         >
// // //           <span>{t.type === "success" ? "✓" : "✕"}</span>
// // //           {t.message}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // // ─── Modal ────────────────────────────────────────────────────────────────────

// // // function Modal({
// // //   open,
// // //   onClose,
// // //   title,
// // //   children,
// // // }: {
// // //   open: boolean;
// // //   onClose: () => void;
// // //   title: string;
// // //   children: React.ReactNode;
// // // }) {
// // //   useEffect(() => {
// // //     const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
// // //     if (open) document.addEventListener("keydown", h);
// // //     return () => document.removeEventListener("keydown", h);
// // //   }, [open, onClose]);

// // //   if (!open) return null;
// // //   return (
// // //     <div
// // //       className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm"
// // //       onClick={onClose}
// // //     >
// // //       <div
// // //         className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-7"
// // //         onClick={(e) => e.stopPropagation()}
// // //       >
// // //         <button
// // //           onClick={onClose}
// // //           className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none transition-colors"
// // //         >
// // //           ×
// // //         </button>
// // //         <h2 className="text-base font-semibold text-zinc-100 mb-5 tracking-tight">{title}</h2>
// // //         {children}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Product Form (FormData) ──────────────────────────────────────────────────

// // // // interface ProductFormState {
// // // //   name: string;
// // // //   description: string;
// // // //   sku: string;
// // // //   price: string;
// // // //   stock: string;
// // // //   categoryId: string;
// // // //   brandId: string;
// // // //   existingImage: string; // current image URL from DB
// // // // }
// // // interface ProductFormState {
// // //   name: string;
// // //   description: string;
// // //   sku: string;
// // //   price: string;
// // //   stock: string;
// // //   categoryId: string;
// // //   brandId: string;
// // //   existingImage: string;

// // //   featured: boolean;
// // //   flashSale: boolean;
// // //   salePrice: string;
// // //   flashSaleEnd: string;
// // // }

// // // // const EMPTY_STATE: ProductFormState = {
// // // //   name: "", description: "", sku: "",
// // // //   price: "", stock: "",
// // // //   categoryId: "", brandId: "",
// // // //   existingImage: "",
// // // // };
// // // const EMPTY_STATE: ProductFormState = {
// // //   name: "",
// // //   description: "",
// // //   sku: "",
// // //   price: "",
// // //   stock: "",
// // //   categoryId: "",
// // //   brandId: "",
// // //   existingImage: "",

// // //   featured: false,
// // //   flashSale: false,
// // //   salePrice: "",
// // //   flashSaleEnd: "",
// // // };

// // // function ProductForm({
// // //   initial,
// // //   onSubmit,
// // //   isPending,
// // //   categories,
// // //   brands,
// // // }: {
// // //   initial: ProductFormState;

// // //   onSubmit: (
// // //     fd: FormData
// // //   ) => void;

// // //   isPending: boolean;

// // //   categories: Category[];

// // //   brands: Brand[];
// // // }) {
// // //   const [form, setForm]     = useState<ProductFormState>(initial);
// // //   const [file, setFile]     = useState<File | null>(null);
// // //   const [preview, setPreview] = useState<string>(initial.existingImage);
// // //   const fileRef             = useRef<HTMLInputElement>(null);

// // //   useEffect(() => {
// // //     setForm(initial);
// // //     setPreview(initial.existingImage);
// // //     setFile(null);
// // //   }, [initial]);

// // //   const set =
// // //     (k: keyof ProductFormState) =>
// // //     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// // //       setForm((p) => ({ ...p, [k]: e.target.value }));

// // //   const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
// // //     const f = e.target.files?.[0];
// // //     if (!f) return;
// // //     setFile(f);
// // //     setPreview(URL.createObjectURL(f));
// // //   };

// // //   const clearFile = () => {
// // //     setFile(null);
// // //     setPreview(form.existingImage);
// // //     if (fileRef.current) fileRef.current.value = "";
// // //   };

// // //   const handleSubmit = () => {
// // //     const fd = new FormData();
// // //     fd.append("name",        form.name);
// // //     fd.append("description", form.description);
// // //     fd.append("sku",         form.sku);
// // //     fd.append("price",       form.price);
// // //     fd.append("stock",       form.stock);
// // //     fd.append("categoryId",  form.categoryId);
// // //     fd.append("brandId",     form.brandId);
// // //     // If user picked a new file, send it; otherwise send existing URL so backend can preserve it
// // //     if (file) {
// // //       fd.append("image", file);
// // //     } else {
// // //       fd.append("existingImage", form.existingImage);
// // //     }
// // //     onSubmit(fd);
// // //   };

// // //   return (
// // //     <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-1">

// // //       {/* Image section */}
// // //       <div>
// // //         <label className={labelCls}>Product Image</label>

// // //         {preview ? (
// // //           <div className="relative w-full h-36 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
// // //             <img
// // //               src={preview}
// // //               alt="preview"
// // //               className="w-full h-full object-cover"
// // //               onError={(e) => {
// // //                 (e.currentTarget as HTMLImageElement).style.display = "none";
// // //               }}
// // //             />
// // //             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
// // //               <button
// // //                 type="button"
// // //                 onClick={() => fileRef.current?.click()}
// // //                 className="px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg hover:bg-zinc-800"
// // //               >
// // //                 Replace
// // //               </button>
// // //               <button
// // //                 type="button"
// // //                 onClick={clearFile}
// // //                 className="px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg"
// // //               >
// // //                 Remove
// // //               </button>
// // //             </div>
// // //           </div>
// // //         ) : (
// // //           <div
// // //             onClick={() => fileRef.current?.click()}
// // //             className="w-full h-36 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all mb-2"
// // //           >
// // //             <span className="text-2xl text-zinc-600">↑</span>
// // //             <p className="text-xs text-zinc-500">Click to upload · PNG, JPG, WEBP</p>
// // //           </div>
// // //         )}

// // //         <input
// // //           ref={fileRef}
// // //           type="file"
// // //           accept="image/png,image/jpeg,image/webp,image/gif"
// // //           className="hidden"
// // //           onChange={handleFile}
// // //         />

// // //         {file && (
// // //           <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
// // //             <span className="text-emerald-500">✓</span>
// // //             {file.name} ({(file.size / 1024).toFixed(1)} KB)
// // //             <button
// // //               type="button"
// // //               onClick={clearFile}
// // //               className="text-zinc-600 hover:text-red-400 ml-1 transition-colors"
// // //             >
// // //               ✕
// // //             </button>
// // //           </p>
// // //         )}
// // //       </div>

// // //       <div>
// // //         <label className={labelCls}>Name *</label>
// // //         <input
// // //           value={form.name}
// // //           onChange={set("name")}
// // //           placeholder="Product name"
// // //           className={inputCls}
// // //         />
// // //       </div>

// // //       <div>
// // //         <label className={labelCls}>Description</label>
// // //         <textarea
// // //           value={form.description}
// // //           onChange={set("description")}
// // //           placeholder="Optional description…"
// // //           rows={2}
// // //           className={`${inputCls} resize-none`}
// // //         />
// // //       </div>

// // //       <div className="grid grid-cols-2 gap-3">
// // //         <div>
// // //           <label className={labelCls}>SKU *</label>
// // //           <input
// // //             value={form.sku}
// // //             onChange={set("sku")}
// // //             placeholder="PROD-001"
// // //             className={inputCls}
// // //           />
// // //         </div>
// // //         <div>
// // //           <label className={labelCls}>Price *</label>
// // //           <input
// // //             value={form.price}
// // //             onChange={set("price")}
// // //             type="number"
// // //             placeholder="0"
// // //             className={inputCls}
// // //           />
// // //         </div>
// // //       </div>

// // //       <div className="grid grid-cols-2 gap-3">
// // //         <div>
// // //           <label className={labelCls}>Stock *</label>
// // //           <input
// // //             value={form.stock}
// // //             onChange={set("stock")}
// // //             type="number"
// // //             placeholder="0"
// // //             className={inputCls}
// // //           />
// // //         </div>
        
// // //       <div>
// // //   <label className={labelCls}>
// // //     Category *
// // //   </label>

// // //   <select
// // //     value={form.categoryId}
// // //     onChange={(e) =>
// // //       setForm((prev) => ({
// // //         ...prev,
// // //         categoryId: e.target.value,
// // //       }))
// // //     }
// // //     className={inputCls}
// // //   >
// // //     <option value="">
// // //       Select Category
// // //     </option>

// // //     {categories.map((category) => (
// // //       <option
// // //         key={category.id}
// // //         value={category.id}
// // //       >
// // //         {category.name}
// // //       </option>
// // //     ))}
// // //   </select>
// // // </div>
// // //       </div>

// // //     <div>
// // //   <label className={labelCls}>
// // //     Brand
// // //   </label>

// // //   <select
// // //     value={form.brandId}
// // //     onChange={(e) =>
// // //       setForm((prev) => ({
// // //         ...prev,
// // //         brandId: e.target.value,
// // //       }))
// // //     }
// // //     className={inputCls}
// // //   >
// // //     <option value="">
// // //       Select Brand
// // //     </option>

// // //     {brands.map((brand) => (
// // //       <option
// // //         key={brand.id}
// // //         value={brand.id}
// // //       >
// // //         {brand.name}
// // //       </option>
// // //     ))}
// // //   </select>
// // //   <div className="grid grid-cols-2 gap-3">

// // //   <label className="flex items-center gap-2 text-sm text-zinc-300">
// // //     <input
// // //       type="checkbox"
// // //       checked={form.featured}
// // //       onChange={(e) =>
// // //         setForm((prev) => ({
// // //           ...prev,
// // //           featured: e.target.checked,
// // //         }))
// // //       }
// // //     />
// // //     Featured Product
// // //   </label>

// // //   <label className="flex items-center gap-2 text-sm text-zinc-300">
// // //     <input
// // //       type="checkbox"
// // //       checked={form.flashSale}
// // //       onChange={(e) =>
// // //         setForm((prev) => ({
// // //           ...prev,
// // //           flashSale: e.target.checked,
// // //         }))
// // //       }
// // //     />
// // //     Flash Sale
// // //   </label>

// // // </div>
// // // </div>

// // //       <button
// // //         onClick={handleSubmit}
// // //         disabled={isPending}
// // //         className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
// // //       >
// // //         {isPending && (
// // //           <span className="w-3.5 h-3.5 border-2 border-zinc-800/30 border-t-zinc-950 rounded-full animate-spin" />
// // //         )}
// // //         {isPending ? "Uploading & Saving…" : "Save Product"}
// // //       </button>
// // //     </div>
// // //   );
// // // }

// // // // ─── Delete Confirm ───────────────────────────────────────────────────────────

// // // function DeleteConfirm({
// // //   product,
// // //   onConfirm,
// // //   onCancel,
// // //   isPending,
// // // }: {
// // //   product: Product;
// // //   onConfirm: () => void;
// // //   onCancel: () => void;
// // //   isPending: boolean;
// // // }) {
// // //   return (
// // //     <div className="flex flex-col gap-5">
// // //       <div className="flex items-center gap-4">
// // //         {product.image && (
// // //           <img
// // //             src={product.image}
// // //             alt={product.name}
// // //             className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0"
// // //           />
// // //         )}
// // //         <p className="text-zinc-400 text-sm leading-relaxed">
// // //           Delete <span className="text-zinc-100 font-medium">{product.name}</span>?{" "}
// // //           This action cannot be undone.
// // //         </p>
// // //       </div>
// // //       <div className="flex gap-3">
// // //         <button
// // //           onClick={onCancel}
// // //           className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
// // //         >
// // //           Cancel
// // //         </button>
// // //         <button
// // //           onClick={onConfirm}
// // //           disabled={isPending}
// // //           className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
// // //         >
// // //           {isPending ? "Deleting…" : "Delete"}
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Skeleton ─────────────────────────────────────────────────────────────────

// // // function SkeletonRow() {
// // //   return (
// // //     <tr className="border-b border-zinc-800/60">
// // //       <td className="px-4 py-3.5">
// // //         <div className="flex items-center gap-3">
// // //           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
// // //           <div className="space-y-1.5">
// // //             <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
// // //             <div className="h-2.5 bg-zinc-800/70 rounded animate-pulse w-20" />
// // //           </div>
// // //         </div>
// // //       </td>
// // //       {[56, 72, 68, 64, 48].map((w, i) => (
// // //         <td key={i} className="px-4 py-3.5">
// // //           <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
// // //         </td>
// // //       ))}
// // //     </tr>
// // //   );
// // // }

// // // // ─── Stock Badge ──────────────────────────────────────────────────────────────

// // // function StockBadge({ stock }: { stock: number }) {
// // //   if (stock === 0)
// // //     return (
// // //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-950/60 text-red-400 border border-red-900/50">
// // //         Out of stock
// // //       </span>
// // //     );
// // //   if (stock < 10)
// // //     return (
// // //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-950/60 text-amber-400 border border-amber-900/50">
// // //         Low — {stock}
// // //       </span>
// // //     );
// // //   return (
// // //     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
// // //       {stock} in stock
// // //     </span>
// // //   );
// // // }

// // // // ─── Pagination ───────────────────────────────────────────────────────────────

// // // function Pagination({
// // //   pagination,
// // //   onPage,
// // // }: {
// // //   pagination: PaginationMeta;
// // //   onPage: (p: number) => void;
// // // }) {
// // //   if (pagination.totalPages <= 1) return null;
// // //   return (
// // //     <div className="flex items-center justify-between mt-4">
// // //       <span className="text-xs text-zinc-600 font-mono">
// // //         Page {pagination.page} of {pagination.totalPages} · {pagination.total} total
// // //       </span>
// // //       <div className="flex items-center gap-1.5">
// // //         <button
// // //           disabled={pagination.page === 1}
// // //           onClick={() => onPage(pagination.page - 1)}
// // //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// // //         >
// // //           ← Prev
// // //         </button>
// // //         {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
// // //           .filter((p) => Math.abs(p - pagination.page) <= 2)
// // //           .map((p) => (
// // //             <button
// // //               key={p}
// // //               onClick={() => onPage(p)}
// // //               className={`w-8 h-7 text-xs rounded-md border transition-colors ${
// // //                 p === pagination.page
// // //                   ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
// // //                   : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
// // //               }`}
// // //             >
// // //               {p}
// // //             </button>
// // //           ))}
// // //         <button
// // //           disabled={pagination.page === pagination.totalPages}
// // //           onClick={() => onPage(pagination.page + 1)}
// // //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// // //         >
// // //           Next →
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Page ─────────────────────────────────────────────────────────────────────

// // // export default function ProductsPage() {
// // //   const [products, setProducts]       = useState<Product[]>([]);
// // //   const [pagination, setPagination]   = useState<PaginationMeta>({ total: 0, page: 1, limit: 10, totalPages: 1 });
// // //   const [loading, setLoading]         = useState(true);
// // //   const [search, setSearch]           = useState("");
// // //   const [page, setPage]               = useState(1);

// // //   const [createOpen, setCreateOpen]   = useState(false);
// // //   const [editTarget, setEditTarget]   = useState<Product | null>(null);
// // //   const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

// // //   const [isSaving, startSaving]       = useTransition();
// // //   const [isDeleting, startDeleting]   = useTransition();
// // // const [categories, setCategories] =
// // //   useState<Category[]>([]);

// // // const [brands, setBrands] =
// // //   useState<Brand[]>([]);
// // //   const [toasts, setToasts] = useState<Toast[]>([]);

// // //   const pushToast = (message: string, type: "success" | "error") => {
// // //     const id = Date.now();
// // //     setToasts((p) => [...p, { id, message, type }]);
// // //     setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
// // //   };

// // //   // ── Load ──────────────────────────────────────────────────────────────────

// // //   const load = async (p = page, s = search) => {
// // //     setLoading(true);
// // //     try {
// // //       const { data } = await api.get("/api/products", {
// // //         params: { page: p, limit: 10, search: s },
// // //       });
// // //       setProducts(data.products ?? data.data ?? []);
// // //       if (data.pagination) setPagination(data.pagination);
// // //     } catch {
// // //       pushToast("Failed to load products", "error");
// // //     }
// // //     setLoading(false);
// // //   };
// // //   const loadMetaData = async () => {
// // //   try {
// // //     const [categoriesRes, brandsRes] =
// // //       await Promise.all([
// // //         axios.get("/api/categories"),
// // //         axios.get("/api/brands"),
// // //       ]);

// // //     setCategories(
// // //       categoriesRes.data.categories || []
// // //     );

// // //     setBrands(
// // //       brandsRes.data.brands || []
// // //     );
// // //   } catch (error) {
// // //     console.error(error);

// // //     pushToast(
// // //       "Failed to load categories & brands",
// // //       "error"
// // //     );
// // //   }
// // // };
// // // useEffect(() => {
// // //   loadMetaData();
// // // }, []);

// // //   useEffect(() => { load(page, search); }, [page]); // eslint-disable-line

// // //   useEffect(() => {
// // //     const t = setTimeout(() => { setPage(1); load(1, search); }, 350);
// // //     return () => clearTimeout(t);
// // //   }, [search]); // eslint-disable-line

// // //   // ── Create (FormData → Cloudinary via API route) ──────────────────────────

// // //   const handleCreate = (fd: FormData) =>
// // //     startSaving(async () => {
// // //       try {
// // //         const { data } = await axios.post("/api/products", fd, {
// // //           headers: { "Content-Type": "multipart/form-data" },
// // //         });
// // //         if (data.success) {
// // //           pushToast(data.message ?? "Product created", "success");
// // //           setCreateOpen(false);
// // //           await load();
// // //         } else {
// // //           pushToast(data.message ?? "Failed to create", "error");
// // //         }
// // //       } catch (err: unknown) {
// // //         const msg =
// // //           axios.isAxiosError(err)
// // //             ? (err.response?.data?.message ?? "Failed to create")
// // //             : "Failed to create";
// // //         pushToast(msg, "error");
// // //       }
// // //     });

// // //   // ── Update ────────────────────────────────────────────────────────────────

// // //   const handleUpdate = (fd: FormData) => {
// // //     if (!editTarget) return;
// // //     startSaving(async () => {
// // //       try {
// // //         const { data } = await axios.put(`/api/products/${editTarget.id}`, fd, {
// // //           headers: { "Content-Type": "multipart/form-data" },
// // //         });
// // //         if (data.success) {
// // //           pushToast(data.message ?? "Product updated", "success");
// // //           setEditTarget(null);
// // //           await load();
// // //         } else {
// // //           pushToast(data.message ?? "Failed to update", "error");
// // //         }
// // //       } catch (err: unknown) {
// // //         const msg =
// // //           axios.isAxiosError(err)
// // //             ? (err.response?.data?.message ?? "Failed to update")
// // //             : "Failed to update";
// // //         pushToast(msg, "error");
// // //       }
// // //     });
// // //   };

// // //   // ── Delete ────────────────────────────────────────────────────────────────

// // //   const handleDelete = () => {
// // //     if (!deleteTarget) return;
// // //     startDeleting(async () => {
// // //       try {
// // //         const { data } = await axios.delete(`/api/products/${deleteTarget.id}`);
// // //         if (data.success) {
// // //           pushToast(data.message ?? "Product deleted", "success");
// // //           setDeleteTarget(null);
// // //           await load();
// // //         } else {
// // //           pushToast(data.message ?? "Failed to delete", "error");
// // //         }
// // //       } catch {
// // //         pushToast("Failed to delete", "error");
// // //       }
// // //     });
// // //   };

// // //   // ─────────────────────────────────────────────────────────────────────────

// // //   return (
// // //     <>
// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
// // //         .products-page { font-family: 'Syne', sans-serif; }
// // //         .mono { font-family: 'JetBrains Mono', monospace; }
// // //       `}</style>

// // //       <div className="products-page min-h-screen bg-zinc-950 text-zinc-100">

// // //         {/* Toolbar */}
// // //         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
// // //           <div className="px-6 py-3.5 flex items-center justify-between gap-4">
// // //             <div className="flex items-center gap-2.5">
// // //               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
// // //                 <span className="text-zinc-950 text-xs font-bold">P</span>
// // //               </div>
// // //               <span className="text-[15px] font-semibold tracking-tight">Products</span>
// // //               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
// // //                 {loading ? "…" : `${pagination.total} items`}
// // //               </span>
// // //             </div>
// // //             <div className="flex items-center gap-2.5">
// // //               <input
// // //                 type="text"
// // //                 placeholder="Search products…"
// // //                 value={search}
// // //                 onChange={(e) => setSearch(e.target.value)}
// // //                 className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
// // //               />
// // //               <button
// // //                 onClick={() => setCreateOpen(true)}
// // //                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
// // //               >
// // //                 <span className="font-bold">+</span> New Product
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Content */}
// // //         <div className="px-6 py-6">
// // //           <div className="sm:hidden mb-4">
// // //             <input
// // //               type="text"
// // //               placeholder="Search…"
// // //               value={search}
// // //               onChange={(e) => setSearch(e.target.value)}
// // //               className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
// // //             />
// // //           </div>

// // //           <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
// // //             <div className="overflow-x-auto">
// // //               <table className="w-full text-sm">
// // //                 <thead>
// // //                   <tr className="border-b border-zinc-800/80">
// // //                     {["Product", "SKU", "Category", "Brand", "Price", "Stock", ""].map((h) => (
// // //                       <th
// // //                         key={h}
// // //                         className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap"
// // //                       >
// // //                         {h}
// // //                       </th>
// // //                     ))}
// // //                   </tr>
// // //                 </thead>
// // //                 <tbody>
// // //                   {loading ? (
// // //                     Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
// // //                   ) : products.length === 0 ? (
// // //                     <tr>
// // //                       <td colSpan={7} className="px-4 py-16 text-center text-zinc-600 text-sm">
// // //                         {search ? `No results for "${search}"` : "No products yet."}
// // //                       </td>
// // //                     </tr>
// // //                   ) : (
// // //                     products.map((product) => (
// // //                       <tr
// // //                         key={product.id}
// // //                         className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
// // //                       >
// // //                         <td className="px-4 py-3.5">
// // //                           <div className="flex items-center gap-3">
// // //                             <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0">
// // //                               {product.image ? (
// // //                                 <img
// // //                                   src={product.image}
// // //                                   alt={product.name}
// // //                                   className="w-full h-full object-cover"
// // //                                   onError={(e) => {
// // //                                     (e.currentTarget as HTMLImageElement).style.display = "none";
// // //                                   }}
// // //                                 />
// // //                               ) : (
// // //                                 <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">?</div>
// // //                               )}
// // //                             </div>
// // //                             <div className="min-w-0">
// // //                               <p className="font-semibold text-zinc-100 truncate max-w-[160px]">{product.name}</p>
// // //                               {product.description && (
// // //                                 <p className="text-[11px] text-zinc-500 mt-0.5 truncate max-w-[160px]">{product.description}</p>
// // //                               )}
// // //                             </div>
// // //                           </div>
// // //                         </td>
// // //                         <td className="px-4 py-3.5">
// // //                           <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">{product.sku}</span>
// // //                         </td>
// // //                         <td className="px-4 py-3.5">
// // //                           {product.category ? (
// // //                             <span className="text-xs text-zinc-400 bg-zinc-800/70 border border-zinc-700/50 px-2 py-0.5 rounded-full">
// // //                               {product.category.name}
// // //                             </span>
// // //                           ) : <span className="text-zinc-700 text-xs">—</span>}
// // //                         </td>
// // //                         <td className="px-4 py-3.5">
// // //                           {product.brand ? (
// // //                             <div className="flex items-center gap-1.5">
// // //                               {product.brand.logo && (
// // //                                 <img
// // //                                   src={product.brand.logo}
// // //                                   alt={product.brand.name}
// // //                                   className="w-4 h-4 rounded object-contain"
// // //                                   onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
// // //                                 />
// // //                               )}
// // //                               <span className="text-xs text-zinc-400">{product.brand.name}</span>
// // //                             </div>
// // //                           ) : <span className="text-zinc-700 text-xs">—</span>}
// // //                         </td>
// // //                         <td className="px-4 py-3.5">
// // //                           <span className="mono font-medium text-amber-400 whitespace-nowrap">
// // //                             ₹{Number(product.price).toLocaleString("en-IN")}
// // //                           </span>
// // //                         </td>
// // //                         <td className="px-4 py-3.5">
// // //                           <StockBadge stock={product.stock} />
// // //                         </td>
                        
// // //                         <td className="px-4 py-3.5">
// // //                           <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
// // //                             <button
// // //                               onClick={() => setEditTarget(product)}
// // //                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors"
// // //                             >
// // //                               Edit
// // //                             </button>
// // //                             <button
// // //                               onClick={() => setDeleteTarget(product)}
// // //                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors"
// // //                             >
// // //                               Delete
// // //                             </button>
// // //                           </div>
// // //                         </td>
// // //                       </tr>
// // //                     ))
// // //                   )}
// // //                 </tbody>
// // //               </table>
// // //             </div>
// // //           </div>

// // //           {!loading && products.length > 0 && (
// // //             <div className="mt-4 flex items-center justify-between">
// // //               <div className="flex items-center gap-5 mono text-[11px] text-zinc-600">
// // //                 <span>Total value: <span className="text-zinc-400">₹{products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toLocaleString("en-IN")}</span></span>
// // //                 <span>Out of stock: <span className="text-zinc-400">{products.filter((p) => p.stock === 0).length}</span></span>
// // //               </div>
// // //               <Pagination pagination={pagination} onPage={setPage} />
// // //             </div>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* Create */}
// // //       <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
// // //      <ProductForm
// // //   initial={EMPTY_STATE}
// // //   onSubmit={handleCreate}
// // //   isPending={isSaving}
// // //   categories={categories}
// // //   brands={brands}
// // // />
// // //       </Modal>

// // //       {/* Edit */}
// // //       <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
// // //         {editTarget && (
// // //         <ProductForm
// // //   initial={{
// // //     name: editTarget.name,
// // //     description:
// // //       editTarget.description ?? "",
// // //     sku: editTarget.sku,
// // //     price: String(
// // //       editTarget.price
// // //     ),
// // //     stock: String(
// // //       editTarget.stock
// // //     ),
// // //     categoryId:
// // //       editTarget.category?.id ??
// // //       "",
// // //     brandId:
// // //       editTarget.brand?.id ?? "",
// // //     existingImage:
// // //       editTarget.image ?? "",
// // //   }}
// // //   onSubmit={handleUpdate}
// // //   isPending={isSaving}
// // //   categories={categories}
// // //   brands={brands}
// // // />
// // //         )}
// // //       </Modal>

// // //       {/* Delete */}
// // //       <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
// // //         {deleteTarget && (
// // //           <DeleteConfirm
// // //             product={deleteTarget}
// // //             onConfirm={handleDelete}
// // //             onCancel={() => setDeleteTarget(null)}
// // //             isPending={isDeleting}
// // //           />
// // //         )}
// // //       </Modal>

// // //       <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
// // //     </>
// // //   );
// // // }



// // "use client";

// // import { useEffect, useRef, useState, useTransition } from "react";
// // import axios from "axios";
// // import api from "@/app/lib/axios";

// // // ─── Types ────────────────────────────────────────────────────────────────────

// // interface Category { id: string; name: string; slug: string; }
// // interface Brand    { id: string; name: string; slug: string; logo?: string; }

// // interface Product {
// //   id: string;
// //   name: string;
// //   slug: string;
// //   description?: string;
// //   sku: string;
// //   price: number;
// //   stock: number;
// //   image?: string;
// //   category?: Category;
// //   brand?: Brand;
// //   featured?: boolean;
// //   flashSale?: boolean;
// //   salePrice?: number;
// //   flashSaleEnd?: string;
// // }

// // interface PaginationMeta {
// //   total: number; page: number; limit: number; totalPages: number;
// // }

// // interface Toast { id: number; message: string; type: "success" | "error"; }

// // // ─── Helpers ──────────────────────────────────────────────────────────────────

// // const inputCls =
// //   "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
// // const labelCls =
// //   "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// // // ─── Toast ────────────────────────────────────────────────────────────────────

// // function ToastContainer({
// //   toasts,
// //   dismiss,
// // }: {
// //   toasts: Toast[];
// //   dismiss: (id: number) => void;
// // }) {
// //   return (
// //     <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
// //       {toasts.map((t) => (
// //         <div
// //           key={t.id}
// //           onClick={() => dismiss(t.id)}
// //           className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
// //             ${t.type === "success"
// //               ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
// //               : "bg-zinc-900 border-red-700/60 text-red-400"}`}
// //         >
// //           <span>{t.type === "success" ? "✓" : "✕"}</span>
// //           {t.message}
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // // ─── Modal ────────────────────────────────────────────────────────────────────

// // function Modal({
// //   open,
// //   onClose,
// //   title,
// //   children,
// // }: {
// //   open: boolean;
// //   onClose: () => void;
// //   title: string;
// //   children: React.ReactNode;
// // }) {
// //   useEffect(() => {
// //     const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
// //     if (open) document.addEventListener("keydown", h);
// //     return () => document.removeEventListener("keydown", h);
// //   }, [open, onClose]);

// //   if (!open) return null;
// //   return (
// //     <div
// //       className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm"
// //       onClick={onClose}
// //     >
// //       <div
// //         className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-7"
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         <button
// //           onClick={onClose}
// //           className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none transition-colors"
// //         >
// //           ×
// //         </button>
// //         <h2 className="text-base font-semibold text-zinc-100 mb-5 tracking-tight">{title}</h2>
// //         {children}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Product Form (FormData) ──────────────────────────────────────────────────

// // interface ProductFormState {
// //   name: string;
// //   description: string;
// //   sku: string;
// //   price: string;
// //   stock: string;
// //   categoryId: string;
// //   brandId: string;
// //   existingImage: string;
// //   featured: boolean;
// //   flashSale: boolean;
// //   salePrice: string;
// //   flashSaleEnd: string;
// // }

// // const EMPTY_STATE: ProductFormState = {
// //   name: "",
// //   description: "",
// //   sku: "",
// //   price: "",
// //   stock: "",
// //   categoryId: "",
// //   brandId: "",
// //   existingImage: "",
// //   featured: false,
// //   flashSale: false,
// //   salePrice: "",
// //   flashSaleEnd: "",
// // };

// // function ProductForm({
// //   initial,
// //   onSubmit,
// //   isPending,
// //   categories,
// //   brands,
// // }: {
// //   initial: ProductFormState;
// //   onSubmit: (fd: FormData) => void;
// //   isPending: boolean;
// //   categories: Category[];
// //   brands: Brand[];
// // }) {
// //   const [form, setForm] = useState<ProductFormState>(initial);
// //   const [file, setFile] = useState<File | null>(null);
// //   const [preview, setPreview] = useState<string>(initial.existingImage);
// //   const fileRef = useRef<HTMLInputElement>(null);

// //   useEffect(() => {
// //     setForm(initial);
// //     setPreview(initial.existingImage);
// //     setFile(null);
// //   }, [initial]);

// //   const set =
// //     (k: keyof ProductFormState) =>
// //     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// //       setForm((p) => ({ ...p, [k]: e.target.value }));

// //   const setBool =
// //     (k: "featured" | "flashSale") =>
// //     (e: React.ChangeEvent<HTMLInputElement>) =>
// //       setForm((p) => ({ ...p, [k]: e.target.checked }));

// //   const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const f = e.target.files?.[0];
// //     if (!f) return;
// //     setFile(f);
// //     setPreview(URL.createObjectURL(f));
// //   };

// //   const clearFile = () => {
// //     setFile(null);
// //     setPreview(form.existingImage);
// //     if (fileRef.current) fileRef.current.value = "";
// //   };

// //   const handleSubmit = () => {
// //     const fd = new FormData();
// //     fd.append("name", form.name);
// //     fd.append("description", form.description);
// //     fd.append("sku", form.sku);
// //     fd.append("price", form.price);
// //     fd.append("stock", form.stock);
// //     fd.append("categoryId", form.categoryId);
// //     fd.append("brandId", form.brandId);
// //     fd.append("featured", String(form.featured));
// //     fd.append("flashSale", String(form.flashSale));
// //     fd.append("salePrice", form.salePrice);
// //     fd.append("flashSaleEnd", form.flashSaleEnd);

// //     if (file) {
// //       fd.append("image", file);
// //     } else {
// //       fd.append("existingImage", form.existingImage);
// //     }
// //     onSubmit(fd);
// //   };

// //   return (
// //     <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-1">
// //       {/* Image section */}
// //       <div>
// //         <label className={labelCls}>Product Image</label>
// //         {preview ? (
// //           <div className="relative w-full h-36 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
// //             <img
// //               src={preview}
// //               alt="preview"
// //               className="w-full h-full object-cover"
// //               onError={(e) => {
// //                 (e.currentTarget as HTMLImageElement).style.display = "none";
// //               }}
// //             />
// //             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
// //               <button
// //                 type="button"
// //                 onClick={() => fileRef.current?.click()}
// //                 className="px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg hover:bg-zinc-800"
// //               >
// //                 Replace
// //               </button>
// //               <button
// //                 type="button"
// //                 onClick={clearFile}
// //                 className="px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg"
// //               >
// //                 Remove
// //               </button>
// //             </div>
// //           </div>
// //         ) : (
// //           <div
// //             onClick={() => fileRef.current?.click()}
// //             className="w-full h-36 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all mb-2"
// //           >
// //             <span className="text-2xl text-zinc-600">↑</span>
// //             <p className="text-xs text-zinc-500">Click to upload · PNG, JPG, WEBP</p>
// //           </div>
// //         )}
// //         <input
// //           ref={fileRef}
// //           type="file"
// //           accept="image/png,image/jpeg,image/webp,image/gif"
// //           className="hidden"
// //           onChange={handleFile}
// //         />
// //         {file && (
// //           <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
// //             <span className="text-emerald-500">✓</span>
// //             {file.name} ({(file.size / 1024).toFixed(1)} KB)
// //             <button
// //               type="button"
// //               onClick={clearFile}
// //               className="text-zinc-600 hover:text-red-400 ml-1 transition-colors"
// //             >
// //               ✕
// //             </button>
// //           </p>
// //         )}
// //       </div>

// //       {/* Name */}
// //       <div>
// //         <label className={labelCls}>Name *</label>
// //         <input
// //           value={form.name}
// //           onChange={set("name")}
// //           placeholder="Product name"
// //           className={inputCls}
// //         />
// //       </div>

// //       {/* Description */}
// //       <div>
// //         <label className={labelCls}>Description</label>
// //         <textarea
// //           value={form.description}
// //           onChange={set("description")}
// //           placeholder="Optional description…"
// //           rows={2}
// //           className={`${inputCls} resize-none`}
// //         />
// //       </div>

// //       {/* SKU + Price */}
// //       <div className="grid grid-cols-2 gap-3">
// //         <div>
// //           <label className={labelCls}>SKU *</label>
// //           <input
// //             value={form.sku}
// //             onChange={set("sku")}
// //             placeholder="PROD-001"
// //             className={inputCls}
// //           />
// //         </div>
// //         <div>
// //           <label className={labelCls}>Price *</label>
// //           <input
// //             value={form.price}
// //             onChange={set("price")}
// //             type="number"
// //             placeholder="0"
// //             className={inputCls}
// //           />
// //         </div>
// //       </div>

// //       {/* Stock + Category */}
// //       <div className="grid grid-cols-2 gap-3">
// //         <div>
// //           <label className={labelCls}>Stock *</label>
// //           <input
// //             value={form.stock}
// //             onChange={set("stock")}
// //             type="number"
// //             placeholder="0"
// //             className={inputCls}
// //           />
// //         </div>
// //         <div>
// //           <label className={labelCls}>Category *</label>
// //           <select
// //             value={form.categoryId}
// //             onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
// //             className={inputCls}
// //           >
// //             <option value="">Select Category</option>
// //             {categories.map((category) => (
// //               <option key={category.id} value={category.id}>
// //                 {category.name}
// //               </option>
// //             ))}
// //           </select>
// //         </div>
// //       </div>

// //       {/* Brand */}
// //       <div>
// //         <label className={labelCls}>Brand</label>
// //         <select
// //           value={form.brandId}
// //           onChange={(e) => setForm((prev) => ({ ...prev, brandId: e.target.value }))}
// //           className={inputCls}
// //         >
// //           <option value="">Select Brand</option>
// //           {brands.map((brand) => (
// //             <option key={brand.id} value={brand.id}>
// //               {brand.name}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       {/* Featured + Flash Sale Checkboxes */}
// //       <div className="grid grid-cols-2 gap-3">
// //         <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-2 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
// //           <input
// //             type="checkbox"
// //             checked={form.featured}
// //             onChange={setBool("featured")}
// //             className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
// //           />
// //           <span className="text-xs font-medium">Featured Product</span>
// //         </label>

// //         <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-2 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
// //           <input
// //             type="checkbox"
// //             checked={form.flashSale}
// //             onChange={setBool("flashSale")}
// //             className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
// //           />
// //           <span className="text-xs font-medium">Flash Sale</span>
// //         </label>
// //       </div>

// //       {/* Conditional Flash Sale Fields */}
// //       {form.flashSale && (
// //         <div className="grid grid-cols-2 gap-3 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5">
// //           <div>
// //             <label className={labelCls}>Sale Price *</label>
// //             <input
// //               value={form.salePrice}
// //               onChange={set("salePrice")}
// //               type="number"
// //               placeholder="0"
// //               className={inputCls}
// //             />
// //           </div>
// //           <div>
// //             <label className={labelCls}>Flash Sale End *</label>
// //             <input
// //               value={form.flashSaleEnd}
// //               onChange={set("flashSaleEnd")}
// //               type="datetime-local"
// //               className={inputCls}
// //             />
// //           </div>
// //         </div>
// //       )}

// //       {/* Submit */}
// //       <button
// //         onClick={handleSubmit}
// //         disabled={isPending}
// //         className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
// //       >
// //         {isPending && (
// //           <span className="w-3.5 h-3.5 border-2 border-zinc-800/30 border-t-zinc-950 rounded-full animate-spin" />
// //         )}
// //         {isPending ? "Uploading & Saving…" : "Save Product"}
// //       </button>
// //     </div>
// //   );
// // }

// // // ─── Delete Confirm ───────────────────────────────────────────────────────────

// // function DeleteConfirm({
// //   product,
// //   onConfirm,
// //   onCancel,
// //   isPending,
// // }: {
// //   product: Product;
// //   onConfirm: () => void;
// //   onCancel: () => void;
// //   isPending: boolean;
// // }) {
// //   return (
// //     <div className="flex flex-col gap-5">
// //       <div className="flex items-center gap-4">
// //         {product.image && (
// //           <img
// //             src={product.image}
// //             alt={product.name}
// //             className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0"
// //           />
// //         )}
// //         <p className="text-zinc-400 text-sm leading-relaxed">
// //           Delete <span className="text-zinc-100 font-medium">{product.name}</span>?{" "}
// //           This action cannot be undone.
// //         </p>
// //       </div>
// //       <div className="flex gap-3">
// //         <button
// //           onClick={onCancel}
// //           className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
// //         >
// //           Cancel
// //         </button>
// //         <button
// //           onClick={onConfirm}
// //           disabled={isPending}
// //           className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
// //         >
// //           {isPending ? "Deleting…" : "Delete"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Skeleton ─────────────────────────────────────────────────────────────────

// // function SkeletonRow() {
// //   return (
// //     <tr className="border-b border-zinc-800/60">
// //       <td className="px-4 py-3.5">
// //         <div className="flex items-center gap-3">
// //           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
// //           <div className="space-y-1.5">
// //             <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
// //             <div className="h-2.5 bg-zinc-800/70 rounded animate-pulse w-20" />
// //           </div>
// //         </div>
// //       </td>
// //       {[56, 72, 68, 64, 48, 48, 48, 48].map((w, i) => (
// //         <td key={i} className="px-4 py-3.5">
// //           <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
// //         </td>
// //       ))}
// //     </tr>
// //   );
// // }

// // // ─── Stock Badge ──────────────────────────────────────────────────────────────

// // function StockBadge({ stock }: { stock: number }) {
// //   if (stock === 0)
// //     return (
// //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-950/60 text-red-400 border border-red-900/50">
// //         Out of stock
// //       </span>
// //     );
// //   if (stock < 10)
// //     return (
// //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-950/60 text-amber-400 border border-amber-900/50">
// //         Low — {stock}
// //       </span>
// //     );
// //   return (
// //     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
// //       {stock} in stock
// //     </span>
// //   );
// // }

// // // ─── Featured Badge ───────────────────────────────────────────────────────────

// // function FeaturedBadge({ featured }: { featured?: boolean }) {
// //   if (featured)
// //     return (
// //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
// //         Yes
// //       </span>
// //     );
// //   return (
// //     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
// //       No
// //     </span>
// //   );
// // }

// // // ─── Flash Sale Badge ─────────────────────────────────────────────────────────

// // function FlashSaleBadge({ flashSale, salePrice }: { flashSale?: boolean; salePrice?: number }) {
// //   if (flashSale)
// //     return (
// //       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-orange-950/60 text-orange-400 border border-orange-900/50">
// //         Active {salePrice ? `· ₹${Number(salePrice).toLocaleString("en-IN")}` : ""}
// //       </span>
// //     );
// //   return (
// //     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
// //       No
// //     </span>
// //   );
// // }

// // // ─── Pagination ───────────────────────────────────────────────────────────────

// // function Pagination({
// //   pagination,
// //   onPage,
// // }: {
// //   pagination: PaginationMeta;
// //   onPage: (p: number) => void;
// // }) {
// //   if (pagination.totalPages <= 1) return null;
// //   return (
// //     <div className="flex items-center justify-between mt-4">
// //       <span className="text-xs text-zinc-600 font-mono">
// //         Page {pagination.page} of {pagination.totalPages} · {pagination.total} total
// //       </span>
// //       <div className="flex items-center gap-1.5">
// //         <button
// //           disabled={pagination.page === 1}
// //           onClick={() => onPage(pagination.page - 1)}
// //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// //         >
// //           ← Prev
// //         </button>
// //         {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
// //           .filter((p) => Math.abs(p - pagination.page) <= 2)
// //           .map((p) => (
// //             <button
// //               key={p}
// //               onClick={() => onPage(p)}
// //               className={`w-8 h-7 text-xs rounded-md border transition-colors ${
// //                 p === pagination.page
// //                   ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
// //                   : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
// //               }`}
// //             >
// //               {p}
// //             </button>
// //           ))}
// //         <button
// //           disabled={pagination.page === pagination.totalPages}
// //           onClick={() => onPage(pagination.page + 1)}
// //           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
// //         >
// //           Next →
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Page ─────────────────────────────────────────────────────────────────────

// // export default function ProductsPage() {
// //   const [products, setProducts] = useState<Product[]>([]);
// //   const [pagination, setPagination] = useState<PaginationMeta>({ total: 0, page: 1, limit: 10, totalPages: 1 });
// //   const [loading, setLoading] = useState(true);
// //   const [search, setSearch] = useState("");
// //   const [page, setPage] = useState(1);

// //   const [createOpen, setCreateOpen] = useState(false);
// //   const [editTarget, setEditTarget] = useState<Product | null>(null);
// //   const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

// //   const [isSaving, startSaving] = useTransition();
// //   const [isDeleting, startDeleting] = useTransition();
// //   const [categories, setCategories] = useState<Category[]>([]);
// //   const [brands, setBrands] = useState<Brand[]>([]);
// //   const [toasts, setToasts] = useState<Toast[]>([]);

// //   const pushToast = (message: string, type: "success" | "error") => {
// //     const id = Date.now();
// //     setToasts((p) => [...p, { id, message, type }]);
// //     setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
// //   };

// //   // ── Load ──────────────────────────────────────────────────────────────────

// //   const load = async (p = page, s = search) => {
// //     setLoading(true);
// //     try {
// //       const { data } = await api.get("/api/products", {
// //         params: { page: p, limit: 10, search: s },
// //       });
// //       setProducts(data.products ?? data.data ?? []);
// //       if (data.pagination) setPagination(data.pagination);
// //     } catch {
// //       pushToast("Failed to load products", "error");
// //     }
// //     setLoading(false);
// //   };

// //   const loadMetaData = async () => {
// //     try {
// //       const [categoriesRes, brandsRes] = await Promise.all([
// //         axios.get("/api/categories"),
// //         axios.get("/api/brands"),
// //       ]);
// //       setCategories(categoriesRes.data.categories || []);
// //       setBrands(brandsRes.data.brands || []);
// //     } catch (error) {
// //       console.error(error);
// //       pushToast("Failed to load categories & brands", "error");
// //     }
// //   };

// //   useEffect(() => {
// //     loadMetaData();
// //   }, []);

// //   useEffect(() => { load(page, search); }, [page]); // eslint-disable-line

// //   useEffect(() => {
// //     const t = setTimeout(() => { setPage(1); load(1, search); }, 350);
// //     return () => clearTimeout(t);
// //   }, [search]); // eslint-disable-line

// //   // ── Create ────────────────────────────────────────────────────────────────

// //   const handleCreate = (fd: FormData) =>
// //     startSaving(async () => {
// //       try {
// //         const { data } = await axios.post("/api/products", fd, {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         });
// //         if (data.success) {
// //           pushToast(data.message ?? "Product created", "success");
// //           setCreateOpen(false);
// //           await load();
// //         } else {
// //           pushToast(data.message ?? "Failed to create", "error");
// //         }
// //       } catch (err: unknown) {
// //         const msg = axios.isAxiosError(err)
// //           ? (err.response?.data?.message ?? "Failed to create")
// //           : "Failed to create";
// //         pushToast(msg, "error");
// //       }
// //     });

// //   // ── Update ────────────────────────────────────────────────────────────────

// //   const handleUpdate = (fd: FormData) => {
// //     if (!editTarget) return;
// //     startSaving(async () => {
// //       try {
// //         const { data } = await axios.put(`/api/products/${editTarget.id}`, fd, {
// //           headers: { "Content-Type": "multipart/form-data" },
// //         });
// //         if (data.success) {
// //           pushToast(data.message ?? "Product updated", "success");
// //           setEditTarget(null);
// //           await load();
// //         } else {
// //           pushToast(data.message ?? "Failed to update", "error");
// //         }
// //       } catch (err: unknown) {
// //         const msg = axios.isAxiosError(err)
// //           ? (err.response?.data?.message ?? "Failed to update")
// //           : "Failed to update";
// //         pushToast(msg, "error");
// //       }
// //     });
// //   };

// //   // ── Delete ────────────────────────────────────────────────────────────────

// //   const handleDelete = () => {
// //     if (!deleteTarget) return;
// //     startDeleting(async () => {
// //       try {
// //         const { data } = await axios.delete(`/api/products/${deleteTarget.id}`);
// //         if (data.success) {
// //           pushToast(data.message ?? "Product deleted", "success");
// //           setDeleteTarget(null);
// //           await load();
// //         } else {
// //           pushToast(data.message ?? "Failed to delete", "error");
// //         }
// //       } catch {
// //         pushToast("Failed to delete", "error");
// //       }
// //     });
// //   };

// //   // ─────────────────────────────────────────────────────────────────────────

// //   return (
// //     <>
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
// //         .products-page { font-family: 'Syne', sans-serif; }
// //         .mono { font-family: 'JetBrains Mono', monospace; }
// //       `}</style>

// //       <div className="products-page min-h-screen bg-zinc-950 text-zinc-100">
// //         {/* Toolbar */}
// //         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
// //           <div className="px-6 py-3.5 flex items-center justify-between gap-4">
// //             <div className="flex items-center gap-2.5">
// //               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
// //                 <span className="text-zinc-950 text-xs font-bold">P</span>
// //               </div>
// //               <span className="text-[15px] font-semibold tracking-tight">Products</span>
// //               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
// //                 {loading ? "…" : `${pagination.total} items`}
// //               </span>
// //             </div>
// //             <div className="flex items-center gap-2.5">
// //               <input
// //                 type="text"
// //                 placeholder="Search products…"
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //                 className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
// //               />
// //               <button
// //                 onClick={() => setCreateOpen(true)}
// //                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
// //               >
// //                 <span className="font-bold">+</span> New Product
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Content */}
// //         <div className="px-6 py-6">
// //           <div className="sm:hidden mb-4">
// //             <input
// //               type="text"
// //               placeholder="Search…"
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //               className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
// //             />
// //           </div>

// //           <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
// //             <div className="overflow-x-auto">
// //               <table className="w-full text-sm">
// //                 <thead>
// //                   <tr className="border-b border-zinc-800/80">
// //                     {["Product", "SKU", "Category", "Brand", "Price", "Stock", "Featured", "Flash Sale", "Sale Price", ""].map((h) => (
// //                       <th
// //                         key={h}
// //                         className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap"
// //                       >
// //                         {h}
// //                       </th>
// //                     ))}
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {loading ? (
// //                     Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
// //                   ) : products.length === 0 ? (
// //                     <tr>
// //                       <td colSpan={10} className="px-4 py-16 text-center text-zinc-600 text-sm">
// //                         {search ? `No results for "${search}"` : "No products yet."}
// //                       </td>
// //                     </tr>
// //                   ) : (
// //                     products.map((product) => (
// //                       <tr
// //                         key={product.id}
// //                         className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
// //                       >
// //                         <td className="px-4 py-3.5">
// //                           <div className="flex items-center gap-3">
// //                             <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0">
// //                               {product.image ? (
// //                                 <img
// //                                   src={product.image}
// //                                   alt={product.name}
// //                                   className="w-full h-full object-cover"
// //                                   onError={(e) => {
// //                                     (e.currentTarget as HTMLImageElement).style.display = "none";
// //                                   }}
// //                                 />
// //                               ) : (
// //                                 <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">?</div>
// //                               )}
// //                             </div>
// //                             <div className="min-w-0">
// //                               <p className="font-semibold text-zinc-100 truncate max-w-[160px]">{product.name}</p>
// //                               {product.description && (
// //                                 <p className="text-[11px] text-zinc-500 mt-0.5 truncate max-w-[160px]">{product.description}</p>
// //                               )}
// //                             </div>
// //                           </div>
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">{product.sku}</span>
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           {product.category ? (
// //                             <span className="text-xs text-zinc-400 bg-zinc-800/70 border border-zinc-700/50 px-2 py-0.5 rounded-full">
// //                               {product.category.name}
// //                             </span>
// //                           ) : <span className="text-zinc-700 text-xs">—</span>}
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           {product.brand ? (
// //                             <div className="flex items-center gap-1.5">
// //                               {product.brand.logo && (
// //                                 <img
// //                                   src={product.brand.logo}
// //                                   alt={product.brand.name}
// //                                   className="w-4 h-4 rounded object-contain"
// //                                   onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
// //                                 />
// //                               )}
// //                               <span className="text-xs text-zinc-400">{product.brand.name}</span>
// //                             </div>
// //                           ) : <span className="text-zinc-700 text-xs">—</span>}
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <span className="mono font-medium text-amber-400 whitespace-nowrap">
// //                             ₹{Number(product.price).toLocaleString("en-IN")}
// //                           </span>
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <StockBadge stock={product.stock} />
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <FeaturedBadge featured={product.featured} />
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <FlashSaleBadge flashSale={product.flashSale} salePrice={product.salePrice} />
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           {product.flashSale && product.salePrice ? (
// //                             <span className="mono font-medium text-orange-400 whitespace-nowrap">
// //                               ₹{Number(product.salePrice).toLocaleString("en-IN")}
// //                             </span>
// //                           ) : (
// //                             <span className="text-zinc-700 text-xs">—</span>
// //                           )}
// //                         </td>
// //                         <td className="px-4 py-3.5">
// //                           <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
// //                             <button
// //                               onClick={() => setEditTarget(product)}
// //                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors"
// //                             >
// //                               Edit
// //                             </button>
// //                             <button
// //                               onClick={() => setDeleteTarget(product)}
// //                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors"
// //                             >
// //                               Delete
// //                             </button>
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     ))
// //                   )}
// //                 </tbody>
// //               </table>
// //             </div>
// //           </div>

// //           {!loading && products.length > 0 && (
// //             <div className="mt-4 flex items-center justify-between">
// //               <div className="flex items-center gap-5 mono text-[11px] text-zinc-600">
// //                 <span>Total value: <span className="text-zinc-400">₹{products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toLocaleString("en-IN")}</span></span>
// //                 <span>Out of stock: <span className="text-zinc-400">{products.filter((p) => p.stock === 0).length}</span></span>
// //               </div>
// //               <Pagination pagination={pagination} onPage={setPage} />
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Create */}
// //       <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
// //         <ProductForm
// //           initial={EMPTY_STATE}
// //           onSubmit={handleCreate}
// //           isPending={isSaving}
// //           categories={categories}
// //           brands={brands}
// //         />
// //       </Modal>

// //       {/* Edit */}
// //       <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
// //         {editTarget && (
// //           <ProductForm
// //             initial={{
// //               name: editTarget.name,
// //               description: editTarget.description ?? "",
// //               sku: editTarget.sku,
// //               price: String(editTarget.price),
// //               stock: String(editTarget.stock),
// //               categoryId: editTarget.category?.id ?? "",
// //               brandId: editTarget.brand?.id ?? "",
// //               existingImage: editTarget.image ?? "",
// //               featured: editTarget.featured ?? false,
// //               flashSale: editTarget.flashSale ?? false,
// //               salePrice: editTarget.salePrice ? String(editTarget.salePrice) : "",
// //               flashSaleEnd: editTarget.flashSaleEnd ?? "",
// //             }}
// //             onSubmit={handleUpdate}
// //             isPending={isSaving}
// //             categories={categories}
// //             brands={brands}
// //           />
// //         )}
// //       </Modal>

// //       {/* Delete */}
// //       <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
// //         {deleteTarget && (
// //           <DeleteConfirm
// //             product={deleteTarget}
// //             onConfirm={handleDelete}
// //             onCancel={() => setDeleteTarget(null)}
// //             isPending={isDeleting}
// //           />
// //         )}
// //       </Modal>

// //       <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
// //     </>
// //   );
// // }
// "use client";

// import { useEffect, useRef, useState, useTransition } from "react";
// import axios from "axios";
// import api from "@/app/lib/axios";

// // ─── Types ────────────────────────────────────────────────────────────────────

// interface Category { id: string; name: string; slug: string; }
// interface Brand    { id: string; name: string; slug: string; logo?: string; }

// interface Product {
//   id: string;
//   name: string;
//   slug: string;
//   description?: string;
//   sku: string;
//   price: number;
//   stock: number;
//   image?: string;
//   category?: Category;
//   brand?: Brand;
//   featured?: boolean;
//   flashSale?: boolean;
//   salePrice?: number;
//   flashSaleEnd?: string;
// }

// interface PaginationMeta {
//   total: number; page: number; limit: number; totalPages: number;
// }

// interface Toast { id: number; message: string; type: "success" | "error"; }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// const inputCls =
//   "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
// const labelCls =
//   "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// // ─── Toast ────────────────────────────────────────────────────────────────────

// function ToastContainer({
//   toasts,
//   dismiss,
// }: {
//   toasts: Toast[];
//   dismiss: (id: number) => void;
// }) {
//   return (
//     <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
//       {toasts.map((t) => (
//         <div
//           key={t.id}
//           onClick={() => dismiss(t.id)}
//           className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
//             ${t.type === "success"
//               ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
//               : "bg-zinc-900 border-red-700/60 text-red-400"}`}
//         >
//           <span>{t.type === "success" ? "✓" : "✕"}</span>
//           {t.message}
//         </div>
//       ))}
//     </div>
//   );
// }

// // ─── Modal ────────────────────────────────────────────────────────────────────

// function Modal({
//   open,
//   onClose,
//   title,
//   children,
// }: {
//   open: boolean;
//   onClose: () => void;
//   title: string;
//   children: React.ReactNode;
// }) {
//   useEffect(() => {
//     const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
//     if (open) document.addEventListener("keydown", h);
//     return () => document.removeEventListener("keydown", h);
//   }, [open, onClose]);

//   if (!open) return null;
//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
//       onClick={onClose}
//     >
//       <div
//         className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-8"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none transition-colors"
//         >
//           ×
//         </button>
//         <h2 className="text-base font-semibold text-zinc-100 mb-6 tracking-tight">{title}</h2>
//         {children}
//       </div>
//     </div>
//   );
// }

// // ─── Product Form (FormData) ──────────────────────────────────────────────────

// interface ProductFormState {
//   name: string;
//   description: string;
//   sku: string;
//   price: string;
//   stock: string;
//   categoryId: string;
//   brandId: string;
//   existingImage: string;
//   featured: boolean;
//   flashSale: boolean;
//   salePrice: string;
//   flashSaleEnd: string;
// }

// const EMPTY_STATE: ProductFormState = {
//   name: "",
//   description: "",
//   sku: "",
//   price: "",
//   stock: "",
//   categoryId: "",
//   brandId: "",
//   existingImage: "",
//   featured: false,
//   flashSale: false,
//   salePrice: "",
//   flashSaleEnd: "",
// };

// function ProductForm({
//   initial,
//   onSubmit,
//   isPending,
//   categories,
//   brands,
// }: {
//   initial: ProductFormState;
//   onSubmit: (fd: FormData) => void;
//   isPending: boolean;
//   categories: Category[];
//   brands: Brand[];
// }) {
//   const [form, setForm] = useState<ProductFormState>(initial);
//   const [file, setFile] = useState<File | null>(null);
//   const [preview, setPreview] = useState<string>(initial.existingImage);
//   const fileRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     setForm(initial);
//     setPreview(initial.existingImage);
//     setFile(null);
//   }, [initial]);

//   const set =
//     (k: keyof ProductFormState) =>
//     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
//       setForm((p) => ({ ...p, [k]: e.target.value }));

//   const setBool =
//     (k: "featured" | "flashSale") =>
//     (e: React.ChangeEvent<HTMLInputElement>) =>
//       setForm((p) => ({ ...p, [k]: e.target.checked }));

//   const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const f = e.target.files?.[0];
//     if (!f) return;
//     setFile(f);
//     setPreview(URL.createObjectURL(f));
//   };

//   const clearFile = () => {
//     setFile(null);
//     setPreview(form.existingImage);
//     if (fileRef.current) fileRef.current.value = "";
//   };

//   const handleSubmit = () => {
//     const fd = new FormData();
//     fd.append("name", form.name);
//     fd.append("description", form.description);
//     fd.append("sku", form.sku);
//     fd.append("price", form.price);
//     fd.append("stock", form.stock);
//     fd.append("categoryId", form.categoryId);
//     fd.append("brandId", form.brandId);
//     fd.append("featured", String(form.featured));
//     fd.append("flashSale", String(form.flashSale));
//     fd.append("salePrice", form.salePrice);
//     fd.append("flashSaleEnd", form.flashSaleEnd);

//     if (file) {
//       fd.append("image", file);
//     } else {
//       fd.append("existingImage", form.existingImage);
//     }
//     onSubmit(fd);
//   };

//   return (
//     <div className="flex flex-col gap-5">
//       {/* Image section */}
//       <div>
//         <label className={labelCls}>Product Image</label>
//         {preview ? (
//           <div className="relative w-full h-44 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
//             <img
//               src={preview}
//               alt="preview"
//               className="w-full h-full object-cover"
//               onError={(e) => {
//                 (e.currentTarget as HTMLImageElement).style.display = "none";
//               }}
//             />
//             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => fileRef.current?.click()}
//                 className="px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg hover:bg-zinc-800"
//               >
//                 Replace
//               </button>
//               <button
//                 type="button"
//                 onClick={clearFile}
//                 className="px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg"
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div
//             onClick={() => fileRef.current?.click()}
//             className="w-full h-44 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all mb-2"
//           >
//             <span className="text-2xl text-zinc-600">↑</span>
//             <p className="text-xs text-zinc-500">Click to upload · PNG, JPG, WEBP</p>
//           </div>
//         )}
//         <input
//           ref={fileRef}
//           type="file"
//           accept="image/png,image/jpeg,image/webp,image/gif"
//           className="hidden"
//           onChange={handleFile}
//         />
//         {file && (
//           <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
//             <span className="text-emerald-500">✓</span>
//             {file.name} ({(file.size / 1024).toFixed(1)} KB)
//             <button
//               type="button"
//               onClick={clearFile}
//               className="text-zinc-600 hover:text-red-400 ml-1 transition-colors"
//             >
//               ✕
//             </button>
//           </p>
//         )}
//       </div>

//       {/* Name */}
//       <div>
//         <label className={labelCls}>Name *</label>
//         <input
//           value={form.name}
//           onChange={set("name")}
//           placeholder="Product name"
//           className={inputCls}
//         />
//       </div>

//       {/* Description */}
//       <div>
//         <label className={labelCls}>Description</label>
//         <textarea
//           value={form.description}
//           onChange={set("description")}
//           placeholder="Optional description…"
//           rows={3}
//           className={`${inputCls} resize-none`}
//         />
//       </div>

//       {/* SKU + Price */}
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className={labelCls}>SKU *</label>
//           <input
//             value={form.sku}
//             onChange={set("sku")}
//             placeholder="PROD-001"
//             className={inputCls}
//           />
//         </div>
//         <div>
//           <label className={labelCls}>Price *</label>
//           <input
//             value={form.price}
//             onChange={set("price")}
//             type="number"
//             placeholder="0"
//             className={inputCls}
//           />
//         </div>
//       </div>

//       {/* Stock + Category */}
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className={labelCls}>Stock *</label>
//           <input
//             value={form.stock}
//             onChange={set("stock")}
//             type="number"
//             placeholder="0"
//             className={inputCls}
//           />
//         </div>
//         <div>
//           <label className={labelCls}>Category *</label>
//           <select
//             value={form.categoryId}
//             onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
//             className={inputCls}
//           >
//             <option value="">Select Category</option>
//             {categories.map((category) => (
//               <option key={category.id} value={category.id}>
//                 {category.name}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Brand */}
//       <div>
//         <label className={labelCls}>Brand</label>
//         <select
//           value={form.brandId}
//           onChange={(e) => setForm((prev) => ({ ...prev, brandId: e.target.value }))}
//           className={inputCls}
//         >
//           <option value="">Select Brand</option>
//           {brands.map((brand) => (
//             <option key={brand.id} value={brand.id}>
//               {brand.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Featured + Flash Sale Checkboxes */}
//       <div className="grid grid-cols-2 gap-4">
//         <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-3 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
//           <input
//             type="checkbox"
//             checked={form.featured}
//             onChange={setBool("featured")}
//             className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
//           />
//           <span className="text-xs font-medium">Featured Product</span>
//         </label>

//         <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-3 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
//           <input
//             type="checkbox"
//             checked={form.flashSale}
//             onChange={setBool("flashSale")}
//             className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
//           />
//           <span className="text-xs font-medium">Flash Sale</span>
//         </label>
//       </div>

//       {/* Conditional Flash Sale Fields */}
//       {form.flashSale && (
//         <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
//           <div>
//             <label className={labelCls}>Sale Price *</label>
//             <input
//               value={form.salePrice}
//               onChange={set("salePrice")}
//               type="number"
//               placeholder="0"
//               className={inputCls}
//             />
//           </div>
//           <div>
//             <label className={labelCls}>Flash Sale End *</label>
//             <input
//               value={form.flashSaleEnd}
//               onChange={set("flashSaleEnd")}
//               type="datetime-local"
//               className={inputCls}
//             />
//           </div>
//         </div>
//       )}

//       {/* Submit */}
//       <button
//         onClick={handleSubmit}
//         disabled={isPending}
//         className="mt-2 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
//       >
//         {isPending && (
//           <span className="w-3.5 h-3.5 border-2 border-zinc-800/30 border-t-zinc-950 rounded-full animate-spin" />
//         )}
//         {isPending ? "Uploading & Saving…" : "Save Product"}
//       </button>
//     </div>
//   );
// }

// // ─── Delete Confirm ───────────────────────────────────────────────────────────

// function DeleteConfirm({
//   product,
//   onConfirm,
//   onCancel,
//   isPending,
// }: {
//   product: Product;
//   onConfirm: () => void;
//   onCancel: () => void;
//   isPending: boolean;
// }) {
//   return (
//     <div className="flex flex-col gap-5">
//       <div className="flex items-center gap-4">
//         {product.image && (
//           <img
//             src={product.image}
//             alt={product.name}
//             className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0"
//           />
//         )}
//         <p className="text-zinc-400 text-sm leading-relaxed">
//           Delete <span className="text-zinc-100 font-medium">{product.name}</span>?{" "}
//           This action cannot be undone.
//         </p>
//       </div>
//       <div className="flex gap-3">
//         <button
//           onClick={onCancel}
//           className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={onConfirm}
//           disabled={isPending}
//           className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
//         >
//           {isPending ? "Deleting…" : "Delete"}
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Skeleton ─────────────────────────────────────────────────────────────────

// function SkeletonRow() {
//   return (
//     <tr className="border-b border-zinc-800/60">
//       <td className="px-4 py-3.5">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
//           <div className="space-y-1.5">
//             <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
//             <div className="h-2.5 bg-zinc-800/70 rounded animate-pulse w-20" />
//           </div>
//         </div>
//       </td>
//       {[56, 72, 68, 64, 48, 48, 48, 48].map((w, i) => (
//         <td key={i} className="px-4 py-3.5">
//           <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
//         </td>
//       ))}
//     </tr>
//   );
// }

// // ─── Stock Badge ──────────────────────────────────────────────────────────────

// function StockBadge({ stock }: { stock: number }) {
//   if (stock === 0)
//     return (
//       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-950/60 text-red-400 border border-red-900/50">
//         Out of stock
//       </span>
//     );
//   if (stock < 10)
//     return (
//       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-950/60 text-amber-400 border border-amber-900/50">
//         Low — {stock}
//       </span>
//     );
//   return (
//     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
//       {stock} in stock
//     </span>
//   );
// }

// // ─── Featured Badge ───────────────────────────────────────────────────────────

// function FeaturedBadge({ featured }: { featured?: boolean }) {
//   if (featured)
//     return (
//       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
//         Yes
//       </span>
//     );
//   return (
//     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
//       No
//     </span>
//   );
// }

// // ─── Flash Sale Badge ─────────────────────────────────────────────────────────

// function FlashSaleBadge({ flashSale, salePrice }: { flashSale?: boolean; salePrice?: number }) {
//   if (flashSale)
//     return (
//       <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-orange-950/60 text-orange-400 border border-orange-900/50">
//         Active {salePrice ? `· ₹${Number(salePrice).toLocaleString("en-IN")}` : ""}
//       </span>
//     );
//   return (
//     <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
//       No
//     </span>
//   );
// }

// // ─── Pagination ───────────────────────────────────────────────────────────────

// function Pagination({
//   pagination,
//   onPage,
// }: {
//   pagination: PaginationMeta;
//   onPage: (p: number) => void;
// }) {
//   if (pagination.totalPages <= 1) return null;
//   return (
//     <div className="flex items-center justify-between mt-4">
//       <span className="text-xs text-zinc-600 font-mono">
//         Page {pagination.page} of {pagination.totalPages} · {pagination.total} total
//       </span>
//       <div className="flex items-center gap-1.5">
//         <button
//           disabled={pagination.page === 1}
//           onClick={() => onPage(pagination.page - 1)}
//           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//         >
//           ← Prev
//         </button>
//         {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
//           .filter((p) => Math.abs(p - pagination.page) <= 2)
//           .map((p) => (
//             <button
//               key={p}
//               onClick={() => onPage(p)}
//               className={`w-8 h-7 text-xs rounded-md border transition-colors ${
//                 p === pagination.page
//                   ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
//                   : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
//               }`}
//             >
//               {p}
//             </button>
//           ))}
//         <button
//           disabled={pagination.page === pagination.totalPages}
//           onClick={() => onPage(pagination.page + 1)}
//           className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
//         >
//           Next →
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Page ─────────────────────────────────────────────────────────────────────

// export default function ProductsPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [pagination, setPagination] = useState<PaginationMeta>({ total: 0, page: 1, limit: 10, totalPages: 1 });
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

//   const [createOpen, setCreateOpen] = useState(false);
//   const [editTarget, setEditTarget] = useState<Product | null>(null);
//   const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

//   const [isSaving, startSaving] = useTransition();
//   const [isDeleting, startDeleting] = useTransition();
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [brands, setBrands] = useState<Brand[]>([]);
//   const [toasts, setToasts] = useState<Toast[]>([]);

//   const pushToast = (message: string, type: "success" | "error") => {
//     const id = Date.now();
//     setToasts((p) => [...p, { id, message, type }]);
//     setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
//   };

//   // ── Load ──────────────────────────────────────────────────────────────────

//   const load = async (p = page, s = search) => {
//     setLoading(true);
//     try {
//       const { data } = await api.get("/api/products", {
//         params: { page: p, limit: 10, search: s },
//       });
//       setProducts(data.products ?? data.data ?? []);
//       if (data.pagination) setPagination(data.pagination);
//     } catch {
//       pushToast("Failed to load products", "error");
//     }
//     setLoading(false);
//   };

//   const loadMetaData = async () => {
//     try {
//       const [categoriesRes, brandsRes] = await Promise.all([
//         axios.get("/api/categories"),
//         axios.get("/api/brands"),
//       ]);
//       setCategories(categoriesRes.data.categories || []);
//       setBrands(brandsRes.data.brands || []);
//     } catch (error) {
//       console.error(error);
//       pushToast("Failed to load categories & brands", "error");
//     }
//   };

//   useEffect(() => {
//     loadMetaData();
//   }, []);

//   useEffect(() => { load(page, search); }, [page]); // eslint-disable-line

//   useEffect(() => {
//     const t = setTimeout(() => { setPage(1); load(1, search); }, 350);
//     return () => clearTimeout(t);
//   }, [search]); // eslint-disable-line

//   // ── Create ────────────────────────────────────────────────────────────────

//   const handleCreate = (fd: FormData) =>
//     startSaving(async () => {
//       try {
//         const { data } = await axios.post("/api/products", fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         if (data.success) {
//           pushToast(data.message ?? "Product created", "success");
//           setCreateOpen(false);
//           await load();
//         } else {
//           pushToast(data.message ?? "Failed to create", "error");
//         }
//       } catch (err: unknown) {
//         const msg = axios.isAxiosError(err)
//           ? (err.response?.data?.message ?? "Failed to create")
//           : "Failed to create";
//         pushToast(msg, "error");
//       }
//     });

//   // ── Update ────────────────────────────────────────────────────────────────

//   const handleUpdate = (fd: FormData) => {
//     if (!editTarget) return;
//     startSaving(async () => {
//       try {
//         const { data } = await axios.put(`/api/products/${editTarget.id}`, fd, {
//           headers: { "Content-Type": "multipart/form-data" },
//         });
//         if (data.success) {
//           pushToast(data.message ?? "Product updated", "success");
//           setEditTarget(null);
//           await load();
//         } else {
//           pushToast(data.message ?? "Failed to update", "error");
//         }
//       } catch (err: unknown) {
//         const msg = axios.isAxiosError(err)
//           ? (err.response?.data?.message ?? "Failed to update")
//           : "Failed to update";
//         pushToast(msg, "error");
//       }
//     });
//   };

//   // ── Delete ────────────────────────────────────────────────────────────────

//   const handleDelete = () => {
//     if (!deleteTarget) return;
//     startDeleting(async () => {
//       try {
//         const { data } = await axios.delete(`/api/products/${deleteTarget.id}`);
//         if (data.success) {
//           pushToast(data.message ?? "Product deleted", "success");
//           setDeleteTarget(null);
//           await load();
//         } else {
//           pushToast(data.message ?? "Failed to delete", "error");
//         }
//       } catch {
//         pushToast("Failed to delete", "error");
//       }
//     });
//   };

//   // ─────────────────────────────────────────────────────────────────────────

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
//         .products-page { font-family: 'Syne', sans-serif; }
//         .mono { font-family: 'JetBrains Mono', monospace; }
//       `}</style>

//       <div className="products-page min-h-screen bg-zinc-950 text-zinc-100">
//         {/* Toolbar */}
//         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
//           <div className="px-6 py-3.5 flex items-center justify-between gap-4">
//             <div className="flex items-center gap-2.5">
//               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
//                 <span className="text-zinc-950 text-xs font-bold">P</span>
//               </div>
//               <span className="text-[15px] font-semibold tracking-tight">Products</span>
//               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
//                 {loading ? "…" : `${pagination.total} items`}
//               </span>
//             </div>
//             <div className="flex items-center gap-2.5">
//               <input
//                 type="text"
//                 placeholder="Search products…"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
//               />
//               <button
//                 onClick={() => setCreateOpen(true)}
//                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
//               >
//                 <span className="font-bold">+</span> New Product
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="px-6 py-6">
//           <div className="sm:hidden mb-4">
//             <input
//               type="text"
//               placeholder="Search…"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
//             />
//           </div>

//           <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b border-zinc-800/80">
//                     {["Product", "SKU", "Category", "Brand", "Price", "Stock", "Featured", "Flash Sale", "Sale Price", ""].map((h) => (
//                       <th
//                         key={h}
//                         className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap"
//                       >
//                         {h}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {loading ? (
//                     Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
//                   ) : products.length === 0 ? (
//                     <tr>
//                       <td colSpan={10} className="px-4 py-16 text-center text-zinc-600 text-sm">
//                         {search ? `No results for "${search}"` : "No products yet."}
//                       </td>
//                     </tr>
//                   ) : (
//                     products.map((product) => (
//                       <tr
//                         key={product.id}
//                         className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
//                       >
//                         <td className="px-4 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0">
//                               {product.image ? (
//                                 <img
//                                   src={product.image}
//                                   alt={product.name}
//                                   className="w-full h-full object-cover"
//                                   onError={(e) => {
//                                     (e.currentTarget as HTMLImageElement).style.display = "none";
//                                   }}
//                                 />
//                               ) : (
//                                 <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">?</div>
//                               )}
//                             </div>
//                             <div className="min-w-0">
//                               <p className="font-semibold text-zinc-100 truncate max-w-[160px]">{product.name}</p>
//                               {product.description && (
//                                 <p className="text-[11px] text-zinc-500 mt-0.5 truncate max-w-[160px]">{product.description}</p>
//                               )}
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">{product.sku}</span>
//                         </td>
//                         <td className="px-4 py-3.5">
//                           {product.category ? (
//                             <span className="text-xs text-zinc-400 bg-zinc-800/70 border border-zinc-700/50 px-2 py-0.5 rounded-full">
//                               {product.category.name}
//                             </span>
//                           ) : <span className="text-zinc-700 text-xs">—</span>}
//                         </td>
//                         <td className="px-4 py-3.5">
//                           {product.brand ? (
//                             <div className="flex items-center gap-1.5">
//                               {product.brand.logo && (
//                                 <img
//                                   src={product.brand.logo}
//                                   alt={product.brand.name}
//                                   className="w-4 h-4 rounded object-contain"
//                                   onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
//                                 />
//                               )}
//                               <span className="text-xs text-zinc-400">{product.brand.name}</span>
//                             </div>
//                           ) : <span className="text-zinc-700 text-xs">—</span>}
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <span className="mono font-medium text-amber-400 whitespace-nowrap">
//                             ₹{Number(product.price).toLocaleString("en-IN")}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <StockBadge stock={product.stock} />
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <FeaturedBadge featured={product.featured} />
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <FlashSaleBadge flashSale={product.flashSale} salePrice={product.salePrice} />
//                         </td>
//                         <td className="px-4 py-3.5">
//                           {product.flashSale && product.salePrice ? (
//                             <span className="mono font-medium text-orange-400 whitespace-nowrap">
//                               ₹{Number(product.salePrice).toLocaleString("en-IN")}
//                             </span>
//                           ) : (
//                             <span className="text-zinc-700 text-xs">—</span>
//                           )}
//                         </td>
//                         <td className="px-4 py-3.5">
//                           <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
//                             <button
//                               onClick={() => setEditTarget(product)}
//                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors"
//                             >
//                               Edit
//                             </button>
//                             <button
//                               onClick={() => setDeleteTarget(product)}
//                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors"
//                             >
//                               Delete
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {!loading && products.length > 0 && (
//             <div className="mt-4 flex items-center justify-between">
//               <div className="flex items-center gap-5 mono text-[11px] text-zinc-600">
//                 <span>Total value: <span className="text-zinc-400">₹{products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toLocaleString("en-IN")}</span></span>
//                 <span>Out of stock: <span className="text-zinc-400">{products.filter((p) => p.stock === 0).length}</span></span>
//               </div>
//               <Pagination pagination={pagination} onPage={setPage} />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Create */}
//       <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
//         <ProductForm
//           initial={EMPTY_STATE}
//           onSubmit={handleCreate}
//           isPending={isSaving}
//           categories={categories}
//           brands={brands}
//         />
//       </Modal>

//       {/* Edit */}
//       <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
//         {editTarget && (
//           <ProductForm
//             initial={{
//               name: editTarget.name,
//               description: editTarget.description ?? "",
//               sku: editTarget.sku,
//               price: String(editTarget.price),
//               stock: String(editTarget.stock),
//               categoryId: editTarget.category?.id ?? "",
//               brandId: editTarget.brand?.id ?? "",
//               existingImage: editTarget.image ?? "",
//               featured: editTarget.featured ?? false,
//               flashSale: editTarget.flashSale ?? false,
//               salePrice: editTarget.salePrice ? String(editTarget.salePrice) : "",
//               flashSaleEnd: editTarget.flashSaleEnd ?? "",
//             }}
//             onSubmit={handleUpdate}
//             isPending={isSaving}
//             categories={categories}
//             brands={brands}
//           />
//         )}
//       </Modal>

//       {/* Delete */}
//       <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
//         {deleteTarget && (
//           <DeleteConfirm
//             product={deleteTarget}
//             onConfirm={handleDelete}
//             onCancel={() => setDeleteTarget(null)}
//             isPending={isDeleting}
//           />
//         )}
//       </Modal>

//       <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
//     </>
//   );
// }
"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import axios from "axios";
import api from "@/app/lib/axios";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Category { id: string; name: string; slug: string; }
interface Brand    { id: string; name: string; slug: string; logo?: string; }

interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sku: string;
  price: number;
  stock: number;
  image?: string;
  category?: Category;
  brand?: Brand;
  featured?: boolean;
  flashSale?: boolean;
  salePrice?: number;
  flashSaleEnd?: string;
}

interface PaginationMeta {
  total: number; page: number; limit: number; totalPages: number;
}

interface Toast { id: number; message: string; type: "success" | "error"; }

// ─── Helpers ──────────────────────────────────────────────────────────────────

const inputCls =
  "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
const labelCls =
  "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// ─── Toast ────────────────────────────────────────────────────────────────────

function ToastContainer({
  toasts,
  dismiss,
}: {
  toasts: Toast[];
  dismiss: (id: number) => void;
}) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
            ${t.type === "success"
              ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
              : "bg-zinc-900 border-red-700/60 text-red-400"}`}
        >
          <span>{t.type === "success" ? "✓" : "✕"}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none transition-colors"
        >
          ×
        </button>
        <h2 className="text-base font-semibold text-zinc-100 mb-6 tracking-tight">{title}</h2>
        {children}
      </div>
    </div>
  );
}

// ─── Product Form (FormData) ──────────────────────────────────────────────────

interface ProductFormState {
  name: string;
  description: string;
  sku: string;
  price: string;
  stock: string;
  categoryId: string;
  brandId: string;
  existingImage: string;
  featured: boolean;
  flashSale: boolean;
  salePrice: string;
  flashSaleEnd: string;
}

const EMPTY_STATE: ProductFormState = {
  name: "",
  description: "",
  sku: "",
  price: "",
  stock: "",
  categoryId: "",
  brandId: "",
  existingImage: "",
  featured: false,
  flashSale: false,
  salePrice: "",
  flashSaleEnd: "",
};

function ProductForm({
  initial,
  onSubmit,
  isPending,
  categories,
  brands,
}: {
  initial: ProductFormState;
  onSubmit: (fd: FormData) => void;
  isPending: boolean;
  categories: Category[];
  brands: Brand[];
}) {
  const [form, setForm] = useState<ProductFormState>(initial);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(initial.existingImage);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(initial);
    setPreview(initial.existingImage);
    setFile(null);
  }, [initial]);

  const set =
    (k: keyof ProductFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  const setBool =
    (k: "featured" | "flashSale") =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.checked }));

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const clearFile = () => {
    setFile(null);
    setPreview(form.existingImage);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleSubmit = () => {
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("description", form.description);
    fd.append("sku", form.sku);
    fd.append("price", form.price);
    fd.append("stock", form.stock);
    fd.append("categoryId", form.categoryId);
    fd.append("brandId", form.brandId);
    fd.append("featured", String(form.featured));
    fd.append("flashSale", String(form.flashSale));
    fd.append("salePrice", form.salePrice);
    fd.append("flashSaleEnd", form.flashSaleEnd);

    if (file) {
      fd.append("image", file);
    } else {
      fd.append("existingImage", form.existingImage);
    }
    onSubmit(fd);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Image section */}
      <div>
        <label className={labelCls}>Product Image</label>
        {preview ? (
          <div className="relative w-full h-44 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg hover:bg-zinc-800"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={clearFile}
                className="px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileRef.current?.click()}
            className="w-full h-44 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all mb-2"
          >
            <span className="text-2xl text-zinc-600">↑</span>
            <p className="text-xs text-zinc-500">Click to upload · PNG, JPG, WEBP</p>
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
        />
        {file && (
          <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
            <span className="text-emerald-500">✓</span>
            {file.name} ({(file.size / 1024).toFixed(1)} KB)
            <button
              type="button"
              onClick={clearFile}
              className="text-zinc-600 hover:text-red-400 ml-1 transition-colors"
            >
              ✕
            </button>
          </p>
        )}

        {/* Image URL input */}
        {!file && (
          <div className="mt-2">
            <label className={labelCls}>Or paste image URL</label>
            <input
              type="url"
              placeholder="https://example.com/image.png"
              value={form.existingImage}
              onChange={(e) => {
                setForm((p) => ({ ...p, existingImage: e.target.value }));
                setPreview(e.target.value);
              }}
              className={inputCls}
            />
          </div>
        )}
      </div>

      {/* Name */}
      <div>
        <label className={labelCls}>Name *</label>
        <input
          value={form.name}
          onChange={set("name")}
          placeholder="Product name"
          className={inputCls}
        />
      </div>

      {/* Description */}
      <div>
        <label className={labelCls}>Description</label>
        <textarea
          value={form.description}
          onChange={set("description")}
          placeholder="Optional description…"
          rows={3}
          className={`${inputCls} resize-none`}
        />
      </div>

      {/* SKU + Price */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>SKU *</label>
          <input
            value={form.sku}
            onChange={set("sku")}
            placeholder="PROD-001"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Price *</label>
          <input
            value={form.price}
            onChange={set("price")}
            type="number"
            placeholder="0"
            className={inputCls}
          />
        </div>
      </div>

      {/* Stock + Category */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Stock *</label>
          <input
            value={form.stock}
            onChange={set("stock")}
            type="number"
            placeholder="0"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Category *</label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
            className={inputCls}
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className={labelCls}>Brand</label>
        <select
          value={form.brandId}
          onChange={(e) => setForm((prev) => ({ ...prev, brandId: e.target.value }))}
          className={inputCls}
        >
          <option value="">Select Brand</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {/* Featured + Flash Sale Checkboxes */}
      <div className="grid grid-cols-2 gap-4">
        <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-3 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={setBool("featured")}
            className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
          />
          <span className="text-xs font-medium">Featured Product</span>
        </label>

        <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer select-none p-3 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-colors">
          <input
            type="checkbox"
            checked={form.flashSale}
            onChange={setBool("flashSale")}
            className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-amber-500 focus:ring-amber-500/50"
          />
          <span className="text-xs font-medium">Flash Sale</span>
        </label>
      </div>

      {/* Conditional Flash Sale Fields */}
      {form.flashSale && (
        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
          <div>
            <label className={labelCls}>Sale Price *</label>
            <input
              value={form.salePrice}
              onChange={set("salePrice")}
              type="number"
              placeholder="0"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Flash Sale End *</label>
            <input
              value={form.flashSaleEnd}
              onChange={set("flashSaleEnd")}
              type="datetime-local"
              className={inputCls}
            />
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="mt-2 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-3 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
      >
        {isPending && (
          <span className="w-3.5 h-3.5 border-2 border-zinc-800/30 border-t-zinc-950 rounded-full animate-spin" />
        )}
        {isPending ? "Uploading & Saving…" : "Save Product"}
      </button>
    </div>
  );
}

// ─── Delete Confirm ───────────────────────────────────────────────────────────

function DeleteConfirm({
  product,
  onConfirm,
  onCancel,
  isPending,
}: {
  product: Product;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0"
          />
        )}
        <p className="text-zinc-400 text-sm leading-relaxed">
          Delete <span className="text-zinc-100 font-medium">{product.name}</span>?{" "}
          This action cannot be undone.
        </p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isPending}
          className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
        >
          {isPending ? "Deleting…" : "Delete"}
        </button>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="border-b border-zinc-800/60">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
          <div className="space-y-1.5">
            <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
            <div className="h-2.5 bg-zinc-800/70 rounded animate-pulse w-20" />
          </div>
        </div>
      </td>
      {[56, 72, 68, 64, 48, 48, 48, 48].map((w, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Stock Badge ──────────────────────────────────────────────────────────────

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-950/60 text-red-400 border border-red-900/50">
        Out of stock
      </span>
    );
  if (stock < 10)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-950/60 text-amber-400 border border-amber-900/50">
        Low — {stock}
      </span>
    );
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
      {stock} in stock
    </span>
  );
}

// ─── Featured Badge ───────────────────────────────────────────────────────────

function FeaturedBadge({ featured }: { featured?: boolean }) {
  if (featured)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-950/60 text-emerald-400 border border-emerald-900/50">
        Yes
      </span>
    );
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
      No
    </span>
  );
}

// ─── Flash Sale Badge ─────────────────────────────────────────────────────────

function FlashSaleBadge({ flashSale, salePrice }: { flashSale?: boolean; salePrice?: number }) {
  if (flashSale)
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-orange-950/60 text-orange-400 border border-orange-900/50">
        Active {salePrice ? `· ₹${Number(salePrice).toLocaleString("en-IN")}` : ""}
      </span>
    );
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700/50">
      No
    </span>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function Pagination({
  pagination,
  onPage,
}: {
  pagination: PaginationMeta;
  onPage: (p: number) => void;
}) {
  if (pagination.totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between mt-4">
      <span className="text-xs text-zinc-600 font-mono">
        Page {pagination.page} of {pagination.totalPages} · {pagination.total} total
      </span>
      <div className="flex items-center gap-1.5">
        <button
          disabled={pagination.page === 1}
          onClick={() => onPage(pagination.page - 1)}
          className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Prev
        </button>
        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
          .filter((p) => Math.abs(p - pagination.page) <= 2)
          .map((p) => (
            <button
              key={p}
              onClick={() => onPage(p)}
              className={`w-8 h-7 text-xs rounded-md border transition-colors ${
                p === pagination.page
                  ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
                  : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {p}
            </button>
          ))}
        <button
          disabled={pagination.page === pagination.totalPages}
          onClick={() => onPage(pagination.page + 1)}
          className="px-3 py-1.5 text-xs border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const pushToast = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  };

  // ── Load ──────────────────────────────────────────────────────────────────

  const load = async (p = page, s = search) => {
    setLoading(true);
    try {
      const { data } = await api.get("/api/products", {
        params: { page: p, limit: 10, search: s },
      });
      setProducts(data.products ?? data.data ?? []);
      if (data.pagination) setPagination(data.pagination);
    } catch {
      pushToast("Failed to load products", "error");
    }
    setLoading(false);
  };

  const loadMetaData = async () => {
    try {
      const [categoriesRes, brandsRes] = await Promise.all([
        axios.get("/api/categories"),
        axios.get("/api/brands"),
      ]);
      setCategories(categoriesRes.data.categories || []);
      setBrands(brandsRes.data.brands || []);
    } catch (error) {
      console.error(error);
      pushToast("Failed to load categories & brands", "error");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMetaData();
  }, []);

  useEffect(() => { load(page, search); }, [page]); // eslint-disable-line

  useEffect(() => {
    const t = setTimeout(() => { setPage(1); load(1, search); }, 350);
    return () => clearTimeout(t);
  }, [search]); // eslint-disable-line

  // ── Create ────────────────────────────────────────────────────────────────

  const handleCreate = (fd: FormData) =>
    startSaving(async () => {
      try {
        const { data } = await axios.post("/api/products", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (data.success) {
          pushToast(data.message ?? "Product created", "success");
          setCreateOpen(false);
          await load();
        } else {
          pushToast(data.message ?? "Failed to create", "error");
        }
      } catch (err: unknown) {
        const msg = axios.isAxiosError(err)
          ? (err.response?.data?.message ?? "Failed to create")
          : "Failed to create";
        pushToast(msg, "error");
      }
    });

  // ── Update ────────────────────────────────────────────────────────────────

  const handleUpdate = (fd: FormData) => {
    if (!editTarget) return;
    startSaving(async () => {
      try {
        const { data } = await axios.put(`/api/products/${editTarget.id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (data.success) {
          pushToast(data.message ?? "Product updated", "success");
          setEditTarget(null);
          await load();
        } else {
          pushToast(data.message ?? "Failed to update", "error");
        }
      } catch (err: unknown) {
        const msg = axios.isAxiosError(err)
          ? (err.response?.data?.message ?? "Failed to update")
          : "Failed to update";
        pushToast(msg, "error");
      }
    });
  };

  // ── Delete ────────────────────────────────────────────────────────────────

  const handleDelete = () => {
    if (!deleteTarget) return;
    startDeleting(async () => {
      try {
        const { data } = await axios.delete(`/api/products/${deleteTarget.id}`);
        if (data.success) {
          pushToast(data.message ?? "Product deleted", "success");
          setDeleteTarget(null);
          await load();
        } else {
          pushToast(data.message ?? "Failed to delete", "error");
        }
      } catch {
        pushToast("Failed to delete", "error");
      }
    });
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .products-page { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div className="products-page min-h-screen bg-zinc-950 text-zinc-100">
        {/* Toolbar */}
        <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <div className="px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                <span className="text-zinc-950 text-xs font-bold">P</span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight">Products</span>
              <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
                {loading ? "…" : `${pagination.total} items`}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <input
                type="text"
                placeholder="Search products…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
              />
              <button
                onClick={() => setCreateOpen(true)}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
              >
                <span className="font-bold">+</span> New Product
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="sm:hidden mb-4">
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
            />
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800/80">
                    {["Product", "SKU", "Category", "Brand", "Price", "Stock", "Featured", "Flash Sale", "Sale Price", ""].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                  ) : products.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-4 py-16 text-center text-zinc-600 text-sm">
                        {search ? `No results for "${search}"` : "No products yet."}
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr
                        key={product.id}
                        className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0">
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).style.display = "none";
                                  }}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">?</div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-zinc-100 truncate max-w-[160px]">{product.name}</p>
                              {product.description && (
                                <p className="text-[11px] text-zinc-500 mt-0.5 truncate max-w-[160px]">{product.description}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">{product.sku}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          {product.category ? (
                            <span className="text-xs text-zinc-400 bg-zinc-800/70 border border-zinc-700/50 px-2 py-0.5 rounded-full">
                              {product.category.name}
                            </span>
                          ) : <span className="text-zinc-700 text-xs">—</span>}
                        </td>
                        <td className="px-4 py-3.5">
                          {product.brand ? (
                            <div className="flex items-center gap-1.5">
                              {product.brand.logo && (
                                <img
                                  src={product.brand.logo}
                                  alt={product.brand.name}
                                  className="w-4 h-4 rounded object-contain"
                                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                                />
                              )}
                              <span className="text-xs text-zinc-400">{product.brand.name}</span>
                            </div>
                          ) : <span className="text-zinc-700 text-xs">—</span>}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="mono font-medium text-amber-400 whitespace-nowrap">
                            ₹{Number(product.price).toLocaleString("en-IN")}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <StockBadge stock={product.stock} />
                        </td>
                        <td className="px-4 py-3.5">
                          <FeaturedBadge featured={product.featured} />
                        </td>
                        <td className="px-4 py-3.5">
                          <FlashSaleBadge flashSale={product.flashSale} salePrice={product.salePrice} />
                        </td>
                        <td className="px-4 py-3.5">
                          {product.flashSale && product.salePrice ? (
                            <span className="mono font-medium text-orange-400 whitespace-nowrap">
                              ₹{Number(product.salePrice).toLocaleString("en-IN")}
                            </span>
                          ) : (
                            <span className="text-zinc-700 text-xs">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => setEditTarget(product)}
                              className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => setDeleteTarget(product)}
                              className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {!loading && products.length > 0 && (
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-5 mono text-[11px] text-zinc-600">
                <span>Total value: <span className="text-zinc-400">₹{products.reduce((s, p) => s + Number(p.price) * p.stock, 0).toLocaleString("en-IN")}</span></span>
                <span>Out of stock: <span className="text-zinc-400">{products.filter((p) => p.stock === 0).length}</span></span>
              </div>
              <Pagination pagination={pagination} onPage={setPage} />
            </div>
          )}
        </div>
      </div>

      {/* Create */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Product">
        <ProductForm
          initial={EMPTY_STATE}
          onSubmit={handleCreate}
          isPending={isSaving}
          categories={categories}
          brands={brands}
        />
      </Modal>

      {/* Edit */}
      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Product">
        {editTarget && (
          <ProductForm
            initial={{
              name: editTarget.name,
              description: editTarget.description ?? "",
              sku: editTarget.sku,
              price: String(editTarget.price),
              stock: String(editTarget.stock),
              categoryId: editTarget.category?.id ?? "",
              brandId: editTarget.brand?.id ?? "",
              existingImage: editTarget.image ?? "",
              featured: editTarget.featured ?? false,
              flashSale: editTarget.flashSale ?? false,
              salePrice: editTarget.salePrice ? String(editTarget.salePrice) : "",
              flashSaleEnd: editTarget.flashSaleEnd ?? "",
            }}
            onSubmit={handleUpdate}
            isPending={isSaving}
            categories={categories}
            brands={brands}
          />
        )}
      </Modal>

      {/* Delete */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Product">
        {deleteTarget && (
          <DeleteConfirm
            product={deleteTarget}
            onConfirm={handleDelete}
            onCancel={() => setDeleteTarget(null)}
            isPending={isDeleting}
          />
        )}
      </Modal>

      <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </>
  );
}