import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  requireAdmin,
} from "@/app/lib/require-admin";

export async function GET(
  request: NextRequest
) {
  try {
    // Admin Check
    const auth =
      await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const {
      searchParams,
    } = new URL(
      request.url
    );

    const search =
      searchParams.get(
        "search"
      ) || "";

    // Customers
    const customers =
      await prisma.user.findMany({
        where: {
          role: "CUSTOMER",
            isDeleted: false,
          OR: [
            {
              name: {
                contains:
                  search,

                mode:
                  "insensitive",
              },
            },

            {
              email: {
                contains:
                  search,

                mode:
                  "insensitive",
              },
            },
          ],
        },

        include: {
          orders: true,

          reviews: true,

          wishlist: {
            include: {
              wishlistItems:
                true,
            },
          },

          cart: {
            include: {
              cartItems:
                true,
            },
          },
        },

        orderBy: {
          createdAt:
            "desc",
        },
      });

    return NextResponse.json({
      success: true,

      total:
        customers.length,

      customers,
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