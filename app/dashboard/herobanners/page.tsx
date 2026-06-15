// // 'use client';

// // import React, { useState, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { useForm } from 'react-hook-form';
// // import { zodResolver } from '@hookform/resolvers/zod';
// // import * as z from 'zod';
// // import { format } from 'date-fns';
// // import { toast } from 'sonner';
// // import {
// //   Plus,
// //   Search,
// //   Edit2,
// //   Trash2,
// //   Eye,
// //   EyeOff,
// //   Calendar,
// //   Image as ImageIcon
// // } from 'lucide-react';

// // // Shadcn UI Components
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/Input';
// // import { Label } from '@/components/ui/Label';
// // import { Textarea } from '@/components/ui/textarea';
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from '@/components/ui/select';
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogFooter,
// //   DialogHeader,
// //   DialogTitle,
// // } from '@/components/ui/dialog';
// // import {
// //   AlertDialog,
// //   AlertDialogAction,
// //   AlertDialogCancel,
// //   AlertDialogContent,
// //   AlertDialogDescription,
// //   AlertDialogFooter,
// //   AlertDialogHeader,
// //   AlertDialogTitle,
// // } from '@/components/ui/alert-dialog';
// // import { Switch } from '@/components/ui/switch';
// // import { Badge } from '@/components/ui/badge';
// // import { Card, CardContent } from '@/components/ui/card';
// // import { Skeleton } from '@/components/ui/skeleton';

// // // Types
// // interface HeroBanner {
// //   id: string;
// //   title: string;
// //   subtitle: string;
// //   image: string;
// //   link: string;
// //   type: 'FESTIVAL' | 'DEAL' | 'FEATURED' | 'TRENDING' | 'NEW_ARRIVAL';
// //   priority: number;
// //   isActive: boolean;
// //   startDate: string;
// //   endDate: string;
// //   createdAt: string;
// // }

// // // Zod Schema
// // const heroBannerSchema = z.object({
// //   title: z.string().min(3, 'Title must be at least 3 characters'),
// //   subtitle: z.string().min(5, 'Subtitle must be at least 5 characters'),
// //   image: z.string().url('Please enter a valid image URL'),
// //   link: z.string().url('Please enter a valid URL'),
// //   type: z.enum(['FESTIVAL', 'DEAL', 'FEATURED', 'TRENDING', 'NEW_ARRIVAL']),
// //   priority: z.number().min(1).max(100),
// //   isActive: z.boolean(),
// //   startDate: z.string().min(1, 'Start date is required'),
// //   endDate: z.string().min(1, 'End date is required'),
// // }).refine((data) => new Date(data.endDate) > new Date(data.startDate), {
// //   message: "End date must be after start date",
// //   path: ["endDate"],
// // });

// // type HeroBannerForm = z.infer<typeof heroBannerSchema>;

// // // Mock API Service
// // const api = {
// //   getAll: async (): Promise<HeroBanner[]> => {
// //     // Simulate API call
// //     await new Promise(resolve => setTimeout(resolve, 800));
// //     const stored = localStorage.getItem('heroBanners');
// //     return stored ? JSON.parse(stored) : [];
// //   },
// //   create: async (data: Omit<HeroBanner, 'id' | 'createdAt'>): Promise<HeroBanner> => {
// //     await new Promise(resolve => setTimeout(resolve, 600));
// //     const newBanner: HeroBanner = {
// //       ...data,
// //       id: `banner_${Date.now()}`,
// //       createdAt: new Date().toISOString(),
// //     };
// //     return newBanner;
// //   },
// //   update: async (id: string, data: Partial<HeroBanner>): Promise<HeroBanner> => {
// //     await new Promise(resolve => setTimeout(resolve, 500));
// //     return { ...data, id } as HeroBanner;
// //   },
// //   delete: async (id: string): Promise<void> => {
// //     await new Promise(resolve => setTimeout(resolve, 400));
// //   },
// // };

// // // Type Badge Component
// // const TypeBadge = ({ type }: { type: HeroBanner['type'] }) => {
// //   const colors = {
// //     FESTIVAL: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
// //     DEAL: 'bg-green-500/10 text-green-400 border-green-500/30',
// //     FEATURED: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
// //     TRENDING: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
// //     NEW_ARRIVAL: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
// //   };

// //   return (
// //     <Badge variant="outline" className={`${colors[type]} font-medium`}>
// //       {type.replace('_', ' ')}
// //     </Badge>
// //   );
// // };

// // export default function HeroBannerManagement() {
// //   const [banners, setBanners] = useState<HeroBanner[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [typeFilter, setTypeFilter] = useState<string>('ALL');
// //   const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const [editingBanner, setEditingBanner] = useState<HeroBanner | null>(null);
// //   const [deleteId, setDeleteId] = useState<string | null>(null);
// //   const [submitting, setSubmitting] = useState(false);

// //   const form = useForm<HeroBannerForm>({
// //     resolver: zodResolver(heroBannerSchema),
// //     defaultValues: {
// //       title: '',
// //       subtitle: '',
// //       image: '',
// //       link: '',
// //       type: 'FEATURED',
// //       priority: 50,
// //       isActive: true,
// //       startDate: '',
// //       endDate: '',
// //     },
// //   });

// //   // Load banners
// //   useEffect(() => {
// //     const loadBanners = async () => {
// //       try {
// //         const data = await api.getAll();
// //         setBanners(data);
// //       } catch (error) {
// //         toast.error("Failed to load banners");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     loadBanners();
// //   }, []);

// //   // Save to localStorage whenever banners change
// //   useEffect(() => {
// //     localStorage.setItem('heroBanners', JSON.stringify(banners));
// //   }, [banners]);

// //   const filteredBanners = banners
// //     .filter(banner => {
// //       const matchesSearch = 
// //         banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         banner.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
      
// //       const matchesType = typeFilter === 'ALL' || banner.type === typeFilter;
// //       const matchesStatus = 
// //         statusFilter === 'ALL' || 
// //         (statusFilter === 'ACTIVE' && banner.isActive) ||
// //         (statusFilter === 'INACTIVE' && !banner.isActive);

// //       return matchesSearch && matchesType && matchesStatus;
// //     })
// //     .sort((a, b) => a.priority - b.priority);

// //   const activeCount = banners.filter(b => b.isActive).length;

// //   const openCreateModal = () => {
// //     setEditingBanner(null);
// //     form.reset({
// //       title: '',
// //       subtitle: '',
// //       image: '',
// //       link: 'https://',
// //       type: 'FEATURED',
// //       priority: 50,
// //       isActive: true,
// //       startDate: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
// //       endDate: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), "yyyy-MM-dd'T'HH:mm"),
// //     });
// //     setIsModalOpen(true);
// //   };

// //   const openEditModal = (banner: HeroBanner) => {
// //     setEditingBanner(banner);
// //     form.reset({
// //       title: banner.title,
// //       subtitle: banner.subtitle,
// //       image: banner.image,
// //       link: banner.link,
// //       type: banner.type,
// //       priority: banner.priority,
// //       isActive: banner.isActive,
// //       startDate: banner.startDate,
// //       endDate: banner.endDate,
// //     });
// //     setIsModalOpen(true);
// //   };

// //   const onSubmit = async (data: HeroBannerForm) => {
// //     setSubmitting(true);
    
// //     try {
// //       if (editingBanner) {
// //         // Update
// //         const updatedBanner = await api.update(editingBanner.id, data);
        
// //         setBanners(prev => prev.map(b => 
// //           b.id === editingBanner.id ? { ...updatedBanner, createdAt: b.createdAt } : b
// //         ));
        
// //         toast.success("Banner updated successfully");
// //       } else {
// //         // Create
// //         const newBanner = await api.create(data);
// //         setBanners(prev => [newBanner, ...prev]);
// //         toast.success("Banner created successfully");
// //       }
      
