// "use client";

// import { useEffect, useRef, useState, useTransition } from "react";

// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "@/app/lib/actions/category/category.controller";

// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog";

// // ─── Types ────────────────────────────────────────────────────────────────────

// interface Category {
//   id: string;
//   name: string;
//   slug: string;
//   description?: string;
//   image?: string;
//   createdAt?: string;
//   updatedAt?: string;
//   _count?: { products: number };
// }

// // ✅ Typed response shapes — no more "as any"
// interface GetCategoriesResponse {
//   success: boolean;
//   categories?: Category[];
//   data?: Category[];
//   message?: string;
// }

// interface MutationResponse {
//   success: boolean;
//   message?: string;
//   data?: Category;
// }

// interface Toast { id: number; message: string; type: "success" | "error"; }

// const EMPTY_FORM = { name: "", description: "", image: "" };
// type FormData = typeof EMPTY_FORM;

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
//           className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
//             ${t.type === "success"
//               ? "bg-zinc-900 border-emerald-700/60 text-emerald-400"
//               : "bg-zinc-900 border-red-700/60 text-red-400"
//             }`}
//         >
//           <span>{t.type === "success" ? "✓" : "✕"}</span>
//           {t.message}
//         </div>
//       ))}
//     </div>
//   );
// }

// // ─── Skeleton Row ─────────────────────────────────────────────────────────────

// function SkeletonRow() {
//   return (
//     <tr className="border-b border-zinc-800/60">
//       <td className="px-4 py-3.5">
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
//           <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
//         </div>
//       </td>
//       {[90, 60].map((w, i) => (
//         <td key={i} className="px-4 py-3.5">
//           <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
//         </td>
//       ))}
//     </tr>
//   );
// }

// // ─── Shared styles ────────────────────────────────────────────────────────────

// const inputCls =
//   "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
// const labelCls =
//   "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

// // ─── Category Form ────────────────────────────────────────────────────────────
// // ─── Updated EMPTY_FORM ───────────────────────────────────────────────────────
// // Keep "image" as a string (base64 or URL) — server action stays unchanged


// // ─── Category Form (with file upload) ────────────────────────────────────────

// function CategoryForm({
//   initial,
//   onSubmit,
//   isPending,
// }: {
//   initial: FormData;
//   onSubmit: (data: FormData) => void;
//   isPending: boolean;
// }) {
//   const [form, setForm]         = useState<FormData>(initial);
//   const [preview, setPreview]   = useState<string>(initial.image);
//   const [dragging, setDragging] = useState(false);
//   const fileRef                 = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     setForm(initial);
//     setPreview(initial.image);
//   }, [initial]);

//   // Convert file → base64, store in form.image
//   const processFile = (file: File) => {
//     if (!file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const base64 = e.target?.result as string;
//       setPreview(base64);
//       setForm((p) => ({ ...p, image: base64 }));
//     };
//     reader.readAsDataURL(file);
//   };

//   const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) processFile(file);
//   };

//   const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     setDragging(false);
//     const file = e.dataTransfer.files?.[0];
//     if (file) processFile(file);
//   };

//   const clearImage = () => {
//     setPreview("");
//     setForm((p) => ({ ...p, image: "" }));
//     if (fileRef.current) fileRef.current.value = "";
//   };

//   const set =
//     (k: keyof FormData) =>
//     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
//       setForm((p) => ({ ...p, [k]: e.target.value }));

//   return (
//     <div className="flex flex-col gap-4 py-1">

//       {/* ── Image Upload Zone ─────────────────────────────────────────── */}
//       <div>
//         <label className={labelCls}>Category Image</label>

