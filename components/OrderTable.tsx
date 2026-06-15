"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { Order, OrderStatus, PaymentStatus } from "@/services/order.service";

const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  CONFIRMED: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  PROCESSING: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  SHIPPED: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  DELIVERED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  CANCELLED: "bg-red-500/10 text-red-400 border-red-500/30",
};

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  PENDING: "bg-zinc-800 text-zinc-400 border-zinc-700",
  PAID: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  FAILED: "bg-red-500/10 text-red-400 border-red-500/30",
  REFUNDED: "bg-amber-500/10 text-amber-400 border-amber-500/30",
};

const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const PAGE_SIZE = 10;

interface OrderTableProps {
  orders: Order[];
  loading: boolean;
  onViewDetails: (order: Order) => void;
  onStatusUpdate: (orderId: string, status: OrderStatus) => Promise<void>;
  updating: boolean;
}

export function OrderTable({
  orders,
  loading,
  onViewDetails,
  onStatusUpdate,
  updating,
}: OrderTableProps) {
  const [page, setPage] = useState(1);
  const [confirmDialog, setConfirmDialog] = useState<{
    orderId: string;
    status: OrderStatus;
    label: string;
  } | null>(null);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));
  const paginated = orders.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleStatusClick = (orderId: string, status: OrderStatus) => {
    setConfirmDialog({ orderId, status, label: STATUS_LABELS[status] });
  };

  const confirmStatusUpdate = async () => {
    if (!confirmDialog) return;
    await onStatusUpdate(confirmDialog.orderId, confirmDialog.status);
    setConfirmDialog(null);
  };

  return (
    <>
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 w-[130px]">
                  Order ID
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80">
                  Customer
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 hidden md:table-cell">
                  Email
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 text-right">
                  Total
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 hidden lg:table-cell">
                  Method
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80">
                  Payment
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80">
                  Status
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 hidden md:table-cell">
                  Date
                </TableHead>
                <TableHead className="text-zinc-500 text-[11px] uppercase tracking-wider font-bold bg-zinc-900/80 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <TableRow key={i} className="border-zinc-800">
                    {Array.from({ length: 9 }).map((_, j) => (
                      <TableCell key={j} className="py-4">
                        <Skeleton className="h-4 bg-zinc-800 rounded" style={{ width: `${60 + Math.random() * 40}%` }} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : paginated.length === 0 ? (
                <TableRow className="border-zinc-800">
                  <TableCell
                    colSpan={9}
                    className="py-20 text-center text-zinc-500"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <p className="text-4xl">📭</p>
                      <p className="font-semibold text-zinc-400">No orders found</p>
                      <p className="text-sm">Try adjusting your filters</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((order) => {
                  const transitions = VALID_TRANSITIONS[order.status];
                  return (
                    <TableRow
                      key={order.id}
                      className="border-zinc-800 hover:bg-zinc-800/30 transition-colors"
                    >
                      <TableCell className="py-3">
                        <span className="font-mono text-[11px] font-bold text-amber-400 truncate block max-w-[110px]" title={order.id}>
                          {order.id.slice(0, 8)}…
                        </span>
                      </TableCell>
                      <TableCell className="py-3">
                        <div className="font-semibold text-zinc-200 text-sm">
                          {order.user.name || "Guest"}
                        </div>
                        <div className="text-[11px] text-zinc-500 md:hidden">
                          {order.user.email}
                        </div>
                      </TableCell>
                      <TableCell className="py-3 hidden md:table-cell">
                        <span className="text-xs text-zinc-400 truncate block max-w-[180px]">
                          {order.user.email}
                        </span>
                      </TableCell>
                      <TableCell className="py-3 text-right font-black text-white text-sm">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell className="py-3 hidden lg:table-cell">
                        <span className="text-xs text-zinc-400 capitalize">
                          {order.paymentMethod}
                        </span>
                      </TableCell>
                      <TableCell className="py-3">
                        <Badge
                          className={`${PAYMENT_STATUS_STYLES[order.paymentStatus]} border text-[10px] font-bold`}
                        >
                          {order.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-3">
                        <Badge
                          className={`${ORDER_STATUS_STYLES[order.status]} border text-[10px] font-bold`}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-3 hidden md:table-cell">
                        <span className="text-xs text-zinc-500">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </TableCell>
                      <TableCell className="py-3 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg"
                              disabled={updating}
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="bg-zinc-900 border-zinc-800 text-zinc-300 rounded-xl min-w-[160px]"
                          >
                            <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase tracking-wider">
                              Actions
                            </DropdownMenuLabel>
                            <DropdownMenuItem
                              onClick={() => onViewDetails(order)}
                              className="gap-2 focus:bg-zinc-800 focus:text-white cursor-pointer text-sm"
                            >
                              <Eye className="w-3.5 h-3.5 text-amber-400" />
                              View Details
                            </DropdownMenuItem>

                            {transitions.length > 0 && (
                              <>
                                <DropdownMenuSeparator className="bg-zinc-800" />
                                <DropdownMenuLabel className="text-zinc-500 text-[10px] uppercase tracking-wider">
                                  Update Status
                                </DropdownMenuLabel>
                                {transitions.map((s) => (
                                  <DropdownMenuItem
                                    key={s}
                                    onClick={() =>
                                      handleStatusClick(order.id, s)
                                    }
                                    className={`focus:bg-zinc-800 cursor-pointer text-sm ${
                                      s === "CANCELLED"
                                        ? "text-red-400 focus:text-red-400"
                                        : s === "DELIVERED"
                                        ? "text-emerald-400 focus:text-emerald-400"
                                        : ""
                                    }`}
                                  >
                                    → {STATUS_LABELS[s]}
                                  </DropdownMenuItem>
                                ))}
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {!loading && orders.length > PAGE_SIZE && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-800">
            <p className="text-xs text-zinc-500">
              Showing{" "}
              <span className="text-zinc-300 font-semibold">
                {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, orders.length)}
              </span>{" "}
              of <span className="text-zinc-300 font-semibold">{orders.length}</span> orders
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:bg-zinc-800 text-zinc-400 rounded-lg"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  size="icon"
                  className={`h-7 w-7 rounded-lg text-xs font-bold ${
                    page === i + 1
                      ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                      : "hover:bg-zinc-800 text-zinc-500"
                  }`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:bg-zinc-800 text-zinc-400 rounded-lg"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Confirm Status Change Dialog */}
      <AlertDialog
        open={!!confirmDialog}
        onOpenChange={(o) => !o && setConfirmDialog(null)}
      >
        <AlertDialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Status Update</AlertDialogTitle>
            <AlertDialogDescription className="text-zinc-400">
              Are you sure you want to move this order to{" "}
              <span className="font-bold text-zinc-200">
                {confirmDialog?.label}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 rounded-xl">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmStatusUpdate}
              className={`rounded-xl font-bold ${
                confirmDialog?.status === "CANCELLED"
                  ? "bg-red-600 hover:bg-red-500"
                  : "bg-amber-500 hover:bg-amber-400 text-zinc-900"
              }`}
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}