// // // // // app/admin/orders/page.tsx
// // // // "use client";

// // // // import { useState, useEffect, useMemo } from "react";
// // // // import { 
// // // //   Search, Filter, RefreshCw, Eye, CheckCircle, Truck, XCircle, 
// // // //   ChevronDown, ArrowUpDown, Calendar, DollarSign, ShoppingBag, Clock
// // // // } from "lucide-react";
// // // // import { motion, AnimatePresence } from "framer-motion";
// // // // import { toast } from "sonner";

// // // // // Shadcn UI Imports (તમારા પાથ મુજબ બદલી શકો)
// // // // import { Badge } from "@/components/ui/badge";
// // // // import { Button } from "@/components/ui/button";
// // // // import { Input } from "@/components/ui/Input";
// // // // import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
// // // // import { 
// // // //   DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
// // // //   DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator 
// // // // } from "@/components/ui/dropdown-menu";

// // // // import { Order, OrderStatus, PaymentStatus, OrderStats } from "@/types/ordertypes";


// // // // export default function OrdersManagementPage() {
// // // //   // ─── States ─────────────────────────────────────────────────────────────────
// // // //   const [orders, setOrders] = useState<Order[]>([]);
// // // //   const [stats, setStats] = useState<OrderStats | null>(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
// // // //   const [drawerOpen, setDrawerOpen] = useState(false);

// // // //   // Filter States
// // // //   const [searchQuery, setSearchQuery] = useState("");
// // // //   const [statusFilter, setStatusFilter] = useState<string>("ALL");
// // // //   const [paymentFilter, setPaymentFilter] = useState<string>("ALL");

// // // //   // ─── Fetch Data (Simulated API) ─────────────────────────────────────────────
// // // //   useEffect(() => {
// // // //     const loadDashboardData = async () => {
// // // //       setLoading(true);
// // // //       try {
// // // //         // અહીં તમે વાસ્તવિક API કૉલ કરી શકો: await axios.get('/api/admin/orders')
// // // //         await new Promise((resolve) => setTimeout(resolve, 800));
// // // //         setOrders(mockOrders);
// // // //         setStats(mockStats);
// // // //       } catch (err) {
// // // //         toast.error("ડેટા લોડ કરવામાં ભૂલ આવી");
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };
// // // //     loadDashboardData();
// // // //   }, []);

// // // //   // ─── Status Actions ─────────────────────────────────────────────────────────
// // // //   const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
// // // //     try {
// // // //       // API call mockup: await axios.patch(`/api/admin/orders/${orderId}`, { orderStatus: newStatus })
// // // //       setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o));
// // // //       if (selectedOrder?.id === orderId) {
// // // //         setSelectedOrder(prev => prev ? { ...prev, orderStatus: newStatus } : null);
// // // //       }
// // // //       toast.success(`ઓર્ડર સ્ટેટસ અપડેટ થયું: ${newStatus}`);
// // // //     } catch {
// // // //       toast.error("સ્ટેટસ બદલવામાં નિષ્ફળતા");
// // // //     }
// // // //   };

// // // //   // ─── Client Side Filtering & Search ─────────────────────────────────────────
// // // //   const filteredOrders = useMemo(() => {
// // // //     return orders.filter(order => {
// // // //       const matchesSearch = 
// // // //         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
// // // //         order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
// // // //         order.customerPhone.includes(searchQuery);
      
// // // //       const matchesStatus = statusFilter === "ALL" || order.orderStatus === statusFilter;
// // // //       const matchesPayment = paymentFilter === "ALL" || order.paymentStatus === paymentFilter;

// // // //       return matchesSearch && matchesStatus && matchesPayment;
// // // //     });
// // // //   }, [orders, searchQuery, statusFilter, paymentFilter]);

// // // //   const resetFilters = () => {
// // // //     setSearchQuery("");
// // // //     setStatusFilter("ALL");
// // // //     setPaymentFilter("ALL");
// // // //     toast.info("ફિલ્ટર્સ રીસેટ થઈ ગયા છે");
// // // //   };

// // // //   // ─── Badge Generators ──────────────────────────────────────────────────────
// // // //   const getOrderStatusBadge = (status: OrderStatus) => {
// // // //     const config: Record<OrderStatus, { bg: string; text: string }> = {
// // // //       PENDING: { bg: "bg-yellow-500/10 border-yellow-500/30", text: "text-yellow-400" },
// // // //       CONFIRMED: { bg: "bg-blue-500/10 border-blue-500/30", text: "text-blue-400" },
// // // //       PROCESSING: { bg: "bg-purple-500/10 border-purple-500/30", text: "text-purple-400" },
// // // //       SHIPPED: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-400" },
// // // //       DELIVERED: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400" },
// // // //       CANCELLED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400" },
// // // //     };
// // // //     return (
// // // //       <span className={`px-2.5 py-1 text-xs font-bold border rounded-lg ${config[status].bg} ${config[status].text}`}>
// // // //         {status}
// // // //       </span>
// // // //     );
// // // //   };

// // // //   const getPaymentStatusBadge = (status: PaymentStatus) => {
// // // //     const config: Record<PaymentStatus, { bg: string; text: string }> = {
// // // //       PENDING: { bg: "bg-zinc-800 border-zinc-700", text: "text-zinc-400" },
// // // //       PAID: { bg: "bg-emerald-500/20 border-emerald-500/40", text: "text-emerald-400" },
// // // //       FAILED: { bg: "bg-red-500/20 border-red-500/40", text: "text-red-400" },
// // // //       REFUNDED: { bg: "bg-amber-500/20 border-amber-500/40", text: "text-amber-400" },
// // // //     };
// // // //     return (
// // // //       <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md ${config[status].bg} ${config[status].text}`}>
// // // //         {status}
// // // //       </span>
// // // //     );
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 space-y-8">
// // // //       {/* ─── Header ─────────────────────────────────────────────────────────── */}
// // // //       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// // // //         <div>
// // // //           <h1 className="text-3xl font-black tracking-tight text-white">
// // // //             Orders <span className="text-amber-400">Management</span>
// // // //           </h1>
// // // //           <p className="text-sm text-zinc-500 mt-1">રીઅલ-ટાઇમ સ્ટોર ઓર્ડર્સ અને પેમેન્ટ્સ ટ્રેક કરો.</p>
// // // //         </div>
// // // //         <Button 
// // // //           onClick={() => window.location.reload()} 
// // // //           className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 gap-2 rounded-xl"
// // // //         >
// // // //           <RefreshCw className="w-4 h-4" /> Refresh System
// // // //         </Button>
// // // //       </div>

// // // //       {/* ─── Top Analytics / Statistics Cards ───────────────────────────────── */}
// // // //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
// // // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
// // // //           <div className="flex justify-between items-start">
// // // //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Revenue</p>
// // // //             <DollarSign className="w-4 h-4 text-amber-400" />
// // // //           </div>
// // // //           <h3 className="text-2xl font-black text-amber-400 mt-2">
// // // //             ₹{stats?.totalRevenue.toLocaleString("en-IN") ?? "0"}
// // // //           </h3>
// // // //           <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
// // // //         </div>

// // // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // // //           <div className="flex justify-between items-start">
// // // //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Orders</p>
// // // //             <ShoppingBag className="w-4 h-4 text-zinc-400" />
// // // //           </div>
// // // //           <h3 className="text-2xl font-black text-white mt-2">{stats?.totalOrders ?? 0}</h3>
// // // //         </div>

// // // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // // //           <div className="flex justify-between items-start">
// // // //             <p className="text-xs font-bold text-zinc-500 uppercase">Pending Review</p>
// // // //             <Clock className="w-4 h-4 text-yellow-500" />
// // // //           </div>
// // // //           <h3 className="text-2xl font-black text-yellow-400 mt-2">{stats?.pendingOrders ?? 0}</h3>
// // // //         </div>

// // // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // // //           <div className="flex justify-between items-start">
// // // //             <p className="text-xs font-bold text-zinc-500 uppercase">Delivered Orders</p>
// // // //             <CheckCircle className="w-4 h-4 text-emerald-500" />
// // // //           </div>
// // // //           <h3 className="text-2xl font-black text-emerald-400 mt-2">{stats?.deliveredOrders ?? 0}</h3>
// // // //         </div>
// // // //       </div>

// // // //       {/* ─── Dynamic Filters Section ────────────────────────────────────────── */}
// // // //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center">
// // // //         <div className="relative w-full md:flex-1">
// // // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
// // // //           <Input 
// // // //             placeholder="Search Order ID, ગ્રાહકનું નામ..." 
// // // //             value={searchQuery}
// // // //             onChange={(e) => setSearchQuery(e.target.value)}
// // // //             className="pl-9 bg-zinc-950 border-zinc-800 focus:border-amber-500/50 text-zinc-200 rounded-xl"
// // // //           />
// // // //         </div>

// // // //         <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
// // // //           <select 
// // // //             value={statusFilter} 
// // // //             onChange={(e) => setStatusFilter(e.target.value)}
// // // //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// // // //           >
// // // //             <option value="ALL">All Order Status</option>
// // // //             <option value="PENDING">Pending</option>
// // // //             <option value="PROCESSING">Processing</option>
// // // //             <option value="SHIPPED">Shipped</option>
// // // //             <option value="DELIVERED">Delivered</option>
// // // //             <option value="CANCELLED">Cancelled</option>
// // // //           </select>

