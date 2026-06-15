// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // import { adminOrderRepository }
// // //   from "@/repositories/order.repository";

// // // export class AdminOrderService {

// // //   async getOrders() {
// // //     return adminOrderRepository.getOrders();
// // //   }

// // //   async getOrderById(id: string) {
// // //     return adminOrderRepository.getOrderById(id);
// // //   }

// // //   async updateOrderStatus(
// // //     id: string,
// // //     status: string
// // //   ) {
// // //     return adminOrderRepository.updateOrderStatus(
// // //       id,
// // //       status
// // //     );
// // //   }

// // //   async getOrderStats() {
// // //     return adminOrderRepository.getOrderStats();
// // //   }
// // // }

// // // export const adminOrderService =
// // //   new AdminOrderService();

// // import { adminOrderRepository } from "@/repositories/order.repository";
// // import { Order, OrderStatus } from "@/types/ordertypes";


// // export class AdminOrderService {
// //   // Prisma ના ડેટાને ફ્રન્ટએન્ડ ટાઇપ્સમાં કન્વર્ટ કરતું પ્રાઇવેટ મેપર ફંક્શન
// // private mapToFrontEndOrder(prismaOrder: any) {
// //   return {
// //     id: prismaOrder.id,

// //     totalAmount: prismaOrder.totalAmount,

// //     status: prismaOrder.status,

// //     paymentMethod: prismaOrder.paymentMethod,

// //     paymentStatus: prismaOrder.paymentStatus,

// //     shippingAddress: prismaOrder.shippingAddress,

// //     phone: prismaOrder.phone,

// //     createdAt: prismaOrder.createdAt.toISOString(),

// //     user: {
// //       name: prismaOrder.user?.name || "Guest User",
// //       email: prismaOrder.user?.email || "",
// //     },

// //     orderItems:
// //       prismaOrder.orderItems?.map((item: any) => ({
// //         id: item.id,
// //         quantity: item.quantity,
// //         price: item.price,

// //         product: {
// //           id: item.product?.id,
// //           name: item.product?.name,
// //           slug: item.product?.slug,
// //           sku: item.product?.sku,
// //           price: item.product?.price,
// //           image: item.product?.image || "",
// //         },
// //       })) || [],
// //   };
// // }

// //   async getOrders(): Promise<Order[]> {
// //     const rawOrders = await adminOrderRepository.getOrders();
// //     return rawOrders.map((order) => this.mapToFrontEndOrder(order));
// //   }

// //   async getOrderById(id: string): Promise<Order | null> {
// //     const order = await adminOrderRepository.getOrderById(id);
// //     if (!order) return null;
// //     return this.mapToFrontEndOrder(order);
// //   }

// //   async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
// //     const updated = await adminOrderRepository.updateOrderStatus(id, status);
// //     // ફ્રેશ ડેટા વિથ રિલેશન્સ મેળવવા માટે આઈડી થી પાછો ફેચ કરીએ જેથી પ્રોપર મેપિંગ થાય
// //     const fullOrder = await adminOrderRepository.getOrderById(updated.id);
// //     return this.mapToFrontEndOrder(fullOrder);
// //   }

// //   async getOrderStats() {
// //     return adminOrderRepository.getOrderStats();
// //   }
// // }

// // export const adminOrderService = new AdminOrderService();
// import { adminOrderRepository } from "@/repositories/order.repository";
// import { Order, OrderStatus } from "@/types/ordertypes";

// export class AdminOrderService {
//   private mapToFrontEndOrder(prismaOrder: any): Order {
//     return {
//       id: prismaOrder.id,

//       totalAmount: prismaOrder.totalAmount,

//       status: prismaOrder.status,

//       paymentMethod: prismaOrder.paymentMethod,

//       paymentStatus: prismaOrder.paymentStatus,

//       shippingAddress: prismaOrder.shippingAddress,

//       phone: prismaOrder.phone,

//       createdAt: prismaOrder.createdAt.toISOString(),