//         {preview ? (
//           /* Preview with remove button */
//           <div className="relative w-full h-40 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img">
//             <img
//               src={preview}
//               alt="preview"
//               className="w-full h-full object-cover"
//               onError={() => clearImage()}
//             />
//             {/* Overlay on hover */}
//             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
//               <button
//                 type="button"
//                 onClick={() => fileRef.current?.click()}
//                 className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-600 text-zinc-200 text-xs font-medium rounded-lg transition-colors"
//               >
//                 <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V4m0 0L8 8m4-4l4 4" />
//                 </svg>
//                 Replace
//               </button>
//               <button
//                 type="button"
//                 onClick={clearImage}
//                 className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/80 hover:bg-red-900 border border-red-700/60 text-red-400 text-xs font-medium rounded-lg transition-colors"
//               >
//                 <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//                 Remove
//               </button>
//             </div>
//           </div>
//         ) : (
//           /* Drop zone */
//           <div
//             onClick={() => fileRef.current?.click()}
//             onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
//             onDragLeave={() => setDragging(false)}
//             onDrop={onDrop}
//             className={`w-full h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-all
//               ${dragging
//                 ? "border-amber-500/70 bg-amber-500/5"
//                 : "border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60"
//               }`}
//           >
//             {/* Upload icon */}
//             <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors
//               ${dragging ? "bg-amber-500/20" : "bg-zinc-700/60"}`}>
//               <svg
//                 className={`w-5 h-5 transition-colors ${dragging ? "text-amber-400" : "text-zinc-500"}`}
//                 fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round"
//                   d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
//               </svg>
//             </div>

//             <div className="text-center">
//               <p className={`text-xs font-medium transition-colors ${dragging ? "text-amber-400" : "text-zinc-400"}`}>
//                 {dragging ? "Drop to upload" : "Click or drag & drop"}
//               </p>
//               <p className="text-[10px] text-zinc-600 mt-0.5">PNG, JPG, WEBP up to 5MB</p>
//             </div>
//           </div>
//         )}

//         {/* Hidden file input */}
//         <input
//           ref={fileRef}
//           type="file"
//           accept="image/png,image/jpeg,image/webp,image/gif"
//           className="hidden"
//           onChange={onFileChange}
//         />
//       </div>

//       {/* ── Name ──────────────────────────────────────────────────────── */}
//       <div>
//         <label className={labelCls}>Name *</label>
//         <input
//           value={form.name}
//           onChange={set("name")}
//           placeholder="Category name"
//           className={inputCls}
//         />
//       </div>

//       {/* ── Description ───────────────────────────────────────────────── */}

//       <button
//         onClick={() => onSubmit(form)}
//         disabled={isPending}
//         className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors"
//       >
//         {isPending ? "Saving…" : "Save Category"}
//       </button>
//     </div>
//   );
// }
// // ─── Page ─────────────────────────────────────────────────────────────────────

// export default function CategoriesPage() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading]       = useState(true);
//   const [search, setSearch]         = useState("");

//   const [createOpen, setCreateOpen]     = useState(false);
//   const [editTarget, setEditTarget]     = useState<Category | null>(null);
//   const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

//   const [isSaving, startSaving]     = useTransition();
//   const [isDeleting, startDeleting] = useTransition();

//   const [toasts, setToasts] = useState<Toast[]>([]);

//   const pushToast = (message: string, type: "success" | "error") => {
//     const id = Date.now();
//     setToasts((p) => [...p, { id, message, type }]);
//     setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
//   };

//   const dismiss = (id: number) =>
//     setToasts((p) => p.filter((t) => t.id !== id));

//   const filtered = categories.filter((c) =>
//     c.name.toLowerCase().includes(search.toLowerCase())
//   );

//   // ── Load ──────────────────────────────────────────────────────────────────

//   const load = async () => {
//     setLoading(true);
//     // ✅ Single cast at the network boundary
//     const res = await getCategories() as GetCategoriesResponse;
//     if (res.success) {
//       // API returns "categories", fallback to "data" for flexibility
//       setCategories(res.categories ?? res.data ?? []);
//     } else {
//       pushToast(res.message ?? "Failed to load categories", "error");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     load();
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   // ── Create ────────────────────────────────────────────────────────────────