// // // //           <select 
// // // //             value={paymentFilter} 
// // // //             onChange={(e) => setPaymentFilter(e.target.value)}
// // // //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// // // //           >
// // // //             <option value="ALL">All Payment Status</option>
// // // //             <option value="PENDING">Pending</option>
// // // //             <option value="PAID">Paid</option>
// // // //             <option value="FAILED">Failed</option>
// // // //             <option value="REFUNDED">Refunded</option>
// // // //           </select>

// // // //           {(searchQuery || statusFilter !== "ALL" || paymentFilter !== "ALL") && (
// // // //             <Button onClick={resetFilters} variant="ghost" className="text-xs text-amber-400 hover:text-amber-300 gap-1">
// // // //               Clear
// // // //             </Button>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       {/* ─── Orders Data Table ──────────────────────────────────────────────── */}
// // // //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
// // // //         <div className="overflow-x-auto">
// // // //           <table className="w-full text-left border-collapse">
// // // //             <thead>
// // // //               <tr className="border-b border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-bold uppercase tracking-wider">
// // // //                 <th className="p-4">Order ID</th>
// // // //                 <th className="p-4">Customer</th>
// // // //                 <th className="p-4">Date</th>
// // // //                 <th className="p-4">Items</th>
// // // //                 <th className="p-4">Total Amount</th>
// // // //                 <th className="p-4">Payment</th>
// // // //                 <th className="p-4">Status</th>
// // // //                 <th className="p-4 text-right">Actions</th>
// // // //               </tr>
// // // //             </thead>
// // // //             <tbody className="divide-y divide-zinc-800 text-sm">
// // // //               {loading ? (
// // // //                 // Table Skeletons
// // // //                 Array.from({ length: 5 }).map((_, idx) => (
// // // //                   <tr key={idx} className="animate-pulse">
// // // //                     <td colSpan={8} className="p-4"><div className="h-6 bg-zinc-800/60 rounded-lg w-full" /></td>
// // // //                   </tr>
// // // //                 ))
// // // //               ) : filteredOrders.length === 0 ? (
// // // //                 <tr>
// // // //                   <td colSpan={8} className="p-12 text-center text-zinc-500">
// // // //                     કોઈ ઓર્ડર મળ્યા નથી.
// // // //                   </td>
// // // //                 </tr>
// // // //               ) : (
// // // //                 filteredOrders.map((order) => (
// // // //                   <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
// // // //                     <td className="p-4 font-mono font-bold text-amber-400 text-xs">{order.id}</td>
// // // //                     <td className="p-4">
// // // //                       <div className="font-semibold text-zinc-200">{order.customerName}</div>
// // // //                       <div className="text-xs text-zinc-500">{order.customerPhone}</div>
// // // //                     </td>
// // // //                     <td className="p-4 text-zinc-400 text-xs">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
// // // //                     <td className="p-4 text-zinc-300 font-medium">{order.totalItems} Items</td>
// // // //                     <td className="p-4 font-black text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
// // // //                     <td className="p-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
// // // //                     <td className="p-4">{getOrderStatusBadge(order.orderStatus)}</td>
// // // //                     <td className="p-4 text-right">
// // // //                       <DropdownMenu>
// // // //                         <DropdownMenuTrigger asChild>
// // // //                           <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg">
// // // //                             <ChevronDown className="w-4 h-4" />
// // // //                           </Button>
// // // //                         </DropdownMenuTrigger>
// // // //                         <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl">
// // // //                           <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase">મેનેજમેન્ટ</DropdownMenuLabel>
// // // //                           <DropdownMenuItem onClick={() => { setSelectedOrder(order); setDrawerOpen(true); }} className="gap-2 focus:bg-zinc-800 focus:text-white cursor-pointer">
// // // //                             <Eye className="w-3.5 h-3.5 text-amber-400" /> View Invoice
// // // //                           </DropdownMenuItem>
// // // //                           <DropdownMenuSeparator className="bg-zinc-800" />
// // // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "PROCESSING")} className="focus:bg-zinc-800 cursor-pointer">Mark Processing</DropdownMenuItem>
// // // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "SHIPPED")} className="focus:bg-zinc-800 cursor-pointer">Mark Shipped</DropdownMenuItem>
// // // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "DELIVERED")} className="focus:bg-zinc-800 text-emerald-400 focus:text-emerald-400 cursor-pointer">Mark Delivered</DropdownMenuItem>
// // // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "CANCELLED")} className="focus:bg-zinc-800 text-red-400 focus:text-red-400 cursor-pointer">Cancel Order</DropdownMenuItem>
// // // //                         </DropdownMenuContent>
// // // //                       </DropdownMenu>
// // // //                     </td>
// // // //                   </tr>
// // // //                 ))
// // // //               )}
// // // //             </tbody>
// // // //           </table>
// // // //         </div>
// // // //       </div>

// // // //       {/* ─── Order Details Slide-out Sheet (Invoice style) ──────────────────── */}
// // // //      {/* ─── Order Details Slide-out Sheet (Invoice style) ──────────────────── */}
// // // // <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
// // // //   <SheetContent className="bg-zinc-900 border-l border-zinc-800 text-zinc-100 sm:max-w-xl overflow-y-auto">
// // // //     {selectedOrder && (
// // // //       <>
// // // //         <SheetHeader className="border-b border-zinc-800 pb-4">
// // // //           <div className="flex justify-between items-center">
// // // //             <SheetTitle className="text-zinc-100 font-black tracking-tight">
// // // //               Order <span className="text-amber-400">Details</span>
// // // //             </SheetTitle>
// // // //           </div>
// // // //           <div className="text-xs font-mono text-zinc-500 mt-1">ID: {selectedOrder.id}</div>
// // // //         </SheetHeader>

// // // //         {/* Grid content container */}
// // // //         <div className="space-y-6 mt-6">
// // // //           {/* Section: Customer Info */}
// // // //           <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// // // //             <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">ગ્રાહકની વિગતો</h4>
// // // //             <div className="space-y-1 text-sm">
// // // //               <div className="font-semibold text-zinc-200">{selectedOrder.customerName}</div>
// // // //               <div className="text-zinc-400">{selectedOrder.customerEmail}</div>
// // // //               <div className="text-zinc-400">{selectedOrder.customerPhone}</div>
// // // //             </div>
// // // //           </div>

// // // //           {/* Section: Shipping Address */}
// // // //           <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// // // //             <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Shipping Address</h4>
// // // //             <p className="text-sm text-zinc-300 leading-relaxed">
// // // //               {selectedOrder.shippingAddress.street},<br />
// // // //               {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.postalCode},<br />
// // // //               {selectedOrder.shippingAddress.country}
// // // //             </p>
// // // //           </div>

// // // //           {/* Section: Products List */}
// // // //           <div>
// // // //             <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">ઓર્ડર કરેલી પ્રોડક્ટ્સ</h4>
// // // //             <div className="space-y-2">
// // // //               {selectedOrder.items.map((item) => (
// // // //                 <div key={item.id} className="flex justify-between items-center bg-zinc-950 border border-zinc-800 p-3 rounded-xl">
// // // //                   <div>
// // // //                     <div className="text-sm font-bold text-zinc-200">{item.productName}</div>
// // // //                     <div className="text-xs text-zinc-500">SKU: {item.sku} | Qty: {item.quantity}</div>
// // // //                   </div>
// // // //                   <div className="text-sm font-black text-white">₹{(item.price * item.quantity).toLocaleString("en-IN")}</div>
// // // //                 </div>
// // // //               ))}
// // // //             </div>
// // // //           </div>

// // // //           {/* Section: Summary Billing */}
// // // //           <div className="border-t border-zinc-800 pt-4 space-y-2">
// // // //             <div className="flex justify-between text-sm text-zinc-400">
// // // //               <span>Payment Method</span>
// // // //               <span className="font-medium text-zinc-200">{selectedOrder.paymentMethod}</span>
// // // //             </div>
// // // //             <div className="flex justify-between text-sm text-zinc-400">
// // // //               <span>Payment Status</span>
// // // //               <span>{getPaymentStatusBadge(selectedOrder.paymentStatus)}</span>
// // // //             </div>
// // // //             <div className="flex justify-between text-base font-black text-white pt-2 border-t border-zinc-800/60">
// // // //               <span>Grand Total</span>
// // // //               <span className="text-amber-400">₹{selectedOrder.totalAmount.toLocaleString("en-IN")}</span>
// // // //             </div>
// // // //           </div>

// // // //           {/* Inline Status Action within Drawer */}
// // // //           <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex gap-2">
// // // //             <Button 
// // // //               onClick={() => handleUpdateStatus(selectedOrder.id, "DELIVERED")}
// // // //               disabled={selectedOrder.orderStatus === "DELIVERED"}
// // // //               className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
// // // //             >
// // // //               Complete / Deliver
// // // //             </Button>
// // // //             <Button 
// // // //               onClick={() => handleUpdateStatus(selectedOrder.id, "CANCELLED")}
// // // //               disabled={selectedOrder.orderStatus === "CANCELLED" || selectedOrder.orderStatus === "DELIVERED"}
// // // //               variant="destructive"
// // // //               className="bg-red-950 hover:bg-red-900 text-red-400 border border-red-900 rounded-xl text-xs"
// // // //             >
// // // //               Cancel
// // // //             </Button>
// // // //           </div>
// // // //         </div> {/* <-- આ ક્લોઝિંગ ડિગ ટેગ ગ્રીડ કન્ટેન્ટ માટે જરૂરી હતો */}
// // // //       </>
// // // //     )}
// // // //   </SheetContent>
// // // // </Sheet>
// // // //     </div>
// // // //   );
// // // // }


// // // "use client";

