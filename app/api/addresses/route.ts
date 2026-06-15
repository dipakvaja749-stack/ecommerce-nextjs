import {
  NextRequest,
  NextResponse,
} from "next/server";

import { prisma } from "@/app/lib/db";

import {
  getCurrentUser,
} from "@/app/lib/current-user";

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
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      country,
      postalCode,
      landmark,
      isDefault,
    } = body;

    // Validation
    if (
      !fullName ||
      !phone ||
      !addressLine1 ||
      !city ||
      !state ||
      !country ||
      !postalCode
    ) {
      return NextResponse.json(
        {
          error:
            "All required fields are mandatory",
        },
        { status: 400 }
      );
    }

    // Remove old default
    if (isDefault) {
      await prisma.address.updateMany({
        where: {
          userId: user.id,
          isDefault: true,
        },

        data: {
          isDefault: false,
        },
      });
    }

    // Create Address
    const address =
      await prisma.address.create({
        data: {
          fullName,
          phone,
          addressLine1,
          addressLine2,
          city,
          state,
          country,
          postalCode,
          landmark,
          isDefault:
            isDefault || false,
          userId: user.id,
        },
      });

    return NextResponse.json(
      {
        success: true,
        address,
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

export async function GET() {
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

    const addresses =
      await prisma.address.findMany({
        where: {
          userId: user.id,
        },

        orderBy: [
          {
            isDefault:
              "desc",
          },

          {
            createdAt:
              "desc",
          },
        ],
      });

    return NextResponse.json({
      success: true,
      addresses,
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