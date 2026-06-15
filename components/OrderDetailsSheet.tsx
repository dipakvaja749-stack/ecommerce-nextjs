"use client";

import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/Separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Order, OrderStatus, PaymentStatus } from "@/services/order.service";
import { MapPin, Phone, Mail, User, Calendar, CreditCard } from "lucide-react";

const ORDER_STATUS_STYLES: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  },
  CONFIRMED: {
    label: "Confirmed",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  },
  PROCESSING: {
    label: "Processing",
    className: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  },
  SHIPPED: {
    label: "Shipped",
    className: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
  },
  DELIVERED: {
    label: "Delivered",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-red-500/10 text-red-400 border-red-500/30",
  },
};

const PAYMENT_STATUS_STYLES: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-zinc-800 text-zinc-400 border-zinc-700",
  },
  PAID: {
    label: "Paid",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  FAILED: {
    label: "Failed",
    className: "bg-red-500/10 text-red-400 border-red-500/30",
  },
  REFUNDED: {
    label: "Refunded",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  },
};

const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

interface OrderDetailsSheetProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStatusUpdate: (orderId: string, status: OrderStatus) => Promise<void>;
  updating: boolean;
}

export function OrderDetailsSheet({
  order,
  open,
  onOpenChange,
  onStatusUpdate,
  updating,
}: OrderDetailsSheetProps) {
  if (!order) return null;

  const allowedTransitions = VALID_TRANSITIONS[order.status];
  const canUpdate = allowedTransitions.length > 0;

  const orderStatus = ORDER_STATUS_STYLES[order.status];
  const paymentStatus = PAYMENT_STATUS_STYLES[order.paymentStatus];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-zinc-900 border-l border-zinc-800 text-zinc-100 sm:max-w-lg w-full overflow-y-auto p-0">
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-zinc-800 sticky top-0 bg-zinc-900 z-10">
          <div className="flex items-start justify-between">
            <div>
              <SheetTitle className="text-zinc-100 font-black text-lg tracking-tight">
                Order <span className="text-amber-400">Details</span>
              </SheetTitle>
              <p className="text-[11px] font-mono text-zinc-500 mt-0.5 truncate max-w-[300px]">
                {order.id}
              </p>
            </div>
            <Badge className={`${orderStatus.className} border text-xs font-bold shrink-0`}>
              {orderStatus.label}
            </Badge>
          </div>
        </SheetHeader>

        <div className="p-6 space-y-5">
          {/* Customer Information */}
          <section className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
              Customer Information
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span className="font-semibold text-zinc-200">
                  {order.user.name || "Guest User"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span className="text-zinc-400">{order.user.email || "—"}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                <span className="text-zinc-400">{order.phone}</span>
              </div>
            </div>
          </section>

          {/* Shipping Address */}
          <section className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Shipping Address
            </h4>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-3.5 h-3.5 text-zinc-500 mt-0.5 shrink-0" />
              <p className="text-zinc-300 leading-relaxed">{order.shippingAddress}</p>
            </div>
          </section>

          {/* Order Meta */}
          <section className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Order Information
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-zinc-500 text-xs mb-0.5">Order Date</p>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-zinc-600" />
                  <span className="text-zinc-300">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-0.5">Payment Method</p>
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-3 h-3 text-zinc-600" />
                  <span className="text-zinc-300 capitalize">
                    {order.paymentMethod}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-0.5">Payment Status</p>
                <Badge
                  className={`${paymentStatus.className} border text-[10px] font-bold`}
                >
                  {paymentStatus.label}
                </Badge>
              </div>
              <div>
                <p className="text-zinc-500 text-xs mb-0.5">Order Status</p>
                <Badge
                  className={`${orderStatus.className} border text-[10px] font-bold`}
                >
                  {orderStatus.label}
                </Badge>
              </div>
            </div>
          </section>

          {/* Order Items */}
          <section className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Order Items ({order.orderItems.length})
            </h4>
            <div className="space-y-2">
              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-lg bg-zinc-800 overflow-hidden shrink-0 border border-zinc-700">
                    {item.product.image ? (
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">
                        N/A
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-zinc-200 truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      SKU: {item.product.sku} · Qty: {item.quantity}
                    </p>
                    <p className="text-xs text-zinc-400">
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>
                  </div>
                  <div className="text-sm font-black text-white shrink-0">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Total */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-zinc-400">Grand Total</span>
              <span className="text-xl font-black text-amber-400">
                ₹{order.totalAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <Separator className="bg-zinc-800" />

          {/* Status Update */}
          <section className="space-y-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Update Status
            </h4>
            {canUpdate ? (
              <div className="flex gap-2">
                <Select
                  disabled={updating}
                  onValueChange={(val) =>
                    onStatusUpdate(order.id, val as OrderStatus)
                  }
                >
                  <SelectTrigger className="flex-1 bg-zinc-950 border-zinc-800 text-zinc-300 rounded-xl text-xs focus:ring-amber-500/30">
                    <SelectValue placeholder="Move to…" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-300">
                    {allowedTransitions.map((s) => (
                      <SelectItem key={s} value={s}>
                        {ORDER_STATUS_STYLES[s].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="border-zinc-700 text-zinc-500 rounded-xl text-xs"
                >
                  {updating ? "Saving…" : "Select above"}
                </Button>
              </div>
            ) : (
              <p className="text-xs text-zinc-500 italic">
                No further status transitions available for{" "}
                <span className={`font-semibold ${orderStatus.className.split(" ")[1]}`}>
                  {order.status}
                </span>{" "}
                orders.
              </p>
            )}
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}