// // // import { useState, useEffect, useMemo, useCallback } from "react";
// // // import { 
// // //   Search, RefreshCw, Eye, CheckCircle, Clock, DollarSign, ShoppingBag, ChevronDown 
// // // } from "lucide-react";
// // // import { toast } from "sonner";

// // // import { Badge } from "@/components/ui/badge";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/Input";
// // // import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
// // // import { 
// // //   DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
// // //   DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator 
// // // } from "@/components/ui/dropdown-menu";

// // // import { Order, OrderStatus, PaymentStatus, OrderStats } from "@/types/ordertypes";
// // // import { orderApi } from "@/lib/services" // તમારા સાચા પાથ મુજબ એડજસ્ટ કરો

// // // export default function OrdersManagementPage() {
// // //   // ─── States ─────────────────────────────────────────────────────────────────
// // //   const [orders, setOrders] = useState<Order[]>([]);
// // //   const [stats, setStats] = useState<OrderStats | null>(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
// // //   const [drawerOpen, setDrawerOpen] = useState(false);

// // //   // Filter States
// // //   const [searchQuery, setSearchQuery] = useState("");
// // //   const [statusFilter, setStatusFilter] = useState<string>("ALL");
// // //   const [paymentFilter, setPaymentFilter] = useState<string>("ALL");

// // //   // ─── Fetch Data Layer ───────────────────────────────────────────────────────
// // //   const loadDashboardData = useCallback(async (showToast = false) => {
// // //     setLoading(true);
// // //     try {
// // //       const [ordersRes, statsRes] = await Promise.all([
// // //         orderApi.getAdminOrders(),
// // //         orderApi.getAdminStats()
// // //       ]);

// // //       if (ordersRes.success) setOrders(ordersRes.orders);
// // //       if (statsRes.success) setStats(statsRes.stats);
      
// // //       if (showToast) toast.success("ડેટા સફળતાપૂર્વક રિફ્રેશ થયો");
// // //     } catch (err) {
// // //       console.error(err);
// // //       toast.error("સર્વર પરથી ડેટા લોડ કરવામાં ભૂલ આવી");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }, []);

// // //   useEffect(() => {
// // //     loadDashboardData();
// // //   }, [loadDashboardData]);

// // //   // ─── Update Order Status ────────────────────────────────────────────────────
// // //   const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
// // //     try {
// // //       const res = await orderApi.updateStatus(orderId, newStatus);
// // //       if (res.success) {
// // //         setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o));
        
// // //         if (selectedOrder?.id === orderId) {
// // //           setSelectedOrder(prev => prev ? { ...prev, orderStatus: newStatus } : null);
// // //         }
// // //         toast.success(`ઓર્ડર સ્ટેટસ અપડેટ થયું: ${newStatus}`);
        
// // //         // સ્ટેટસ બદલાવાથી ડેશબોર્ડ કાઉન્ટ્સ બદલાશે એટલે બેકગ્રાઉન્ડ રિફ્રેશ
// // //         orderApi.getAdminStats().then(statsRes => {
// // //           if (statsRes.success) setStats(statsRes.stats);
// // //         });
// // //       }
// // //     } catch (err) {
// // //       toast.error("સ્ટેટસ બદલવામાં નિષ્ફળતા મળી");
// // //     }
// // //   };

// // //   // ─── Client Side Filtering ──────────────────────────────────────────────────
// // //   const filteredOrders = useMemo(() => {
// // //     return orders.filter(order => {
// // //       const matchesSearch = 
// // //         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
// // //         order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
// // //         order.customerPhone.includes(searchQuery);
      
// // //       const matchesStatus = statusFilter === "ALL" || order.orderStatus === statusFilter;
// // //       const matchesPayment = paymentFilter === "ALL" || order.paymentStatus === paymentFilter;

// // //       return matchesSearch && matchesStatus && matchesPayment;
// // //     });
// // //   }, [orders, searchQuery, statusFilter, paymentFilter]);

// // //   const resetFilters = () => {
// // //     setSearchQuery("");
// // //     setStatusFilter("ALL");
// // //     paymentFilter !== "ALL" && setPaymentFilter("ALL");
// // //     toast.info("ફિલ્ટર્સ રીસેટ થઈ ગયા છે");
// // //   };

// // //   // ─── Badge UI Renderers ─────────────────────────────────────────────────────
// // //   const getOrderStatusBadge = (status: OrderStatus) => {
// // //     const config: Record<OrderStatus, { bg: string; text: string }> = {
// // //       PENDING: { bg: "bg-yellow-500/10 border-yellow-500/30", text: "text-yellow-400" },
// // //       CONFIRMED: { bg: "bg-blue-500/10 border-blue-500/30", text: "text-blue-400" },
// // //       PROCESSING: { bg: "bg-purple-500/10 border-purple-500/30", text: "text-purple-400" },
// // //       SHIPPED: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-400" },
// // //       DELIVERED: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400" },
// // //       CANCELLED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400" },
// // //     };
// // //     return (
// // //       <span className={`px-2.5 py-1 text-xs font-bold border rounded-lg ${config[status].bg} ${config[status].text}`}>
// // //         {status}
// // //       </span>
// // //     );
// // //   };

// // //   const getPaymentStatusBadge = (status: PaymentStatus) => {
// // //     const config: Record<PaymentStatus, { bg: string; text: string }> = {
// // //       PENDING: { bg: "bg-zinc-800 border-zinc-700", text: "text-zinc-400" },
// // //       PAID: { bg: "bg-emerald-500/20 border-emerald-500/40", text: "text-emerald-400" },
// // //       FAILED: { bg: "bg-red-500/20 border-red-500/40", text: "text-red-400" },
// // //       REFUNDED: { bg: "bg-amber-500/20 border-amber-500/40", text: "text-amber-400" },
// // //     };
// // //     return (
// // //       <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md ${config[status].bg} ${config[status].text}`}>
// // //         {status}
// // //       </span>
// // //     );
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 space-y-8">
// // //       {/* ─── Header ─────────────────────────────────────────────────────────── */}
// // //       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// // //         <div>
// // //           <h1 className="text-3xl font-black tracking-tight text-white">
// // //             Orders <span className="text-amber-400">Management</span>
// // //           </h1>
// // //           <p className="text-sm text-zinc-500 mt-1">રીઅલ-ટાઇમ સ્ટોર ઓર્ડર્સ અને પેમેન્ટ્સ ટ્રેક કરો.</p>
// // //         </div>
// // //         <Button 
// // //           onClick={() => loadDashboardData(true)} 
// // //           disabled={loading}
// // //           className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 gap-2 rounded-xl"
// // //         >
// // //           <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh System
// // //         </Button>
// // //       </div>

// // //       {/* ─── Analytics Cards ────────────────────────────────────────────────── */}
// // //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
// // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
// // //           <div className="flex justify-between items-start">
// // //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Revenue</p>
// // //             <DollarSign className="w-4 h-4 text-amber-400" />
// // //           </div>
// // //           <h3 className="text-2xl font-black text-amber-400 mt-2">
// // //             ₹{stats?.totalRevenue.toLocaleString("en-IN") ?? "0"}
// // //           </h3>
// // //           <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
// // //         </div>

// // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // //           <div className="flex justify-between items-start">
// // //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Orders</p>
// // //             <ShoppingBag className="w-4 h-4 text-zinc-400" />
// // //           </div>
// // //           <h3 className="text-2xl font-black text-white mt-2">{stats?.totalOrders ?? 0}</h3>
// // //         </div>

// // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // //           <div className="flex justify-between items-start">
// // //             <p className="text-xs font-bold text-zinc-500 uppercase">Pending Review</p>
// // //             <Clock className="w-4 h-4 text-yellow-500" />
// // //           </div>
// // //           <h3 className="text-2xl font-black text-yellow-400 mt-2">{stats?.pendingOrders ?? 0}</h3>
// // //         </div>

// // //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// // //           <div className="flex justify-between items-start">
// // //             <p className="text-xs font-bold text-zinc-500 uppercase">Delivered Orders</p>
// // //             <CheckCircle className="w-4 h-4 text-emerald-500" />
// // //           </div>
// // //           <h3 className="text-2xl font-black text-emerald-400 mt-2">{stats?.deliveredOrders ?? 0}</h3>
// // //         </div>
// // //       </div>

// // //       {/* ─── Dynamic Filters ────────────────────────────────────────────────── */}
// // //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center">
// // //         <div className="relative w-full md:flex-1">
// // //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
// // //           <Input 
// // //             placeholder="Search Order ID, ગ્રાહકનું નામ..." 
// // //             value={searchQuery}
// // //             onChange={(e) => setSearchQuery(e.target.value)}
// // //             className="pl-9 bg-zinc-950 border-zinc-800 focus:border-amber-500/50 text-zinc-200 rounded-xl"
// // //           />
// // //         </div>

// // //         <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
// // //           <select 
// // //             value={statusFilter} 
// // //             onChange={(e) => setStatusFilter(e.target.value)}
// // //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// // //           >
// // //             <option value="ALL">All Order Status</option>
// // //             <option value="PENDING">Pending</option>
// // //             <option value="PROCESSING">Processing</option>
// // //             <option value="SHIPPED">Shipped</option>
// // //             <option value="DELIVERED">Delivered</option>
// // //             <option value="CANCELLED">Cancelled</option>
// // //           </select>

