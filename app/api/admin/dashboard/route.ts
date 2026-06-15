import { NextResponse } from "next/server";

import { requireAdmin } from "@/app/lib/require-admin";

export async function GET() {
  const result =
    await requireAdmin();

  if ("error" in result) {
    return result.error;
  }

  return NextResponse.json({
    success: true,
    message:
      "Welcome Admin Dashboard",

    admin: result.user,
  });
}