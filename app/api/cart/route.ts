import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  getCurrentUser,
} from "@/app/lib/current-user";
import {  authOptions } from "@/auth";
import { getServerSession } from "next-auth";

export async function POST(
  request: NextRequest
) {
  try {
    const user =
      await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        { status: 401 }
      );
    }

    const body =
      await request.json();

    const {
      productId,
      quantity,
    } = body;

    // Product Check
    const product =
      await prisma.product.findUnique({
        where: {
          id: productId,
        },
      });

    if (!product) {
      return NextResponse.json(
        {
          error:
            "Product not found",
        },
        { status: 404 }
      );
    }

    // Stock Check
    if (
      product.stock <
      quantity
    ) {
      return NextResponse.json(
        {
          error:
            "Insufficient stock",
        },
        { status: 400 }
      );
    }

    // Find Cart
    let cart =
      await prisma.cart.findUnique({
        where: {
          userId: user.id,
        },

        include: {
          cartItems: true,
        },
      });

    // Create Cart
    if (!cart) {
      cart =
        await prisma.cart.create({
          data: {
            userId: user.id,
          },

          include: {
            cartItems: true,
          },
        });
    }

    // Existing Item
    const existingItem =
      cart.cartItems.find(
        (item) =>
          item.productId ===
          productId
      );

    // Update Quantity
    if (existingItem) {
      await prisma.cartItem.update({
        where: {
          id:
            existingItem.id,
        },

        data: {
          quantity:
            existingItem.quantity +
            quantity,
        },
      });
    }

    // New Item
    else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,

          productId,

          quantity,
        },
      });
    }

    // Updated Cart
    const updatedCart =
      await prisma.cart.findUnique({
        where: {
          id: cart.id,
        },

        include: {
          cartItems: {
            include: {
              product: true,
            },
          },

          user: true,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "Product added to cart",

      cart: updatedCart,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      { status: 500 }
    );
  }
}


// export async function GET() {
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

//     // Find Cart
//     const cart =
//       await prisma.cart.findUnique({
//         where: {
//           userId: user.id,
//         },

//         include: {
//           cartItems: {
//             include: {
//               product: true,
//             },
//           },

//           user: true,
//         },
//       });

//     // Empty Cart
//     if (!cart) {
//       return NextResponse.json({
//         success: true,
//         cart: null,
//       });
//     }

//     // Cart Total
//     const total =
//       cart.cartItems.reduce(
//         (
//           acc,
//           item
//         ) => {
//           return (
//             acc +
//             item.product.price *
//               item.quantity
//           );
//         },
//         0
//       );

//     return NextResponse.json({
//       success: true,

//       total,

//       totalItems:
//         cart.cartItems.length,

//       cart,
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

// export async function GET() {

//   try {

//     const user =
//       await getCurrentUser();

//     if (!user) {

//       return NextResponse.json(
//         {
//           error:
//             "Unauthorized",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     const cart =
//       await prisma.cart.findUnique({

//         where: {
//           userId:
//             user.id,
//         },

//         include: {

//           cartItems: {

//             include: {
//               product: true,
//             },
//           },
//         },
//       });

//     return NextResponse.json({

//       success: true,

//       cart:
//         cart?.cartItems || [],
//     });

//   } catch (error) {

//     console.error(error);

//     return NextResponse.json(
//       {
//         error:
//           "Internal Server Error",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }
export async function GET() {

   const session =
   await getServerSession(
     authOptions
   );

  if (!session?.user?.id) {
    return NextResponse.json(
      {
        success: false,
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }

  const cart = await prisma.cart.findFirst({
    where: {
      userId: session.user.id,
    },

    include: {
      cartItems: {
        include: {
          product: true,
        },
      },
    },
  });

  return NextResponse.json({
    success: true,
    cart,
  });
}