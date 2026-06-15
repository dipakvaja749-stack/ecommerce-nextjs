import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  requireAdmin,
} from "@/app/lib/require-admin";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    // Admin Check
    const auth =
      await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } =
      await params;

    // Find Customer
    const customer =
      await prisma.user.findUnique({
        where: {
          id,
        },

        include: {
          orders: {
            include: {
              orderItems: {
                include: {
                  product: true,
                },
              },
            },

            orderBy: {
              createdAt:
                "desc",
            },
          },

          reviews: {
            include: {
              product: true,
            },

            orderBy: {
              createdAt:
                "desc",
            },
          },

          wishlist: {
            include: {
              wishlistItems: {
                include: {
                  product: true,
                },
              },
            },
          },

          cart: {
            include: {
              cartItems: {
                include: {
                  product: true,
                },
              },
            },
          },
        },
      });

    // Not Found
    if (!customer) {
      return NextResponse.json(
        {
          error:
            "Customer not found",
        },
        { status: 404 }
      );
    }

    // Analytics
    const totalOrders =
      customer.orders.length;

    const totalSpent =
      customer.orders.reduce(
        (
          acc,
          order
        ) =>
          acc +
          order.totalAmount,
        0
      );

    return NextResponse.json({
      success: true,

      analytics: {
        totalOrders,

        totalSpent,

        totalReviews:
          customer.reviews
            .length,

        wishlistItems:
          customer
            .wishlist
            ?.wishlistItems
            .length || 0,

        cartItems:
          customer.cart
            ?.cartItems
            .length || 0,
      },

      customer,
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
export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  try {
    // Admin Check
    const auth =
      await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } =
      await params;

    const body =
      await request.json();

    const {
      name,
      email,
      role,
      isBlocked,
    } = body;

    // Find Customer
    const existingCustomer =
      await prisma.user.findUnique({
        where: {
          id,
        },
      });

    if (!existingCustomer) {
      return NextResponse.json(
        {
          error:
            "Customer not found",
        },
        { status: 404 }
      );
    }

    // Email Duplicate Check
    if (
      email &&
      email !==
        existingCustomer.email
    ) {
      const emailExists =
        await prisma.user.findUnique({
          where: {
            email,
          },
        });

      if (emailExists) {
        return NextResponse.json(
          {
            error:
              "Email already exists",
          },
          { status: 400 }
        );
      }
    }

    // Update Customer
    const updatedCustomer =
      await prisma.user.update({
        where: {
          id,
        },

        data: {
          name:
            name ??
            existingCustomer.name,

          email:
            email ??
            existingCustomer.email,

          role:
            role ??
            existingCustomer.role,

          isBlocked:
            isBlocked ??
            existingCustomer.isBlocked,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "Customer updated successfully",

      customer:
        updatedCustomer,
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
    // Admin Check
    const auth =
      await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } =
      await params;

    // Find Customer
    const customer =
      await prisma.user.findUnique({
        where: {
          id,
        },
      });

    if (!customer) {
      return NextResponse.json(
        {
          error:
            "Customer not found",
        },
        { status: 404 }
      );
    }

    // Prevent Admin Delete
    if (
      customer.role ===
        "ADMIN" ||
      customer.role ===
        "SUPER_ADMIN"
    ) {
      return NextResponse.json(
        {
          error:
            "Admin cannot be deleted",
        },
        { status: 403 }
      );
    }

    // Soft Delete
    await prisma.user.update({
      where: {
        id,
      },

      data: {
        isDeleted: true,

        deletedAt:
          new Date(),
      },
    });

    return NextResponse.json({
      success: true,

      message:
        "Customer deleted successfully",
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