// //       setIsModalOpen(false);
// //       form.reset();
// //     } catch (error) {
// //       toast.error("Operation failed. Please try again.");
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const handleDelete = async () => {
// //     if (!deleteId) return;
    
// //     try {
// //       await api.delete(deleteId);
// //       setBanners(prev => prev.filter(b => b.id !== deleteId));
// //       toast.success("Banner deleted successfully");
// //     } catch (error) {
// //       toast.error("Failed to delete banner");
// //     } finally {
// //       setDeleteId(null);
// //     }
// //   };

// //   const toggleActive = async (id: string, currentStatus: boolean) => {
// //     const banner = banners.find(b => b.id === id);
// //     if (!banner) return;

// //     const optimisticBanners = banners.map(b => 
// //       b.id === id ? { ...b, isActive: !currentStatus } : b
// //     );
// //     setBanners(optimisticBanners);

// //     try {
// //       await api.update(id, { isActive: !currentStatus });
// //       toast.success(`Banner ${!currentStatus ? 'activated' : 'deactivated'}`);
// //     } catch (error) {
// //       // Revert on error
// //       setBanners(banners);
// //       toast.error("Failed to update status");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-zinc-950 text-white p-6">
// //       <div className="max-w-7xl mx-auto">
// //         {/* Header */}
// //         <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
// //           <div>
// //             <h1 className="text-4xl font-bold tracking-tight">Hero Banner Management</h1>
// //             <p className="text-zinc-400 mt-1">
// //               {activeCount} active • {banners.length} total banners
// //             </p>
// //           </div>

// //           <div className="flex flex-col sm:flex-row gap-3">
// //             {/* Search */}
// //             <div className="relative w-full sm:w-80">
// //               <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
// //               <Input
// //                 placeholder="Search banners..."
// //                 value={searchTerm}
// //                 onChange={(e) => setSearchTerm(e.target.value)}
// //                 className="pl-10 bg-zinc-900 border-zinc-800 focus:border-zinc-700"
// //               />
// //             </div>

// //             {/* Type Filter */}
// //             <Select value={typeFilter} onValueChange={setTypeFilter}>
// //               <SelectTrigger className="w-full sm:w-48 bg-zinc-900 border-zinc-800">
// //                 <SelectValue placeholder="All Types" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="ALL">All Types</SelectItem>
// //                 <SelectItem value="FESTIVAL">Festival</SelectItem>
// //                 <SelectItem value="DEAL">Deal</SelectItem>
// //                 <SelectItem value="FEATURED">Featured</SelectItem>
// //                 <SelectItem value="TRENDING">Trending</SelectItem>
// //                 <SelectItem value="NEW_ARRIVAL">New Arrival</SelectItem>
// //               </SelectContent>
// //             </Select>

// //             {/* Status Filter */}
// //             <Select value={statusFilter} onValueChange={(v: unknown) => setStatusFilter(v)}>
// //               <SelectTrigger className="w-full sm:w-40 bg-zinc-900 border-zinc-800">
// //                 <SelectValue />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="ALL">All Status</SelectItem>
// //                 <SelectItem value="ACTIVE">Active</SelectItem>
// //                 <SelectItem value="INACTIVE">Inactive</SelectItem>
// //               </SelectContent>
// //             </Select>

// //             <Button onClick={openCreateModal} className="bg-white text-black hover:bg-zinc-200 font-semibold">
// //               <Plus className="mr-2 h-4 w-4" />
// //               New Banner
// //             </Button>
// //           </div>
// //         </div>

// //         {/* Table / Cards */}
// //         <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-xl">
// //           <CardContent className="p-0">
// //             {loading ? (
// //               <div className="p-8 space-y-4">
// //                 {[...Array(5)].map((_, i) => (
// //                   <Skeleton key={i} className="h-20 w-full rounded-xl" />
// //                 ))}
// //               </div>
// //             ) : filteredBanners.length === 0 ? (
// //               <div className="p-20 text-center">
// //                 <div className="mx-auto w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6">
// //                   <ImageIcon className="w-10 h-10 text-zinc-600" />
// //                 </div>
// //                 <h3 className="text-2xl font-semibold mb-2">No banners found</h3>
// //                 <p className="text-zinc-500 mb-6">Try adjusting your filters</p>
// //                 <Button onClick={openCreateModal}>Create First Banner</Button>
// //               </div>
// //             ) : (
// //               <div className="overflow-x-auto">
// //                 <table className="w-full">
// //                   <thead>
// //                     <tr className="border-b border-zinc-800">
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Preview</th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Content</th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Type</th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Priority</th>
// //                       <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Schedule</th>
// //                       <th className="px-6 py-4 text-center text-sm font-medium text-zinc-400">Status</th>
// //                       <th className="px-6 py-4 text-right text-sm font-medium text-zinc-400">Actions</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody className="divide-y divide-zinc-800">
// //                     <AnimatePresence>
// //                       {filteredBanners.map((banner) => (
// //                         <motion.tr
// //                           key={banner.id}
// //                           initial={{ opacity: 0, y: 10 }}
// //                           animate={{ opacity: 1, y: 0 }}
// //                           exit={{ opacity: 0 }}
// //                           className="group hover:bg-zinc-900/80 transition-colors"
// //                         >
// //                           <td className="px-6 py-4">
// //                             <div className="w-20 h-12 rounded-xl overflow-hidden border border-zinc-700 relative">
// //                               <img 
// //                                 src={banner.image} 
// //                                 alt={banner.title}
// //                                 className="object-cover w-full h-full"
// //                                 onError={(e) => {
// //                                   e.currentTarget.src = 'https://picsum.photos/id/106/400/200';
// //                                 }}
// //                               />
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4">
// //                             <div>
// //                               <p className="font-semibold text-white line-clamp-1">{banner.title}</p>
// //                               <p className="text-sm text-zinc-400 line-clamp-1">{banner.subtitle}</p>
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4">
// //                             <TypeBadge type={banner.type} />
// //                           </td>
// //                           <td className="px-6 py-4">
// //                             <div className="font-mono text-sm text-amber-400 font-medium">
// //                               {banner.priority}
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 text-sm text-zinc-400">
// //                             <div className="flex flex-col">
// //                               <span>{format(new Date(banner.startDate), 'dd MMM')}</span>
// //                               <span className="text-xs text-zinc-500">→ {format(new Date(banner.endDate), 'dd MMM')}</span>
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 text-center">
// //                             <div 
// //                               onClick={() => toggleActive(banner.id, banner.isActive)}
// //                               className="inline-flex items-center cursor-pointer"
// //                             >
// //                               <Switch checked={banner.isActive} />
// //                             </div>
// //                           </td>
// //                           <td className="px-6 py-4 text-right">
// //                             <div className="flex items-center justify-end gap-2">
// //                               <Button
// //                                 variant="ghost"
// //                                 size="sm"
// //                                 onClick={() => openEditModal(banner)}
// //                                 className="text-zinc-400 hover:text-white"
// //                               >
// //                                 <Edit2 className="h-4 w-4" />
// //                               </Button>
// //                               <Button
// //                                 variant="ghost"
// //                                 size="sm"
// //                                 onClick={() => setDeleteId(banner.id)}
// //                                 className="text-red-400 hover:text-red-500"
// //                               >
// //                                 <Trash2 className="h-4 w-4" />
// //                               </Button>
// //                             </div>
// //                           </td>
// //                         </motion.tr>
// //                       ))}
// //                     </AnimatePresence>
// //                   </tbody>
// //                 </table>
// //               </div>
// //             )}
// //           </CardContent>
// //         </Card>

// //         {/* Stats Footer */}
// //         <div className="mt-6 text-xs text-zinc-500 flex justify-between">
// //           <p>Showing {filteredBanners.length} of {banners.length} banners • Sorted by priority</p>
// //           <p className="font-mono">Last updated: {new Date().toLocaleTimeString()}</p>
// //         </div>
// //       </div>

// //       {/* Create/Edit Modal */}
// //       <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
// //         <DialogContent className="max-w-2xl bg-zinc-900 border-zinc-700 text-white">
// //           <DialogHeader>
// //             <DialogTitle className="text-2xl">
// //               {editingBanner ? 'Edit Hero Banner' : 'Create New Hero Banner'}
// //             </DialogTitle>
// //             <DialogDescription>
// //               Premium banners drive higher conversion
// //             </DialogDescription>
// //           </DialogHeader>

// //           <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //               <div className="md:col-span-2">
// //                 <Label>Hero Image URL</Label>
// //                 <Input
// //                   {...form.register('image')}
// //                   placeholder="https://example.com/banner.jpg"
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //                 {form.formState.errors.image && (
// //                   <p className="text-red-400 text-sm mt-1">{form.formState.errors.image.message}</p>
// //                 )}
                
// //                 {/* Live Preview */}
// //                 {form.watch('image') && (
// //                   <div className="mt-3 border border-zinc-700 rounded-2xl overflow-hidden aspect-video bg-black">
// //                     <img 
// //                       src={form.watch('image')} 
// //                       alt="Preview" 
// //                       className="w-full h-full object-cover"
// //                       onError={(e) => {
// //                         e.currentTarget.style.display = 'none';
// //                       }}
// //                     />
// //                   </div>
// //                 )}
// //               </div>

// //               <div className="md:col-span-2">
// //                 <Label>Title</Label>
// //                 <Input
// //                   {...form.register('title')}
// //                   placeholder="Summer Festival Sale"
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //                 {form.formState.errors.title && <p className="text-red-400 text-sm mt-1">{form.formState.errors.title.message}</p>}
// //               </div>

// //               <div className="md:col-span-2">
// //                 <Label>Subtitle</Label>
// //                 <Textarea
// //                   {...form.register('subtitle')}
// //                   placeholder="Up to 70% off on premium collections"
// //                   className="bg-zinc-950 border-zinc-800 min-h-[80px]"
// //                 />
// //                 {form.formState.errors.subtitle && <p className="text-red-400 text-sm mt-1">{form.formState.errors.subtitle.message}</p>}
// //               </div>

// //               <div>
// //                 <Label>Link URL</Label>
// //                 <Input
// //                   {...form.register('link')}
// //                   placeholder="https://yourstore.com/collection"
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //                 {form.formState.errors.link && <p className="text-red-400 text-sm mt-1">{form.formState.errors.link.message}</p>}
// //               </div>

// //               <div>
// //                 <Label>Banner Type</Label>
// //                 <Select 
// //                   value={form.watch('type')} 
// //                   onValueChange={(value: any) => form.setValue('type', value)}
// //                 >
// //                   <SelectTrigger className="bg-zinc-950 border-zinc-800">
// //                     <SelectValue />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     <SelectItem value="FESTIVAL">Festival</SelectItem>
// //                     <SelectItem value="DEAL">Deal</SelectItem>
// //                     <SelectItem value="FEATURED">Featured</SelectItem>
// //                     <SelectItem value="TRENDING">Trending</SelectItem>
// //                     <SelectItem value="NEW_ARRIVAL">New Arrival</SelectItem>
// //                   </SelectContent>
// //                 </Select>
// //               </div>

// //               <div>
// //                 <Label>Priority (1-100)</Label>
// //                 <Input
// //                   type="number"
// //                   {...form.register('priority', { valueAsNumber: true })}
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //               </div>

// //               <div className="flex items-center space-x-3">
// //                 <Switch 
// //                   checked={form.watch('isActive')}
// //                   onCheckedChange={(checked) => form.setValue('isActive', checked)}
// //                 />
// //                 <Label>Active Now</Label>
// //               </div>

// //               <div>
// //                 <Label>Start Date</Label>
// //                 <Input
// //                   type="datetime-local"
// //                   {...form.register('startDate')}
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //               </div>

// //               <div>
// //                 <Label>End Date</Label>
// //                 <Input
// //                   type="datetime-local"
// //                   {...form.register('endDate')}
// //                   className="bg-zinc-950 border-zinc-800"
// //                 />
// //               </div>
// //             </div>

// //             <DialogFooter>
// //               <Button 
// //                 type="button" 
// //                 variant="outline" 
// //                 onClick={() => setIsModalOpen(false)}
// //                 className="border-zinc-700"
// //               >
// //                 Cancel
// //               </Button>
// //               <Button 
// //                 type="submit" 
// //                 disabled={submitting}
// //                 className="bg-white text-black hover:bg-zinc-200 min-w-[140px]"
// //               >
// //                 {submitting ? 'Saving...' : editingBanner ? 'Update Banner' : 'Create Banner'}
// //               </Button>
// //             </DialogFooter>
// //           </form>
// //         </DialogContent>
// //       </Dialog>

// //       {/* Delete Confirmation */}
// //       <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
// //         <AlertDialogContent className="bg-zinc-900 border-zinc-700">
// //           <AlertDialogHeader>
// //             <AlertDialogTitle>Delete Banner?</AlertDialogTitle>
// //             <AlertDialogDescription>
// //               This action cannot be undone. The banner will be permanently removed from the system.
// //             </AlertDialogDescription>
// //           </AlertDialogHeader>
// //           <AlertDialogFooter>
// //             <AlertDialogCancel className="border-zinc-700">Cancel</AlertDialogCancel>
// //             <AlertDialogAction 
// //               onClick={handleDelete}
// //               className="bg-red-600 hover:bg-red-700"
// //             >
// //               Delete Banner
// //             </AlertDialogAction>
// //           </AlertDialogFooter>
// //         </AlertDialogContent>
// //       </AlertDialog>
// //     </div>
// //   );
// // }
// 'use client';

// import React, { useState, useEffect, useCallback } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import * as z from 'zod';
// import { format, parseISO } from 'date-fns';
// import { toast } from 'sonner';
// import {
//   Plus, Search, Edit2, Trash2, Image as ImageIcon,
//   LayoutDashboard, RefreshCw, CalendarRange, Link2,
//   ArrowUpDown, SlidersHorizontal, X, CheckCircle2, XCircle,
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/Input';
// import { Label } from '@/components/ui/Label';
// import { Textarea } from '@/components/ui/textarea';
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from '@/components/ui/select';
// import {
//   Dialog, DialogContent, DialogDescription, DialogFooter,
//   DialogHeader, DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog, AlertDialogAction, AlertDialogCancel,
//   AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
//   AlertDialogHeader, AlertDialogTitle,
// } from '@/components/ui/alert-dialog';
// import { Switch } from '@/components/ui/switch';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Skeleton } from '@/components/ui/skeleton';

// // ─── Types ────────────────────────────────────────────────────────────────────

// type HeroType = 'FESTIVAL' | 'DEAL' | 'FEATURED' | 'TRENDING' | 'NEW_ARRIVAL';

// interface HeroBanner {
//   id: string;
//   title: string;
//   subtitle: string;
//   image: string;
//   link: string;
//   type: HeroType;
//   priority: number;
//   isActive: boolean;
//   startDate: string;
//   endDate: string;
//   createdAt: string;
//   updatedAt: string;
// }

// interface ApiResponse<T> {
//   success: boolean;
//   data: T;
//   message?: string;
// }

// // ─── Zod Schema ───────────────────────────────────────────────────────────────

// const heroBannerSchema = z.object({
//   title: z.string().min(3, 'Title must be at least 3 characters'),
//   subtitle: z.string().min(5, 'Subtitle must be at least 5 characters'),
//   image: z.string().url('Please enter a valid image URL'),
//   link: z.string().optional().or(z.literal('')),
//   type: z.enum(['FESTIVAL', 'DEAL', 'FEATURED', 'TRENDING', 'NEW_ARRIVAL']),
//   priority: z.number().min(1).max(100),
//   isActive: z.boolean(),
//   startDate: z.string().optional().or(z.literal('')),
//   endDate: z.string().optional().or(z.literal('')),
// }).refine(
//   (data) => {
//     if (data.startDate && data.endDate) {
//       return new Date(data.endDate) > new Date(data.startDate);
//     }
//     return true;
//   },
//   { message: 'End date must be after start date', path: ['endDate'] }
// );

// type HeroBannerFormValues = z.infer<typeof heroBannerSchema>;

// // ─── API Service ──────────────────────────────────────────────────────────────

// const BASE = '/api/admin/hero';

// const heroAdminApi = {
//   getAll: async (): Promise<HeroBanner[]> => {
//     const res = await fetch(BASE);
//     if (!res.ok) throw new Error('Failed to fetch banners');
//     const json: ApiResponse<HeroBanner[]> = await res.json();
//     return json.data ?? [];
//   },

//   create: async (payload: HeroBannerFormValues): Promise<HeroBanner> => {
//     const res = await fetch(BASE, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(payload),
//     });
//     if (!res.ok) throw new Error('Failed to create banner');
//     const json: ApiResponse<HeroBanner> = await res.json();
//     return json.data;
//   },

//   update: async (id: string, payload: Partial<HeroBannerFormValues>): Promise<HeroBanner> => {
//     const res = await fetch(`${BASE}/${id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(payload),
//     });
//     if (!res.ok) throw new Error('Failed to update banner');
//     const json: ApiResponse<HeroBanner> = await res.json();
//     return json.data;
//   },

//   remove: async (id: string): Promise<void> => {
//     const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
//     if (!res.ok) throw new Error('Failed to delete banner');
//   },
// };

// // ─── Hooks ────────────────────────────────────────────────────────────────────

// function useHeroBanners() {
//   const [banners, setBanners] = useState<HeroBanner[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await heroAdminApi.getAll();
//       setBanners(data);
//     } catch (e) {
//       const msg = e instanceof Error ? e.message : 'Unknown error';
//       setError(msg);
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => { load(); }, [load]);

