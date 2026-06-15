// import { NextResponse } from "next/server";
// import { prisma } from "@/app/lib/db";

// export async function GET() {
//   try {
//     const products =
//       await prisma.product.findMany({
//         where: {
//           isActive: true,
//         },

//         include: {
//           brand: true,
//           category: true,

//           _count: {
//             select: {
//               wishlistItems: true,
//             },
//           },
//         },
//       });

//     const trendingProducts =
//       products
//         .map((product) => ({
//           ...product,

//           trendingScore:
//             product.soldCount +
//             product._count
//               .wishlistItems *
//               2,
//         }))
//         .sort(
//           (a, b) =>
//             b.trendingScore -
//             a.trendingScore
//         )
//         .slice(0, 10);

//     return NextResponse.json({
//       success: true,
//       data: trendingProducts,
//     });
//   } catch (error) {
//     console.log(error);

//     return NextResponse.json(
//       {
//         success: false,
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }
import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/db";

export async function GET() {
  try {
    const products =
      await prisma.product.findMany({
        where: {
          isActive: true,
        },

        include: {
          brand: true,
          category: true,
        },

        orderBy: {
          soldCount: "desc",
        },

        take: 10,
      });

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}