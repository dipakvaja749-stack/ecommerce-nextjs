import { NextResponse } from "next/server";

import { requireSeller } from "@/app/lib/require-seller";

export async function GET() {
  const result =
    await requireSeller();

  if ("error" in result) {
    return result.error;
  }

  return NextResponse.json({
    success: true,
    message:
      "Welcome Seller Dashboard",

    seller: result.user,
  });
}