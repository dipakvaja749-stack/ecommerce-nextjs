"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface OrderFiltersState {
  search: string;
  status: string;
  paymentStatus: string;
}

interface OrderFiltersProps {
  filters: OrderFiltersState;
  onChange: (filters: OrderFiltersState) => void;
}

export function OrderFilters({ filters, onChange }: OrderFiltersProps) {
  const hasActiveFilters =
    filters.search || filters.status !== "ALL" || filters.paymentStatus !== "ALL";

  const update = (partial: Partial<OrderFiltersState>) =>
    onChange({ ...filters, ...partial });

  const reset = () =>
    onChange({ search: "", status: "ALL", paymentStatus: "ALL" });

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      <div className="relative flex-1 min-w-0">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4 pointer-events-none" />
        <Input
          placeholder="Search by Order ID, customer name…"
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="pl-9 bg-zinc-950 border-zinc-800 focus-visible:ring-amber-500/30 focus-visible:border-amber-500/50 text-zinc-200 rounded-xl placeholder:text-zinc-600"
        />
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <Select
          value={filters.status}
          onValueChange={(v) => update({ status: v })}
        >
          <SelectTrigger className="w-44 bg-zinc-950 border-zinc-800 text-zinc-300 rounded-xl focus:ring-amber-500/30 text-xs">
            <SelectValue placeholder="Order Status" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-300">
            <SelectItem value="ALL">All Statuses</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="PROCESSING">Processing</SelectItem>
            <SelectItem value="SHIPPED">Shipped</SelectItem>
            <SelectItem value="DELIVERED">Delivered</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.paymentStatus}
          onValueChange={(v) => update({ paymentStatus: v })}
        >
          <SelectTrigger className="w-44 bg-zinc-950 border-zinc-800 text-zinc-300 rounded-xl focus:ring-amber-500/30 text-xs">
            <SelectValue placeholder="Payment Status" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-300">
            <SelectItem value="ALL">All Payments</SelectItem>
            <SelectItem value="PENDING">Pending</SelectItem>
            <SelectItem value="PAID">Paid</SelectItem>
            <SelectItem value="FAILED">Failed</SelectItem>
            <SelectItem value="REFUNDED">Refunded</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={reset}
            className="text-amber-400 hover:text-amber-300 hover:bg-zinc-800 gap-1 rounded-xl text-xs"
          >
            <X className="w-3 h-3" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}