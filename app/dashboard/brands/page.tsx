// "use client";

// import { useEffect, useRef, useState, useTransition, useCallback } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown,
//   ChevronLeft, ChevronRight, Package, Pencil,
//   Plus, Search, Trash2, Upload, X, LayoutGrid, List,
// } from "lucide-react";
// import { toast, Toaster } from "sonner";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   getBrands,
//   createBrand,
//   updateBrand,
//   deleteBrand,
// } from "@/app/lib/actions/brand/brand.controller"; // ← adjust path

// // ─── Zod Schema ───────────────────────────────────────────────────────────────

// const brandSchema = z.object({
//   name: z
//     .string()
//     .min(2, "Brand name must be at least 2 characters")
//     .max(50, "Brand name must be at most 50 characters"),
//   image: z
//     .string()
//     .optional()
//     .refine(
//       (v) => !v || /^(https?:\/\/|data:image\/)/.test(v),
//       "Image must be a valid URL or uploaded file"
//     ),
// });

// type BrandFormValues = z.infer<typeof brandSchema>;

// // ─── Types ────────────────────────────────────────────────────────────────────

// interface Brand {
//   id: string;
//   name: string;
//   slug: string;
//   image?: string;
//   logo?: string;
//   createdAt: string;
//   updatedAt: string;
// }

// interface GetBrandsResponse {
//   success: boolean;
//   data?: Brand[];
//   brands?: Brand[];
//   message?: string;
// }

// interface MutationResponse {
//   success: boolean;
//   message?: string;
//   data?: Brand;
// }

// type SortKey = "name" | "slug" | "createdAt";
// type SortDir = "asc" | "desc";
// type ViewMode = "table" | "grid";