//   const create = async (payload: HeroBannerFormValues) => {
//     const created = await heroAdminApi.create(payload);
//     setBanners((prev) => [created, ...prev]);
//     return created;
//   };

//   const update = async (id: string, payload: Partial<HeroBannerFormValues>) => {
//     const updated = await heroAdminApi.update(id, payload);
//     setBanners((prev) => prev.map((b) => (b.id === id ? updated : b)));
//     return updated;
//   };

//   const remove = async (id: string) => {
//     await heroAdminApi.remove(id);
//     setBanners((prev) => prev.filter((b) => b.id !== id));
//   };

//   const toggleActive = async (id: string, current: boolean) => {
//     // optimistic
//     setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, isActive: !current } : b)));
//     try {
//       await heroAdminApi.update(id, { isActive: !current });
//       toast.success(`Banner ${!current ? 'activated' : 'deactivated'}`);
//     } catch {
//       // revert
//       setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, isActive: current } : b)));
//       toast.error('Failed to update status');
//     }
//   };

//   return { banners, loading, error, refetch: load, create, update, remove, toggleActive };
// }

// // ─── Type Config ──────────────────────────────────────────────────────────────

// const TYPE_CONFIG: Record<HeroType, { label: string; className: string }> = {
//   FESTIVAL:    { label: 'Festival',    className: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
//   DEAL:        { label: 'Deal',        className: 'bg-green-500/10 text-green-400 border-green-500/30' },
//   FEATURED:    { label: 'Featured',    className: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
//   TRENDING:    { label: 'Trending',    className: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
//   NEW_ARRIVAL: { label: 'New Arrival', className: 'bg-pink-500/10 text-pink-400 border-pink-500/30' },
// };

// // ─── Sub-Components ───────────────────────────────────────────────────────────

// const TypeBadge = ({ type }: { type: HeroType }) => {
//   const cfg = TYPE_CONFIG[type];
//   return (
//     <Badge variant="outline" className={`${cfg.className} font-medium text-xs`}>
//       {cfg.label}
//     </Badge>
//   );
// };

// const StatusIndicator = ({ active }: { active: boolean }) => (
//   <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${active ? 'text-emerald-400' : 'text-zinc-500'}`}>
//     {active
//       ? <CheckCircle2 className="w-3.5 h-3.5" />
//       : <XCircle className="w-3.5 h-3.5" />}
//     {active ? 'Active' : 'Inactive'}
//   </span>
// );

// const ImagePreview = ({ src, alt }: { src: string; alt: string }) => (
//   <div className="relative w-20 h-12 rounded-lg overflow-hidden border border-zinc-700/50 bg-zinc-800 flex-shrink-0">
//     {src ? (
//       <img
//         src={src}
//         alt={alt}
//         className="w-full h-full object-cover"
//         onError={(e) => { e.currentTarget.style.display = 'none'; }}
//       />
//     ) : (
//       <div className="w-full h-full flex items-center justify-center">
//         <ImageIcon className="w-4 h-4 text-zinc-600" />
//       </div>
//     )}
//   </div>
// );

// // ─── Skeleton Row ─────────────────────────────────────────────────────────────

// const SkeletonRow = () => (
//   <tr className="border-b border-zinc-800/60">
//     {[...Array(8)].map((_, i) => (
//       <td key={i} className="px-5 py-4">
//         <Skeleton className="h-4 w-full bg-zinc-800 rounded" />
//       </td>
//     ))}
//   </tr>
// );

// // ─── Form Fields Helper ───────────────────────────────────────────────────────

// const FieldError = ({ message }: { message?: string }) =>
//   message ? <p className="text-red-400 text-xs mt-1">{message}</p> : null;

// // ─── Banner Form Modal ────────────────────────────────────────────────────────

// interface BannerFormModalProps {
//   open: boolean;
//   onClose: () => void;
//   editing: HeroBanner | null;
//   onCreate: (data: HeroBannerFormValues) => Promise<void>;
//   onUpdate: (id: string, data: HeroBannerFormValues) => Promise<void>;
// }

