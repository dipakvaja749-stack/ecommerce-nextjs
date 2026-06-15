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

export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const user =
      await getCurrentUser();

    // Auth Check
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

    // Find Wishlist Item
    const wishlistItem =
      await prisma.wishlistItem.findUnique({
        where: {
          id: itemId,
        },

        include: {
          wishlist: true,
        },
      });

    // Item Check
    if (!wishlistItem) {
      return NextResponse.json(
        {
          error:
            "Wishlist item not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      wishlistItem
        .wishlist.userId !==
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
    await prisma.wishlistItem.delete({
      where: {
        id: itemId,
      },
    });

    return NextResponse.json({
      success: true,

      message:
        "Item removed from wishlist",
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