// // //           <select 
// // //             value={paymentFilter} 
// // //             onChange={(e) => setPaymentFilter(e.target.value)}
// // //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// // //           >
// // //             <option value="ALL">All Payment Status</option>
// // //             <option value="PENDING">Pending</option>
// // //             <option value="PAID">Paid</option>
// // //             <option value="FAILED">Failed</option>
// // //             <option value="REFUNDED">Refunded</option>
// // //           </select>

// // //           {(searchQuery || statusFilter !== "ALL" || paymentFilter !== "ALL") && (
// // //             <Button onClick={resetFilters} variant="ghost" className="text-xs text-amber-400 hover:text-amber-300 gap-1">
// // //               Clear
// // //             </Button>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* ─── Orders Data Table ──────────────────────────────────────────────── */}
// // //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
// // //         <div className="overflow-x-auto">
// // //           <table className="w-full text-left border-collapse">
// // //             <thead>
// // //               <tr className="border-b border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-bold uppercase tracking-wider">
// // //                 <th className="p-4">Order ID</th>
// // //                 <th className="p-4">Customer</th>
// // //                 <th className="p-4">Date</th>
// // //                 <th className="p-4">Items</th>
// // //                 <th className="p-4">Total Amount</th>
// // //                 <th className="p-4">Payment</th>
// // //                 <th className="p-4">Status</th>
// // //                 <th className="p-4 text-right">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody className="divide-y divide-zinc-800 text-sm">
// // //               {loading ? (
// // //                 Array.from({ length: 5 }).map((_, idx) => (
// // //                   <tr key={idx} className="animate-pulse">
// // //                     <td colSpan={8} className="p-4">
// // //                       <div className="h-6 bg-zinc-800/60 rounded-lg w-full" />
// // //                     </td>
// // //                   </tr>
// // //                 ))
// // //               ) : filteredOrders.length === 0 ? (
// // //                 <tr>
// // //                   <td colSpan={8} className="p-12 text-center text-zinc-500">
// // //                     કોઈ ઓર્ડર મળ્યા નથી.
// // //                   </td>
// // //                 </tr>
// // //               ) : (
// // //                 filteredOrders.map((order) => (
// // //                   <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
// // //                     <td className="p-4 font-mono font-bold text-amber-400 text-xs">{order.id}</td>
// // //                     <td className="p-4">
// // //                       <div className="font-semibold text-zinc-200">{order.customerName}</div>
// // //                       <div className="text-xs text-zinc-500">{order.customerPhone}</div>
// // //                     </td>
// // //                     <td className="p-4 text-zinc-400 text-xs">
// // //                       {new Date(order.createdAt).toLocaleDateString('en-IN')}
// // //                     </td>
// // //                     <td className="p-4 text-zinc-300 font-medium">{order.totalItems} Items</td>
// // //                     <td className="p-4 font-black text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
// // //                     <td className="p-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
// // //                     <td className="p-4">{getOrderStatusBadge(order.orderStatus)}</td>
// // //                     <td className="p-4 text-right">
// // //                       <DropdownMenu>
// // //                         <DropdownMenuTrigger asChild>
// // //                           <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg">
// // //                             <ChevronDown className="w-4 h-4" />
// // //                           </Button>
// // //                         </DropdownMenuTrigger>
// // //                         <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl">
// // //                           <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase">મેનેજમેન્ટ</DropdownMenuLabel>
// // //                           <DropdownMenuItem 
// // //                             onClick={() => { setSelectedOrder(order); setDrawerOpen(true); }} 
// // //                             className="gap-2 focus:bg-zinc-800 focus:text-white cursor-pointer"
// // //                           >
// // //                             <Eye className="w-3.5 h-3.5 text-amber-400" /> View Details
// // //                           </DropdownMenuItem>
// // //                           <DropdownMenuSeparator className="bg-zinc-800" />
// // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "PROCESSING")} className="focus:bg-zinc-800 cursor-pointer">Mark Processing</DropdownMenuItem>
// // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "SHIPPED")} className="focus:bg-zinc-800 cursor-pointer">Mark Shipped</DropdownMenuItem>
// // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "DELIVERED")} className="focus:bg-zinc-800 text-emerald-400 focus:text-emerald-400 cursor-pointer">Mark Delivered</DropdownMenuItem>
// // //                           <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "CANCELLED")} className="focus:bg-zinc-800 text-red-400 focus:text-red-400 cursor-pointer">Cancel Order</DropdownMenuItem>
// // //                         </DropdownMenuContent>
// // //                       </DropdownMenu>
// // //                     </td>
// // //                   </tr>
// // //                 ))
// // //               )}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>

// // //       {/* ─── Order Details Slide-out Sheet ──────────────────────────────────── */}
// // //       <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
// // //         <SheetContent className="bg-zinc-900 border-l border-zinc-800 text-zinc-100 sm:max-w-xl overflow-y-auto">
// // //           {selectedOrder && (
// // //             <>
// // //               <SheetHeader className="border-b border-zinc-800 pb-4">
// // //                 <SheetTitle className="text-zinc-100 font-black tracking-tight">
// // //                   Order <span className="text-amber-400">Details</span>
// // //                 </SheetTitle>
// // //                 <div className="text-xs font-mono text-zinc-500 mt-1">ID: {selectedOrder.id}</div>
// // //               </SheetHeader>

// // //               <div className="space-y-6 mt-6">
// // //                 {/* Customer Details */}
// // //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// // //                   <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">ગ્રાહકની વિગતો</h4>
// // //                   <div className="space-y-1 text-sm">
// // //                     <div className="font-semibold text-zinc-200">{selectedOrder.customerName}</div>
// // //                     <div className="text-zinc-400">{selectedOrder.customerEmail}</div>
// // //                     <div className="text-zinc-400">{selectedOrder.customerPhone}</div>
// // //                   </div>
// // //                 </div>

// // //                 {/* Shipping Address */}
// // //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// // //                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Shipping Address</h4>
// // //                   <p className="text-sm text-zinc-300 leading-relaxed">
// // //                     {selectedOrder.shippingAddress.street},<br />
// // //                     {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.postalCode},<br />
// // //                     {selectedOrder.shippingAddress.country}
// // //                   </p>
// // //                 </div>

// // //                 {/* Product Items */}
// // //                 <div>
// // //                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">ઓર્ડર કરેલી પ્રોડક્ટ્સ</h4>
// // //                   <div className="space-y-2">
// // //                     {selectedOrder.items.map((item) => (
// // //                       <div key={item.id} className="flex justify-between items-center bg-zinc-950 border border-zinc-800 p-3 rounded-xl">
// // //                         <div>
// // //                           <div className="text-sm font-bold text-zinc-200">{item.productName}</div>
// // //                           <div className="text-xs text-zinc-500">SKU: {item.sku} | Qty: {item.quantity}</div>
// // //                         </div>
// // //                         <div className="text-sm font-black text-white">
// // //                           ₹{(item.price * item.quantity).toLocaleString("en-IN")}
// // //                         </div>
// // //                       </div>
// // //                     ))}
// // //                   </div>
// // //                 </div>

// // //                 {/* Summary Billing */}
// // //                 <div className="border-t border-zinc-800 pt-4 space-y-2">
// // //                   <div className="flex justify-between text-sm text-zinc-400">
// // //                     <span>Payment Method</span>
// // //                     <span className="font-medium text-zinc-200">{selectedOrder.paymentMethod}</span>
// // //                   </div>
// // //                   <div className="flex justify-between text-sm text-zinc-400">
// // //                     <span>Payment Status</span>
// // //                     <span>{getPaymentStatusBadge(selectedOrder.paymentStatus)}</span>
// // //                   </div>
// // //                   <div className="flex justify-between text-base font-black text-white pt-2 border-t border-zinc-800/60">
// // //                     <span>Grand Total</span>
// // //                     <span className="text-amber-400">₹{selectedOrder.totalAmount.toLocaleString("en-IN")}</span>
// // //                   </div>
// // //                 </div>

// // //                 {/* Inline Status Actions */}
// // //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex gap-2">
// // //                   <Button 
// // //                     onClick={() => handleUpdateStatus(selectedOrder.id, "DELIVERED")}
// // //                     disabled={selectedOrder.orderStatus === "DELIVERED" || selectedOrder.orderStatus === "CANCELLED"}
// // //                     className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
// // //                   >
// // //                     Complete / Deliver
// // //                   </Button>
// // //                   <Button 
// // //                     onClick={() => handleUpdateStatus(selectedOrder.id, "CANCELLED")}
// // //                     disabled={selectedOrder.orderStatus === "CANCELLED" || selectedOrder.orderStatus === "DELIVERED"}
// // //                     variant="destructive"
// // //                     className="bg-red-950 hover:bg-red-900 text-red-400 border border-red-900 rounded-xl text-xs"
// // //                   >
// // //                     Cancel Order
// // //                   </Button>
// // //                 </div>
// // //               </div>
// // //             </>
// // //           )}
// // //         </SheetContent>
// // //       </Sheet>
// // //     </div>
// // //   );
// // // }



// // "use client";

// // import { useState, useEffect, useMemo, useCallback } from "react";
// // import { 
// //   Search, RefreshCw, Eye, CheckCircle, Clock, DollarSign, ShoppingBag, ChevronDown 
// // } from "lucide-react";
// // import { toast } from "sonner";
// // import axios from "axios";

// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/Input";
// // import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
// // import { 
// //   DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
// //   DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator 
// // } from "@/components/ui/dropdown-menu";

// // // ─── ૧. તમારા એપીઆઈ રિસ્પોન્સ મુજબના પ્રિસાઇઝ ટાઇપ્સ ───────────────────────────
// // export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
// // export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