//       user: {
//         name: prismaOrder.user?.name || "Guest User",
//         email: prismaOrder.user?.email || "",
//       },

//       orderItems:
//         prismaOrder.orderItems?.map((item: any) => ({
//           id: item.id,
//           quantity: item.quantity,
//           price: item.price,

//           product: {
//             id: item.product?.id,
//             name: item.product?.name,
//             slug: item.product?.slug,
//             sku: item.product?.sku,
//             price: item.product?.price,
//             image: item.product?.image || "",
//           },
//         })) || [],
//     };
//   }

//   async getOrders(): Promise<Order[]> {
//     try {
//       const rawOrders = await adminOrderRepository.getOrders();

//       return rawOrders.map((order) =>
//         this.mapToFrontEndOrder(order)
//       );
//     } catch (error) {
//       console.error("GET ORDERS SERVICE ERROR:", error);
//       throw error;
//     }
//   }

//   async getOrderById(id: string): Promise<Order | null> {
//     try {
//       const order =
//         await adminOrderRepository.getOrderById(id);

//       if (!order) return null;

//       return this.mapToFrontEndOrder(order);
//     } catch (error) {
//       console.error("GET ORDER BY ID ERROR:", error);
//       throw error;
//     }
//   }

//   async updateOrderStatus(
//     id: string,
//     status: OrderStatus
//   ): Promise<Order> {
//     await adminOrderRepository.updateOrderStatus(
//       id,
//       status
//     );

//     const updatedOrder =
//       await adminOrderRepository.getOrderById(id);

//     if (!updatedOrder) {
//       throw new Error("Order not found");
//     }

//     return this.mapToFrontEndOrder(updatedOrder);
//   }

//   async getOrderStats() {
//     return adminOrderRepository.getOrderStats();
//   }
// }

// export const adminOrderService =
//   new AdminOrderService();



import { adminOrderRepository } from "@/repositories/order.repository";

import { getRedisClient } from "@/app/lib/redis";
export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  image?: string;
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;

  product: Product;
}

export interface OrderUser {
  name: string;
  email: string;
}

export interface Order {
  id: string;

  totalAmount: number;

  status: OrderStatus;

  paymentMethod: string;

  paymentStatus: PaymentStatus;

  shippingAddress: string;

  phone: string;

  createdAt: string;

  user: OrderUser;

  orderItems: OrderItem[];
}

export interface OrderStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  processingOrders: number;
  shippedOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
}

const validTransitions: Record<
  OrderStatus,
  OrderStatus[]
> = {
  PENDING: [
    "CONFIRMED",
    "CANCELLED",
  ],

  CONFIRMED: [
    "PROCESSING",
    "CANCELLED",
  ],

  PROCESSING: [
    "SHIPPED",
    "CANCELLED",
  ],

  SHIPPED: [
    "DELIVERED",
  ],

  DELIVERED: [],

  CANCELLED: [],
};
export class AdminOrderService {
  private mapToFrontEndOrder(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    prismaOrder: any
  ): Order {
    return {
      id: prismaOrder.id,

      totalAmount:
        prismaOrder.totalAmount,

      status:
        prismaOrder.status,

      paymentMethod:
        prismaOrder.paymentMethod,

      paymentStatus:
        prismaOrder.paymentStatus,

      shippingAddress:
        prismaOrder.shippingAddress,

      phone:
        prismaOrder.phone,

      createdAt:
        prismaOrder.createdAt.toISOString(),

      user: {
        name:
          prismaOrder.user?.name ||
          "Guest User",

        email:
          prismaOrder.user?.email ||
          "",
      },

      orderItems:
        prismaOrder.orderItems?.map(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (item: any) => ({
            id: item.id,

            quantity:
              item.quantity,

            price: item.price,

            product: {
              id: item.product?.id,

              name:
                item.product?.name,

              slug:
                item.product?.slug,

              sku:
                item.product?.sku,

              price:
                item.product?.price,

              image:
                item.product?.image ||
                "",
            },
          })
        ) || [],
    };
  }

