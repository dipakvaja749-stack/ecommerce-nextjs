import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  getCurrentUser,
} from "@/app/lib/current-user";

interface Params {
  params: Promise<{
    itemId: string;
  }>;
}

export async function PATCH(
  request: NextRequest,
  { params }: Params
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

    const { itemId } =
      await params;

    const body =
      await request.json();

    const { quantity } =
      body;

    // Validation
    if (
      quantity < 1
    ) {
      return NextResponse.json(
        {
          error:
            "Quantity must be at least 1",
        },
        { status: 400 }
      );
    }

    // Find Cart Item
    const cartItem =
      await prisma.cartItem.findUnique({
        where: {
          id: itemId,
        },

        include: {
          product: true,
          cart: true,
        },
      });

    if (!cartItem) {
      return NextResponse.json(
        {
          error:
            "Cart item not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      cartItem.cart.userId !==
      user.id
    ) {
      return NextResponse.json(
        {
          error:
            "Forbidden",
        },
        { status: 403 }
      );
    }

    // Stock Check
    if (
      cartItem.product.stock <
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

    // Update Quantity
    const updatedItem =
      await prisma.cartItem.update({
        where: {
          id: itemId,
        },

        data: {
          quantity,
        },

        include: {
          product: true,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "Cart quantity updated",

      cartItem:
        updatedItem,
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
export async function DELETE(
  request: NextRequest,
  { params }: Params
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

    const { itemId } =
      await params;

    // Find Cart Item
    const cartItem =
      await prisma.cartItem.findUnique({
        where: {
          id: itemId,
        },

        include: {
          cart: true,
        },
      });

    if (!cartItem) {
      return NextResponse.json(
        {
          error:
            "Cart item not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      cartItem.cart.userId !==
      user.id
    ) {
      return NextResponse.json(
        {
          error:
            "Forbidden",
        },
        { status: 403 }
      );
    }

    // Delete Item
    await prisma.cartItem.delete({
      where: {
        id: itemId,
      },
    });

    return NextResponse.json({
      success: true,

      message:
        "Item removed from cart",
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