// const PER_PAGE = 10;

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function formatDate(iso: string) {
//   return new Date(iso).toLocaleDateString("en-IN", {
//     day: "2-digit", month: "short", year: "numeric",
//   });
// }

// // ─── Shared Styles ────────────────────────────────────────────────────────────

// const inputCls =
//   "w-full bg-zinc-800/70 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";

// const labelCls =
//   "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-semibold";

// // ─── Brand Avatar ─────────────────────────────────────────────────────────────

// function BrandAvatar({ src, name, size = "md" }: { src?: string; name: string; size?: "sm" | "md" | "lg" }) {
//   const [err, setErr] = useState(false);
//   const sizeMap = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" };
//   const cls = sizeMap[size];

//   if (src && !err) {
//     return (
//       <img
//         src={src}
//         alt={name}
//         className={`${cls} rounded-lg object-cover border border-zinc-700/60 shrink-0`}
//         onError={() => setErr(true)}
//       />
//     );
//   }
//   return (
//     <div className={`${cls} rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center shrink-0`}>
//       <span className="font-bold text-zinc-500">{name.charAt(0).toUpperCase()}</span>
//     </div>
//   );
// }

// // ─── Skeleton ─────────────────────────────────────────────────────────────────

// function BrandTableSkeleton() {
//   return (
//     <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
//       <div className="border-b border-zinc-800/80 px-4 py-3 flex gap-6">
//         {[48, 120, 100, 80, 60].map((w, i) => (
//           <div key={i} className="h-2.5 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
//         ))}
//       </div>
//       {Array.from({ length: 6 }).map((_, i) => (
//         <div key={i} className="border-b border-zinc-800/50 last:border-0 px-4 py-4 flex items-center gap-4">
//           <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
//           <div className="h-3 bg-zinc-800 rounded animate-pulse flex-1 max-w-[130px]" style={{ opacity: 1 - i * 0.1 }} />
//           <div className="h-3 bg-zinc-800 rounded animate-pulse w-20 ml-6" />
//           <div className="h-3 bg-zinc-800 rounded animate-pulse w-16 ml-auto" />
//           <div className="flex gap-2">
//             <div className="w-7 h-7 rounded-md bg-zinc-800 animate-pulse" />
//             <div className="w-7 h-7 rounded-md bg-zinc-800 animate-pulse" />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function BrandGridSkeleton() {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//       {Array.from({ length: 8 }).map((_, i) => (
//         <div key={i} className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
//           <div className="h-36 bg-zinc-800 animate-pulse" />
//           <div className="p-4 flex flex-col gap-2.5">
//             <div className="h-3.5 bg-zinc-800 rounded animate-pulse w-3/4" />
//             <div className="h-3 bg-zinc-800 rounded animate-pulse w-1/2" />
//             <div className="h-2.5 bg-zinc-800 rounded animate-pulse w-1/3 mt-1" />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// // ─── Empty State ──────────────────────────────────────────────────────────────

// function BrandEmptyState({ search, onCreate }: { search: string; onCreate: () => void }) {
//   if (search) {
//     return (
//       <div className="flex flex-col items-center justify-center py-20 gap-4">
//         <div className="w-16 h-16 rounded-2xl bg-zinc-800/60 border border-zinc-700/50 flex items-center justify-center">
//           <Search className="w-7 h-7 text-zinc-600" />
//         </div>
//         <div className="text-center">
//           <p className="text-sm font-semibold text-zinc-300">No results found</p>
//           <p className="text-xs text-zinc-600 mt-1">
//             No brands match <span className="text-zinc-400">{search}</span>
//           </p>
//         </div>
//       </div>
//     );
//   }
//   return (
//     <div className="flex flex-col items-center justify-center py-24 gap-5">
//       <div className="relative">
//         <div className="w-20 h-20 rounded-2xl bg-zinc-800/40 border border-zinc-700/40 flex items-center justify-center">
//           <Package className="w-9 h-9 text-zinc-700" />
//         </div>
//         <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shadow-lg">
//           <Plus className="w-3.5 h-3.5 text-zinc-950" />
//         </div>
//       </div>
//       <div className="text-center max-w-xs">
//         <p className="text-sm font-semibold text-zinc-200">No brands yet</p>
//         <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
//           Start building your catalog by adding your first brand.
//         </p>
//       </div>
//       <button
//         onClick={onCreate}
//         className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
//       >
//         <Plus className="w-4 h-4" /> Add First Brand
//       </button>
//     </div>
//   );
// }

// // ─── Brand Card (Grid View) ───────────────────────────────────────────────────

// function BrandCard({
//   brand,
//   onEdit,
//   onDelete,
// }: {
//   brand: Brand;
//   onEdit: (b: Brand) => void;
//   onDelete: (b: Brand) => void;
// }) {
//   const [imgErr, setImgErr] = useState(false);
//   const src = brand.image ?? brand.logo;

//   return (
//     <article className="group bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-zinc-700 hover:bg-zinc-900/80 transition-all duration-200 flex flex-col">
//       <div className="relative w-full h-36 bg-zinc-800/60 flex items-center justify-center overflow-hidden">
//         {src && !imgErr ? (
//           <img
//             src={src}
//             alt={brand.name}
//             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//             onError={() => setImgErr(true)}
//           />
//         ) : (
//           <span className="text-3xl font-bold text-zinc-700">
//             {brand.name.charAt(0).toUpperCase()}
//           </span>
//         )}
//         <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
//           <button
//             onClick={() => onEdit(brand)}
//             aria-label={`Edit ${brand.name}`}
//             className="w-8 h-8 rounded-lg bg-zinc-900/80 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-300 flex items-center justify-center transition-colors"
//           >
//             <Pencil className="w-3.5 h-3.5" />
//           </button>
//           <button
//             onClick={() => onDelete(brand)}
//             aria-label={`Delete ${brand.name}`}
//             className="w-8 h-8 rounded-lg bg-zinc-900/80 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-300 flex items-center justify-center transition-colors"
//           >
//             <Trash2 className="w-3.5 h-3.5" />
//           </button>
//         </div>
//       </div>
//       <div className="p-4 flex flex-col gap-2 flex-1">
//         <h3 className="text-sm font-semibold text-zinc-100 truncate">{brand.name}</h3>
//         <code className="text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded self-start font-mono">
//           {brand.slug}
//         </code>
//         <p className="text-[10px] text-zinc-700 mt-auto pt-2 font-mono">{formatDate(brand.createdAt)}</p>
//       </div>
//     </article>
//   );
// }

// // ─── Brand Table ──────────────────────────────────────────────────────────────

// function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
//   if (!active) return <ArrowUpDown className="w-3 h-3 text-zinc-700 ml-1 inline" />;
//   return dir === "asc"
//     ? <ArrowUp className="w-3 h-3 text-amber-400 ml-1 inline" />
//     : <ArrowDown className="w-3 h-3 text-amber-400 ml-1 inline" />;
// }

// function BrandTable({
//   brands, onEdit, onDelete, sortKey, sortDir, onSort,
// }: {
//   brands: Brand[];
//   onEdit: (b: Brand) => void;
//   onDelete: (b: Brand) => void;
//   sortKey: SortKey;
//   sortDir: SortDir;
//   onSort: (k: SortKey) => void;
// }) {
//   const cols: { key: SortKey | null; label: string }[] = [
//     { key: null,        label: "Image"   },
//     { key: "name",      label: "Brand"   },
//     { key: "slug",      label: "Slug"    },
//     { key: "createdAt", label: "Created" },
//     { key: null,        label: ""        },
//   ];

//   return (
//     <div className="bg-zinc-900/60 border border-zinc-800/80 max-w-full rounded-2xl overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm" role="table">
//           <thead className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm">
//             <tr className="border-b border-zinc-800/80">
//               {cols.map(({ key, label }, i) => (
//                 <th
//                   key={i}
//                   className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap"
//                 >
//                   {key ? (
//                     <button
//                       onClick={() => onSort(key)}
//                       className="flex items-center hover:text-zinc-400 transition-colors focus:outline-none"
//                     >
//                       {label}
//                       <SortIcon active={sortKey === key} dir={sortDir} />
//                     </button>
//                   ) : label}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {brands.map((brand) => (
//               <tr
//                 key={brand.id}
//                 className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group"
//               >
//                 <td className="px-4 py-3.5 w-14">
//                   <BrandAvatar src={brand.image ?? brand.logo} name={brand.name} />
//                 </td>
//                 <td className="px-4 py-3.5">
//                   <span className="font-semibold text-zinc-100">{brand.name}</span>
//                 </td>
//                 <td className="px-4 py-3.5">
//                   <code className="text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded font-mono">
//                     {brand.slug}
//                   </code>
//                 </td>
//                 <td className="px-4 py-3.5">
//                   <span className="text-xs text-zinc-500 font-mono">{formatDate(brand.createdAt)}</span>
//                 </td>
//                 <td className="px-4 py-3.5">
//                   <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <button
//                       onClick={() => onEdit(brand)}
//                       aria-label={`Edit ${brand.name}`}
//                       className="w-7 h-7 flex items-center justify-center rounded-md border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 transition-colors"
//                     >
//                       <Pencil className="w-3.5 h-3.5" />
//                     </button>
//                     <button
//                       onClick={() => onDelete(brand)}
//                       aria-label={`Delete ${brand.name}`}
//                       className="w-7 h-7 flex items-center justify-center rounded-md border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 transition-colors"
//                     >
//                       <Trash2 className="w-3.5 h-3.5" />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// // ─── Pagination ───────────────────────────────────────────────────────────────

// function BrandPagination({
//   page, totalPages, total, perPage, onPage,
// }: {
//   page: number; totalPages: number; total: number; perPage: number; onPage: (p: number) => void;
// }) {
//   if (totalPages <= 1) return null;
//   const from = (page - 1) * perPage + 1;
//   const to   = Math.min(page * perPage, total);

//   const pages: (number | "…")[] = [];
//   for (let p = 1; p <= totalPages; p++) {
//     if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
//     else if (p === page - 2 || p === page + 2) pages.push("…");
//   }
//   const deduped = pages.filter((v, i, a) => !(v === "…" && a[i - 1] === "…"));

//   const btn = "flex items-center justify-center h-8 min-w-[2rem] px-2 rounded-lg text-xs font-medium transition-colors border";

//   return (
//     <div className="flex items-center justify-between mt-5">
//       <p className="text-[11px] text-zinc-600 font-mono">
//         {from}–{to} of <span className="text-zinc-400">{total}</span>
//       </p>
//       <div className="flex items-center gap-1">
//         <button
//           onClick={() => onPage(page - 1)}
//           disabled={page === 1}
//           className={`${btn} border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed`}
//         >
//           <ChevronLeft className="w-3.5 h-3.5" />
//         </button>
//         {deduped.map((p, i) =>
//           p === "…" ? (
//             <span key={`e${i}`} className="text-zinc-700 px-1 text-xs">…</span>
//           ) : (
//             <button
//               key={p}
//               onClick={() => onPage(p as number)}
//               className={`${btn} ${
//                 p === page
//                   ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold"
//                   : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"
//               }`}
//             >
//               {p}
//             </button>
//           )
//         )}
//         <button
//           onClick={() => onPage(page + 1)}
//           disabled={page === totalPages}
//           className={`${btn} border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed`}
//         >
//           <ChevronRight className="w-3.5 h-3.5" />
//         </button>
//       </div>
//     </div>
//   );
// }

// // ─── Brand Form Modal ─────────────────────────────────────────────────────────

// function BrandFormModal({
//   open,
//   onClose,
//   onSuccess,
//   editBrand,
// }: {
//   open: boolean;
//   onClose: () => void;
//   onSuccess: () => void;
//   editBrand: Brand | null;
// }) {
//   const [isPending, startTransition] = useTransition();
//   const [preview, setPreview]        = useState<string>("");
//   const [dragging, setDragging]      = useState(false);
//   const fileRef                      = useRef<HTMLInputElement>(null);

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     reset,
//     formState: { errors },
//   } = useForm<BrandFormValues>({
//     resolver: zodResolver(brandSchema),
//     defaultValues: { name: "", image: "" },
//   });

//   const imageValue = watch("image");

//   // Prefill on edit
//   useEffect(() => {
//     if (editBrand) {
//       reset({ name: editBrand.name, image: editBrand.image ?? "" });
//       setPreview(editBrand.image ?? "");
//     } else {
//       reset({ name: "", image: "" });
//       setPreview("");
//     }
//   }, [editBrand, reset]);

//   // Sync preview with URL input
//   useEffect(() => {
//     if (imageValue && imageValue.startsWith("http")) setPreview(imageValue);
//   }, [imageValue]);

//   const processFile = (file: File) => {
//     if (!file.type.startsWith("image/")) return;
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       const b64 = e.target?.result as string;
//       setPreview(b64);
//       setValue("image", b64, { shouldValidate: true });
//     };
//     reader.readAsDataURL(file);
//   };

//   const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     setDragging(false);
//     const file = e.dataTransfer.files?.[0];
//     if (file) processFile(file);
//   };

//   const clearImage = () => {
//     setPreview("");
//     setValue("image", "", { shouldValidate: false });
//     if (fileRef.current) fileRef.current.value = "";
//   };

//   const onSubmit = (values: BrandFormValues) => {
//     startTransition(async () => {
//       const res = editBrand
//         ? (await updateBrand(editBrand.id, { name: values.name, image: values.image || undefined }) as MutationResponse)
//         : (await createBrand({ name: values.name, image: values.image || undefined }) as MutationResponse);

//       if (res.success) {
//         toast.success(res.message ?? (editBrand ? "Brand updated" : "Brand created"));
//         onSuccess();
//         onClose();
//       } else {
//         toast.error(res.message ?? "Something went wrong");
//       }
//     });
//   };

//   return (
//     <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
//       <DialogContent className="sm:max-w-md bg-zinc-900 border-zinc-700/80 text-zinc-100 p-0 overflow-hidden">
//         {/* Amber accent bar */}
//         <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-amber-400" />

//         <div className="p-6">
//           <DialogHeader className="mb-5">
//             <DialogTitle className="text-zinc-100 text-base">
//               {editBrand ? "Edit Brand" : "New Brand"}
//             </DialogTitle>
//             <p className="text-xs text-zinc-500 mt-0.5">
//               {editBrand ? "Update brand details below." : "Fill in the details to create a new brand."}
//             </p>
//           </DialogHeader>

//           <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>

//             {/* ── Image Upload ────────────────────────────────────────── */}
//             <div>
//               <label className={labelCls}>Brand Image</label>

//               {preview ? (
//                 <div className="relative w-full h-40 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img">
//                   <img
//                     src={preview}
//                     alt="preview"
//                     className="w-full h-full object-cover"
//                     onError={() => clearImage()}
//                   />
//                   <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
//                     <button
//                       type="button"
//                       onClick={() => fileRef.current?.click()}
//                       className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs font-medium rounded-lg"
//                     >
//                       <Upload className="w-3.5 h-3.5" /> Replace
//                     </button>
//                     <button
//                       type="button"
//                       onClick={clearImage}
//                       className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs font-medium rounded-lg"
//                     >
//                       <X className="w-3.5 h-3.5" /> Remove
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div
//                   onClick={() => fileRef.current?.click()}
//                   onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
//                   onDragLeave={() => setDragging(false)}
//                   onDrop={onDrop}
//                   className={`w-full h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-all
//                     ${dragging
//                       ? "border-amber-500/70 bg-amber-500/5"
//                       : "border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60"
//                     }`}
//                 >
//                   <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${dragging ? "bg-amber-500/20" : "bg-zinc-700/60"}`}>
//                     <Upload className={`w-5 h-5 transition-colors ${dragging ? "text-amber-400" : "text-zinc-500"}`} />
//                   </div>
//                   <div className="text-center">
//                     <p className={`text-xs font-medium ${dragging ? "text-amber-400" : "text-zinc-400"}`}>
//                       {dragging ? "Drop to upload" : "Click or drag & drop"}
//                     </p>
//                     <p className="text-[10px] text-zinc-600 mt-0.5">PNG, JPG, WEBP · max 5MB</p>
//                   </div>
//                 </div>
//               )}

//               <input
//                 ref={fileRef}
//                 type="file"
//                 accept="image/png,image/jpeg,image/webp,image/gif"
//                 className="hidden"
//                 onChange={(e) => { const f = e.target.files?.[0]; if (f) processFile(f); }}
//               />

//               {/* URL input */}
//               <div className="mt-2.5">
//                 <label className={labelCls}>Or paste image URL</label>
//                 <input
//                   {...register("image")}
//                   placeholder="https://example.com/logo.png"
//                   className={inputCls}
//                 />
//                 {errors.image && (
//                   <p className="text-[11px] text-red-400 mt-1">{errors.image.message}</p>
//                 )}
//               </div>
//             </div>

//             {/* ── Name ────────────────────────────────────────────────── */}
//             <div>
//               <label className={labelCls}>Brand Name *</label>
//               <input
//                 {...register("name")}
//                 placeholder="e.g. Apple, Nike, Samsung"
//                 className={`${inputCls} ${errors.name ? "border-red-500/60 focus:border-red-500/80" : ""}`}
//               />
//               {errors.name && (
//                 <p className="text-[11px] text-red-400 mt-1">{errors.name.message}</p>
//               )}
//             </div>

//             {/* ── Actions ─────────────────────────────────────────────── */}
//             <div className="flex gap-3 pt-1">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 disabled={isPending}
//                 className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
//               >
//                 Cancel
//               </button>
//               <button
//                 type="submit"
//                 disabled={isPending}
//                 className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-xl text-sm transition-colors"
//               >
//                 {isPending ? (
//                   <>
//                     <span className="w-3.5 h-3.5 border-2 border-zinc-800/40 border-t-zinc-950 rounded-full animate-spin" />
//                     Saving…
//                   </>
//                 ) : editBrand ? "Update Brand" : "Create Brand"}
//               </button>
//             </div>
//           </form>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // ─── Delete Dialog ────────────────────────────────────────────────────────────

// function DeleteBrandDialog({
//   brand,
//   onClose,
//   onSuccess,
// }: {
//   brand: Brand | null;
//   onClose: () => void;
//   onSuccess: () => void;
// }) {
//   const [isPending, startTransition] = useTransition();
//   const [confirmed, setConfirmed]    = useState(false);

//   const handleDelete = () => {
//     if (!brand) return;
//     startTransition(async () => {
//       const res = await deleteBrand(brand.id) as MutationResponse;
//       if (res.success) {
//         toast.success(res.message ?? "Brand deleted successfully");
//         onSuccess();
//         onClose();
//       } else {
//         toast.error(res.message ?? "Failed to delete brand");
//       }
//     });
//   };

//   return (
//     <Dialog open={!!brand} onOpenChange={(o) => { if (!o) { setConfirmed(false); onClose(); } }}>
//       <DialogContent className="sm:max-w-sm bg-zinc-900 border-zinc-700/80 text-zinc-100 p-0 overflow-hidden">
//         <div className="h-1 w-full bg-gradient-to-r from-red-600 to-red-500" />
//         <div className="p-6">
//           <DialogHeader className="mb-5">
//             <div className="flex items-center gap-3 mb-1">
//               <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-700/40 flex items-center justify-center shrink-0">
//                 <AlertTriangle className="w-5 h-5 text-red-400" />
//               </div>
//               <DialogTitle className="text-zinc-100 text-base">Delete Brand</DialogTitle>
//             </div>
//           </DialogHeader>

//           {brand && (
//             <div className="flex items-center gap-3 p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl mb-4">
//               <BrandAvatar src={brand.image ?? brand.logo} name={brand.name} size="lg" />
//               <div className="min-w-0">
//                 <p className="font-semibold text-zinc-100 truncate">{brand.name}</p>
//                 <code className="text-[11px] text-zinc-500 font-mono">{brand.slug}</code>
//               </div>
//             </div>
//           )}

//           <p className="text-sm text-zinc-400 leading-relaxed mb-5">
//             This action is <span className="text-zinc-200 font-medium">permanent</span> and cannot be undone.
//             All data associated with this brand will be removed.
//           </p>

//           <label className="flex items-center gap-2.5 cursor-pointer mb-6">
//             <input
//               type="checkbox"
//               checked={confirmed}
//               onChange={(e) => setConfirmed(e.target.checked)}
//               className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 accent-amber-500 cursor-pointer"
//             />
//             <span className="text-xs text-zinc-500">I understand this action is irreversible</span>
//           </label>

//           <div className="flex gap-3">
//             <button
//               onClick={onClose}
//               disabled={isPending}
//               className="flex-1 flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
//             >
//               <X className="w-3.5 h-3.5" /> Cancel
//             </button>
//             <button
//               onClick={handleDelete}
//               disabled={isPending || !confirmed}
//               className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-white py-2.5 rounded-xl text-sm font-semibold transition-colors"
//             >
//               {isPending ? (
//                 <>
//                   <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                   Deleting…
//                 </>
//               ) : (
//                 <>
//                   <Trash2 className="w-3.5 h-3.5" /> Delete Brand
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // ─── PAGE ─────────────────────────────────────────────────────────────────────

// export default function BrandsPage() {
//   const [allBrands, setAllBrands]     = useState<Brand[]>([]);
//   const [loading, setLoading]         = useState(true);
//   const [search, setSearch]           = useState("");
//   const [debouncedSearch, setDebounced] = useState("");
//   const [sortKey, setSortKey]         = useState<SortKey>("createdAt");
//   const [sortDir, setSortDir]         = useState<SortDir>("desc");
//   const [page, setPage]               = useState(1);
//   const [viewMode, setViewMode]       = useState<ViewMode>("table");

//   const [createOpen, setCreateOpen]   = useState(false);
//   const [editTarget, setEditTarget]   = useState<Brand | null>(null);
//   const [deleteTarget, setDeleteTarget] = useState<Brand | null>(null);

//   const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   // Debounce search
//   useEffect(() => {
//     if (searchTimer.current) clearTimeout(searchTimer.current);
//     searchTimer.current = setTimeout(() => {
//       setDebounced(search);
//       setPage(1);
//     }, 350);
//     return () => { if (searchTimer.current) clearTimeout(searchTimer.current); };
//   }, [search]);

//   // Keyboard shortcut: N → new brand
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => {
//       if (e.key === "n" && !e.ctrlKey && !e.metaKey &&
//           !(e.target instanceof HTMLInputElement) &&
//           !(e.target instanceof HTMLTextAreaElement)) {
//         setCreateOpen(true);
//       }
//     };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, []);

//   // ── Load ───────────────────────────────────────────────────────────────────

//   const load = useCallback(async () => {
//     setLoading(true);
//     const res = await getBrands() as GetBrandsResponse;
//     if (res.success) {
//       setAllBrands(res.data ?? res.brands ?? []);
//     } else {
//       toast.error(res.message ?? "Failed to load brands");
//     }
//     setLoading(false);
//   }, []);

//   useEffect(() => { load(); }, [load]);

//   // ── Derived data ───────────────────────────────────────────────────────────

//   const filtered = allBrands
//     .filter((b) =>
//       b.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
//       b.slug.toLowerCase().includes(debouncedSearch.toLowerCase())
//     )
//     .sort((a, b) => {
//       const mult = sortDir === "asc" ? 1 : -1;
//       if (sortKey === "createdAt") {
//         return mult * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
//       }
//       return mult * a[sortKey].localeCompare(b[sortKey]);
//     });

//   const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
//   const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

//   const handleSort = (key: SortKey) => {
//     if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
//     else { setSortKey(key); setSortDir("asc"); }
//     setPage(1);
//   };

//   // ───────────────────────────────────────────────────────────────────────────

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
//         .brands-page { font-family: 'Syne', sans-serif; }
//         .mono { font-family: 'JetBrains Mono', monospace; }
//       `}</style>

//       <Toaster
//         position="bottom-right"
//         toastOptions={{
//           style: {
//             background: "#18181b",
//             border: "1px solid #3f3f46",
//             color: "#f4f4f5",
//             fontSize: "13px",
//           },
//         }}
//       />

//       <div className="brands-page min-h-screen bg-zinc-950 text-zinc-100">

//         {/* ── Sticky Toolbar ────────────────────────────────────────────── */}
//         <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
//           <div className="px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">

//             {/* Left */}
//             <div className="flex items-center gap-2.5">
//               <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
//                 <span className="text-zinc-950 text-xs font-bold">B</span>
//               </div>
//               <span className="text-[15px] font-semibold tracking-tight">Brands</span>
//               <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
//                 {loading ? "…" : `${allBrands.length} total`}
//               </span>
//             </div>

//             {/* Right */}
//             <div className="flex items-center gap-2.5 flex-wrap">
//               {/* Search */}
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
//                 <input
//                   type="text"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search brands…"
//                   className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 focus:outline-none rounded-xl pl-9 pr-8 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 w-52 transition-colors"
//                 />
//                 {search && (
//                   <button
//                     onClick={() => setSearch("")}
//                     className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 hidden sm:block"
//                   >
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>

//               {/* View toggle */}
//               <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
//                 <button
//                   onClick={() => setViewMode("table")}
//                   className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-zinc-700 text-zinc-100" : "text-zinc-600 hover:text-zinc-400"}`}
//                   aria-label="Table view"
//                 >
//                   <List className="w-4 h-4" />
//                 </button>
//                 <button
//                   onClick={() => setViewMode("grid")}
//                   className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-zinc-700 text-zinc-100" : "text-zinc-600 hover:text-zinc-400"}`}
//                   aria-label="Grid view"
//                 >
//                   <LayoutGrid className="w-4 h-4" />
//                 </button>
//               </div>

//               {/* New brand */}
//               <button
//                 onClick={() => setCreateOpen(true)}
//                 className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-zinc-950 font-semibold px-4 py-2 rounded-xl text-sm transition-colors whitespace-nowrap"
//                 title="New brand (N)"
//               >
//                 <Plus className="w-4 h-4" /> New Brand
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* ── Content ───────────────────────────────────────────────────── */}
//         <div className="px-6 py-6 max-w-7xl mx-auto">

//           {/* Mobile search */}
//           <div className="sm:hidden mb-4 relative">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search brands…"
//               className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600"
//             />
//           </div>

//           {/* Search result count */}
//           {debouncedSearch && !loading && (
//             <p className="text-xs text-zinc-600 mb-3 font-mono">
//               {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "
//               <span className="text-zinc-400">{debouncedSearch}</span>"
//             </p>
//           )}

//           {/* ── Table / Grid / Loading / Empty ───────────────────────── */}
//           {loading ? (
//             viewMode === "table" ? <BrandTableSkeleton /> : <BrandGridSkeleton />
//           ) : paginated.length === 0 ? (
//             <BrandEmptyState search={debouncedSearch} onCreate={() => setCreateOpen(true)} />
//           ) : viewMode === "table" ? (
//             <BrandTable
//               brands={paginated}
//               onEdit={setEditTarget}
//               onDelete={setDeleteTarget}
//               sortKey={sortKey}
//               sortDir={sortDir}
//               onSort={handleSort}
//             />
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//               {paginated.map((brand) => (
//                 <BrandCard
//                   key={brand.id}
//                   brand={brand}
//                   onEdit={setEditTarget}
//                   onDelete={setDeleteTarget}
//                 />
//               ))}
//             </div>
//           )}

//           {/* Pagination */}
//           {!loading && filtered.length > 0 && (
//             <BrandPagination
//               page={page}
//               totalPages={totalPages}
//               total={filtered.length}
//               perPage={PER_PAGE}
//               onPage={setPage}
//             />
//           )}

//           {/* Footer stats */}
//           {!loading && allBrands.length > 0 && (
//             <div className="mt-5 pt-4 border-t border-zinc-800/50 flex items-center gap-5 mono text-[11px] text-zinc-600">
//               <span>Total: <span className="text-zinc-400">{allBrands.length} brands</span></span>
//               <span className="text-zinc-700">·</span>
//               <span>Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-400">N</kbd> to add a brand</span>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ── Modals ────────────────────────────────────────────────────────── */}

//       <BrandFormModal
//         open={createOpen || !!editTarget}
//         onClose={() => { setCreateOpen(false); setEditTarget(null); }}
//         onSuccess={load}
//         editBrand={editTarget}
//       />

//       <DeleteBrandDialog
//         brand={deleteTarget}
//         onClose={() => setDeleteTarget(null)}
//         onSuccess={load}
//       />
//     </>
//   );
// }

"use client";

import { useEffect, useRef, useState, useTransition, useCallback } from "react";
import axios from "axios";
import {
  AlertTriangle, ArrowDown, ArrowUp, ArrowUpDown,
  ChevronLeft, ChevronRight, Package, Pencil,
  Plus, Search, Trash2, Upload, X, LayoutGrid, List,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Brand {
  id: string;
  name: string;
  slug: string;
  image?: string;
  logo?: string;
  createdAt: string;
  updatedAt: string;
}

interface Toast { id: number; message: string; type: "success" | "error"; }

type SortKey = "name" | "slug" | "createdAt";
type SortDir = "asc" | "desc";
type ViewMode = "table" | "grid";

interface BrandFormState {
  name: string;
  existingImage: string;
}

const PER_PAGE = 10;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

const inputCls =
  "w-full bg-zinc-800/70 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/70 focus:bg-zinc-800 transition-colors";
const labelCls =
  "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-semibold";

// ─── Toast ────────────────────────────────────────────────────────────────────

function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} onClick={() => dismiss(t.id)}
          className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border text-sm font-medium shadow-xl cursor-pointer transition-all
            ${t.type === "success" ? "bg-zinc-900 border-emerald-700/60 text-emerald-400" : "bg-zinc-900 border-red-700/60 text-red-400"}`}>
          <span>{t.type === "success" ? "✓" : "✕"}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}

// ─── Brand Avatar ─────────────────────────────────────────────────────────────

function BrandAvatar({ src, name, size = "md" }: { src?: string; name: string; size?: "sm" | "md" | "lg" }) {
  const [err, setErr] = useState(false);
  const s = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-lg" }[size];
  if (src && !err)
    return <img src={src} alt={name} className={`${s} rounded-lg object-cover border border-zinc-700/60 shrink-0`} onError={() => setErr(true)} />;
  return (
    <div className={`${s} rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center shrink-0`}>
      <span className="font-bold text-zinc-500">{name.charAt(0).toUpperCase()}</span>
    </div>
  );
}

// ─── Skeletons ────────────────────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
      <div className="border-b border-zinc-800/80 px-4 py-3 flex gap-6">
        {[48, 120, 100, 80, 60].map((w, i) => (
          <div key={i} className="h-2.5 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
        ))}
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="border-b border-zinc-800/50 last:border-0 px-4 py-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
          <div className="h-3 bg-zinc-800 rounded animate-pulse flex-1 max-w-[130px]" />
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-20 ml-6" />
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-16 ml-auto" />
          <div className="flex gap-2">
            <div className="w-7 h-7 rounded-md bg-zinc-800 animate-pulse" />
            <div className="w-7 h-7 rounded-md bg-zinc-800 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
          <div className="h-36 bg-zinc-800 animate-pulse" />
          <div className="p-4 flex flex-col gap-2.5">
            <div className="h-3.5 bg-zinc-800 rounded animate-pulse w-3/4" />
            <div className="h-3 bg-zinc-800 rounded animate-pulse w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ search, onCreate }: { search: string; onCreate: () => void }) {
  if (search)
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="w-16 h-16 rounded-2xl bg-zinc-800/60 border border-zinc-700/50 flex items-center justify-center">
          <Search className="w-7 h-7 text-zinc-600" />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-zinc-300">No results found</p>
          <p className="text-xs text-zinc-600 mt-1">No brands match "{search}"</p>
        </div>
      </div>
    );
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-zinc-800/40 border border-zinc-700/40 flex items-center justify-center">
          <Package className="w-9 h-9 text-zinc-700" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center shadow-lg">
          <Plus className="w-3.5 h-3.5 text-zinc-950" />
        </div>
      </div>
      <div className="text-center max-w-xs">
        <p className="text-sm font-semibold text-zinc-200">No brands yet</p>
        <p className="text-xs text-zinc-600 mt-1.5">Add your first brand to get started.</p>
      </div>
      <button onClick={onCreate}
        className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
        <Plus className="w-4 h-4" /> Add First Brand
      </button>
    </div>
  );
}

// ─── Brand Card ───────────────────────────────────────────────────────────────

function BrandCard({ brand, onEdit, onDelete }: { brand: Brand; onEdit: (b: Brand) => void; onDelete: (b: Brand) => void }) {
  const [err, setErr] = useState(false);
  const src = brand.image ?? brand.logo;
  return (
    <article className="group bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all flex flex-col">
      <div className="relative w-full h-36 bg-zinc-800/60 flex items-center justify-center overflow-hidden">
        {src && !err ? (
          <img src={src} alt={brand.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={() => setErr(true)} />
        ) : (
          <span className="text-3xl font-bold text-zinc-700">{brand.name.charAt(0).toUpperCase()}</span>
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button onClick={() => onEdit(brand)} className="w-8 h-8 rounded-lg bg-zinc-900/80 border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-300 flex items-center justify-center transition-colors">
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => onDelete(brand)} className="w-8 h-8 rounded-lg bg-zinc-900/80 border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-300 flex items-center justify-center transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-zinc-100 truncate">{brand.name}</h3>
        <code className="text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded self-start font-mono">{brand.slug}</code>
        <p className="text-[10px] text-zinc-700 mt-auto pt-2 font-mono">{formatDate(brand.createdAt)}</p>
      </div>
    </article>
  );
}

// ─── Brand Table ──────────────────────────────────────────────────────────────

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }) {
  if (!active) return <ArrowUpDown className="w-3 h-3 text-zinc-700 ml-1 inline" />;
  return dir === "asc" ? <ArrowUp className="w-3 h-3 text-amber-400 ml-1 inline" /> : <ArrowDown className="w-3 h-3 text-amber-400 ml-1 inline" />;
}

function BrandTable({ brands, onEdit, onDelete, sortKey, sortDir, onSort }: {
  brands: Brand[]; onEdit: (b: Brand) => void; onDelete: (b: Brand) => void;
  sortKey: SortKey; sortDir: SortDir; onSort: (k: SortKey) => void;
}) {
  const cols: { key: SortKey | null; label: string }[] = [
    { key: null, label: "Image" }, { key: "name", label: "Brand" },
    { key: "slug", label: "Slug" }, { key: "createdAt", label: "Created" }, { key: null, label: "" },
  ];
  return (
    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl max-w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm">
            <tr className="border-b border-zinc-800/80">
              {cols.map(({ key, label }, i) => (
                <th key={i} className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap">
                  {key ? (
                    <button onClick={() => onSort(key)} className="flex items-center hover:text-zinc-400 transition-colors focus:outline-none">
                      {label}<SortIcon active={sortKey === key} dir={sortDir} />
                    </button>
                  ) : label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {brands.map((brand) => (
              <tr key={brand.id} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors group">
                <td className="px-4 py-3.5 w-14"><BrandAvatar src={brand.image ?? brand.logo} name={brand.name} /></td>
                <td className="px-4 py-3.5"><span className="font-semibold text-zinc-100">{brand.name}</span></td>
                <td className="px-4 py-3.5"><code className="text-[11px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded font-mono">{brand.slug}</code></td>
                <td className="px-4 py-3.5"><span className="text-xs text-zinc-500 font-mono">{formatDate(brand.createdAt)}</span></td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(brand)} className="w-7 h-7 flex items-center justify-center rounded-md border border-zinc-700 hover:border-amber-500/60 hover:text-amber-400 text-zinc-400 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => onDelete(brand)} className="w-7 h-7 flex items-center justify-center rounded-md border border-zinc-700 hover:border-red-500/60 hover:text-red-400 text-zinc-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────

function BrandPagination({ page, totalPages, total, perPage, onPage }: {
  page: number; totalPages: number; total: number; perPage: number; onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  const from = (page - 1) * perPage + 1;
  const to   = Math.min(page * perPage, total);
  const btn  = "flex items-center justify-center h-8 min-w-[2rem] px-2 rounded-lg text-xs font-medium transition-colors border";
  const pages: (number | "…")[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (p === page - 2 || p === page + 2) pages.push("…");
  }
  const deduped = pages.filter((v, i, a) => !(v === "…" && a[i - 1] === "…"));
  return (
    <div className="flex items-center justify-between mt-5">
      <p className="text-[11px] text-zinc-600 font-mono">{from}–{to} of <span className="text-zinc-400">{total}</span></p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPage(page - 1)} disabled={page === 1}
          className={`${btn} border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed`}>
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        {deduped.map((p, i) => p === "…"
          ? <span key={`e${i}`} className="text-zinc-700 px-1 text-xs">…</span>
          : <button key={p} onClick={() => onPage(p as number)}
              className={`${btn} ${p === page ? "bg-amber-500 border-amber-500 text-zinc-950 font-semibold" : "border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200"}`}>
              {p}
            </button>
        )}
        <button onClick={() => onPage(page + 1)} disabled={page === totalPages}
          className={`${btn} border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 disabled:opacity-30 disabled:cursor-not-allowed`}>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

// ─── Brand Form Modal ─────────────────────────────────────────────────────────

function BrandFormModal({ open, onClose, onSubmit, isPending, editBrand }: {
  open: boolean; onClose: () => void;
  onSubmit: (fd: FormData) => void;
  isPending: boolean; editBrand: Brand | null;
}) {
  const [form, setForm]       = useState<BrandFormState>({ name: "", existingImage: "" });
  const [file, setFile]       = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [dragging, setDragging] = useState(false);
  const fileRef               = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editBrand) {
      const img = editBrand.image ?? editBrand.logo ?? "";
      setForm({ name: editBrand.name, existingImage: img });
      setPreview(img);
    } else {
      setForm({ name: "", existingImage: "" });
      setPreview("");
    }
    setFile(null);
  }, [editBrand, open]);

  const handleFile = (f: File) => {
    if (!f.type.startsWith("image/")) return;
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
    fd.append("name",          form.name);
    fd.append("existingImage", form.existingImage);
    // field name is "logo" for brands — matches Cloudinary upload key
    if (file) fd.append("logo", file);
    onSubmit(fd);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-lg mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-amber-400" />
        <div className="p-7">
          <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 text-xl leading-none mt-2">×</button>
          <h2 className="text-base font-semibold text-zinc-100 mb-1">{editBrand ? "Edit Brand" : "New Brand"}</h2>
          <p className="text-xs text-zinc-500 mb-5">{editBrand ? "Update brand details." : "Fill in details to create a new brand."}</p>

          <div className="flex flex-col gap-5">
            {/* Image upload */}
            <div>
              <label className={labelCls}>Brand Logo / Image</label>
              {preview ? (
                <div className="relative w-full h-40 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group/img mb-2">
                  <img src={preview} alt="preview" className="w-full h-full object-cover" onError={() => clearFile()} />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button type="button" onClick={() => fileRef.current?.click()}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg">
                      <Upload className="w-3.5 h-3.5" /> Replace
                    </button>
                    <button type="button" onClick={clearFile}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg">
                      <X className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files?.[0]; if (f) handleFile(f); }}
                  className={`w-full h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-all mb-2
                    ${dragging ? "border-amber-500/70 bg-amber-500/5" : "border-zinc-700 hover:border-zinc-500 bg-zinc-800/40 hover:bg-zinc-800/60"}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${dragging ? "bg-amber-500/20" : "bg-zinc-700/60"}`}>
                    <Upload className={`w-5 h-5 ${dragging ? "text-amber-400" : "text-zinc-500"}`} />
                  </div>
                  <p className={`text-xs font-medium ${dragging ? "text-amber-400" : "text-zinc-400"}`}>
                    {dragging ? "Drop to upload" : "Click or drag & drop"}
                  </p>
                  <p className="text-[10px] text-zinc-600">PNG, JPG, WEBP · max 5MB</p>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
              {file && (
                <p className="text-[11px] text-zinc-500 mt-1 flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span> {file.name} ({(file.size / 1024).toFixed(1)} KB)
                  <button type="button" onClick={clearFile} className="text-zinc-600 hover:text-red-400 transition-colors">✕</button>
                </p>
              )}
            </div>

            {/* Name */}
            <div>
              <label className={labelCls}>Brand Name *</label>
              <input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Apple, Nike, Samsung"
                className={inputCls}
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose} disabled={isPending}
                className="flex-1 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50">
                Cancel
              </button>
              <button type="button" onClick={handleSubmit} disabled={isPending}
                className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-950 font-semibold py-2.5 rounded-xl text-sm transition-colors">
                {isPending
                  ? <><span className="w-3.5 h-3.5 border-2 border-zinc-800/40 border-t-zinc-950 rounded-full animate-spin" /> Uploading…</>
                  : editBrand ? "Update Brand" : "Create Brand"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Dialog ────────────────────────────────────────────────────────────

function DeleteDialog({ brand, onClose, onConfirm, isPending }: {
  brand: Brand | null; onClose: () => void; onConfirm: () => void; isPending: boolean;
}) {
  const [confirmed, setConfirmed] = useState(false);
  if (!brand) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-sm mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="h-1 w-full bg-gradient-to-r from-red-600 to-red-500" />
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-700/40 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h2 className="text-base font-semibold text-zinc-100">Delete Brand</h2>
          </div>
          <div className="flex items-center gap-3 p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl mb-4">
            <BrandAvatar src={brand.image ?? brand.logo} name={brand.name} size="lg" />
            <div>
              <p className="font-semibold text-zinc-100">{brand.name}</p>
              <code className="text-[11px] text-zinc-500 font-mono">{brand.slug}</code>
            </div>
          </div>
          <p className="text-sm text-zinc-400 mb-5">This action is <span className="text-zinc-200 font-medium">permanent</span> and cannot be undone.</p>
          <label className="flex items-center gap-2.5 cursor-pointer mb-6">
            <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 accent-amber-500 cursor-pointer" />
            <span className="text-xs text-zinc-500">I understand this action is irreversible</span>
          </label>
          <div className="flex gap-3">
            <button onClick={onClose} disabled={isPending}
              className="flex-1 flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-300 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50">
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
            <button onClick={onConfirm} disabled={isPending || !confirmed}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
              {isPending
                ? <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Deleting…</>
                : <><Trash2 className="w-3.5 h-3.5" /> Delete Brand</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BrandsPage() {
  const [allBrands, setAllBrands]   = useState<Brand[]>([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");
  const [debounced, setDebounced]   = useState("");
  const [sortKey, setSortKey]       = useState<SortKey>("createdAt");
  const [sortDir, setSortDir]       = useState<SortDir>("desc");
  const [page, setPage]             = useState(1);
  const [viewMode, setViewMode]     = useState<ViewMode>("table");

  const [modalOpen, setModalOpen]   = useState(false);
  const [editTarget, setEditTarget] = useState<Brand | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Brand | null>(null);

  const [isSaving, startSaving]     = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const [toasts, setToasts] = useState<Toast[]>([]);
  const pushToast = (message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  };

  const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => { setDebounced(search); setPage(1); }, 350);
    return () => { if (searchTimer.current) clearTimeout(searchTimer.current); };
  }, [search]);

  // N key shortcut
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "n" && !e.ctrlKey && !e.metaKey &&
          !(e.target instanceof HTMLInputElement) &&
          !(e.target instanceof HTMLTextAreaElement)) {
        setEditTarget(null); setModalOpen(true);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/brands");
      setAllBrands(data.data ?? data.brands ?? []);
    } catch {
      pushToast("Failed to load brands", "error");
    }
    setLoading(false);
  }, []); // eslint-disable-line

  useEffect(() => { load(); }, [load]);

  // Derived
  const filtered = allBrands
    .filter((b) =>
      b.name.toLowerCase().includes(debounced.toLowerCase()) ||
      b.slug.toLowerCase().includes(debounced.toLowerCase())
    )
    .sort((a, b) => {
      const m = sortDir === "asc" ? 1 : -1;
      if (sortKey === "createdAt") return m * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      return m * a[sortKey].localeCompare(b[sortKey]);
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
    setPage(1);
  };

  // ── Create / Update ───────────────────────────────────────────────────────

  const handleFormSubmit = (fd: FormData) =>
    startSaving(async () => {
      try {
        const url = editTarget ? `/api/brands/${editTarget.id}` : "/api/brands";
        const method = editTarget ? "put" : "post";
        const { data } = await axios[method](url, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (data.success) {
          pushToast(data.message ?? (editTarget ? "Brand updated" : "Brand created"), "success");
          setModalOpen(false);
          setEditTarget(null);
          await load();
        } else {
          pushToast(data.message ?? "Failed", "error");
        }
      } catch (err: unknown) {
        pushToast(axios.isAxiosError(err) ? (err.response?.data?.message ?? "Failed") : "Failed", "error");
      }
    });

  // ── Delete ────────────────────────────────────────────────────────────────

  const handleDelete = () => {
    if (!deleteTarget) return;
    startDeleting(async () => {
      try {
        const { data } = await axios.delete(`/api/brands/${deleteTarget.id}`);
        if (data.success) {
          pushToast(data.message ?? "Brand deleted", "success");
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
        .brands-page { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div className="brands-page min-h-screen bg-zinc-950 text-zinc-100">

        {/* Toolbar */}
        <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <div className="px-6 py-3.5 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                <span className="text-zinc-950 text-xs font-bold">B</span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight">Brands</span>
              <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5">
                {loading ? "…" : `${allBrands.length} total`}
              </span>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search brands…"
                  className="hidden sm:block bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 focus:outline-none rounded-xl pl-9 pr-8 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 w-52 transition-colors" />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 hidden sm:block">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-colors ${viewMode === "table" ? "bg-zinc-700 text-zinc-100" : "text-zinc-600 hover:text-zinc-400"}`}>
                  <List className="w-4 h-4" />
                </button>
                <button onClick={() => setViewMode("grid")} className={`p-1.5 rounded-md transition-colors ${viewMode === "grid" ? "bg-zinc-700 text-zinc-100" : "text-zinc-600 hover:text-zinc-400"}`}>
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={() => { setEditTarget(null); setModalOpen(true); }}
                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold px-4 py-2 rounded-xl text-sm transition-colors whitespace-nowrap"
                title="New brand (N)"
              >
                <Plus className="w-4 h-4" /> New Brand
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 max-w-7xl mx-auto">
          <div className="sm:hidden mb-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search brands…"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600" />
          </div>

          {debounced && !loading && (
            <p className="text-xs text-zinc-600 mb-3 font-mono">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "<span className="text-zinc-400">{debounced}</span>"
            </p>
          )}

          {loading ? (
            viewMode === "table" ? <TableSkeleton /> : <GridSkeleton />
          ) : paginated.length === 0 ? (
            <EmptyState search={debounced} onCreate={() => { setEditTarget(null); setModalOpen(true); }} />
          ) : viewMode === "table" ? (
            <BrandTable brands={paginated} onEdit={(b) => { setEditTarget(b); setModalOpen(true); }} onDelete={setDeleteTarget} sortKey={sortKey} sortDir={sortDir} onSort={handleSort}  />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {paginated.map((brand) => (
                <BrandCard key={brand.id} brand={brand} onEdit={(b) => { setEditTarget(b); setModalOpen(true); }} onDelete={setDeleteTarget} />
              ))}
            </div>
          )}

          {!loading && filtered.length > 0 && (
            <BrandPagination page={page} totalPages={totalPages} total={filtered.length} perPage={PER_PAGE} onPage={setPage} />
          )}

          {!loading && allBrands.length > 0 && (
            <div className="mt-5 pt-4 border-t border-zinc-800/50 flex items-center gap-5 mono text-[11px] text-zinc-600">
              <span>Total: <span className="text-zinc-400">{allBrands.length} brands</span></span>
              <span className="text-zinc-700">·</span>
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-zinc-400">N</kbd> to add</span>
            </div>
          )}
        </div>
      </div>

      <BrandFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditTarget(null); }}
        onSubmit={handleFormSubmit}
        isPending={isSaving}
        editBrand={editTarget}
      />

      <DeleteDialog
        brand={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        isPending={isDeleting}
      />

      <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </>
  );
}