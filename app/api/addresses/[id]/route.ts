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
    id: string;
  }>;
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

    const { id } =
      await params;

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

    // Find Address
    const address =
      await prisma.address.findUnique({
        where: {
          id,
        },
      });

    if (!address) {
      return NextResponse.json(
        {
          error:
            "Address not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      address.userId !==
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

    // Update Address
    const updatedAddress =
      await prisma.address.update({
        where: {
          id,
        },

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
          isDefault,
        },
      });

    return NextResponse.json({
      success: true,

      message:
        "Address updated successfully",

      address:
        updatedAddress,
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

    // Find Address
    const address =
      await prisma.address.findUnique({
        where: {
          id,
        },
      });

    if (!address) {
      return NextResponse.json(
        {
          error:
            "Address not found",
        },
        { status: 404 }
      );
    }

    // Ownership Check
    if (
      address.userId !==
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

    // Delete Address
    await prisma.address.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,

      message:
        "Address deleted successfully",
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