  /**
   * GET ALL ORDERS
   */
  async getOrders(): Promise<Order[]> {
    try {
      const redis =
        await getRedisClient();

      const cacheKey =
        "admin:orders";

      const cachedOrders =
        await redis.get(cacheKey);

      if (cachedOrders) {
        console.log(
          "✅ Orders fetched from Redis"
        );

        return JSON.parse(
          cachedOrders
        );
      }

      const rawOrders =
        await adminOrderRepository.getOrders();

      const orders =
        rawOrders.map((order) =>
          this.mapToFrontEndOrder(
            order
          )
        );

      await redis.set(
        cacheKey,
        JSON.stringify(orders),
        {
          EX: 120,
        }
      );

      console.log(
        "✅ Orders fetched from Database"
      );

      return orders;
    } catch (error) {
      console.error(
        "GET ORDERS SERVICE ERROR:",
        error
      );

      throw error;
    }
  }

  /**
   * GET ORDER BY ID
   */
  async getOrderById(
    id: string
  ): Promise<Order | null> {
    try {
      const order =
        await adminOrderRepository.getOrderById(
          id
        );

      if (!order)
        return null;

      return this.mapToFrontEndOrder(
        order
      );
    } catch (error) {
      console.error(
        "GET ORDER BY ID ERROR:",
        error
      );

      throw error;
    }
  }

  /**
   * UPDATE ORDER STATUS
   */
  // async updateOrderStatus(
  //   id: string,
  //   status: OrderStatus
  // ): Promise<Order> {
  //   await adminOrderRepository.updateOrderStatus(
  //     id,
  //     status
  //   );

  //   const redis =
  //     await getRedisClient();

  //   await Promise.all([
  //     redis.del(
  //       "admin:orders"
  //     ),
  //     redis.del(
  //       "admin:order-stats"
  //     ),
  //   ]);

  //   console.log(
  //     "🗑️ Order Cache Cleared"
  //   );

  //   const updatedOrder =
  //     await adminOrderRepository.getOrderById(
  //       id
  //     );

  //   if (!updatedOrder) {
  //     throw new Error(
  //       "Order not found"
  //     );
  //   }

  //   return this.mapToFrontEndOrder(
  //     updatedOrder
  //   );
  // }
 async updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<Order> {

  const existingOrder =
    await adminOrderRepository.getOrderById(id);

  if (!existingOrder) {
    throw new Error(
      "Order not found"
    );
  }

  const allowedStatuses =
    validTransitions[
      existingOrder.status as OrderStatus
    ];

  if (
    !allowedStatuses.includes(status)
  ) {
    throw new Error(
      `Cannot change status from ${existingOrder.status} to ${status}`
    );
  }

  await adminOrderRepository.updateOrderStatus(
    id,
    status
  );

  // Redis clear
  const redis =
    await getRedisClient();

  await Promise.all([
    redis.del("admin:orders"),
    redis.del("admin:order-stats"),
  ]);

  const updatedOrder =
    await adminOrderRepository.getOrderById(
      id
    );

  if (!updatedOrder) {
    throw new Error(
      "Order not found"
    );
  }

  return this.mapToFrontEndOrder(
    updatedOrder
  );
}
  /**
   * ORDER STATS
   */
  async getOrderStats() {
    const redis =
      await getRedisClient();

    const cacheKey =
      "admin:order-stats";

    const cachedStats =
      await redis.get(cacheKey);

    if (cachedStats) {
      console.log(
        "✅ Order Stats fetched from Redis"
      );

      return JSON.parse(
        cachedStats
      );
    }

    const stats =
      await adminOrderRepository.getOrderStats();

    await redis.set(
      cacheKey,
      JSON.stringify(stats),
      {
        EX: 120,
      }
    );

    console.log(
      "✅ Order Stats fetched from Database"
    );

    return stats;
  }
}

export const adminOrderService =
  new AdminOrderService();