// import {
//   NextRequest,
//   NextResponse,
// } from "next/server";

// import { prisma } from "@/app/lib/db";

// import {
//   getCurrentUser,
// } from "@/app/lib/current-user";
// import {  authOptions } from "@/auth";
// import { getServerSession } from "next-auth";

// // ─────────────────────────────────────────────────────────────
// // POST → Add Product To Wishlist
// // ─────────────────────────────────────────────────────────────

// export async function POST(
//   request: NextRequest
// ) {
//   try {

//     // ✅ Current User
//     const user =
//       await getCurrentUser();

//     if (!user) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Unauthorized",
//         },
//         { status: 401 }
//       );
//     }

//     // ✅ Request Body
//     const body =
//       await request.json();

//     const { productId } = body;

//     // ✅ Validation
//     if (!productId) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Product ID required",
//         },
//         { status: 400 }
//       );
//     }

//     // ✅ Product Check
//     const product =
//       await prisma.product.findUnique({
//         where: {
//           id: productId,
//         },
//       });

//     if (!product) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Product not found",
//         },
//         { status: 404 }
//       );
//     }

//     // ✅ Find Wishlist
//     let wishlist =
//       await prisma.wishlist.findUnique({
//         where: {
//           userId: user.id,
//         },

//         include: {
//           wishlistItems: true,
//         },
//       });

//     // ✅ Create Wishlist If Not Exists
//     if (!wishlist) {
//       wishlist =
//         await prisma.wishlist.create({
//           data: {
//             userId: user.id,
//           },

//           include: {
//             wishlistItems: true,
//           },
//         });
//     }

//     // ✅ Duplicate Check
//     const existingItem =
//       wishlist.wishlistItems.find(
//         (item) =>
//           item.productId === productId
//       );

//     if (existingItem) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Product already in wishlist",
//         },
//         { status: 400 }
//       );
//     }

//     // ✅ Add Wishlist Item
//     await prisma.wishlistItem.create({
//       data: {
//         wishlistId:
//           wishlist.id,

//         productId,
//       },
//     });

//     // ✅ Updated Wishlist
//     const updatedWishlist =
//       await prisma.wishlist.findUnique({
//         where: {
//           id: wishlist.id,
//         },

//         include: {
//           wishlistItems: {
//             include: {
//               product: {
//                 include: {
//                   brand: true,
//                   category: true,
//                 },
//               },
//             },
//           },

//           user: true,
//         },
//       });

//     return NextResponse.json({
//       success: true,

//       message:
//         "Added to wishlist",

//       wishlist:
//         updatedWishlist,
//     });

//   } catch (error) {

//     console.error(
//       "Wishlist POST Error:",
//       error
//     );

//     return NextResponse.json(
//       {
//         success: false,
//         error:
//           "Internal Server Error",
//       },
//       { status: 500 }
//     );
//   }
// }

// export async function GET() {

//   try {

//   //  const session = await auth();
//   const session =
//   await getServerSession(
//     authOptions
//   );

// if (!session?.user?.id) {
//   return NextResponse.json(
//     {
//       success: false,
//     },
//     {
//       status: 401,
//     }
//   );
// }

//     const wishlist =
//       await prisma.wishlist.findUnique({

//         where: {
//           userId:
//             session.user.id,
//         },

//         include: {

//           wishlistItems: {

//             include: {
//               product: {
//                 include: {
//                   brand: true,
//                   category: true,
//                 },
//               },
//             },
//           },
//         },
//       });

//     return NextResponse.json({

//       success: true,

//       items:
//         wishlist?.wishlistItems || [],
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
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";
import { getServerSession } from "next-auth"; // 👈 NextAuth v4
import { authOptions } from "@/auth";         // 👈 tamaro authOptions

// ─── POST → Add to Wishlist ─────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // ✅ NextAuth cookie session read karo (correct way)
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json(
        { success: false, error: "Product ID required" },
        { status: 400 }
      );
    }

    // Product check
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    // Find or create wishlist
    let wishlist = await prisma.wishlist.findUnique({
      where: { userId: session.user.id },
      include: { wishlistItems: true },
    });

    if (!wishlist) {
      wishlist = await prisma.wishlist.create({
        data: { userId: session.user.id },
        include: { wishlistItems: true },
      });
    }

    // Toggle logic: add if not exists, remove if exists
    const existingItem = wishlist.wishlistItems.find(
      (item) => item.productId === productId
    );

    if (existingItem) {
      // REMOVE
      await prisma.wishlistItem.delete({
        where: { id: existingItem.id },
      });

      return NextResponse.json({
        success: true,
        message: "Removed from wishlist",
        wished: false,
      });
    }

    // ADD
    await prisma.wishlistItem.create({
      data: {
        wishlistId: wishlist.id,
        productId,
      },
    });

    const updatedWishlist = await prisma.wishlist.findUnique({
      where: { id: wishlist.id },
      include: {
        wishlistItems: {
          include: {
            product: {
              include: { brand: true, category: true },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      message: "Added to wishlist",
      wished: true,
      wishlist: updatedWishlist,
    });

  } catch (error) {
    console.error("Wishlist POST Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// ─── GET → Fetch Wishlist ─────────────────────────────

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const wishlist = await prisma.wishlist.findUnique({
      where: { userId: session.user.id },
      include: {
        wishlistItems: {
          include: {
            product: {
              include: { brand: true, category: true },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      items: wishlist?.wishlistItems || [],
    });

  } catch (error) {
    console.error("Wishlist GET Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}