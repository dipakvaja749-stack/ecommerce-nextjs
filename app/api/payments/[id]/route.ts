import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  prisma,
} from "@/app/lib/db";

import {
  getCurrentUser,
} from "@/app/lib/current-user";

import {
  PaymentStatus,
} from "@prisma/client";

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

    const { id } =
      await params;

    // Find Payment
    const payment =
      await prisma.payment.findUnique({
        where: {
          id,
        },

        include: {
          order: {
            include: {
              orderItems: {
                include: {
                  product: true,
                },
              },
            },
          },
        },
      });

    // Not Found
    if (!payment) {
      return NextResponse.json(
        {
          error:
            "Payment not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      payment.order.userId !==
      user.id &&
      user.role !==
        "ADMIN" &&
      user.role !==
        "SUPER_ADMIN"
    ) {
      return NextResponse.json(
        {
          error:
            "Forbidden",
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      payment,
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

    // Admin Check
    if (
      user.role !==
        "ADMIN" &&
      user.role !==
        "SUPER_ADMIN"
    ) {
      return NextResponse.json(
        {
          error:
            "Forbidden",
        },
        { status: 403 }
      );
    }

    const { id } =
      await params;

    const body =
      await request.json();

    const {
      status,
    } = body;

    // Find Payment
    const payment =
      await prisma.payment.findUnique({
        where: {
          id,
        },
      });

    if (!payment) {
      return NextResponse.json(
        {
          error:
            "Payment not found",
        },
        { status: 404 }
      );
    }

    // Status Validation
    if (
      !Object.values(
        PaymentStatus
      ).includes(status)
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid payment status",
        },
        { status: 400 }
      );
    }

    // Update Payment
    const updatedPayment =
      await prisma.payment.update({
        where: {
          id,
        },

        data: {
          status,

          paidAt:
            status ===
            PaymentStatus.PAID
              ? new Date()
              : null,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "Payment updated successfully",

      payment:
        updatedPayment,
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