// const BannerFormModal: React.FC<BannerFormModalProps> = ({
//   open, onClose, editing, onCreate, onUpdate,
// }) => {
//   const [submitting, setSubmitting] = useState(false);
//   const [imagePreviewUrl, setImagePreviewUrl] = useState('');

//   const form = useForm<HeroBannerFormValues>({
//     resolver: zodResolver(heroBannerSchema),
//     defaultValues: {
//       title: '',
//       subtitle: '',
//       image: '',
//       link: '',
//       type: 'FEATURED',
//       priority: 50,
//       isActive: true,
//       startDate: '',
//       endDate: '',
//     },
//   });

//   useEffect(() => {
//     if (open) {
//       if (editing) {
//         form.reset({
//           title:     editing.title,
//           subtitle:  editing.subtitle,
//           image:     editing.image,
//           link:      editing.link ?? '',
//           type:      editing.type,
//           priority:  editing.priority,
//           isActive:  editing.isActive,
//           startDate: editing.startDate ?? '',
//           endDate:   editing.endDate ?? '',
//         });
//         setImagePreviewUrl(editing.image);
//       } else {
//         form.reset({
//           title: '', subtitle: '', image: '', link: '',
//           type: 'FEATURED', priority: 50, isActive: true,
//           startDate: '', endDate: '',
//         });
//         setImagePreviewUrl('');
//       }
//     }
//   }, [open, editing]); // eslint-disable-line

//   const watchedImage = form.watch('image');
//   useEffect(() => {
//     const t = setTimeout(() => setImagePreviewUrl(watchedImage), 600);
//     return () => clearTimeout(t);
//   }, [watchedImage]);

//   const onSubmit = async (data: HeroBannerFormValues) => {
//     setSubmitting(true);
//     try {
//       if (editing) {
//         await onUpdate(editing.id, data);
//         toast.success('Banner updated successfully');
//       } else {
//         await onCreate(data);
//         toast.success('Banner created successfully');
//       }
//       onClose();
//     } catch (e) {
//       toast.error(e instanceof Error ? e.message : 'Operation failed');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl bg-zinc-900 border-zinc-700/80 text-white max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="text-xl font-semibold tracking-tight">
//             {editing ? 'Edit Hero Banner' : 'Create Hero Banner'}
//           </DialogTitle>
//           <DialogDescription className="text-zinc-500 text-sm">
//             {editing ? 'Update the details for this banner.' : 'Add a new hero banner to your storefront.'}
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-2">
//           {/* Image URL + Live Preview */}
//           <div>
//             <Label className="text-zinc-300 text-sm mb-1.5 block">Image URL *</Label>
//             <Input
//               {...form.register('image')}
//               placeholder="https://example.com/banner.jpg"
//               className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus:border-zinc-500"
//             />
//             <FieldError message={form.formState.errors.image?.message} />
//             <AnimatePresence>
//               {imagePreviewUrl && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: 'auto' }}
//                   exit={{ opacity: 0, height: 0 }}
//                   className="mt-3 rounded-xl overflow-hidden border border-zinc-700/50 aspect-video bg-zinc-950"
//                 >
//                   <img
//                     src={imagePreviewUrl}
//                     alt="Preview"
//                     className="w-full h-full object-cover"
//                     onError={(e) => { e.currentTarget.style.display = 'none'; }}
//                   />
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>

//           {/* Title */}
//           <div>
//             <Label className="text-zinc-300 text-sm mb-1.5 block">Title *</Label>
//             <Input
//               {...form.register('title')}
//               placeholder="Summer Festival Sale"
//               className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus:border-zinc-500"
//             />
//             <FieldError message={form.formState.errors.title?.message} />
//           </div>

//           {/* Subtitle */}
//           <div>
//             <Label className="text-zinc-300 text-sm mb-1.5 block">Subtitle *</Label>
//             <Textarea
//               {...form.register('subtitle')}
//               placeholder="Up to 70% off on premium collections"
//               className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus:border-zinc-500 min-h-[72px] resize-none"
//             />
//             <FieldError message={form.formState.errors.subtitle?.message} />
//           </div>

//           {/* Link + Type */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div>
//               <Label className="text-zinc-300 text-sm mb-1.5 block">Link URL</Label>
//               <Input
//                 {...form.register('link')}
//                 placeholder="https://yourstore.com/sale"
//                 className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-600 focus:border-zinc-500"
//               />
//               <FieldError message={form.formState.errors.link?.message} />
//             </div>
//             <div>
//               <Label className="text-zinc-300 text-sm mb-1.5 block">Banner Type *</Label>
//               <Select
//                 value={form.watch('type')}
//                 onValueChange={(v) => form.setValue('type', v as HeroType)}
//               >
//                 <SelectTrigger className="bg-zinc-950 border-zinc-700 text-white focus:border-zinc-500">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent className="bg-zinc-900 border-zinc-700">
//                   {Object.entries(TYPE_CONFIG).map(([value, cfg]) => (
//                     <SelectItem key={value} value={value} className="text-white hover:bg-zinc-800">
//                       {cfg.label}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           {/* Priority + isActive */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
//             <div>
//               <Label className="text-zinc-300 text-sm mb-1.5 block">Priority (1–100)</Label>
//               <Input
//                 type="number"
//                 min={1}
//                 max={100}
//                 {...form.register('priority', { valueAsNumber: true })}
//                 className="bg-zinc-950 border-zinc-700 text-white focus:border-zinc-500"
//               />
//               <FieldError message={form.formState.errors.priority?.message} />
//             </div>
//             <div className="flex items-center gap-3 pb-0.5">
//               <Switch
//                 checked={form.watch('isActive')}
//                 onCheckedChange={(v) => form.setValue('isActive', v)}
//               />
//               <Label className="text-zinc-300 text-sm">
//                 {form.watch('isActive') ? 'Active' : 'Inactive'}
//               </Label>
//             </div>
//           </div>

//           {/* Dates */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div>
//               <Label className="text-zinc-300 text-sm mb-1.5 block">Start Date</Label>
//               <Input
//                 type="datetime-local"
//                 {...form.register('startDate')}
//                 className="bg-zinc-950 border-zinc-700 text-white focus:border-zinc-500"
//               />
//             </div>
//             <div>
//               <Label className="text-zinc-300 text-sm mb-1.5 block">End Date</Label>
//               <Input
//                 type="datetime-local"
//                 {...form.register('endDate')}
//                 className="bg-zinc-950 border-zinc-700 text-white focus:border-zinc-500"
//               />
//               <FieldError message={form.formState.errors.endDate?.message} />
//             </div>
//           </div>

//           <DialogFooter className="pt-2">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={onClose}
//               className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
//             >
//               Cancel
//             </Button>
//             <Button
//               type="submit"
//               disabled={submitting}
//               className="bg-white text-black hover:bg-zinc-100 font-semibold min-w-[130px]"
//             >
//               {submitting
//                 ? <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Saving…</>
//                 : editing ? 'Update Banner' : 'Create Banner'}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Delete Confirm Dialog ────────────────────────────────────────────────────

// interface DeleteDialogProps {
//   open: boolean;
//   onClose: () => void;
//   onConfirm: () => Promise<void>;
//   title?: string;
// }

// const DeleteDialog: React.FC<DeleteDialogProps> = ({ open, onClose, onConfirm, title }) => {
//   const [deleting, setDeleting] = useState(false);

//   const handle = async () => {
//     setDeleting(true);
//     try {
//       await onConfirm();
//       toast.success('Banner deleted');
//     } catch {
//       toast.error('Failed to delete banner');
//     } finally {
//       setDeleting(false);
//       onClose();
//     }
//   };

//   return (
//     <AlertDialog open={open} onOpenChange={onClose}>
//       <AlertDialogContent className="bg-zinc-900 border-zinc-700 text-white">
//         <AlertDialogHeader>
//           <AlertDialogTitle>Delete banner?</AlertDialogTitle>
//           <AlertDialogDescription className="text-zinc-400">
//             <span className="font-medium text-zinc-200">&ldquo;{title}&rdquo;</span> will be
//             permanently removed. This action cannot be undone.
//           </AlertDialogDescription>
//         </AlertDialogHeader>
//         <AlertDialogFooter>
//           <AlertDialogCancel className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
//             Cancel
//           </AlertDialogCancel>
//           <AlertDialogAction
//             onClick={handle}
//             disabled={deleting}
//             className="bg-red-600 hover:bg-red-700 text-white"
//           >
//             {deleting ? <><RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Deleting…</> : 'Delete'}
//           </AlertDialogAction>
//         </AlertDialogFooter>
//       </AlertDialogContent>
//     </AlertDialog>
//   );
// };

// // ─── Stats Card ───────────────────────────────────────────────────────────────

// const StatCard = ({ label, value, accent }: { label: string; value: number; accent?: string }) => (
//   <div className="bg-zinc-900/70 border border-zinc-800/60 rounded-2xl px-5 py-4 flex flex-col gap-1">
//     <span className="text-xs text-zinc-500 font-medium uppercase tracking-widest">{label}</span>
//     <span className={`text-2xl font-bold ${accent ?? 'text-white'}`}>{value}</span>
//   </div>
// );

// // ─── Main Page ────────────────────────────────────────────────────────────────

// type StatusFilter = 'ALL' | 'ACTIVE' | 'INACTIVE';

// export default function HeroBannerManagementPage() {
//   const { banners, loading, error, refetch, create, update, remove, toggleActive } = useHeroBanners();

//   const [search, setSearch] = useState('');
//   const [typeFilter, setTypeFilter] = useState<string>('ALL');
//   const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
//   const [sortPriority, setSortPriority] = useState<'asc' | 'desc'>('asc');

//   const [modalOpen, setModalOpen] = useState(false);
//   const [editingBanner, setEditingBanner] = useState<HeroBanner | null>(null);

