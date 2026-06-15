import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  getCurrentUser,
} from "@/app/lib/current-user";
import { PaymentMethod, PaymentStatus } from "@prisma/client";

export async function POST(
  request: NextRequest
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

    const body =
      await request.json();

    const {
      orderId,
      method,
    } = body;

    // Order Check
    const order =
      await prisma.order.findUnique({
        where: {
          id: orderId,
        },
      });

    if (!order) {
      return NextResponse.json(
        {
          error:
            "Order not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      order.userId !==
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

    // Existing Payment Check
    const existingPayment =
      await prisma.payment.findUnique({
        where: {
          orderId,
        },
      });

    if (existingPayment) {
      return NextResponse.json(
        {
          error:
            "Payment already exists",
        },
        { status: 400 }
      );
    }
    if (
  !Object.values(
    PaymentMethod
  ).includes(method)
) {
  return NextResponse.json(
    {
      error:
        "Invalid payment method",
    },
    { status: 400 }
  );
}

    // Create Payment
    const payment =
      await prisma.payment.create({
        data: {
          orderId,

          method,

          amount:
            order.totalAmount,

        //   status:
        //     method ===
        //     "CASH_ON_DELIVERY"
        //       ? "PENDING"
        //       : "SUCCESS",

        //   transactionId:
        //     method ===
        //     "ONLINE"
        //       ? `TXN_${Date.now()}`
        //       : null,

        //   paidAt:
        //     method ===
        //     "ONLINE"
        //       ? new Date()
        //       : null,
        status:
  method ===
  PaymentMethod.COD
    ? PaymentStatus.PENDING
    : PaymentStatus.PAID,

transactionId:
  method !==
  PaymentMethod.COD
    ? `TXN_${Date.now()}`
    : null,

paidAt:
  method !==
  PaymentMethod.COD
    ? new Date()
    : null,
        },

        include: {
          order: true,
        },
      });

    return NextResponse.json(
      {
        success: true,

        payment,
      },
      { status: 201 }
    );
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