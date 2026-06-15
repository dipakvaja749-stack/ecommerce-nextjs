// import { NextResponse } from "next/server";
// import{ prisma }from "@/lib/prisma";

// export async function GET() {
//   try {
//     const products =
//       await prisma.product.findMany({
//         where: {
//           flashSale: true,
//           isActive: true,
//         },

//         include: {
//           brand: true,
//           category: true,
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
// app/api/flash-sale/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const now = new Date();

    const products = await prisma.product.findMany({
      where: {
        flashSale: true,
        isActive: true,
        flashSaleEnd: { gte: now }, // ✅ Expired deals filter out
      },
      include: {
        brand: true,
        category: true,
      },
      orderBy: { flashSaleEnd: "asc" }, // nearest ending first
      take: 10,
    });

    // Soonest ending deal = master countdown
    const flashSaleEnd = products[0]?.flashSaleEnd ?? null;

    return NextResponse.json({
      success: true,
      data: { products, flashSaleEnd },
    });
  } catch (error) {
    console.error("[FLASH_SALE_GET]", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch flash sale" },
      { status: 500 }
    );
  }
}