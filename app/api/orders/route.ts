// import {
//   NextRequest,
//   NextResponse,
// } from "next/server";

// import { prisma } from "@/app/lib/db";

// import {
//   getCurrentUser,
// } from "@/app/lib/current-user";

// export async function POST(
//   request: NextRequest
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

//     const body =
//       await request.json();

//     // const {
//     //   items,
//     //   shippingAddress,
//     //   phone,
//     // } = body;
//     const {
//   items,
//   shippingAddress,
//   phone,
//   paymentMethod,
// } = body;

//     if (
//       !items ||
//       items.length === 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Order items required",
//         },
//         { status: 400 }
//       );
//     }

//     let totalAmount = 0;

//     // Validate Products
//     for (const item of items) {
//       const product =
//         await prisma.product.findUnique({
//           where: {
//             id:
//               item.productId,
//           },
//         });

//       if (!product) {
//         return NextResponse.json(
//           {
//             error:
//               "Product not found",
//           },
//           { status: 404 }
//         );
//       }

//       if (
//         !product.isActive
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               `${product.name} unavailable`,
//           },
//           { status: 400 }
//         );
//       }

//       if (
//         product.stock <
//         item.quantity
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               `Insufficient stock for ${product.name}`,
//           },
//           { status: 400 }
//         );
//       }

//       totalAmount +=
//         product.price *
//         item.quantity;
//     }

// const order =
//   await prisma.order.create({
//     data: {
//       userId: user.id,

//       totalAmount,

//       shippingAddress,

//       phone,

//       paymentMethod:
//         paymentMethod || "COD",

//       paymentStatus:
//         paymentMethod === "COD"
//           ? "PENDING"
//           : "PAID",

//       orderItems: {
//         create:
//           await Promise.all(
//             items.map(
//               async (
//                 item: {
//                   productId: string;
//                   quantity: number;
//                 }
//               ) => {
//                 const product =
//                   await prisma.product.findUnique({
//                     where: {
//                       id:
//                         item.productId,
//                     },
//                   });

//                 return {
//                   productId:
//                     item.productId,

//                   quantity:
//                     item.quantity,

//                   price:
//                     product?.price ||
//                     0,
//                 };
//               }
//             )
//           ),
//       },
//     },

//     include: {
//       orderItems: {
//         include: {
//           product: true,
//         },
//       },

//       user: true,
//     },
//   });
//     // Reduce Stock
//     for (const item of items) {
//       const product =
//         await prisma.product.findUnique({
//           where: {
//             id:
//               item.productId,
//           },
//         });

//       if (product) {
//         await prisma.product.update({
//           where: {
//             id:
//               item.productId,
//           },

//           data: {
//             stock:
//               product.stock -
//               item.quantity,
//           },
//         });

//         // Inventory Log
//         await prisma.inventoryLog.create({
//           data: {
//             productId:
//               item.productId,

//             action: "OUT",

//             quantity:
//               item.quantity,

//             note:
//               "Order placed",
//           },
//         });
//       }
//     }

//     return NextResponse.json(
//       {
//         success: true,
//         order,
//       },
//       { status: 201 }
//     );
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

// export async function GET() {
//   try {
//     const orders =
//       await prisma.order.findMany({
//         include: {
//           user: true,

//           orderItems: {
//             include: {
//               product: true,
//             },
//           },
//         },

//         orderBy: {
//           createdAt: "desc",
//         },
//       });

//     return NextResponse.json({
//       success: true,
//       orders,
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
import {
  adminOrderController,
} from "@/controllers/order.controller";

export async function GET() {
  return adminOrderController.getOrders();
}