// // interface Product {
// //   id: string;
// //   name: string;
// //   slug: string;
// //   sku: string;
// //   price: number;
// //   image: string;
// // }

// // interface OrderItem {
// //   id: string;
// //   quantity: number;
// //   price: number;
// //   product: Product;
// // }

// // interface User {
// //   name: string;
// //   email: string;
// // }

// // interface Order {
// //   id: string;
// //   totalAmount: number;
// //   status: OrderStatus; // DB માં 'status' છે
// //   paymentMethod: string;
// //   paymentStatus: PaymentStatus;
// //   shippingAddress: string; // પ્લેન સ્ટ્રિંગ ડેટા ટાઇપ
// //   phone: string;
// //   createdAt: string;
// //   user: User;
// //   orderItems: OrderItem[];
// // }

// // export default function OrdersManagementPage() {
// //   // ─── States ─────────────────────────────────────────────────────────────────
// //   const [orders, setOrders] = useState<Order[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
// //   const [drawerOpen, setDrawerOpen] = useState(false);

// //   // Filter States
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [statusFilter, setStatusFilter] = useState<string>("ALL");
// //   const [paymentFilter, setPaymentFilter] = useState<string>("ALL");

// //   // ─── ૨. ડેટા ફેચિંગ લેયર (તમારી સિંગલ API સાથે કનેક્ટેડ) ────────────────────────
// //   const loadOrdersData = useCallback(async (showToast = false) => {
// //     setLoading(true);
// //     try {
// //       const res = await axios.get("/api/orders");
// //       if (res.data.success) {
// //         setOrders(res.data.orders);
// //         if (showToast) toast.success("ડેટા સફળતાપૂર્વક રિફ્રેશ થયો 🔄");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       toast.error("સર્વર પરથી ઓર્ડર્સ લોડ કરવામાં ભૂલ આવી");
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   useEffect(() => {
// //     // eslint-disable-next-line react-hooks/set-state-in-effect
// //     loadOrdersData();
// //   }, [loadOrdersData]);

// //   // ─── ૩. ઓર્ડર સ્ટેટસ અપડેટ હેન્ડલર ──────────────────────────────────────────
// //   const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
// //     try {
// //       const res = await axios.patch(`/api/admin/orders/${orderId}`, { status: newStatus });
// //       if (res.data.success) {
// //         setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
// //         if (selectedOrder?.id === orderId) {
// //           setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
// //         }
// //         toast.success(`ઓર્ડર સ્ટેટસ અપડેટ થયું: ${newStatus}`);
// //       }
// //     } catch (err) {
// //       toast.error("સ્ટેટસ અપડેટ કરવામાં નિષ્ફળતા મળી");
// //     }
// //   };

// //   // ─── ૪. ક્લાયન્ટ સાઇડ ડાયનેમિક સ્ટેટ્સ ગણતરી (useMemo) ──────────────────────
// //   const stats = useMemo(() => {
// //     const totalOrders = orders.length;
// //     const pendingOrders = orders.filter(o => o.status === "PENDING").length;
// //     const deliveredOrders = orders.filter(o => o.status === "DELIVERED").length;
    
// //     // CANCELLED સિવાયના બધા જ ઓર્ડર્સની અમાઉન્ટનો સરવાળો રેવન્યુ તરીકે ગણવો
// //     const totalRevenue = orders
// //       .filter(o => o.status !== "CANCELLED")
// //       .reduce((sum, o) => sum + o.totalAmount, 0);

// //     return { totalOrders, totalRevenue, pendingOrders, deliveredOrders };
// //   }, [orders]);

// //   // ─── ૫. ક્લાયન્ટ સાઇડ સર્ચ અને ફિલ્ટર લોજિક ──────────────────────────────────
// //   const filteredOrders = useMemo(() => {
// //     return orders.filter(order => {
// //       const matchesSearch = 
// //         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //         order.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //         order.phone?.includes(searchQuery);
      
// //       const matchesStatus = statusFilter === "ALL" || order.status === statusFilter;
// //       const matchesPayment = paymentFilter === "ALL" || order.paymentStatus === paymentFilter;

// //       return matchesSearch && matchesStatus && matchesPayment;
// //     });
// //   }, [orders, searchQuery, statusFilter, paymentFilter]);

// //   const resetFilters = () => {
// //     setSearchQuery("");
// //     setStatusFilter("ALL");
// //     setPaymentFilter("ALL");
// //     toast.info("ફિલ્ટર્સ રીસેટ થઈ ગયા છે");
// //   };

// //   // ─── Badges Renderers ──────────────────────────────────────────────────────
// //   const getOrderStatusBadge = (status: OrderStatus) => {
// //     const config: Record<OrderStatus, { bg: string; text: string }> = {
// //       PENDING: { bg: "bg-yellow-500/10 border-yellow-500/30", text: "text-yellow-400" },
// //       CONFIRMED: { bg: "bg-blue-500/10 border-blue-500/30", text: "text-blue-400" },
// //       PROCESSING: { bg: "bg-purple-500/10 border-purple-500/30", text: "text-purple-400" },
// //       SHIPPED: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-400" },
// //       DELIVERED: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400" },
// //       CANCELLED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400" },
// //     };
// //     return (
// //       <span className={`px-2.5 py-1 text-xs font-bold border rounded-lg ${config[status]?.bg || 'bg-zinc-800'} ${config[status]?.text || 'text-white'}`}>
// //         {status}
// //       </span>
// //     );
// //   };

// //   const getPaymentStatusBadge = (status: PaymentStatus) => {
// //     const config: Record<PaymentStatus, { bg: string; text: string }> = {
// //       PENDING: { bg: "bg-zinc-800 border-zinc-700", text: "text-zinc-400" },
// //       PAID: { bg: "bg-emerald-500/20 border-emerald-500/40", text: "text-emerald-400" },
// //       FAILED: { bg: "bg-red-500/20 border-red-500/40", text: "text-red-400" },
// //       REFUNDED: { bg: "bg-amber-500/20 border-amber-500/40", text: "text-amber-400" },
// //     };
// //     return (
// //       <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md ${config[status].bg} ${config[status].text}`}>
// //         {status}
// //       </span>
// //     );
// //   };

// //   return (
// //     <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 space-y-8">
// //       {/* ─── Header ─────────────────────────────────────────────────────────── */}
// //       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
// //         <div>
// //           <h1 className="text-3xl font-black tracking-tight text-white">
// //             Orders <span className="text-amber-400">Management</span>
// //           </h1>
// //           <p className="text-sm text-zinc-500 mt-1">લાઇવ ડેટાબેઝ ઓર્ડર્સ અને પેમેન્ટ્સ ટ્રેકિંગ પેનલ.</p>
// //         </div>
// //         <Button 
// //           onClick={() => loadOrdersData(true)} 
// //           disabled={loading}
// //           className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 gap-2 rounded-xl"
// //         >
// //           <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
// //         </Button>
// //       </div>

// //       {/* ─── Analytics Cards ────────────────────────────────────────────────── */}
// //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
// //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
// //           <div className="flex justify-between items-start">
// //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Revenue</p>
// //             <DollarSign className="w-4 h-4 text-amber-400" />
// //           </div>
// //           <h3 className="text-2xl font-black text-amber-400 mt-2">
// //             ₹{stats.totalRevenue.toLocaleString("en-IN")}
// //           </h3>
// //           <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
// //         </div>

// //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// //           <div className="flex justify-between items-start">
// //             <p className="text-xs font-bold text-zinc-500 uppercase">Total Orders</p>
// //             <ShoppingBag className="w-4 h-4 text-zinc-400" />
// //           </div>
// //           <h3 className="text-2xl font-black text-white mt-2">{stats.totalOrders}</h3>
// //         </div>

// //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// //           <div className="flex justify-between items-start">
// //             <p className="text-xs font-bold text-zinc-500 uppercase">Pending Review</p>
// //             <Clock className="w-4 h-4 text-yellow-500" />
// //           </div>
// //           <h3 className="text-2xl font-black text-yellow-400 mt-2">{stats.pendingOrders}</h3>
// //         </div>

// //         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
// //           <div className="flex justify-between items-start">
// //             <p className="text-xs font-bold text-zinc-500 uppercase">Delivered Orders</p>
// //             <CheckCircle className="w-4 h-4 text-emerald-500" />
// //           </div>
// //           <h3 className="text-2xl font-black text-emerald-400 mt-2">{stats.deliveredOrders}</h3>
// //         </div>
// //       </div>

// //       {/* ─── Dynamic Filters ────────────────────────────────────────────────── */}
// //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center">
// //         <div className="relative w-full md:flex-1">
// //           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
// //           <Input 
// //             placeholder="Search Order ID, ગ્રાહકનું નામ, ફોન નંબર..." 
// //             value={searchQuery}
// //             onChange={(e) => setSearchQuery(e.target.value)}
// //             className="pl-9 bg-zinc-950 border-zinc-800 focus:border-amber-500/50 text-zinc-200 rounded-xl"
// //           />
// //         </div>

// //         <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
// //           <select 
// //             value={statusFilter} 
// //             onChange={(e) => setStatusFilter(e.target.value)}
// //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// //           >
// //             <option value="ALL">All Order Status</option>
// //             <option value="PENDING">Pending</option>
// //             <option value="PROCESSING">Processing</option>
// //             <option value="SHIPPED">Shipped</option>
// //             <option value="DELIVERED">Delivered</option>
// //             <option value="CANCELLED">Cancelled</option>
// //           </select>

// //           <select 
// //             value={paymentFilter} 
// //             onChange={(e) => setPaymentFilter(e.target.value)}
// //             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
// //           >
// //             <option value="ALL">All Payment Status</option>
// //             <option value="PENDING">Pending</option>
// //             <option value="PAID">Paid</option>
// //             <option value="FAILED">Failed</option>
// //             <option value="REFUNDED">Refunded</option>
// //           </select>

// //           {(searchQuery || statusFilter !== "ALL" || paymentFilter !== "ALL") && (
// //             <Button onClick={resetFilters} variant="ghost" className="text-xs text-amber-400 hover:text-amber-300 gap-1">
// //               Clear Filters
// //             </Button>
// //           )}
// //         </div>
// //       </div>

// //       {/* ─── Orders Data Table ──────────────────────────────────────────────── */}
// //       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
// //         <div className="overflow-x-auto">
// //           <table className="w-full text-left border-collapse">
// //             <thead>
// //               <tr className="border-b border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-bold uppercase tracking-wider">
// //                 <th className="p-4">Order ID</th>
// //                 <th className="p-4">Customer</th>
// //                 <th className="p-4">Date</th>
// //                 <th className="p-4">Items</th>
// //                 <th className="p-4">Total Amount</th>
// //                 <th className="p-4">Payment</th>
// //                 <th className="p-4">Status</th>
// //                 <th className="p-4 text-right">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-zinc-800 text-sm">
// //               {loading ? (
// //                 Array.from({ length: 3 }).map((_, idx) => (
// //                   <tr key={idx} className="animate-pulse">
// //                     <td colSpan={8} className="p-4">
// //                       <div className="h-6 bg-zinc-800/60 rounded-lg w-full" />
// //                     </td>
// //                   </tr>
// //                 ))
// //               ) : filteredOrders.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={8} className="p-12 text-center text-zinc-500">
// //                     કોઈ ઓર્ડર મળ્યા નથી.
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 filteredOrders.map((order) => {
// //                   const itemsCount = order.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;
// //                   return (
// //                     <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
// //                       <td className="p-4 font-mono font-bold text-amber-400 text-xs truncate max-w-[120px]" title={order.id}>
// //                         {order.id}
// //                       </td>
// //                       <td className="p-4">
// //                         <div className="font-semibold text-zinc-200">{order.user?.name || "Customer"}</div>
// //                         <div className="text-xs text-zinc-500">{order.phone}</div>
// //                       </td>
// //                       <td className="p-4 text-zinc-400 text-xs">
// //                         {new Date(order.createdAt).toLocaleDateString('en-IN')}
// //                       </td>
// //                       <td className="p-4 text-zinc-300 font-medium">{itemsCount} Items</td>
// //                       <td className="p-4 font-black text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
// //                       <td className="p-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
// //                       <td className="p-4">{getOrderStatusBadge(order.status)}</td>
// //                       <td className="p-4 text-right">
// //                         <DropdownMenu>
// //                           <DropdownMenuTrigger asChild>
// //                             <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg">
// //                               <ChevronDown className="w-4 h-4" />
// //                             </Button>
// //                           </DropdownMenuTrigger>
// //                           <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl">
// //                             <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase">મેનેજમેન્ટ</DropdownMenuLabel>
// //                             <DropdownMenuItem 
// //                               onClick={() => { setSelectedOrder(order); setDrawerOpen(true); }} 
// //                               className="gap-2 focus:bg-zinc-800 focus:text-white cursor-pointer"
// //                             >
// //                               <Eye className="w-3.5 h-3.5 text-amber-400" /> View Details
// //                             </DropdownMenuItem>
// //                             <DropdownMenuSeparator className="bg-zinc-800" />
// //                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "PROCESSING")} className="focus:bg-zinc-800 cursor-pointer">Mark Processing</DropdownMenuItem>
// //                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "SHIPPED")} className="focus:bg-zinc-800 cursor-pointer">Mark Shipped</DropdownMenuItem>
// //                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "DELIVERED")} className="focus:bg-zinc-800 text-emerald-400 focus:text-emerald-400 cursor-pointer">Mark Delivered</DropdownMenuItem>
// //                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "CANCELLED")} className="focus:bg-zinc-800 text-red-400 focus:text-red-400 cursor-pointer">Cancel Order</DropdownMenuItem>
// //                           </DropdownMenuContent>
// //                         </DropdownMenu>
// //                       </td>
// //                     </tr>
// //                   );
// //                 })
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>

// //       {/* ─── Order Details Slide-out Sheet ──────────────────────────────────── */}
// //       <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
// //         <SheetContent className="bg-zinc-900 border-l border-zinc-800 text-zinc-100 sm:max-w-xl overflow-y-auto">
// //           {selectedOrder && (
// //             <>
// //               <SheetHeader className="border-b border-zinc-800 pb-4">
// //                 <SheetTitle className="text-zinc-100 font-black tracking-tight">
// //                   Order <span className="text-amber-400">Details</span>
// //                 </SheetTitle>
// //                 <div className="text-xs font-mono text-zinc-500 mt-1">ID: {selectedOrder.id}</div>
// //               </SheetHeader>

// //               <div className="space-y-6 mt-6">
// //                 {/* Customer Details */}
// //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// //                   <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">ગ્રાહકની વિગતો</h4>
// //                   <div className="space-y-1 text-sm">
// //                     <div className="font-semibold text-zinc-200">{selectedOrder.user?.name || "Customer"}</div>
// //                     <div className="text-zinc-400">{selectedOrder.user?.email}</div>
// //                     <div className="text-zinc-400">Phone: {selectedOrder.phone}</div>
// //                   </div>
// //                 </div>

// //                 {/* Shipping Address — ✅ પ્લેન સ્ટ્રિંગ સેફ્ટી ફિક્સ */}
// //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
// //                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Shipping Address</h4>
// //                   <p className="text-sm text-zinc-300 leading-relaxed">
// //                     {selectedOrder.shippingAddress}
// //                   </p>
// //                 </div>

// //                 {/* Product Items */}
// //                 <div>
// //                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">ઓર્ડર કરેલી પ્રોડક્ટ્સ</h4>
// //                   <div className="space-y-2">
// //                     {selectedOrder.orderItems?.map((item) => (
// //                       <div key={item.id} className="flex justify-between items-center bg-zinc-950 border border-zinc-800 p-3 rounded-xl">
// //                         <div>
// //                           <div className="text-sm font-bold text-zinc-200">{item.product?.name || "Product"}</div>
// //                           <div className="text-xs text-zinc-500">SKU: {item.product?.sku || "N/A"} | Qty: {item.quantity}</div>
// //                         </div>
// //                         <div className="text-sm font-black text-white">
// //                           ₹{(item.price * item.quantity).toLocaleString("en-IN")}
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>

// //                 {/* Summary Billing */}
// //                 <div className="border-t border-zinc-800 pt-4 space-y-2">
// //                   <div className="flex justify-between text-sm text-zinc-400">
// //                     <span>Payment Method</span>
// //                     <span className="font-medium text-zinc-200">{selectedOrder.paymentMethod}</span>
// //                   </div>
// //                   <div className="flex justify-between text-sm text-zinc-400">
// //                     <span>Payment Status</span>
// //                     <span>{getPaymentStatusBadge(selectedOrder.paymentStatus)}</span>
// //                   </div>
// //                   <div className="flex justify-between text-base font-black text-white pt-2 border-t border-zinc-800/60">
// //                     <span>Grand Total</span>
// //                     <span className="text-amber-400">₹{selectedOrder.totalAmount.toLocaleString("en-IN")}</span>
// //                   </div>
// //                 </div>

// //                 {/* Inline Status Actions inside Sidebar */}
// //                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex gap-2">
// //                   <Button 
// //                     onClick={() => handleUpdateStatus(selectedOrder.id, "DELIVERED")}
// //                     disabled={selectedOrder.status === "DELIVERED" || selectedOrder.status === "CANCELLED"}
// //                     className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
// //                   >
// //                     Complete / Deliver
// //                   </Button>
// //                   <Button 
// //                     onClick={() => handleUpdateStatus(selectedOrder.id, "CANCELLED")}
// //                     disabled={selectedOrder.status === "CANCELLED" || selectedOrder.status === "DELIVERED"}
// //                     variant="destructive"
// //                     className="bg-red-950 hover:bg-red-900 text-red-400 border border-red-900 rounded-xl text-xs"
// //                   >
// //                     Cancel Order
// //                   </Button>
// //                 </div>
// //               </div>
// //             </>
// //           )}
// //         </SheetContent>
// //       </Sheet>
// //     </div>
// //   );
// // }



// "use client";

// import { useState, useEffect, useMemo, useCallback } from "react";
// import { 
//   Search, RefreshCw, Eye, CheckCircle, Clock, DollarSign, ShoppingBag, ChevronDown 
// } from "lucide-react";
// import { toast } from "sonner";
// import axios from "axios";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/Input";
// import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
// import { 
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, 
//   DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator 
// } from "@/components/ui/dropdown-menu";

// // ─── 1. Precise types based on your API response ───────────────────────────
// export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
// export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

// interface Product {
//   id: string;
//   name: string;
//   slug: string;
//   sku: string;
//   price: number;
//   image: string;
// }

// interface OrderItem {
//   id: string;
//   quantity: number;
//   price: number;
//   product: Product;
// }

// interface User {
//   name: string;
//   email: string;
// }

// interface Order {
//   id: string;
//   totalAmount: number;
//   status: OrderStatus; // 'status' in DB
//   paymentMethod: string;
//   paymentStatus: PaymentStatus;
//   shippingAddress: string; // Plain string data type
//   phone: string;
//   createdAt: string;
//   user: User;
//   orderItems: OrderItem[];
// }

// export default function OrdersManagementPage() {
//   // ─── States ─────────────────────────────────────────────────────────────────
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
//   const [drawerOpen, setDrawerOpen] = useState(false);

//   // Filter States
//   const [searchQuery, setSearchQuery] = useState("");
//   const [statusFilter, setStatusFilter] = useState<string>("ALL");
//   const [paymentFilter, setPaymentFilter] = useState<string>("ALL");

//   // ─── 2. Data fetching layer (connected to your single API) ────────────────────────
//   const loadOrdersData = useCallback(async (showToast = false) => {
//     setLoading(true);
//     try {
//       const res = await axios.get("/api/orders");
//       if (res.data.success) {
//         setOrders(res.data.orders);
//         if (showToast) toast.success("Data refreshed successfully 🔄");
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Error loading orders from server");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     loadOrdersData();
//   }, [loadOrdersData]);

//   // ─── 3. Order status update handler ──────────────────────────────────────────
//   const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
//     try {
//       const res = await axios.patch(`/api/admin/orders/${orderId}`, { status: newStatus });
//       if (res.data.success) {
//         setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
//         if (selectedOrder?.id === orderId) {
//           setSelectedOrder(prev => prev ? { ...prev, status: newStatus } : null);
//         }
//         toast.success(`Order status updated: ${newStatus}`);
//       }
//     } catch (err) {
//       toast.error("Failed to update status");
//     }
//   };

//   // ─── 4. Client-side dynamic stats calculation (useMemo) ──────────────────────
//   const stats = useMemo(() => {
//     const totalOrders = orders.length;
//     const pendingOrders = orders.filter(o => o.status === "PENDING").length;
//     const deliveredOrders = orders.filter(o => o.status === "DELIVERED").length;
    
//     // Sum of all orders except CANCELLED counted as revenue
//     const totalRevenue = orders
//       .filter(o => o.status !== "CANCELLED")
//       .reduce((sum, o) => sum + o.totalAmount, 0);

//     return { totalOrders, totalRevenue, pendingOrders, deliveredOrders };
//   }, [orders]);

//   // ─── 5. Client-side search and filter logic ──────────────────────────────────
//   const filteredOrders = useMemo(() => {
//     return orders.filter(order => {
//       const matchesSearch = 
//         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         order.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         order.phone?.includes(searchQuery);
      
//       const matchesStatus = statusFilter === "ALL" || order.status === statusFilter;
//       const matchesPayment = paymentFilter === "ALL" || order.paymentStatus === paymentFilter;

//       return matchesSearch && matchesStatus && matchesPayment;
//     });
//   }, [orders, searchQuery, statusFilter, paymentFilter]);

//   const resetFilters = () => {
//     setSearchQuery("");
//     setStatusFilter("ALL");
//     setPaymentFilter("ALL");
//     toast.info("Filters have been reset");
//   };

//   // ─── Badge Renderers ──────────────────────────────────────────────────────
//   const getOrderStatusBadge = (status: OrderStatus) => {
//     const config: Record<OrderStatus, { bg: string; text: string }> = {
//       PENDING: { bg: "bg-yellow-500/10 border-yellow-500/30", text: "text-yellow-400" },
//       CONFIRMED: { bg: "bg-blue-500/10 border-blue-500/30", text: "text-blue-400" },
//       PROCESSING: { bg: "bg-purple-500/10 border-purple-500/30", text: "text-purple-400" },
//       SHIPPED: { bg: "bg-indigo-500/10 border-indigo-500/30", text: "text-indigo-400" },
//       DELIVERED: { bg: "bg-emerald-500/10 border-emerald-500/30", text: "text-emerald-400" },
//       CANCELLED: { bg: "bg-red-500/10 border-red-500/30", text: "text-red-400" },
//     };
//     return (
//       <span className={`px-2.5 py-1 text-xs font-bold border rounded-lg ${config[status]?.bg || 'bg-zinc-800'} ${config[status]?.text || 'text-white'}`}>
//         {status}
//       </span>
//     );
//   };

//   const getPaymentStatusBadge = (status: PaymentStatus) => {
//     const config: Record<PaymentStatus, { bg: string; text: string }> = {
//       PENDING: { bg: "bg-zinc-800 border-zinc-700", text: "text-zinc-400" },
//       PAID: { bg: "bg-emerald-500/20 border-emerald-500/40", text: "text-emerald-400" },
//       FAILED: { bg: "bg-red-500/20 border-red-500/40", text: "text-red-400" },
//       REFUNDED: { bg: "bg-amber-500/20 border-amber-500/40", text: "text-amber-400" },
//     };
//     return (
//       <span className={`px-2 py-0.5 text-[11px] font-semibold border rounded-md ${config[status].bg} ${config[status].text}`}>
//         {status}
//       </span>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6 space-y-8">
//       {/* ─── Header ─────────────────────────────────────────────────────────── */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-black tracking-tight text-white">
//             Orders <span className="text-amber-400">Management</span>
//           </h1>
//           <p className="text-sm text-zinc-500 mt-1">Live database orders and payments tracking panel.</p>
//         </div>
//         <Button 
//           onClick={() => loadOrdersData(true)} 
//           disabled={loading}
//           className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 gap-2 rounded-xl"
//         >
//           <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
//         </Button>
//       </div>

//       {/* ─── Analytics Cards ────────────────────────────────────────────────── */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 relative overflow-hidden">
//           <div className="flex justify-between items-start">
//             <p className="text-xs font-bold text-zinc-500 uppercase">Total Revenue</p>
//             <DollarSign className="w-4 h-4 text-amber-400" />
//           </div>
//           <h3 className="text-2xl font-black text-amber-400 mt-2">
//             ₹{stats.totalRevenue.toLocaleString("en-IN")}
//           </h3>
//           <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl" />
//         </div>

//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
//           <div className="flex justify-between items-start">
//             <p className="text-xs font-bold text-zinc-500 uppercase">Total Orders</p>
//             <ShoppingBag className="w-4 h-4 text-zinc-400" />
//           </div>
//           <h3 className="text-2xl font-black text-white mt-2">{stats.totalOrders}</h3>
//         </div>

//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
//           <div className="flex justify-between items-start">
//             <p className="text-xs font-bold text-zinc-500 uppercase">Pending Review</p>
//             <Clock className="w-4 h-4 text-yellow-500" />
//           </div>
//           <h3 className="text-2xl font-black text-yellow-400 mt-2">{stats.pendingOrders}</h3>
//         </div>

//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
//           <div className="flex justify-between items-start">
//             <p className="text-xs font-bold text-zinc-500 uppercase">Delivered Orders</p>
//             <CheckCircle className="w-4 h-4 text-emerald-500" />
//           </div>
//           <h3 className="text-2xl font-black text-emerald-400 mt-2">{stats.deliveredOrders}</h3>
//         </div>
//       </div>

//       {/* ─── Dynamic Filters ────────────────────────────────────────────────── */}
//       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-center">
//         <div className="relative w-full md:flex-1">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
//           <Input 
//             placeholder="Search by Order ID, Customer Name, Phone Number..." 
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-9 bg-zinc-950 border-zinc-800 focus:border-amber-500/50 text-zinc-200 rounded-xl"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
//           <select 
//             value={statusFilter} 
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
//           >
//             <option value="ALL">All Order Status</option>
//             <option value="PENDING">Pending</option>
//             <option value="PROCESSING">Processing</option>
//             <option value="SHIPPED">Shipped</option>
//             <option value="DELIVERED">Delivered</option>
//             <option value="CANCELLED">Cancelled</option>
//           </select>

//           <select 
//             value={paymentFilter} 
//             onChange={(e) => setPaymentFilter(e.target.value)}
//             className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-medium text-zinc-300 focus:outline-none focus:border-amber-500/50"
//           >
//             <option value="ALL">All Payment Status</option>
//             <option value="PENDING">Pending</option>
//             <option value="PAID">Paid</option>
//             <option value="FAILED">Failed</option>
//             <option value="REFUNDED">Refunded</option>
//           </select>

//           {(searchQuery || statusFilter !== "ALL" || paymentFilter !== "ALL") && (
//             <Button onClick={resetFilters} variant="ghost" className="text-xs text-amber-400 hover:text-amber-300 gap-1">
//               Clear Filters
//             </Button>
//           )}
//         </div>
//       </div>

//       {/* ─── Orders Data Table ──────────────────────────────────────────────── */}
//       <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="border-b border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-bold uppercase tracking-wider">
//                 <th className="p-4">Order ID</th>
//                 <th className="p-4">Customer</th>
//                 <th className="p-4">Date</th>
//                 <th className="p-4">Items</th>
//                 <th className="p-4">Total Amount</th>
//                 <th className="p-4">Payment</th>
//                 <th className="p-4">Status</th>
//                 <th className="p-4 text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-zinc-800 text-sm">
//               {loading ? (
//                 Array.from({ length: 3 }).map((_, idx) => (
//                   <tr key={idx} className="animate-pulse">
//                     <td colSpan={8} className="p-4">
//                       <div className="h-6 bg-zinc-800/60 rounded-lg w-full" />
//                     </td>
//                   </tr>
//                 ))
//               ) : filteredOrders.length === 0 ? (
//                 <tr>
//                   <td colSpan={8} className="p-12 text-center text-zinc-500">
//                     No orders found.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredOrders.map((order) => {
//                   const itemsCount = order.orderItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;
//                   return (
//                     <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
//                       <td className="p-4 font-mono font-bold text-amber-400 text-xs truncate max-w-[120px]" title={order.id}>
//                         {order.id}
//                       </td>
//                       <td className="p-4">
//                         <div className="font-semibold text-zinc-200">{order.user?.name || "Customer"}</div>
//                         <div className="text-xs text-zinc-500">{order.phone}</div>
//                       </td>
//                       <td className="p-4 text-zinc-400 text-xs">
//                         {new Date(order.createdAt).toLocaleDateString('en-IN')}
//                       </td>
//                       <td className="p-4 text-zinc-300 font-medium">{itemsCount} Items</td>
//                       <td className="p-4 font-black text-white">₹{order.totalAmount.toLocaleString("en-IN")}</td>
//                       <td className="p-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
//                       <td className="p-4">{getOrderStatusBadge(order.status)}</td>
//                       <td className="p-4 text-right">
//                         <DropdownMenu>
//                           <DropdownMenuTrigger asChild>
//                             <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg">
//                               <ChevronDown className="w-4 h-4" />
//                             </Button>
//                           </DropdownMenuTrigger>
//                           <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl">
//                             <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase">Management</DropdownMenuLabel>
//                             <DropdownMenuItem 
//                               onClick={() => { setSelectedOrder(order); setDrawerOpen(true); }} 
//                               className="gap-2 focus:bg-zinc-800 focus:text-white cursor-pointer"
//                             >
//                               <Eye className="w-3.5 h-3.5 text-amber-400" /> View Details
//                             </DropdownMenuItem>
//                             <DropdownMenuSeparator className="bg-zinc-800" />
//                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "PROCESSING")} className="focus:bg-zinc-800 cursor-pointer">Mark Processing</DropdownMenuItem>
//                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "SHIPPED")} className="focus:bg-zinc-800 cursor-pointer">Mark Shipped</DropdownMenuItem>
//                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "DELIVERED")} className="focus:bg-zinc-800 text-emerald-400 focus:text-emerald-400 cursor-pointer">Mark Delivered</DropdownMenuItem>
//                             <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "CANCELLED")} className="focus:bg-zinc-800 text-red-400 focus:text-red-400 cursor-pointer">Cancel Order</DropdownMenuItem>
//                           </DropdownMenuContent>
//                         </DropdownMenu>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ─── Order Details Slide-out Sheet ──────────────────────────────────── */}
//       <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
//         <SheetContent className="bg-zinc-900 border-l border-zinc-800 text-zinc-100 sm:max-w-xl overflow-y-auto">
//           {selectedOrder && (
//             <>
//               <SheetHeader className="border-b border-zinc-800 pb-4">
//                 <SheetTitle className="text-zinc-100 font-black tracking-tight">
//                   Order <span className="text-amber-400">Details</span>
//                 </SheetTitle>
//                 <div className="text-xs font-mono text-zinc-500 mt-1">ID: {selectedOrder.id}</div>
//               </SheetHeader>

//               <div className="space-y-6 mt-6">
//                 {/* Customer Details */}
//                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Customer Details</h4>
//                   <div className="space-y-1 text-sm">
//                     <div className="font-semibold text-zinc-200">{selectedOrder.user?.name || "Customer"}</div>
//                     <div className="text-zinc-400">{selectedOrder.user?.email}</div>
//                     <div className="text-zinc-400">Phone: {selectedOrder.phone}</div>
//                   </div>
//                 </div>

//                 {/* Shipping Address */}
//                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl">
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Shipping Address</h4>
//                   <p className="text-sm text-zinc-300 leading-relaxed">
//                     {selectedOrder.shippingAddress}
//                   </p>
//                 </div>

//                 {/* Product Items */}
//                 <div>
//                   <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">Ordered Products</h4>
//                   <div className="space-y-2">
//                     {selectedOrder.orderItems?.map((item) => (
//                       <div key={item.id} className="flex justify-between items-center bg-zinc-950 border border-zinc-800 p-3 rounded-xl">
//                         <div>
//                           <div className="text-sm font-bold text-zinc-200">{item.product?.name || "Product"}</div>
//                           <div className="text-xs text-zinc-500">SKU: {item.product?.sku || "N/A"} | Qty: {item.quantity}</div>
//                         </div>
//                         <div className="text-sm font-black text-white">
//                           ₹{(item.price * item.quantity).toLocaleString("en-IN")}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Summary Billing */}
//                 <div className="border-t border-zinc-800 pt-4 space-y-2">
//                   <div className="flex justify-between text-sm text-zinc-400">
//                     <span>Payment Method</span>
//                     <span className="font-medium text-zinc-200">{selectedOrder.paymentMethod}</span>
//                   </div>
//                   <div className="flex justify-between text-sm text-zinc-400">
//                     <span>Payment Status</span>
//                     <span>{getPaymentStatusBadge(selectedOrder.paymentStatus)}</span>
//                   </div>
//                   <div className="flex justify-between text-base font-black text-white pt-2 border-t border-zinc-800/60">
//                     <span>Grand Total</span>
//                     <span className="text-amber-400">₹{selectedOrder.totalAmount.toLocaleString("en-IN")}</span>
//                   </div>
//                 </div>

//                 {/* Inline Status Actions inside Sidebar */}
//                 <div className="bg-zinc-950 p-4 border border-zinc-800 rounded-xl flex gap-2">
//                   <Button 
//                     onClick={() => handleUpdateStatus(selectedOrder.id, "DELIVERED")}
//                     disabled={selectedOrder.status === "DELIVERED" || selectedOrder.status === "CANCELLED"}
//                     className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs"
//                   >
//                     Complete / Deliver
//                   </Button>
//                   <Button 
//                     onClick={() => handleUpdateStatus(selectedOrder.id, "CANCELLED")}
//                     disabled={selectedOrder.status === "CANCELLED" || selectedOrder.status === "DELIVERED"}
//                     variant="destructive"
//                     className="bg-red-950 hover:bg-red-900 text-red-400 border border-red-900 rounded-xl text-xs"
//                   >
//                     Cancel Order
//                   </Button>
//                 </div>
//               </div>
//             </>
//           )}
//         </SheetContent>
//       </Sheet>
//     </div>
//   );
// }
"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsCards } from "@/components/StatsCards";
import { OrderFilters, OrderFiltersState } from "@/components/OrderFilters";
import { OrderTable } from "@/components/OrderTable";
import { OrderDetailsSheet } from "@/components/OrderDetailsSheet";
import { adminOrderController } from "@/app/dashboard/orders/order.contolller";
import { Order, OrderStats, OrderStatus } from "@/services/order.service";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<OrderStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filters, setFilters] = useState<OrderFiltersState>({
    search: "",
    status: "ALL",
    paymentStatus: "ALL",
  });

  const loadOrders = useCallback(async (showToast = false) => {
    setLoading(true);
    const result = await adminOrderController.getOrders();
    if (result.success && result.data) {
      setOrders(result.data.orders);
      if (showToast) toast.success("Orders refreshed");
    } else {
      toast.error(result.error || "Failed to load orders");
    }
    setLoading(false);
  }, []);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    const result = await adminOrderController.getOrderStats();
    if (result.success && result.data) {
      setStats(result.data.stats);
    }
    setStatsLoading(false);
  }, []);

  useEffect(() => {
    loadOrders();
    loadStats();
  }, [loadOrders, loadStats]);

  const handleRefresh = () => {
    loadOrders(true);
    loadStats();
  };

  const handleStatusUpdate = useCallback(
    async (orderId: string, status: OrderStatus) => {
      setUpdating(true);
      const result = await adminOrderController.updateOrderStatus(orderId, status);
      if (result.success && result.data) {
        const updated = result.data.order;
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? updated : o))
        );
        if (selectedOrder?.id === orderId) {
          setSelectedOrder(updated);
        }
        toast.success(`Status updated to ${status}`);
        // Refresh stats in background
        loadStats();
      } else {
        toast.error(result.error || "Failed to update status");
      }
      setUpdating(false);
    },
    [selectedOrder, loadStats]
  );

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setSheetOpen(true);
  };

  const filteredOrders = useMemo(() => {
    const q = filters.search.toLowerCase();
    return orders.filter((order) => {
      const matchSearch =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.user.name.toLowerCase().includes(q) ||
        order.user.email.toLowerCase().includes(q) ||
        order.phone.includes(q);
      const matchStatus =
        filters.status === "ALL" || order.status === filters.status;
      const matchPayment =
        filters.paymentStatus === "ALL" ||
        order.paymentStatus === filters.paymentStatus;
      return matchSearch && matchStatus && matchPayment;
    });
  }, [orders, filters]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
            Orders <span className="text-amber-400">Management</span>
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Track, manage, and update all customer orders.
          </p>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={loading}
          className="bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 gap-2 rounded-xl"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Stats */}
      <StatsCards stats={stats} loading={statsLoading} />

      {/* Filters */}
      <OrderFilters filters={filters} onChange={setFilters} />

      {/* Results count */}
      {!loading && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">
            {filteredOrders.length === orders.length
              ? `${orders.length} orders`
              : `${filteredOrders.length} of ${orders.length} orders`}
          </span>
        </div>
      )}

      {/* Table */}
      <OrderTable
        orders={filteredOrders}
        loading={loading}
        onViewDetails={handleViewDetails}
        onStatusUpdate={handleStatusUpdate}
        updating={updating}
      />

      {/* Details Sheet */}
      <OrderDetailsSheet
        order={selectedOrder}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onStatusUpdate={handleStatusUpdate}
        updating={updating}
      />
    </div>
  );
}