//   const [deleteTarget, setDeleteTarget] = useState<HeroBanner | null>(null);

//   // ── Derived ──

//   const filtered = banners
//     .filter((b) => {
//       const q = search.toLowerCase();
//       const matchSearch = !q || b.title.toLowerCase().includes(q) || b.subtitle.toLowerCase().includes(q);
//       const matchType   = typeFilter === 'ALL' || b.type === typeFilter;
//       const matchStatus =
//         statusFilter === 'ALL' ||
//         (statusFilter === 'ACTIVE'   && b.isActive) ||
//         (statusFilter === 'INACTIVE' && !b.isActive);
//       return matchSearch && matchType && matchStatus;
//     })
//     .sort((a, b) =>
//       sortPriority === 'asc' ? a.priority - b.priority : b.priority - a.priority
//     );

//   const totalActive   = banners.filter((b) => b.isActive).length;
//   const totalInactive = banners.length - totalActive;

//   // ── Handlers ──

//   const openCreate = () => { setEditingBanner(null); setModalOpen(true); };
//   const openEdit   = (b: HeroBanner) => { setEditingBanner(b); setModalOpen(true); };
//   const closeModal = () => { setModalOpen(false); setEditingBanner(null); };

//   const handleCreate = async (data: HeroBannerFormValues) => { await create(data); };
//   const handleUpdate = async (id: string, data: HeroBannerFormValues) => { await update(id, data); };
//   const handleDelete = async () => {
//     if (deleteTarget) await remove(deleteTarget.id);
//   };

//   // ── Render ──

//   return (
//     <div className="min-h-screen bg-zinc-950 text-white">
//       <div className="max-w-screen-2xl mx-auto px-6 py-8 space-y-8">

//         {/* ── Header ── */}
//         <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
//           <div className="space-y-1">
//             <div className="flex items-center gap-2.5 text-zinc-500 text-sm mb-2">
//               <LayoutDashboard className="w-4 h-4" />
//               <span>Dashboard</span>
//               <span>/</span>
//               <span className="text-zinc-300">Hero Banners</span>
//             </div>
//             <h1 className="text-3xl font-bold tracking-tight text-white">
//               Hero Banner Management
//             </h1>
//             <p className="text-zinc-400 text-sm">
//               Manage storefront hero banners with scheduling and priority control.
//             </p>
//           </div>

//           <Button
//             onClick={openCreate}
//             className="bg-white text-black hover:bg-zinc-100 font-semibold shrink-0 rounded-xl px-5 h-10"
//           >
//             <Plus className="w-4 h-4 mr-2" />
//             New Banner
//           </Button>
//         </div>

//         {/* ── Stats ── */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//           <StatCard label="Total"    value={banners.length} />
//           <StatCard label="Active"   value={totalActive}   accent="text-emerald-400" />
//           <StatCard label="Inactive" value={totalInactive} accent="text-zinc-400" />
//           <StatCard label="Showing"  value={filtered.length} />
//         </div>

//         {/* ── Filters ── */}
//         <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
//           {/* Search */}
//           <div className="relative flex-1 max-w-xs">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
//             <Input
//               placeholder="Search banners…"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-9 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-600 rounded-xl h-10"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch('')}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
//               >
//                 <X className="w-3.5 h-3.5" />
//               </button>
//             )}
//           </div>

//           {/* Type */}
//           <Select value={typeFilter} onValueChange={setTypeFilter}>
//             <SelectTrigger className="w-full sm:w-44 bg-zinc-900 border-zinc-800 text-white rounded-xl h-10">
//               <SlidersHorizontal className="w-4 h-4 mr-2 text-zinc-500" />
//               <SelectValue placeholder="All Types" />
//             </SelectTrigger>
//             <SelectContent className="bg-zinc-900 border-zinc-800">
//               <SelectItem value="ALL" className="text-white">All Types</SelectItem>
//               {Object.entries(TYPE_CONFIG).map(([v, cfg]) => (
//                 <SelectItem key={v} value={v} className="text-white">{cfg.label}</SelectItem>
//               ))}
//             </SelectContent>
//           </Select>

//           {/* Status */}
//           <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
//             <SelectTrigger className="w-full sm:w-40 bg-zinc-900 border-zinc-800 text-white rounded-xl h-10">
//               <SelectValue />
//             </SelectTrigger>
//             <SelectContent className="bg-zinc-900 border-zinc-800">
//               <SelectItem value="ALL"      className="text-white">All Status</SelectItem>
//               <SelectItem value="ACTIVE"   className="text-white">Active</SelectItem>
//               <SelectItem value="INACTIVE" className="text-white">Inactive</SelectItem>
//             </SelectContent>
//           </Select>

//           {/* Sort */}
//           <Button
//             variant="outline"
//             onClick={() => setSortPriority((p) => (p === 'asc' ? 'desc' : 'asc'))}
//             className="border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white rounded-xl h-10 gap-2"
//           >
//             <ArrowUpDown className="w-4 h-4" />
//             Priority {sortPriority === 'asc' ? '↑' : '↓'}
//           </Button>

//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={refetch}
//             className="text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl h-10 w-10 shrink-0"
//             title="Refresh"
//           >
//             <RefreshCw className="w-4 h-4" />
//           </Button>
//         </div>

//         {/* ── Table ── */}
//         <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl rounded-2xl overflow-hidden">
//           <CardContent className="p-0">
//             {error ? (
//               <div className="py-20 text-center">
//                 <p className="text-red-400 font-medium">{error}</p>
//                 <Button onClick={refetch} variant="outline" className="mt-4 border-zinc-700 text-zinc-300 hover:bg-zinc-800">
//                   Retry
//                 </Button>
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[900px]">
//                   <thead>
//                     <tr className="border-b border-zinc-800/80">
//                       {['Preview', 'Content', 'Type', 'Priority', 'Schedule', 'Status', 'Created', 'Actions'].map((h) => (
//                         <th
//                           key={h}
//                           className="px-5 py-3.5 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider"
//                         >
//                           {h}
//                         </th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-zinc-800/50">
//                     {loading
//                       ? [...Array(5)].map((_, i) => <SkeletonRow key={i} />)
//                       : filtered.length === 0
//                       ? (
//                         <tr>
//                           <td colSpan={8}>
//                             <div className="py-20 flex flex-col items-center gap-4 text-center">
//                               <div className="w-16 h-16 bg-zinc-800/80 rounded-2xl flex items-center justify-center">
//                                 <ImageIcon className="w-8 h-8 text-zinc-600" />
//                               </div>
//                               <div>
//                                 <p className="text-zinc-300 font-semibold text-lg">No banners found</p>
//                                 <p className="text-zinc-500 text-sm mt-1">
//                                   {search || typeFilter !== 'ALL' || statusFilter !== 'ALL'
//                                     ? 'Try adjusting your filters.'
//                                     : 'Create your first hero banner to get started.'}
//                                 </p>
//                               </div>
//                               <Button onClick={openCreate} className="bg-white text-black hover:bg-zinc-100 font-semibold rounded-xl">
//                                 <Plus className="w-4 h-4 mr-2" />
//                                 Create Banner
//                               </Button>
//                             </div>
//                           </td>
//                         </tr>
//                       )
//                       : (
//                         <AnimatePresence initial={false}>
//                           {filtered.map((banner) => (
//                             <motion.tr
//                               key={banner.id}
//                               layout
//                               initial={{ opacity: 0, y: 8 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               exit={{ opacity: 0 }}
//                               transition={{ duration: 0.18 }}
//                               className="group hover:bg-zinc-800/30 transition-colors duration-150"
//                             >
//                               {/* Preview */}
//                               <td className="px-5 py-4">
//                                 <ImagePreview src={banner.image} alt={banner.title} />
//                               </td>

//                               {/* Content */}
//                               <td className="px-5 py-4 max-w-[200px]">
//                                 <p className="font-semibold text-white text-sm truncate">{banner.title}</p>
//                                 <p className="text-zinc-500 text-xs truncate mt-0.5">{banner.subtitle}</p>
//                                 {banner.link && (
                                  
//                                    <a  href={banner.link}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="inline-flex items-center gap-1 text-blue-400 text-xs hover:underline mt-0.5"
//                                   >
//                                     <Link2 className="w-3 h-3" />
//                                     Link
//                                   </a>
//                                 )}
//                               </td>

//                               {/* Type */}
//                               <td className="px-5 py-4">
//                                 <TypeBadge type={banner.type} />
//                               </td>

//                               {/* Priority */}
//                               <td className="px-5 py-4">
//                                 <span className="font-mono text-amber-400 font-semibold text-sm">
//                                   {banner.priority}
//                                 </span>
//                               </td>

//                               {/* Schedule */}
//                               <td className="px-5 py-4 text-xs text-zinc-400">
//                                 {banner.startDate || banner.endDate ? (
//                                   <div className="flex flex-col gap-0.5">
//                                     <span className="flex items-center gap-1">
//                                       <CalendarRange className="w-3 h-3 text-zinc-600" />
//                                       {banner.startDate
//                                         ? format(parseISO(banner.startDate), 'dd MMM yy')
//                                         : '—'}
//                                     </span>
//                                     <span className="text-zinc-600 pl-4">
//                                       → {banner.endDate
//                                         ? format(parseISO(banner.endDate), 'dd MMM yy')
//                                         : '—'}
//                                     </span>
//                                   </div>
//                                 ) : (
//                                   <span className="text-zinc-700">No schedule</span>
//                                 )}
//                               </td>

//                               {/* Status */}
//                               <td className="px-5 py-4">
//                                 <div className="flex flex-col gap-2">
//                                   <StatusIndicator active={banner.isActive} />
//                                   <Switch
//                                     checked={banner.isActive}
//                                     onCheckedChange={() => toggleActive(banner.id, banner.isActive)}
//                                   />
//                                 </div>
//                               </td>