//   const handleCreate = (form: FormData) =>
//     startSaving(async () => {
//       const res = await createCategory({
//         name: form.name,
//         image: form.image || undefined,
//       }) as MutationResponse;

//       if (res.success) {
//         pushToast(res.message ?? "Category created", "success");
//         setCreateOpen(false);
//         await load();
//       } else {
//         pushToast(res.message ?? "Failed to create category", "error");
//       }
//     });

//   // ── Update ────────────────────────────────────────────────────────────────

//   const handleUpdate = (form: FormData) => {
//     if (!editTarget) return;
//     startSaving(async () => {
//       const res = await updateCategory(editTarget.id, {
//         name: form.name,
//         image: form.image || undefined,
//       }) as MutationResponse;

//       if (res.success) {
//         pushToast(res.message ?? "Category updated", "success");
//         setEditTarget(null);
//         await load();
//       } else {
//         pushToast(res.message ?? "Failed to update category", "error");
//       }
//     });
//   };

//   // ── Delete ────────────────────────────────────────────────────────────────

//   const handleDelete = () => {
//     if (!deleteTarget) return;
//     startDeleting(async () => {
//       const res = await deleteCategory(deleteTarget.id) as MutationResponse;

//       if (res.success) {
//         pushToast(res.message ?? "Category deleted", "success");
//         setDeleteTarget(null);
//         await load();
//       } else {
//         // ✅ Fixed: was referencing undefined `message` variable
//         pushToast(res.message ?? "Failed to delete category", "error");
//       }
//     });
//   };

//   // ─────────────────────────────────────────────────────────────────────────

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
//         .cat-page { font-family: 'Syne', sans-serif; }
//         .mono { font-family: 'JetBrains Mono', monospace; }
//       `}</style>

//       <div className="cat-page min-h-screen bg-zinc-950 text-zinc-100">

//         {/* ── Sticky toolbar ────────────────────────────────────────────── */}
//         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
//           <div className="px-6 py-3.5 flex items-center justify-between gap-4">
//             <div className="flex items-center gap-2.5">
//               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
//                 <span className="text-zinc-950 text-xs font-bold">C</span>
//               </div>
//               <span className="text-[15px] font-semibold tracking-tight">Categories</span>
//               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
//                 {loading ? "…" : `${categories.length} items`}
//               </span>
//             </div>

//             <div className="flex items-center gap-2.5">
//               <input
//                 type="text"
//                 placeholder="Search categories…"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
//               />
//               <button
//                 onClick={() => setCreateOpen(true)}
//                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap"
//               >
//                 <span className="text-base leading-none font-bold">+</span> New Category
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ── Content ───────────────────────────────────────────────────── */}
//         <div className="px-6 py-6">
//           <div className="sm:hidden mb-4">
//             <input
//               type="text"
//               placeholder="Search categories…"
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
//                     {["Category", "Slug", ""].map((h) => (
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
//                   ) : filtered.length === 0 ? (
//                     <tr>
//                       <td colSpan={3} className="px-4 py-16 text-center text-zinc-600 text-sm">
//                         {search
//                           ? `No results for "${search}"`
//                           : "No categories yet — create your first one."}
//                       </td>
//                     </tr>
//                   ) : (
//                     filtered.map((cat) => (
//                       <tr
//                         key={cat.id}
//                         className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
//                       >
//                         {/* Category — image + name */}
//                         <td className="px-4 py-3.5">
//                           <div className="flex items-center gap-3">
//                             <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0 flex items-center justify-center">
//                               {cat.image ? (
//                                 <img
//                                   src={cat.image}
//                                   alt={cat.name}
//                                   className="w-full h-full object-cover"
//                                   onError={(e) => {
//                                     (e.currentTarget as HTMLImageElement).style.display = "none";
//                                   }}
//                                 />
//                               ) : (
//                                 <span className="text-zinc-500 text-sm font-bold">
//                                   {cat.name.charAt(0).toUpperCase()}
//                                 </span>
//                               )}
//                             </div>
//                             <span className="font-semibold text-zinc-100">{cat.name}</span>
//                           </div>
//                         </td>

