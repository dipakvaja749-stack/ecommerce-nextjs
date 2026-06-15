// import api from "@/app/lib/axios";

// import api from "@/app/lib/axios";

// export const adminOrderClient = {
//   getOrders: async () => {
//     const res = await api.get(
//       "/api/orders"
//     );

//     return res.data;
//   },

//   getOrderStats: async () => {
//     const res = await api.get(
//       "/api/orders/stats"
//     );

//     return res.data;
//   },

//   updateOrderStatus: async (
//     id: string,
//     status: string
//   ) => {
//     const res = await api.patch(
//       `/api/orders/${id}`,
//       { status }
//     );

//     return res.data;
//   },
// };
import api from "@/app/lib/axios";
import {
  Order,
  OrderStats,
  OrderStatus,
} from "@/types/ordertypes";

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export const adminOrderController = {
  async getOrders(): Promise<
    ApiResponse<{ orders: Order[] }>
  > {
    try {
      const res = await api.get("/api/orders");

      return {
        success: true,
        data: {
          orders: res.data.orders,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error:
          error?.response?.data?.message ||
          "Failed to fetch orders",
      };
    }
  },

  async getOrderStats(): Promise<
    ApiResponse<{ stats: OrderStats }>
  > {
    try {
      const res = await api.get(
        "/api/orders/stats"
      );

      return {
        success: true,
        data: {
          stats: res.data.stats,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error:
          error?.response?.data?.message ||
          "Failed to fetch stats",
      };
    }
  },

  async updateOrderStatus(
    id: string,
    status: OrderStatus
  ): Promise<
    ApiResponse<{ order: Order }>
  > {
    try {
      const res = await api.patch(
        `/api/orders/${id}`,
        {
          status,
        }
      );

      return {
        success: true,
        data: {
          order: res.data.order,
        },
      };
    } catch (error: any) {
      return {
        success: false,
        error:
          error?.response?.data?.message ||
          "Failed to update order",
      };
    }
  },
};