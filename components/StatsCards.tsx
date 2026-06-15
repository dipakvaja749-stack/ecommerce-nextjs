"use client";

import {
  ShoppingBag,
  DollarSign,
  Clock,
  Cog,
  Truck,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderStats } from "@/services/order.service";

interface StatsCardsProps {
  stats: OrderStats | null;
  loading: boolean;
}

const statConfig = [
  {
    key: "totalOrders" as keyof OrderStats,
    label: "Total Orders",
    icon: ShoppingBag,
    color: "text-zinc-300",
    accent: "bg-zinc-800",
    glow: "",
  },
  {
    key: "totalRevenue" as keyof OrderStats,
    label: "Total Revenue",
    icon: DollarSign,
    color: "text-amber-400",
    accent: "bg-amber-500/10",
    glow: "bg-amber-500/5",
    isCurrency: true,
  },
  {
    key: "pendingOrders" as keyof OrderStats,
    label: "Pending",
    icon: Clock,
    color: "text-yellow-400",
    accent: "bg-yellow-500/10",
    glow: "",
  },
  {
    key: "processingOrders" as keyof OrderStats,
    label: "Processing",
    icon: Cog,
    color: "text-purple-400",
    accent: "bg-purple-500/10",
    glow: "",
  },
  {
    key: "shippedOrders" as keyof OrderStats,
    label: "Shipped",
    icon: Truck,
    color: "text-indigo-400",
    accent: "bg-indigo-500/10",
    glow: "",
  },
  {
    key: "deliveredOrders" as keyof OrderStats,
    label: "Delivered",
    icon: CheckCircle,
    color: "text-emerald-400",
    accent: "bg-emerald-500/10",
    glow: "",
  },
  {
    key: "cancelledOrders" as keyof OrderStats,
    label: "Cancelled",
    icon: XCircle,
    color: "text-red-400",
    accent: "bg-red-500/10",
    glow: "",
  },
];

export function StatsCards({ stats, loading }: StatsCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <Card key={i} className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-4 space-y-2">
              <Skeleton className="h-3 w-16 bg-zinc-800" />
              <Skeleton className="h-7 w-12 bg-zinc-800" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
      {statConfig.map(({ key, label, icon: Icon, color, accent, glow, isCurrency }) => {
        const value = stats?.[key] ?? 0;
        const display = isCurrency
          ? `₹${Number(value).toLocaleString("en-IN")}`
          : String(value);

        return (
          <Card
            key={key}
            className="bg-zinc-900 border-zinc-800 relative overflow-hidden hover:border-zinc-700 transition-colors"
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  {label}
                </p>
                <div className={`p-1.5 rounded-lg ${accent}`}>
                  <Icon className={`w-3 h-3 ${color}`} />
                </div>
              </div>
              <p className={`text-xl font-black ${color}`}>{display}</p>
              {glow && (
                <div className={`absolute top-0 right-0 w-16 h-16 ${glow} rounded-full blur-xl`} />
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}