//                               {/* Created */}
//                               <td className="px-5 py-4 text-xs text-zinc-500">
//                                 {format(parseISO(banner.createdAt), 'dd MMM yyyy')}
//                               </td>

//                               {/* Actions */}
//                               <td className="px-5 py-4">
//                                 <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                                   <Button
//                                     variant="ghost"
//                                     size="sm"
//                                     onClick={() => openEdit(banner)}
//                                     className="h-8 w-8 p-0 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded-lg"
//                                     title="Edit"
//                                   >
//                                     <Edit2 className="w-3.5 h-3.5" />
//                                   </Button>
//                                   <Button
//                                     variant="ghost"
//                                     size="sm"
//                                     onClick={() => setDeleteTarget(banner)}
//                                     className="h-8 w-8 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg"
//                                     title="Delete"
//                                   >
//                                     <Trash2 className="w-3.5 h-3.5" />
//                                   </Button>
//                                 </div>
//                               </td>
//                             </motion.tr>
//                           ))}
//                         </AnimatePresence>
//                       )}
//                   </tbody>
//                 </table>
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* ── Footer ── */}
//         <div className="flex justify-between text-xs text-zinc-600 px-1">
//           <span>
//             Showing {filtered.length} of {banners.length} banner{banners.length !== 1 ? 's' : ''} · sorted by priority {sortPriority === 'asc' ? 'ascending' : 'descending'}
//           </span>
//           <span>Updated {new Date().toLocaleTimeString()}</span>
//         </div>
//       </div>

//       {/* ── Modals ── */}
//       <BannerFormModal
//         open={modalOpen}
//         onClose={closeModal}
//         editing={editingBanner}
//         onCreate={handleCreate}
//         onUpdate={handleUpdate}
//       />

//       <DeleteDialog
//         open={!!deleteTarget}
//         onClose={() => setDeleteTarget(null)}
//         onConfirm={handleDelete}
//         title={deleteTarget?.title}
//       />
//     </div>
//   );
// }         


"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Search, RefreshCw, Trash2, Pencil, Eye, EyeOff,
  Image as ImageIcon, X, AlertTriangle, LayoutGrid,
  CalendarRange, Tag, TrendingUp, Activity, ChevronUp,
  ChevronDown, Upload, Save, Loader2, Power,
  CheckCircle2, ZapIcon, ShoppingBag, Star, Megaphone,
} from "lucide-react";
import type { HeroBanner, BannerType, HeroBannerStats } from "@/types/hero.types";

// ─── Constants ────────────────────────────────────────────────────────────────

// const BANNER_TYPES: { value: BannerType; label: string; color: string }[] = [
//   { value: "DEAL",        label: "Deal",        color: "bg-amber-500/15 text-amber-400 border-amber-500/30"   },
//   { value: "FESTIVAL",    label: "Festival",    color: "bg-purple-500/15 text-purple-400 border-purple-500/30"},
//   { value: "NEW_ARRIVAL", label: "New Arrival", color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"},
//   { value: "SALE",        label: "Sale",        color: "bg-red-500/15 text-red-400 border-red-500/30"        },
//   { value: "BRAND",       label: "Brand",       color: "bg-blue-500/15 text-blue-400 border-blue-500/30"     },
// ];

// const TYPE_ICONS: Record<BannerType, React.ElementType> = {
//   DEAL:        ZapIcon,
//   FESTIVAL:    Star,
//   NEW_ARRIVAL: ShoppingBag,
//   SALE:        Tag,
//   BRAND:       Megaphone,
// };
const BANNER_TYPES: { value: BannerType; label: string; color: string }[] = [
  { value: "DEAL",        label: "Deal",        color: "bg-amber-500/15 text-amber-400 border-amber-500/30"   },
  { value: "FESTIVAL",    label: "Festival",    color: "bg-purple-500/15 text-purple-400 border-purple-500/30"},
  { value: "NEW_ARRIVAL", label: "New Arrival", color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"},
  { value: "SALE",        label: "Sale",        color: "bg-red-500/15 text-red-400 border-red-500/30"        },
  { value: "BRAND",       label: "Brand",       color: "bg-blue-500/15 text-blue-400 border-blue-500/30"     },
  { value: "TRENDING",    label: "Trending",    color: "bg-rose-500/15 text-rose-400 border-rose-500/30"     },
];

const TYPE_ICONS: Record<string, React.ElementType> = {
  DEAL:        ZapIcon,
  FESTIVAL:    Star,
  NEW_ARRIVAL: ShoppingBag,
  SALE:        Tag,
  BRAND:       Megaphone,
  TRENDING:    TrendingUp,   // already imported!
};
const EMPTY_FORM = {
  title:     "",
  subtitle:  "",
  image:     "",
  link:      "",
  type:      "DEAL" as BannerType,
  priority:  0,
  isActive:  true,
  startDate: "",
  endDate:   "",
};

type FormData = typeof EMPTY_FORM;

// ─── API Response Types ───────────────────────────────────────────────────────

interface GetAdminResponse {
  success: boolean;
  banners: HeroBanner[];
  stats:   HeroBannerStats;
  message?: string;
}

interface MutationResponse {
  success:  boolean;
  banner?:  HeroBanner;
  message?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso?: string | null) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit", month: "short", year: "numeric",
  });
}

function getTypeStyle(type: BannerType) {
  return BANNER_TYPES.find((t) => t.value === type)?.color ?? "";
}

// ─── Toast ────────────────────────────────────────────────────────────────────

interface Toast { id: number; message: string; type: "success" | "error"; }

