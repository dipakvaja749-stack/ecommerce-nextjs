import { NextResponse } from "next/server";
import {prisma }from "@/lib/prisma";

export async function GET() {
  try {
    const products =
      await prisma.product.findMany({
        where: {
          featured: true,
          isActive: true,
        },

        include: {
          brand: true,
          category: true,
        },

        take: 12,
      });

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}