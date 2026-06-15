// import { NextResponse } from "next/server";
// import{ prisma } from "@/lib/prisma";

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
//         },

//         orderBy: {
//           soldCount: "desc",
//         },

//         take: 10,
//       });

//     return NextResponse.json({
//       success: true,
//       data: products,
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
    const products = await prisma.product.findMany({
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