function ToastContainer({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{   opacity: 0, y: 16, scale: 0.95  }}
            onClick={() => dismiss(t.id)}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium shadow-2xl cursor-pointer ${
              t.type === "success"
                ? "bg-zinc-900 border-emerald-600/50 text-emerald-400"
                : "bg-zinc-900 border-red-600/50 text-red-400"
            }`}
          >
            {t.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── Stats Card ───────────────────────────────────────────────────────────────

function StatsCard({ label, value, icon: Icon, color }: {
  label: string; value: number; icon: React.ElementType; color: string;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 hover:border-zinc-700 transition-colors">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-black text-zinc-100">{value}</p>
        <p className="text-xs text-zinc-500 font-medium mt-0.5">{label}</p>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function TableSkeleton() {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
      <div className="border-b border-zinc-800 px-4 py-3 flex gap-6">
        {[60, 140, 100, 80, 80, 100, 60, 80].map((w, i) => (
          <div key={i} className="h-2.5 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
        ))}
      </div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="border-b border-zinc-800/50 last:border-0 px-4 py-4 flex items-center gap-5">
          <div className="w-20 h-12 rounded-lg bg-zinc-800 animate-pulse shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-3 bg-zinc-800 rounded animate-pulse w-40" />
            <div className="h-2.5 bg-zinc-800 rounded animate-pulse w-28" />
          </div>
          {[60, 70, 60, 90, 60].map((w, j) => (
            <div key={j} className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: w }} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Banner Form Modal ────────────────────────────────────────────────────────

const inputCls = "w-full bg-zinc-800/70 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/10 transition-all";
const labelCls = "block text-[10px] text-zinc-500 mb-1.5 uppercase tracking-widest font-semibold";

function BannerFormModal({ open, onClose, onSuccess, editBanner }: {
  open: boolean; onClose: () => void;
  onSuccess: (banner: HeroBanner) => void;
  editBanner: HeroBanner | null;
}) {
  const [form,      setForm]      = useState<FormData>(EMPTY_FORM);
  const [isPending, startTransition] = useTransition();
  const [imgErr,    setImgErr]    = useState(false);
  const [errors,    setErrors]    = useState<Partial<Record<keyof FormData, string>>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    if (editBanner) {
      setForm({
        title:     editBanner.title,
        subtitle:  editBanner.subtitle ?? "",
        image:     editBanner.image,
        link:      editBanner.link ?? "",
        type:      editBanner.type,
        priority:  editBanner.priority,
        isActive:  editBanner.isActive,
        startDate: editBanner.startDate ? editBanner.startDate.slice(0, 16) : "",
        endDate:   editBanner.endDate   ? editBanner.endDate.slice(0, 16)   : "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setImgErr(false);
  }, [editBanner, open]);

  const set = (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }));

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!form.title.trim())        errs.title = "Title is required";
    if (form.title.length < 2)     errs.title = "Title must be at least 2 characters";
    if (!form.image.trim())        errs.image = "Image URL is required";
    if (form.startDate && form.endDate && new Date(form.endDate) <= new Date(form.startDate))
      errs.endDate = "End date must be after start date";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setForm((p) => ({ ...p, image: ev.target?.result as string }));
      setImgErr(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!validate()) return;
    startTransition(async () => {
      try {
        const payload = {
          ...form,
          priority:  Number(form.priority),
          startDate: form.startDate || null,
          endDate:   form.endDate   || null,
          subtitle:  form.subtitle  || undefined,
          link:      form.link      || undefined,
        };

        const { data } = editBanner
          ? await axios.put<MutationResponse>(`/api/admin/hero/${editBanner.id}`, payload)
          : await axios.post<MutationResponse>("/api/admin/hero", payload);

        if (data.success && data.banner) {
          onSuccess(data.banner);
          onClose();
        }
      } catch (err: unknown) {
        const msg = axios.isAxiosError(err)
          ? (err.response?.data?.message ?? "Failed to save")
          : "Failed to save";
        setErrors({ title: msg });
      }
    });
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{   opacity: 0, scale: 0.95, y: 20  }}
        className="relative w-full max-w-2xl mx-4 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-amber-400" />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-500/15 border border-amber-500/30 rounded-xl flex items-center justify-center">
                <ImageIcon className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h2 className="text-base font-black text-zinc-100">
                  {editBanner ? "Edit Banner" : "New Hero Banner"}
                </h2>
                <p className="text-xs text-zinc-500">
                  {editBanner ? "Update banner details" : "Create a new homepage banner"}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-zinc-800 text-zinc-500 hover:text-zinc-200 transition-all">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto pr-1">

            {/* Image preview */}
            {form.image && (
              <div className="md:col-span-2 relative h-40 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 group">
                {!imgErr ? (
                  <img
                    src={form.image}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={() => setImgErr(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600">
                    <ImageIcon className="w-10 h-10" />
                  </div>
                )}
                {/* Overlay with replace/remove */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900/80 border border-zinc-600 text-zinc-200 text-xs rounded-lg"
                  >
                    <Upload className="w-3.5 h-3.5" /> Replace
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, image: "" }))}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/80 border border-red-700/60 text-red-400 text-xs rounded-lg"
                  >
                    <X className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            )}

            {/* Image upload / URL */}
            <div className="md:col-span-2">
              <label className={labelCls}>Banner Image *</label>
              {!form.image && (
                <div
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-28 border-2 border-dashed border-zinc-700 hover:border-amber-500/50 rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all bg-zinc-800/40 hover:bg-zinc-800/60 mb-2"
                >
                  <Upload className="w-5 h-5 text-zinc-600" />
                  <p className="text-xs text-zinc-500">Click to upload</p>
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              <input
                value={form.image}
                onChange={(e) => { set("image")(e); setImgErr(false); }}
                placeholder="Or paste image URL…"
                className={inputCls}
              />
              {errors.image && <p className="text-xs text-red-400 mt-1">{errors.image}</p>}
            </div>

            {/* Title */}
            <div className="md:col-span-2">
              <label className={labelCls}>Title *</label>
              <input value={form.title} onChange={set("title")} placeholder="e.g. Summer Sale — Up to 70% Off" className={inputCls} />
              {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
            </div>

            {/* Subtitle */}
            <div className="md:col-span-2">
              <label className={labelCls}>Subtitle</label>
              <input value={form.subtitle} onChange={set("subtitle")} placeholder="Optional tagline…" className={inputCls} />
            </div>

            {/* Link */}
            <div>
              <label className={labelCls}>CTA Link</label>
              <input value={form.link} onChange={set("link")} placeholder="https://…" className={inputCls} />
            </div>

            {/* Priority */}
            <div>
              <label className={labelCls}>Priority (0–100)</label>
              <input
                type="number"
                min={0} max={100}
                value={form.priority}
                onChange={set("priority")}
                className={inputCls}
              />
            </div>

            {/* Type */}
            <div>
              <label className={labelCls}>Banner Type</label>
              <select value={form.type} onChange={set("type")} className={`${inputCls} bg-zinc-800`}>
                {BANNER_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div>
              <label className={labelCls}>Status</label>
              <div className="flex items-center gap-3 h-[42px]">
                <button
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, isActive: !p.isActive }))}
                  className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
                    form.isActive ? "bg-amber-500" : "bg-zinc-700"
                  }`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
                    form.isActive ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
                <span className={`text-sm font-semibold ${form.isActive ? "text-amber-400" : "text-zinc-500"}`}>
                  {form.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            {/* Schedule */}
            <div>
              <label className={labelCls}>Start Date (Optional)</label>
              <input
                type="datetime-local"
                value={form.startDate}
                onChange={set("startDate")}
                className={`${inputCls} [color-scheme:dark]`}
              />
            </div>
            <div>
              <label className={labelCls}>End Date (Optional)</label>
              <input
                type="datetime-local"
                value={form.endDate}
                onChange={set("endDate")}
                className={`${inputCls} [color-scheme:dark]`}
              />
              {errors.endDate && <p className="text-xs text-red-400 mt-1">{errors.endDate}</p>}
            </div>
          </div>

          {/* Footer */}
          <div className="flex gap-3 mt-6 pt-5 border-t border-zinc-800">
            <button
              onClick={onClose}
              disabled={isPending}
              className="flex-1 border border-zinc-700 hover:border-zinc-600 text-zinc-300 py-2.5 rounded-xl text-sm font-semibold transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isPending}
              className="flex-1 flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-900 font-black py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20"
            >
              {isPending ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
              ) : (
                <><Save className="w-4 h-4" /> {editBanner ? "Update Banner" : "Create Banner"}</>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Delete Modal ─────────────────────────────────────────────────────────────

function DeleteModal({ banner, onClose, onConfirm, isPending }: {
  banner: HeroBanner | null; onClose: () => void;
  onConfirm: () => void; isPending: boolean;
}) {
  const [confirmed, setConfirmed] = useState(false);
  if (!banner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm mx-4 bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 bg-gradient-to-r from-red-600 to-red-500" />
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-500/15 border border-red-500/30 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h2 className="text-base font-black text-zinc-100">Delete Banner</h2>
          </div>

          {/* Preview */}
          <div className="flex items-center gap-3 p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl mb-4">
            <div className="w-16 h-10 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-zinc-100 text-sm truncate">{banner.title}</p>
              <p className="text-xs text-zinc-500">{banner.type} · Priority {banner.priority}</p>
            </div>
          </div>

          <p className="text-sm text-zinc-400 mb-5 leading-relaxed">
            This will <span className="text-zinc-200 font-semibold">permanently remove</span> the banner from the homepage. This action cannot be undone.
          </p>

          <label className="flex items-center gap-2.5 cursor-pointer mb-5">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="w-4 h-4 rounded border-zinc-600 bg-zinc-800 accent-amber-500"
            />
            <span className="text-xs text-zinc-500">I understand this is permanent</span>
          </label>

          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 border border-zinc-700 hover:border-zinc-600 text-zinc-300 py-2.5 rounded-xl text-sm font-semibold transition-all">
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={!confirmed || isPending}
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 disabled:opacity-40 text-white py-2.5 rounded-xl text-sm font-bold transition-all"
            >
              {isPending
                ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Deleting…</>
                : <><Trash2 className="w-3.5 h-3.5" /> Delete Banner</>
              }
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// function BannerRow({
//   banner,
//   onEdit,
//   onDelete,
//   onToggle,
//   toggling,
// }: {
//   banner: HeroBanner;
//   onEdit: (b: HeroBanner) => void;
//   onDelete: (b: HeroBanner) => void;
//   onToggle: (b: HeroBanner) => void;
//   toggling: boolean;
// }) {

//   console.log("Banner Type:", banner.type);

//   const [imgErr, setImgErr] = useState(false);

//   const TypeIcon =
//     TYPE_ICONS[banner.type as BannerType] || Tag;

//   return (
//     <tr>
//       <td>
//         <span>
//           <TypeIcon className="w-3 h-3" />
//           {banner.type}
//         </span>
//       </td>
//     </tr>
//   );
// }
function BannerRow({ banner, onEdit, onDelete, onToggle, toggling }: {
  banner: HeroBanner;
  onEdit: (b: HeroBanner) => void;
  onDelete: (b: HeroBanner) => void;
  onToggle: (b: HeroBanner) => void;
  toggling: boolean;
}) {
  const [imgErr, setImgErr] = useState(false);
  const TypeIcon = TYPE_ICONS[banner.type] ?? Tag;
  const typeStyle = getTypeStyle(banner.type as BannerType);

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors"
    >
      {/* Preview */}
      <td className="px-4 py-3">
        <div className="w-20 h-12 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
          {!imgErr ? (
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
              onError={() => setImgErr(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-600">
              <ImageIcon className="w-5 h-5" />
            </div>
          )}
        </div>
      </td>

      {/* Title */}
      <td className="px-4 py-3 max-w-[200px]">
        <p className="font-semibold text-zinc-100 text-sm truncate">{banner.title}</p>
        {banner.subtitle && (
          <p className="text-xs text-zinc-500 truncate mt-0.5">{banner.subtitle}</p>
        )}
      </td>

      {/* Type */}
      <td className="px-4 py-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${typeStyle}`}>
          <TypeIcon className="w-3 h-3" />
          {banner.type.replace("_", " ")}
        </span>
      </td>

      {/* Priority */}
      <td className="px-4 py-3">
        <span className="mono text-sm text-zinc-300 font-medium">{banner.priority}</span>
      </td>

      {/* Schedule */}
      <td className="px-4 py-3 text-xs text-zinc-500 whitespace-nowrap">
        {banner.startDate || banner.endDate ? (
          <div className="flex flex-col gap-0.5">
            {banner.startDate && <span>From {formatDate(banner.startDate)}</span>}
            {banner.endDate   && <span>To {formatDate(banner.endDate)}</span>}
          </div>
        ) : (
          <span className="text-zinc-700">Always</span>
        )}
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <button
          onClick={() => onToggle(banner)}
          disabled={toggling}
          className={`relative w-10 h-5 rounded-full transition-all duration-300 disabled:opacity-50 ${
            banner.isActive ? "bg-amber-500" : "bg-zinc-700"
          }`}
        >
          <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${
            banner.isActive ? "translate-x-5" : "translate-x-0"
          }`} />
        </button>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onEdit(banner)}
            className="p-1.5 rounded-lg hover:bg-zinc-700 text-zinc-500 hover:text-zinc-200 transition-all"
            title="Edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete(banner)}
            className="p-1.5 rounded-lg hover:bg-red-950/60 text-zinc-500 hover:text-red-400 transition-all"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>
    </motion.tr>
  );
}
// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function HeroBannersPage() {
  const [banners,     setBanners]     = useState<HeroBanner[]>([]);
  const [stats,       setStats]       = useState<HeroBannerStats>({ total: 0, active: 0, inactive: 0, scheduled: 0 });
  const [loading,     setLoading]     = useState(true);
  const [search,      setSearch]      = useState("");
  const [typeFilter,  setTypeFilter]  = useState<BannerType | "ALL">("ALL");
  const [statusFilter,setStatusFilter]= useState<"ALL" | "ACTIVE" | "INACTIVE">("ALL");
  const [sortBy,      setSortBy]      = useState<"priority" | "createdAt">("priority");
  const [sortDir,     setSortDir]     = useState<"asc" | "desc">("desc");

  // Modals
  const [formOpen,    setFormOpen]    = useState(false);
  const [editTarget,  setEditTarget]  = useState<HeroBanner | null>(null);
  const [deleteTarget,setDeleteTarget]= useState<HeroBanner | null>(null);

  // Busy states
  const [isDeleting,  startDeleting]  = useTransition();
  const [toggling,    setToggling]    = useState<Record<string, boolean>>({});

  // Toasts
  const [toasts,      setToasts]      = useState<Toast[]>([]);
  const pushToast = useCallback((message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  // ── Load ──────────────────────────────────────────────────────────────────

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get<GetAdminResponse>("/api/admin/hero");
      if (data.success) {
        setBanners(data.banners ?? []);
        setStats(data.stats ?? { total: 0, active: 0, inactive: 0, scheduled: 0 });
      }
    } catch {
      pushToast("Failed to load banners", "error");
    } finally {
      setLoading(false);
    }
  }, [pushToast]);

  useEffect(() => { load(); }, [load]);

  // ── Derived filtered list ──────────────────────────────────────────────────

  const filtered = banners
    .filter((b) => {
      const q = search.toLowerCase();
      if (q && !b.title.toLowerCase().includes(q) && !(b.subtitle ?? "").toLowerCase().includes(q)) return false;
      if (typeFilter !== "ALL"   && b.type !== typeFilter)       return false;
      if (statusFilter === "ACTIVE"   && !b.isActive)            return false;
      if (statusFilter === "INACTIVE" &&  b.isActive)            return false;
      return true;
    })
    .sort((a, b) => {
      const mult = sortDir === "asc" ? 1 : -1;
      if (sortBy === "priority")  return mult * (a.priority - b.priority);
      return mult * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    });

  // ── Delete ────────────────────────────────────────────────────────────────

  const handleDelete = () => {
    if (!deleteTarget) return;
    startDeleting(async () => {
      try {
        const { data } = await axios.delete<MutationResponse>(`/api/admin/hero/${deleteTarget.id}`);
        if (data.success) {
          setBanners((p) => p.filter((b) => b.id !== deleteTarget.id));
          setStats((s) => ({
            ...s,
            total:    s.total    - 1,
            active:   deleteTarget.isActive ? s.active   - 1 : s.active,
            inactive: deleteTarget.isActive ? s.inactive : s.inactive - 1,
          }));
          pushToast("Banner deleted successfully", "success");
          setDeleteTarget(null);
        }
      } catch (err: unknown) {
        pushToast(axios.isAxiosError(err) ? (err.response?.data?.message ?? "Failed to delete") : "Failed to delete", "error");
      }
    });
  };

  // ── Toggle active ─────────────────────────────────────────────────────────

  const handleToggle = async (banner: HeroBanner) => {
    setToggling((p) => ({ ...p, [banner.id]: true }));
    const newState = !banner.isActive;
    // Optimistic
    setBanners((p) => p.map((b) => b.id === banner.id ? { ...b, isActive: newState } : b));
    setStats((s) => ({
      ...s,
      active:   newState ? s.active + 1 : s.active - 1,
      inactive: newState ? s.inactive - 1 : s.inactive + 1,
    }));
    try {
      await axios.patch(`/api/admin/hero/${banner.id}`, { isActive: newState });
      pushToast(`Banner ${newState ? "activated" : "deactivated"}`, "success");
    } catch {
      // Revert
      setBanners((p) => p.map((b) => b.id === banner.id ? { ...b, isActive: !newState } : b));
      pushToast("Failed to update status", "error");
    } finally {
      setToggling((p) => ({ ...p, [banner.id]: false }));
    }
  };

  // ── Form success ──────────────────────────────────────────────────────────

  const handleFormSuccess = (banner: HeroBanner) => {
    if (editTarget) {
      setBanners((p) => p.map((b) => b.id === banner.id ? banner : b));
      pushToast("Banner updated successfully", "success");
    } else {
      setBanners((p) => [banner, ...p]);
      setStats((s) => ({
        ...s,
        total:  s.total  + 1,
        active: banner.isActive ? s.active + 1 : s.active,
        inactive: banner.isActive ? s.inactive : s.inactive + 1,
      }));
      pushToast("Banner created successfully", "success");
    }
    setEditTarget(null);
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        .hero-page { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div className="hero-page min-h-screen bg-zinc-950 text-zinc-100">

        {/* ── Sticky Header ───────────────────────────────────────────── */}
        <div className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
          <div className="px-6 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-500/15 border border-amber-500/30 rounded-xl flex items-center justify-center">
                <ImageIcon className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <h1 className="text-lg font-black text-zinc-100 leading-none">Hero Banners</h1>
                <p className="text-xs text-zinc-500 mt-0.5">Manage homepage banner slider</p>
              </div>
              <span className="mono text-[11px] text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-md px-2 py-0.5 ml-2">
                {loading ? "…" : `${stats.total}/10`}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={load}
                disabled={loading}
                className="p-2.5 rounded-xl hover:bg-zinc-800 border border-zinc-800 text-zinc-500 hover:text-zinc-300 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={() => { setEditTarget(null); setFormOpen(true); }}
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-bold px-4 py-2.5 rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4" /> New Banner
              </button>
            </div>
          </div>
        </div>

        <div className="px-6 py-6 max-w-[1400px] mx-auto space-y-6">

          {/* ── Stats ───────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatsCard label="Total Banners"    value={stats.total}     icon={LayoutGrid}   color="bg-zinc-800 border border-zinc-700 text-zinc-400" />
            <StatsCard label="Active Banners"   value={stats.active}    icon={Activity}     color="bg-emerald-500/15 border border-emerald-500/20 text-emerald-400" />
            <StatsCard label="Inactive Banners" value={stats.inactive}  icon={EyeOff}       color="bg-zinc-700/50 border border-zinc-700 text-zinc-500" />
            <StatsCard label="Scheduled"        value={stats.scheduled} icon={CalendarRange} color="bg-blue-500/15 border border-blue-500/20 text-blue-400" />
          </div>

          {/* ── Filters ─────────────────────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search banners…"
                className="w-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 focus:border-zinc-600 focus:outline-none rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                  <X className="w-3.5 h-3.5 text-zinc-500 hover:text-zinc-300" />
                </button>
              )}
            </div>

            {/* Type filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-zinc-600 [color-scheme:dark]"
            >
              <option value="ALL">All Types</option>
              {BANNER_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-zinc-600 [color-scheme:dark]"
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>

            {/* Sort */}
            <div className="flex items-center gap-1 ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-zinc-600 [color-scheme:dark]"
              >
                <option value="priority">Sort: Priority</option>
                <option value="createdAt">Sort: Date</option>
              </select>
              <button
                onClick={() => setSortDir((d) => d === "asc" ? "desc" : "asc")}
                className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-all"
              >
                {sortDir === "desc"
                  ? <ChevronDown className="w-4 h-4" />
                  : <ChevronUp   className="w-4 h-4" />
                }
              </button>
            </div>
          </div>

          {/* ── Table ───────────────────────────────────────────────── */}
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl overflow-hidden">
              {/* Result count */}
              {search || typeFilter !== "ALL" || statusFilter !== "ALL" ? (
                <div className="px-4 py-2.5 border-b border-zinc-800/50">
                  <p className="text-xs text-zinc-500 mono">
                    {filtered.length} result{filtered.length !== 1 ? "s" : ""}
                    {search && <span> for "<span className="text-zinc-300">{search}</span>"</span>}
                  </p>
                </div>
              ) : null}

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-800/80">
                      {["Preview", "Title", "Type", "Priority", "Schedule", "Status", "Actions"].map((h) => (
                        <th key={h} className="text-left px-4 py-3 text-[10px] uppercase tracking-widest text-zinc-600 font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-4 py-16 text-center">
                          <div className="flex flex-col items-center gap-3 text-zinc-600">
                            <ImageIcon className="w-10 h-10 opacity-30" />
                            <p className="text-sm font-medium">
                              {search || typeFilter !== "ALL" || statusFilter !== "ALL"
                                ? "No banners match your filters"
                                : "No banners yet — create your first one"}
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      <AnimatePresence mode="popLayout">
                        {filtered.map((banner) => (
                          <BannerRow
                            key={banner.id}
                            banner={banner}
                            onEdit={(b) => { setEditTarget(b); setFormOpen(true); }}
                            onDelete={setDeleteTarget}
                            onToggle={handleToggle}
                            toggling={!!toggling[banner.id]}
                          />
                        ))}
                      </AnimatePresence>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Footer info */}
          {!loading && stats.total > 0 && (
            <div className="flex items-center gap-5 mono text-[11px] text-zinc-600 pt-1">
              <span>
                Max 10 banners · <span className="text-zinc-400">{10 - stats.total} slots remaining</span>
              </span>
              <span className="text-zinc-700">·</span>
              <span>
                Active banners are shown in homepage slider
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Form Modal ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {formOpen && (
          <BannerFormModal
            open={formOpen}
            onClose={() => { setFormOpen(false); setEditTarget(null); }}
            onSuccess={handleFormSuccess}
            editBanner={editTarget}
          />
        )}
      </AnimatePresence>

      {/* ── Delete Modal ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {deleteTarget && (
          <DeleteModal
            banner={deleteTarget}
            onClose={() => setDeleteTarget(null)}
            onConfirm={handleDelete}
            isPending={isDeleting}
          />
        )}
      </AnimatePresence>

      <ToastContainer toasts={toasts} dismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </>
  );
}