//                         {/* Slug */}
//                         <td className="px-4 py-3.5">
//                           <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
//                             {cat.slug}
//                           </span>
//                         </td>

//                         {/* Actions */}
//                         <td className="px-4 py-3.5">
//                           <div className="flex items-center justify-end gap-1.5 opacity-100 transition-opacity">
//                             <button
//                               onClick={() => setEditTarget(cat)}
//                               className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors"
//                             >
//                               Edit
//                             </button>
//                             <button
//                               onClick={() => setDeleteTarget(cat)}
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

//           {!loading && categories.length > 0 && (
//             <div className="mt-4 flex items-center gap-5 mono text-[11px] text-zinc-600">
//               <span>
//                 Total: <span className="text-zinc-400">{categories.length} categories</span>
//               </span>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ── Create Dialog ─────────────────────────────────────────────────── */}
//       <Dialog open={createOpen} onOpenChange={setCreateOpen}>
//         <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-700/80 text-zinc-100">
//           <DialogHeader>
//             <DialogTitle className="text-zinc-100">New Category</DialogTitle>
//           </DialogHeader>
//           <CategoryForm initial={EMPTY_FORM} onSubmit={handleCreate} isPending={isSaving} />
//         </DialogContent>
//       </Dialog>

//       {/* ── Edit Dialog ───────────────────────────────────────────────────── */}
//       <Dialog open={!!editTarget} onOpenChange={(o) => !o && setEditTarget(null)}>
//         <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-700/80 text-zinc-100">
//           <DialogHeader>
//             <DialogTitle className="text-zinc-100">Edit Category</DialogTitle>
//           </DialogHeader>
//           {editTarget && (
//             <CategoryForm
//               initial={{
//                 name: editTarget.name,
//                 description: editTarget.description ?? "",
//                 image: editTarget.image ?? "",
//               }}
//               onSubmit={handleUpdate}
//               isPending={isSaving}
//             />
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ── Delete Dialog ─────────────────────────────────────────────────── */}
//       <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
//         <DialogContent className="sm:max-w-sm bg-zinc-900 border-zinc-700/80 text-zinc-100">
//           <DialogHeader>
//             <DialogTitle className="text-zinc-100">Delete Category</DialogTitle>
//           </DialogHeader>
//           <div className="flex items-start gap-4 mt-1">
//             {deleteTarget?.image && (
//               <img
//                 src={deleteTarget.image}
//                 alt={deleteTarget.name}
//                 className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0"
//               />
//             )}
//             <div className="space-y-1">
//               <p className="text-sm text-zinc-400 leading-relaxed">
//                 Delete{" "}
//                 <span className="text-zinc-100 font-medium">{deleteTarget?.name}</span>?
//                 This cannot be undone.
//               </p>
//               {(deleteTarget?._count?.products ?? 0) > 0 && (
//                 <p className="text-xs text-amber-400">
//                   ⚠ {deleteTarget?._count?.products} product(s) assigned to this category.
//                 </p>
//               )}
//             </div>
//           </div>
//           <div className="flex gap-3 mt-4">
//             <button
//               onClick={() => setDeleteTarget(null)}
//               className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-lg text-sm font-medium transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleDelete}
//               disabled={isDeleting}
//               className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
//             >
//               {isDeleting ? "Deleting…" : "Delete"}
//             </button>
//           </div>
//         </DialogContent>
//       </Dialog>

//       <ToastContainer toasts={toasts} dismiss={dismiss} />
//     </>
//   );
// }

"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import axios from "axios";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  createdAt?: string;
  _count?: { products: number };
}

interface Toast { id: number; message: string; type: "success" | "error"; }

const inputCls =
  "w-full bg-zinc-800/70 border border-zinc-700 rounded-lg px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
