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
      productId,
      rating,
      comment,
    } = body;

    // Validation
    if (
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json(
        {
          error:
            "Rating must be between 1 and 5",
        },
        { status: 400 }
      );
    }

    // Product Check
    const product =
      await prisma.product.findUnique({
        where: {
          id: productId,
        },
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

    // Duplicate Review Check
    const existingReview =
      await prisma.review.findUnique({
        where: {
          userId_productId: {
            userId: user.id,
            productId,
          },
        },
      });

    if (existingReview) {
      return NextResponse.json(
        {
          error:
            "You already reviewed this product",
        },
        { status: 400 }
      );
    }

    // Verified Purchase Check
    const purchased =
      await prisma.orderItem.findFirst({
        where: {
          productId,

          order: {
            userId: user.id,
          },
        },
      });

    // Create Review
    const review =
      await prisma.review.create({
        data: {
          rating,

          comment,

          verified:
            !!purchased,

          userId: user.id,

          productId,
        },

        include: {
          user: true,
          product: true,
        },
      });

    return NextResponse.json(
      {
        success: true,

        message:
          "Review added successfully",

        review,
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

export async function GET(
  request: NextRequest
) {
  try {
    const {
      searchParams,
    } = new URL(
      request.url
    );

    const productId =
      searchParams.get(
        "productId"
      );

    if (!productId) {
      return NextResponse.json(
        {
          error:
            "Product ID required",
        },
        { status: 400 }
      );
    }

    // Reviews
    const reviews =
      await prisma.review.findMany({
        where: {
          productId,
        },

        include: {
          user: true,
        },

        orderBy: {
          createdAt:
            "desc",
        },
      });

    // Average Rating
    const avg =
      reviews.length > 0
        ? reviews.reduce(
            (
              acc,
              item
            ) =>
              acc +
              item.rating,
            0
          ) / reviews.length
        : 0;

    return NextResponse.json({
      success: true,

      averageRating:
        Number(
          avg.toFixed(1)
        ),

      totalReviews:
        reviews.length,

      reviews,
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