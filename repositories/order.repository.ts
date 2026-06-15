// // import prisma from "@/lib/prisma";

// // export class AdminOrderRepository {
// //   async getOrders() {
// //     return prisma.order.findMany({
// //       include: {
// //         user: true,
// //         orderItems: {
// //           include: {
// //             product: true,
// //           },
// //         },
// //       },
// //       orderBy: {
// //         createdAt: "desc",
// //       },
// //     });
// //   }

// //   async getOrderById(id: string) {
// //     return prisma.order.findUnique({
// //       where: { id },
// //       include: {
// //         user: true,
// //         orderItems: {
// //           include: {
// //             product: true,
// //           },
// //         },
// //       },
// //     });
// //   }

// //   async updateOrderStatus(
// //     id: string,
// //     status: any
// //   ) {
// //     return prisma.order.update({
// //       where: { id },
// //       data: { status },
// //     });
// //   }

// //   async getOrderStats() {
// //     const [
// //       totalOrders,
// //       pendingOrders,
// //       processingOrders,
// //       shippedOrders,
// //       deliveredOrders,
// //       cancelledOrders,
// //     ] = await Promise.all([
// //       prisma.order.count(),
// //       prisma.order.count({
// //         where: { status: "PENDING" },
// //       }),
// //       prisma.order.count({
// //         where: { status: "PROCESSING" },
// //       }),
// //       prisma.order.count({
// //         where: { status: "SHIPPED" },
// //       }),
// //       prisma.order.count({
// //         where: { status: "DELIVERED" },
// //       }),
// //       prisma.order.count({
// //         where: { status: "CANCELLED" },
// //       }),
// //     ]);

// //     return {
// //       totalOrders,
// //       pendingOrders,
// //       processingOrders,
// //       shippedOrders,
// //       deliveredOrders,
// //       cancelledOrders,
// //     };
// //   }
// // }

// // export const adminOrderRepository =
// //   new AdminOrderRepository();
// import prisma from "@/lib/prisma";
// import { OrderStatus } from "@/types/ordertypes";


// export class AdminOrderRepository {
//   async getOrders() {
//     return prisma.order.findMany({
//       include: {
//         user: true,
//         orderItems: {
//           include: {
//             product: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     });
//   }

//   async getOrderById(id: string) {
//     return prisma.order.findUnique({
//       where: { id },
//       include: {
//         user: true,
//         orderItems: {
//           include: {
//             product: true,
//           },
//         },
//       },
//     });
//   }

//   async updateOrderStatus(id: string, status: OrderStatus) {
//     return prisma.order.update({
//       where: { id },
//       data: { status }, // ડેટાબેઝમાં ફીલ્ડનું નામ 'status' છે
//     });
//   }

//   async getOrderStats() {
//     // 1. કુલ રેવન્યુ ગણવા માટે (જે ઓર્ડર DELIVERED કે PAID હોય તેની ગણતરી)
//     const revenueAgg = await prisma.order.aggregate({
//       where: {
//         status: "DELIVERED",
//       },
//       _sum: {
//         totalAmount: true,
//       },
//     });

//     // 2. બાકીના સ્ટેટ્સના કાઉન્ટ્સ
//     const [
//       totalOrders,
//       pendingOrders,
//       processingOrders,
//       shippedOrders,
//       deliveredOrders,
//       cancelledOrders,
//     ] = await Promise.all([
//       prisma.order.count(),
//       prisma.order.count({ where: { status: "PENDING" } }),
//       prisma.order.count({ where: { status: "PROCESSING" } }),
//       prisma.order.count({ where: { status: "SHIPPED" } }),
//       prisma.order.count({ where: { status: "DELIVERED" } }),
//       prisma.order.count({ where: { status: "CANCELLED" } }),
//     ]);

//     return {
//       totalOrders,
//       totalRevenue: revenueAgg._sum.totalAmount || 0, // ફ્રન્ટએન્ડ માટે અનિવાર્ય
//       pendingOrders,
//       processingOrders,
//       shippedOrders,
//       deliveredOrders,
//       cancelledOrders,
//     };
//   }
// }

// export const adminOrderRepository = new AdminOrderRepository();


import prisma from "@/lib/prisma";
import { OrderStatus } from "@/types/ordertypes";

export class AdminOrderRepository {
  async getOrders() {
    const orders = await prisma.order.findMany({
      include: {
        user: true,

        orderItems: {
          include: {
            product: true,
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    });

    return orders;
  }

  async getOrderById(id: string) {
    return prisma.order.findUnique({
      where: {
        id,
      },

      include: {
        user: true,

        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async updateOrderStatus(
    id: string,
    status: OrderStatus
  ) {
    return prisma.order.update({
      where: {
        id,
      },

      data: {
        status,
      },
    });
  }

  async getOrderStats() {
    const revenueAgg =
      await prisma.order.aggregate({
        where: {
          status: "DELIVERED",
        },

        _sum: {
          totalAmount: true,
        },
      });

    const [
      totalOrders,
      pendingOrders,
      processingOrders,
      shippedOrders,
      deliveredOrders,
      cancelledOrders,
    ] = await Promise.all([
      prisma.order.count(),

      prisma.order.count({
        where: {
          status: "PENDING",
        },
      }),

      prisma.order.count({
        where: {
          status: "PROCESSING",
        },
      }),

      prisma.order.count({
        where: {
          status: "SHIPPED",
        },
      }),

      prisma.order.count({
        where: {
          status: "DELIVERED",
        },
      }),

      prisma.order.count({
        where: {
          status: "CANCELLED",
        },
      }),
    ]);

    return {
      totalOrders,

      totalRevenue:
        revenueAgg._sum.totalAmount || 0,

      pendingOrders,

      processingOrders,

      shippedOrders,

      deliveredOrders,

      cancelledOrders,
    };
  }
}

export const adminOrderRepository =
  new AdminOrderRepository();