const labelCls =
  "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-medium";

interface CategoryFormState {
  name: string;
  description: string;
  existingImage: string;
}
const EMPTY_STATE: CategoryFormState = { name: "", description: "", existingImage: "" };

// ─── Toast ────────────────────────────────────────────────────────────────────

function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer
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

function Modal({ open, onClose, title, children }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-7" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none">×</button>
        <h2 className="text-base font-semibold text-zinc-100 mb-5">{title}</h2>
        {children}
      </div>
    </div>
  );
}

// ─── Category Form ────────────────────────────────────────────────────────────

function CategoryForm({ initial, onSubmit, isPending }: {
  initial: CategoryFormState;
  onSubmit: (fd: FormData) => void;
  isPending: boolean;
}) {
  const [form, setForm]       = useState<CategoryFormState>(initial);
  const [file, setFile]       = useState<File | null>(null);
  const [preview, setPreview] = useState<string>(initial.existingImage);
  const fileRef               = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setForm(initial);
    setPreview(initial.existingImage);
    setFile(null);
  }, [initial]);

  const set = (k: keyof CategoryFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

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

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f?.type.startsWith("image/")) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleSubmit = () => {
    const fd = new FormData();
    fd.append("name",          form.name);
    fd.append("description",   form.description);
    fd.append("existingImage", form.existingImage);
    if (file) fd.append("image", file);
    onSubmit(fd);
  };

  return (
    <div className="flex flex-col gap-4 max-h-[70vh] overflow-y-auto pr-1">
      <div>
        <label className={labelCls}>Category Image</label>

        {preview ? (
          <div className="relative w-full h-40 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover"
              onError={() => clearFile()}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button type="button" onClick={() => fileRef.current?.click()}
                className="px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg">
                Replace
              </button>
              <button type="button" onClick={clearFile}
                className="px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg">
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            className="w-full h-40 rounded-xl border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all mb-2"
          >
            <span className="text-2xl text-zinc-600">↑</span>
            <p className="text-xs text-zinc-500">Click or drag & drop · PNG, JPG, WEBP</p>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />

        {file && (
          <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
            <span className="text-emerald-500">✓</span>
            {file.name}
            <button type="button" onClick={clearFile} className="text-zinc-600 hover:text-red-400 transition-colors">✕</button>
          </p>
        )}
      </div>

      <div>
        <label className={labelCls}>Name *</label>
        <input value={form.name} onChange={set("name")} placeholder="Category name" className={inputCls} />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="mt-1 w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
      >
        {isPending && <span className="w-3.5 h-3.5 border-2 border-zinc-800/30 border-t-zinc-950 rounded-full animate-spin" />}
        {isPending ? "Uploading & Saving…" : "Save Category"}
      </button>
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
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-28" />
        </div>
      </td>
      {[90, 60].map((w, i) => (
        <td key={i} className="px-4 py-3.5">
          <div className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
        </td>
      ))}
    </tr>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");

  const [createOpen, setCreateOpen]     = useState(false);
  const [editTarget, setEditTarget]     = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  const [isSaving, startSaving]     = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const [toasts, setToasts] = useState<Toast[]>([]);
  const pushToast = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // ── Load ──────────────────────────────────────────────────────────────────

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/categories");
      setCategories(data.categories ?? data.data ?? []);
    } catch {
      pushToast("Failed to load categories", "error");
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []); // eslint-disable-line

  // ── Create ────────────────────────────────────────────────────────────────

  const handleCreate = (fd: FormData) =>
    startSaving(async () => {
      try {
        const { data } = await axios.post("/api/categories", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (data.success) {
          pushToast(data.message ?? "Category created", "success");
          setCreateOpen(false);
          await load();
        } else {
          pushToast(data.message ?? "Failed to create", "error");
        }
      } catch (err: unknown) {
        pushToast(axios.isAxiosError(err) ? (err.response?.data?.message ?? "Failed to create") : "Failed to create", "error");
      }
    });

  // ── Update ────────────────────────────────────────────────────────────────

  const handleUpdate = (fd: FormData) => {
    if (!editTarget) return;
    startSaving(async () => {
      try {
        const { data } = await axios.put(`/api/categories/${editTarget.id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (data.success) {
          pushToast(data.message ?? "Category updated", "success");
          setEditTarget(null);
          await load();
        } else {
          pushToast(data.message ?? "Failed to update", "error");
        }
      } catch (err: unknown) {
        pushToast(axios.isAxiosError(err) ? (err.response?.data?.message ?? "Failed to update") : "Failed to update", "error");
      }
    });
  };

  // ── Delete ────────────────────────────────────────────────────────────────

  const handleDelete = () => {
    if (!deleteTarget) return;
    startDeleting(async () => {
      try {
        const { data } = await axios.delete(`/api/categories/${deleteTarget.id}`);
        if (data.success) {
          pushToast(data.message ?? "Deleted", "success");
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

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .cat-page { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div className="cat-page min-h-screen bg-zinc-950 text-zinc-100">
        {/* Toolbar */}
        <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <div className="px-6 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                <span className="text-zinc-950 text-xs font-bold">C</span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight">Categories</span>
              <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
                {loading ? "…" : `${categories.length} items`}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <input type="text" placeholder="Search categories…" value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none w-52 transition-colors"
              />
              <button onClick={() => setCreateOpen(true)}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap">
                <span className="font-bold">+</span> New Category
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          <div className="sm:hidden mb-4">
            <input type="text" placeholder="Search…" value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
            />
          </div>

          <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-800/80">
                    {["Category", "Slug", ""].map((h) => (
                      <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                  ) : filtered.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-16 text-center text-zinc-600 text-sm">
                        {search ? `No results for "${search}"` : "No categories yet."}
                      </td>
                    </tr>
                  ) : filtered.map((cat) => (
                    <tr key={cat.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-zinc-800 border border-zinc-700/60 shrink-0 flex items-center justify-center">
                            {cat.image ? (
                              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover"
                                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                            ) : (
                              <span className="text-zinc-500 text-sm font-bold">{cat.name.charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                          <span className="font-semibold text-zinc-100">{cat.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="mono text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">{cat.slug}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => setEditTarget(cat)}
                            className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 rounded-md transition-colors">
                            Edit
                          </button>
                          <button onClick={() => setDeleteTarget(cat)}
                            className="text-[11px] px-2.5 py-1.5 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 rounded-md transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {!loading && categories.length > 0 && (
            <p className="mt-4 mono text-[11px] text-zinc-600">
              Total: <span className="text-zinc-400">{categories.length} categories</span>
            </p>
          )}
        </div>
      </div>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="New Category">
        <CategoryForm initial={EMPTY_STATE} onSubmit={handleCreate} isPending={isSaving} />
      </Modal>

      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Category">
        {editTarget && (
          <CategoryForm
            initial={{ name: editTarget.name, description: editTarget.description ?? "", existingImage: editTarget.image ?? "" }}
            onSubmit={handleUpdate}
            isPending={isSaving}
          />
        )}
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Category">
        {deleteTarget && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              {deleteTarget.image && (
                <img src={deleteTarget.image} alt={deleteTarget.name} className="w-14 h-14 rounded-lg object-cover border border-zinc-700 shrink-0" />
              )}
              <p className="text-zinc-400 text-sm">
                Delete <span className="text-zinc-100 font-medium">{deleteTarget.name}</span>? This cannot be undone.
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)}
                className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 py-2.5 rounded-lg text-sm font-medium transition-colors">
                Cancel
              </button>
              <button onClick={handleDelete} disabled={isDeleting}
                className="flex-1 bg-red-600/90 hover:bg-red-500 disabled:opacity-50 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors">
                {isDeleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </>
  );
}