// import {
//   NextRequest,
//   NextResponse,
// } from "next/server";

// import { prisma } from "@/app/lib/db";

// import {
//   getCurrentUser,
// } from "@/app/lib/current-user";

// interface Params {
//   params: Promise<{
//     id: string;
//   }>;
// }

// export async function PATCH(
//   request: NextRequest,
//   { params }: Params
// ) {
//   try {
//     const user =
//       await getCurrentUser();

//     if (!user) {
//       return NextResponse.json(
//         {
//           error:
//             "Unauthorized",
//         },
//         { status: 401 }
//       );
//     }

//     const { id } =
//       await params;

//     // Find Order
//     const order =
//       await prisma.order.findUnique({
//         where: { id },

//         include: {
//           orderItems: true,
//         },
//       });

//     if (!order) {
//       return NextResponse.json(
//         {
//           error:
//             "Order not found",
//         },
//         { status: 404 }
//       );
//     }

//     // Only Owner or Admin
//     if (
//       order.userId !==
//         user.id &&
//       user.role !== "ADMIN"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Forbidden",
//         },
//         { status: 403 }
//       );
//     }

//     // Prevent Multiple Cancel
//     if (
//       order.status ===
//       "CANCELLED"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Order already cancelled",
//         },
//         { status: 400 }
//       );
//     }

//     // Prevent Delivered Cancel
//     if (
//       order.status ===
//       "DELIVERED"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Delivered order cannot be cancelled",
//         },
//         { status: 400 }
//       );
//     }

//     // Restore Inventory
//     for (const item of order.orderItems) {
//       const product =
//         await prisma.product.findUnique({
//           where: {
//             id:
//               item.productId,
//           },
//         });

//       if (product) {
//         // Restore Stock
//         await prisma.product.update({
//           where: {
//             id:
//               item.productId,
//           },

//           data: {
//             stock:
//               product.stock +
//               item.quantity,
//           },
//         });

//         // Inventory Log
//         await prisma.inventoryLog.create({
//           data: {
//             productId:
//               item.productId,

//             action: "IN",

//             quantity:
//               item.quantity,

//             note:
//               "Order cancelled",
//           },
//         });
//       }
//     }

//     // Update Order Status
//     const cancelledOrder =
//       await prisma.order.update({
//         where: { id },

//         data: {
//           status:
//             "CANCELLED",
//         },
//       });

//     return NextResponse.json({
//       success: true,

//       message:
//         "Order cancelled successfully",

//       order:
//         cancelledOrder,
//     });
//   } catch (error) {
//     console.error(error);

//     return NextResponse.json(
//       {
//         error:
//           "Internal Server Error",
//       },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest } from "next/server";

import {
  adminOrderController,
} from "@/controllers/order.controller";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  return adminOrderController.getOrderById(
    id
  );
}

export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  return adminOrderController.updateOrderStatus(
    request,
    id
  );
}