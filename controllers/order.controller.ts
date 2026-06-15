// import { NextRequest, NextResponse }
//   from "next/server";

// import { adminOrderService }
//   from "@/services/order.service";

// export class AdminOrderController {

//   async getOrders() {
//     const orders =
//       await adminOrderService.getOrders();

//     return NextResponse.json({
//       success: true,
//       orders,
//     });
//   }

//   async getOrderById(id: string) {
//     const order =
//       await adminOrderService.getOrderById(id);

//     return NextResponse.json({
//       success: true,
//       order,
//     });
//   }

//   async updateOrderStatus(
//     request: NextRequest,
//     id: string
//   ) {
//     const { status } =
//       await request.json();

//     const order =
//       await adminOrderService.updateOrderStatus(
//         id,
//         status
//       );

//     return NextResponse.json({
//       success: true,
//       order,
//     });
//   }

//   async getStats() {
//     const stats =
//       await adminOrderService.getOrderStats();

//     return NextResponse.json({
//       success: true,
//       stats,
//     });
//   }
// }

// export const adminOrderController =
//   new AdminOrderController();


import { NextRequest, NextResponse } from "next/server";

import { adminOrderService } from "@/services/order.service";

export class AdminOrderController {
  async getOrders() {
    try {
      const orders =
        await adminOrderService.getOrders();

      return NextResponse.json({
        success: true,
        orders,
      });
    } catch (error) {
      console.error(
        "CONTROLLER GET ORDERS ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch orders",
        },
        {
          status: 500,
        }
      );
    }
  }

  async getOrderById(id: string) {
    try {
      const order =
        await adminOrderService.getOrderById(id);

      if (!order) {
        return NextResponse.json(
          {
            success: false,
            message: "Order not found",
          },
          {
            status: 404,
          }
        );
      }

      return NextResponse.json({
        success: true,
        order,
      });
    } catch (error) {
      console.error(
        "CONTROLLER GET ORDER ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch order",
        },
        {
          status: 500,
        }
      );
    }
  }

  async updateOrderStatus(
    request: NextRequest,
    id: string
  ) {
    try {
      const { status } =
        await request.json();

      const order =
        await adminOrderService.updateOrderStatus(
          id,
          status
        );

      return NextResponse.json({
        success: true,
        order,
      });
    } catch (error) {
      console.error(
        "UPDATE ORDER STATUS ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to update order",
        },
        {
          status: 500,
        }
      );
    }
  }

  async getStats() {
    try {
      const stats =
        await adminOrderService.getOrderStats();

      return NextResponse.json({
        success: true,
        stats,
      });
    } catch (error) {
      console.error(
        "GET STATS ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message: "Failed to fetch stats",
        },
        {
          status: 500,
        }
      );
    }
  }
}

export const adminOrderController =
  new AdminOrderController();