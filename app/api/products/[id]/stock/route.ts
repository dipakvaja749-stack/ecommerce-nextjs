import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const body =
      await request.json();

    const {
      quantity,
      action,
      note,
    } = body;

    const product =
      await prisma.product.findUnique({
        where: { id },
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

    let updatedStock =
      product.stock;

    // INCREASE
    if (action === "IN") {
      updatedStock +=
        Number(quantity);
    }

    // DECREASE
    else if (
      action === "OUT"
    ) {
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

      updatedStock -=
        Number(quantity);
    }

    else {
      return NextResponse.json(
        {
          error:
            "Invalid action",
        },
        { status: 400 }
      );
    }

    // Update Product Stock
    const updatedProduct =
      await prisma.product.update({
        where: { id },

        data: {
          stock:
            updatedStock,
        },
      });

    // Create Inventory Log
    await prisma.inventoryLog.create({
      data: {
        productId: id,
        action,
        quantity,
        note,
      },
    });

    return NextResponse.json({
      success: true,

      message:
        "Inventory updated",

      product:
        updatedProduct,

      lowStock:
        updatedStock < 5,

      outOfStock:
        updatedStock === 0,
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